import { redirect } from '@sveltejs/kit';
import { finishLogin } from '../../../lib/server/auth';

export async function GET({ cookies, url }) {
	const code = url.searchParams.get('code');
	const state = url.searchParams.get('state');
	if (!code || !state) throw redirect(303, '/');

	try {
		await finishLogin(cookies, url.origin, code, state);
	} catch {
		throw redirect(303, '/');
	}
	throw redirect(303, '/todos');
}
