import { error } from '@sveltejs/kit';
import { requireUser } from '../../../lib/server/auth';
import { categoryExists, listTodos } from '../../../lib/server/db';

export async function load({ locals, params }) {
	const user = requireUser(locals);
	const category = params.category.trim();
	if (!category || !(await categoryExists(user.id, category))) error(404, 'Category not found');
	return { category, todos: await listTodos(user.id, true, category) };
}
