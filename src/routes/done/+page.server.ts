import { fail } from '@sveltejs/kit';
import { requireUser } from '../../lib/server/auth';
import { listTodos, uncompleteTodo } from '../../lib/server/db';

export async function load({ locals }) {
	const user = requireUser(locals);
	return { todos: await listTodos(user.id, true) };
}

export const actions = {
	uncomplete: async ({ request, locals }) => {
		const user = requireUser(locals);
		const form = await request.formData();
		const id = String(form.get('id') || '');
		if (!id || !(await uncompleteTodo(user.id, id))) {
			return fail(404, { error: 'To-do not found' });
		}
		return { success: true };
	}
};
