import { requireUser } from '../../../lib/server/auth';
import { listTodos } from '../../../lib/server/db';

export async function load({ locals, params }) {
	const user = requireUser(locals);
	const category = params.category.trim();
	return { category, todos: await listTodos(user.id, true, category) };
}
