import { fail } from '@sveltejs/kit';
import { requireUser } from '../../lib/server/auth';
import { completeTodo, createTodo, listCategories, listTodos } from '../../lib/server/db';

export async function load({ locals }) {
	const user = requireUser(locals);
	return { todos: await listTodos(user.id, false), categories: await listCategories(user.id) };
}

export const actions = {
	create: async ({ request, locals }) => {
		const user = requireUser(locals);
		const form = await request.formData();
		const text = String(form.get('text') || '').trim();
		if (!text) return fail(400, { error: 'Text is required' });
		await createTodo(user.id, text);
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
