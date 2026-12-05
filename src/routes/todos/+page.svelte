<script lang="ts">
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
</script>

<svelte:head>
	<title>Kelvin's To-Do List</title>
</svelte:head>

<form class="pure-form pure-form-stacked" method="POST" action="?/create">
	<label for="text">New to-do</label>
	<input id="text" name="text" required />
	<button class="pure-button pure-button-primary" type="submit">Add</button>
</form>

<h2>Categories</h2>
<form class="pure-form" method="POST" action="?/createCategory">
	<input name="category" placeholder="New category" required />
	<button class="pure-button pure-button-primary" type="submit">Create category</button>
</form>

{#if data.categories.length === 0}
	<p>No categories.</p>
{:else}
	<table class="pure-table pure-table-bordered">
		<thead>
			<tr>
				<th scope="col">Category</th>
				<th scope="col">Action</th>
			</tr>
		</thead>
		<tbody>
			{#each data.categories as category}
				<tr>
					<td><a href={`/todos/${encodeURIComponent(category)}`}>{category}</a></td>
					<td>
						<form method="POST" action="?/deleteCategory">
							<input type="hidden" name="category" value={category} />
							<button class="pure-button pure-button-small" type="submit">Delete</button>
						</form>
					</td>
				</tr>
			{/each}
		</tbody>
	</table>
{/if}

<h2>To-do items</h2>
{#if data.todos.length === 0}
	<p>No active to-do items.</p>
{:else}
	<table class="pure-table pure-table-bordered">
		<thead>
			<tr>
				<th scope="col">To-do</th>
				<th scope="col">Action</th>
			</tr>
		</thead>
		<tbody>
			{#each data.todos as todo}
				<tr>
					<td>
						<a href={`/todo/${todo.id}`}>{todo.text.slice(0, 15)}{todo.text.length > 15 ? '...' : ''}</a>
					</td>
					<td>
						<form method="POST" action="?/complete">
							<input type="hidden" name="id" value={todo.id} />
							<button class="pure-button pure-button-small" type="submit">Done</button>
						</form>
					</td>
				</tr>
			{/each}
		</tbody>
	</table>
{/if}

<h2>Done items</h2>
<p><a class="pure-button" href="/done">View done items</a></p>
<p><a class="pure-button" href="/auth/logout">Log out</a></p>
