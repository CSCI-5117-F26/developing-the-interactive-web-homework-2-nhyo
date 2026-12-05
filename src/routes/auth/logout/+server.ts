import { redirect } from '@sveltejs/kit';
import { auth } from '../../../lib/server/auth';

export async function GET({ request }) {
	await auth.api.signOut({ headers: request.headers });
	throw redirect(303, '/');
}
