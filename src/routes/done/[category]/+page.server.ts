import { error } from '@sveltejs/kit';
import { requireUser } from '../../../lib/server/auth';
import { categoryExists, listTodos, uncompleteTodo } from '../../../lib/server/db';

export async function load({ locals, params }) {
	const user = requireUser(locals);
	const category = params.category.trim();
	if (!category || !(await categoryExists(user.id, category))) error(404, 'Category not found');
	return { category, todos: await listTodos(user.id, true, category) };
}

export const actions = {
	uncomplete: async ({ request, locals }) => {
		const user = requireUser(locals);
		const form = await request.formData();
		const id = String(form.get('id') || '');
		if (!id || !(await uncompleteTodo(user.id, id))) {
			return { error: 'To-do not found' };
		}
		return { success: true };
	}
};
