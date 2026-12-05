import { BETTER_AUTH_SECRET, BETTER_AUTH_URL, MONGODB_DB_NAME, MONGODB_URI } from '$app/env/private';
import { getRequestEvent } from '$app/server';
import { betterAuth } from 'better-auth/minimal';
import { sveltekitCookies } from 'better-auth/svelte-kit';
import { mongodbAdapter } from '@better-auth/mongo-adapter';
import { MongoClient } from 'mongodb';
import { redirect } from '@sveltejs/kit';
import type { User } from './db';

if (!MONGODB_URI) throw new Error('MONGODB_URI is not configured');

const mongoClient = new MongoClient(MONGODB_URI);
const mongoDb = mongoClient.db(MONGODB_DB_NAME || 'csci5117-homework-2');

export const auth = betterAuth({
	database: mongodbAdapter(mongoDb, { client: mongoClient }),
	secret: BETTER_AUTH_SECRET,
	baseURL: BETTER_AUTH_URL,
	emailAndPassword: { enabled: true },
	plugins: [sveltekitCookies(getRequestEvent)]
});

export function requireUser(locals: App.Locals): User {
	if (!locals.user) redirect(303, '/');
	return locals.user;
}
