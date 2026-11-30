<script lang="ts">
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
</script>

<svelte:head>
	<title>To-Do List</title>
</svelte:head>

<h1>To-Do List</h1>

<form method="POST" action="?/create">
	<label for="text">New to-do</label>
	<input id="text" name="text" required />
	<button type="submit">Add</button>
</form>

<h2>To-do items</h2>
{#if data.todos.length === 0}
	<p>No active to-do items.</p>
{:else}
	<ul>
		{#each data.todos as todo}
			<li>
				<a href={`/todo/${todo.id}`} style="display: inline-block; max-width: 70%; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; vertical-align: bottom;">{todo.text}</a>
				<form method="POST" action="?/complete" style="display: inline-block;">
					<input type="hidden" name="id" value={todo.id} />
					<button type="submit">Done</button>
				</form>
			</li>
		{/each}
	</ul>
{/if}

<a href="/done"><button>Done items</button></a>
<a href="/auth/logout"><button>Log out</button></a>
