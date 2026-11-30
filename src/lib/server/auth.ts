import {
	AUTH0_BASE_URL,
	AUTH0_CLIENT_ID,
	AUTH0_CLIENT_SECRET,
	AUTH0_DOMAIN
} from '$app/env/private';
import { redirect, type Cookies } from '@sveltejs/kit';
import { createSession, deleteSession, getSession, type User } from './db';

const SESSION_COOKIE = 'hw2_session';
const TRANSACTION_COOKIE = 'hw2_auth_transaction';
const SESSION_SECONDS = 60 * 60 * 24 * 7;

type Transaction = {
	state: string;
	codeVerifier: string;
};

function required(name: string): string {
	const value = {
		AUTH0_DOMAIN,
		AUTH0_CLIENT_ID,
		AUTH0_CLIENT_SECRET,
		AUTH0_BASE_URL
	}[name as 'AUTH0_DOMAIN' | 'AUTH0_CLIENT_ID' | 'AUTH0_CLIENT_SECRET' | 'AUTH0_BASE_URL'];
	if (!value) throw new Error(`${name} is not configured`);
	return value;
}

function domain(): string {
	return required('AUTH0_DOMAIN').replace(/^https?:\/\//, '').replace(/\/$/, '');
}

function baseUrl(origin: string): string {
	return (AUTH0_BASE_URL || origin).replace(/\/$/, '');
}

function randomHex(length: number): string {
	const bytes = new Uint8Array(length);
	crypto.getRandomValues(bytes);
	return Array.from(bytes, (byte) => byte.toString(16).padStart(2, '0')).join('');
}

function randomBase64Url(length: number): string {
	const bytes = new Uint8Array(length);
	crypto.getRandomValues(bytes);
	return btoa(String.fromCharCode(...bytes)).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

function encodeBase64Url(value: string): string {
	return btoa(value).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

function decodeBase64Url(value: string): string {
	const normalized = value.replace(/-/g, '+').replace(/_/g, '/');
	return atob(normalized + '='.repeat((4 - (normalized.length % 4)) % 4));
}

function encode(value: Transaction): string {
	return encodeBase64Url(JSON.stringify(value));
}

function decode(value: string): Transaction | null {
	try {
		const result = JSON.parse(decodeBase64Url(value)) as Transaction;
		return result.state && result.codeVerifier ? result : null;
	} catch {
		return null;
	}
}

function cookieOptions(origin: string, maxAge: number) {
	return {
		path: '/',
		httpOnly: true,
		secure: baseUrl(origin).startsWith('https://'),
		sameSite: 'lax' as const,
		maxAge
	};
}

export async function startLogin(cookies: Cookies, origin: string): Promise<URL> {
	const state = randomHex(32);
	const codeVerifier = randomBase64Url(48);
	const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(codeVerifier));
	const codeChallenge = encodeBase64Url(String.fromCharCode(...new Uint8Array(digest)));
	const transaction = { state, codeVerifier };

	cookies.set(TRANSACTION_COOKIE, encode(transaction), cookieOptions(origin, 600));

	const url = new URL(`https://${domain()}/authorize`);
	url.search = new URLSearchParams({
		response_type: 'code',
		client_id: required('AUTH0_CLIENT_ID'),
		redirect_uri: `${baseUrl(origin)}/auth/callback`,
		scope: 'openid profile email',
		state,
		code_challenge: codeChallenge,
		code_challenge_method: 'S256'
	}).toString();
	return url;
}

export async function finishLogin(cookies: Cookies, origin: string, code: string, state: string) {
	const transaction = decode(cookies.get(TRANSACTION_COOKIE) || '');
	cookies.delete(TRANSACTION_COOKIE, { path: '/' });
	if (!transaction || transaction.state !== state) throw new Error('Invalid login transaction');

	const tokenResponse = await fetch(`https://${domain()}/oauth/token`, {
		method: 'POST',
		headers: { 'content-type': 'application/x-www-form-urlencoded' },
		body: new URLSearchParams({
			grant_type: 'authorization_code',
			client_id: required('AUTH0_CLIENT_ID'),
			client_secret: required('AUTH0_CLIENT_SECRET'),
			code,
			redirect_uri: `${baseUrl(origin)}/auth/callback`,
			code_verifier: transaction.codeVerifier
		})
	});
	if (!tokenResponse.ok) throw new Error('Auth0 token exchange failed');

	const tokens = (await tokenResponse.json()) as { access_token?: string };
	if (!tokens.access_token) throw new Error('Auth0 access token missing');
	const userResponse = await fetch(`https://${domain()}/userinfo`, {
		headers: { authorization: `Bearer ${tokens.access_token}` }
	});
	if (!userResponse.ok) throw new Error('Auth0 user info request failed');

	const profile = (await userResponse.json()) as {
		sub?: string;
		email?: string;
		name?: string;
	};
	if (!profile.sub) throw new Error('Auth0 user ID missing');

	const user: User = { id: profile.sub, email: profile.email, name: profile.name };
	const token = await createSession(user, new Date(Date.now() + SESSION_SECONDS * 1000));
	cookies.set(SESSION_COOKIE, token, cookieOptions(origin, SESSION_SECONDS));
}

export async function readSession(cookies: Cookies): Promise<User | null> {
	const token = cookies.get(SESSION_COOKIE);
	return token ? getSession(token) : null;
}

export async function logout(cookies: Cookies): Promise<void> {
	const token = cookies.get(SESSION_COOKIE);
	if (token) await deleteSession(token);
	cookies.delete(SESSION_COOKIE, { path: '/' });
}

export function requireUser(locals: App.Locals): User {
	if (!locals.user) redirect(303, '/');
	return locals.user;
}
