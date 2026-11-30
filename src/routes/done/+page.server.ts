import { requireUser } from '../../lib/server/auth';
import { listTodos } from '../../lib/server/db';

export async function load({ locals }) {
	const user = requireUser(locals);
	return { todos: await listTodos(user.id, true) };
}
