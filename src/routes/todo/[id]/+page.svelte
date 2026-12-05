<script lang="ts">
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
</script>

<svelte:head>
	<title>To-Do Item</title>
</svelte:head>

<h1>To-Do Item</h1>
<p>Item ID: {data.todo.id}</p>

<form class="pure-form pure-form-stacked" method="POST">
	<label for="text">To-do text</label>
	<textarea id="text" name="text" rows="8" required>{data.todo.text}</textarea>

	<label>
		<input type="checkbox" name="completed" checked={data.todo.completed} />
		Done
	</label>

	<label for="category">Category</label>
	<select id="category" name="category" value={data.todo.category ?? ''}>
		<option value="">No category</option>
		{#each data.categories as category}
			<option value={category}>{category}</option>
		{/each}
	</select>

	<button class="pure-button pure-button-primary" type="submit">Save</button>
</form>

<a class="pure-button" href="/todos">Back to to-dos</a>
<a class="pure-button" href="/auth/logout">Log out</a>
