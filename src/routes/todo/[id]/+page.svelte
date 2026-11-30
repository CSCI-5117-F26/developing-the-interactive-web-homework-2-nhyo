<script lang="ts">
	import type { PageProps } from './$types';

	let { params }: PageProps = $props();
</script>

<svelte:head>
	<title>To-Do Item</title>
</svelte:head>

<h1>To-Do Item</h1>
<p>Item ID: {params.id}</p>

<form method="POST">
	<label for="text">To-do text</label>
	<textarea id="text" name="text" rows="8" required></textarea>

	<label>
		<input type="checkbox" name="completed" />
		Done
	</label>

	<button type="submit">Save</button>
</form>

<a href="/todos">Back to to-dos</a>
