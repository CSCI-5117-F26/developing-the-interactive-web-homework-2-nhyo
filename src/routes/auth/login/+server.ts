import { redirect } from '@sveltejs/kit';
import { startLogin } from '../../../lib/server/auth';

export async function GET({ cookies, url }) {
	throw redirect(302, (await startLogin(cookies, url.origin)).toString(), { external: true });
}
