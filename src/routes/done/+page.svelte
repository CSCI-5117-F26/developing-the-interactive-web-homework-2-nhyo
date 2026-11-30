<script lang="ts">
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
</script>

<svelte:head>
	<title>Done To-Dos</title>
</svelte:head>

<h1>Done To-Dos</h1>
<p>These to-do items are done.</p>
{#if data.todos.length === 0}
	<p>No done to-do items.</p>
{:else}
	<ul>
		{#each data.todos as todo}
			<li><a href={`/todo/${todo.id}`}>{todo.text}</a></li>
		{/each}
	</ul>
{/if}

<a href="/todos">Back to to-dos</a>
<a href="/auth/logout">Log out</a>
