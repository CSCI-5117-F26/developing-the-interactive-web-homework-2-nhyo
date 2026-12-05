import { error, fail } from '@sveltejs/kit';
import { requireUser } from '../../../lib/server/auth';
import { categoryExists, findTodo, listCategories, updateTodo } from '../../../lib/server/db';

export async function load({ locals, params }) {
	const user = requireUser(locals);
	const todo = await findTodo(user.id, params.id);
	if (!todo) error(404, 'To-do not found');
	return { todo, categories: await listCategories(user.id) };
}

export const actions = {
	default: async ({ request, locals, params }) => {
		const user = requireUser(locals);
		const form = await request.formData();
		const text = String(form.get('text') || '').trim();
		const completed = form.get('completed') === 'on';
		const categoryValue = String(form.get('category') || '').trim();
		const category = categoryValue || null;
		if (!text) return fail(400, { error: 'Text is required' });
		if (category && !(await categoryExists(user.id, category))) {
			return fail(404, { error: 'Category not found' });
		}
		const updated = await updateTodo(user.id, params.id, text, completed, category);
		if (!updated) return fail(404, { error: 'To-do not found' });
		return { success: true };
	}
};
