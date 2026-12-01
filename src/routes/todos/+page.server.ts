import { fail } from '@sveltejs/kit';
import { requireUser } from '../../lib/server/auth';
import {
	completeTodo,
	createCategory,
	createTodo,
	deleteCategory,
	listCategories,
	listTodos
} from '../../lib/server/db';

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
	createCategory: async ({ request, locals }) => {
		const user = requireUser(locals);
		const form = await request.formData();
		const category = String(form.get('category') || '').trim();
		if (!category) return fail(400, { error: 'Category is required' });
		if (!(await createCategory(user.id, category))) return fail(409, { error: 'Category already exists' });
		return { success: true };
	},
	deleteCategory: async ({ request, locals }) => {
		const user = requireUser(locals);
		const form = await request.formData();
		const category = String(form.get('category') || '').trim();
		if (!category || !(await deleteCategory(user.id, category))) return fail(404, { error: 'Category not found' });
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
