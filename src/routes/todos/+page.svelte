<script lang="ts">
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
</script>

<svelte:head>
	<title>To-Do List</title>
</svelte:head>

<h1>To-Do List</h1>

<form class="pure-form pure-form-stacked" method="POST" action="?/create">
	<label for="text">New to-do</label>
	<input id="text" name="text" required />
	<button class="pure-button pure-button-primary" type="submit">Add</button>
</form>

<h2>To-do items</h2>
{#if data.todos.length === 0}
	<p>No active to-do items.</p>
{:else}
	<ul class="pure-menu-list">
		{#each data.todos as todo}
			<li class="pure-menu-item">
				<a href={`/todo/${todo.id}`}>{todo.text.slice(0, 15)}{todo.text.length > 15 ? '...' : ''}</a>
				<form method="POST" action="?/complete">
					<input type="hidden" name="id" value={todo.id} />
					<button class="pure-button" type="submit">Done</button>
				</form>
			</li>
		{/each}
	</ul>
{/if}

<h2>Categories</h2>
<form class="pure-form" method="POST" action="?/createCategory">
	<input name="category" placeholder="New category" required />
	<button class="pure-button pure-button-primary" type="submit">Create category</button>
</form>

{#if data.categories.length === 0}
	<p>No categories.</p>
{:else}
	<ul class="pure-menu-list">
		{#each data.categories as category}
			<li class="pure-menu-item">
				<a href={`/todos/${encodeURIComponent(category)}`}>{category}</a>
				<form class="pure-form" method="POST" action="?/deleteCategory">
					<input type="hidden" name="category" value={category} />
					<button class="pure-button" type="submit">Delete</button>
				</form>
			</li>
		{/each}
	</ul>
{/if}

<a class="pure-button" href="/done">Done items</a>
<a class="pure-button" href="/auth/logout">Log out</a>
