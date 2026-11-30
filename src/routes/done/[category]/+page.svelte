<script lang="ts">
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
</script>

<svelte:head>
	<title>Done To-Dos - {data.category}</title>
</svelte:head>

<h1>Done To-Dos: {data.category}</h1>
<p>These to-do items are done.</p>

{#if data.todos.length === 0}
	<p>No done to-do items in this category.</p>
{:else}
	<ul class="pure-menu-list">
		{#each data.todos as todo}
			<li class="pure-menu-item"><a href={`/todo/${todo.id}`}>{todo.text}</a></li>
		{/each}
	</ul>
{/if}

<a class="pure-button" href={`/todos/${data.category}`}>Active items</a>
<a class="pure-button" href="/todos">All to-dos</a>
<a class="pure-button" href="/auth/logout">Log out</a>
