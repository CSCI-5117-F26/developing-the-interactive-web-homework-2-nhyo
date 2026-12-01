import { error, fail } from '@sveltejs/kit';
import { requireUser } from '../../../lib/server/auth';
import { categoryExists, completeTodo, createTodo, listTodos } from '../../../lib/server/db';

export async function load({ locals, params }) {
	const user = requireUser(locals);
	const category = params.category.trim();
	if (!category || !(await categoryExists(user.id, category))) error(404, 'Category not found');
	return { category, todos: await listTodos(user.id, false, category) };
}

export const actions = {
	create: async ({ request, locals, params }) => {
		const user = requireUser(locals);
		const form = await request.formData();
		const text = String(form.get('text') || '').trim();
		if (!text) return fail(400, { error: 'Text is required' });
		await createTodo(user.id, text, params.category.trim());
		return { success: true };
	},
	complete: async ({ request, locals }) => {
		const user = requireUser(locals);
		const form = await request.formData();
		const id = String(form.get('id') || '');
		if (!id || !(await completeTodo(user.id, id))) return fail(404, { error: 'To-do not found' });
		return { success: true };
	}
};
