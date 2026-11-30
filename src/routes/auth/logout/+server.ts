import { redirect } from '@sveltejs/kit';
import { logout } from '../../../lib/server/auth';

export async function GET({ cookies }) {
	await logout(cookies);
	throw redirect(303, '/');
}
