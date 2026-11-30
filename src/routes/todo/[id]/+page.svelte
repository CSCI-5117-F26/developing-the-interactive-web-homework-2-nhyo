<script lang="ts">
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
</script>

<svelte:head>
	<title>To-Do Item</title>
</svelte:head>

<h1>To-Do Item</h1>
<p>Item ID: {data.todo.id}</p>

<form method="POST">
	<label for="text">To-do text</label>
	<textarea id="text" name="text" rows="8" required>{data.todo.text}</textarea>

	<label>
		<input type="checkbox" name="completed" checked={data.todo.completed} />
		Done
	</label>

	<button type="submit">Save</button>
</form>

<a href="/todos">Back to to-dos</a>
<a href="/auth/logout">Log out</a>
