<script lang="ts">
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
</script>

<svelte:head>
	<title>To-Do List - {data.category}</title>
</svelte:head>

<h1>To-Do List: {data.category}</h1>

<form class="pure-form pure-form-stacked" method="POST" action="?/create">
	<label for="text">New to-do</label>
	<input id="text" name="text" required />
	<button class="pure-button pure-button-primary" type="submit">Add</button>
</form>

<h2>To-do items</h2>
{#if data.todos.length === 0}
	<p>No active to-do items in this category.</p>
{:else}
	<ul class="pure-menu-list">
		{#each data.todos as todo}
			<li class="pure-menu-item">
				<a href={`/todo/${todo.id}`}>{todo.text.slice(0, 40)}{todo.text.length > 40 ? '...' : ''}</a>
				<form method="POST" action="?/complete">
					<input type="hidden" name="id" value={todo.id} />
					<button class="pure-button" type="submit">Done</button>
				</form>
			</li>
		{/each}
	</ul>
{/if}

<a class="pure-button" href="/todos">All to-dos</a>
<a class="pure-button" href={`/done/${data.category}`}>Done items</a>
<a class="pure-button" href="/auth/logout">Log out</a>
