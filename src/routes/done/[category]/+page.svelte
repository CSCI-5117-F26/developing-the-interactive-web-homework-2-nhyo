<script lang="ts">
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
</script>

<svelte:head>
	<title>Kelvin's To-Do List</title>
</svelte:head>

<h1>Done To-Dos: {data.category}</h1>
<p>These to-do items are done.</p>

{#if data.todos.length === 0}
	<p>No done to-do items in this category.</p>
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
					<td><a href={`/todo/${todo.id}`}>{todo.text}</a></td>
					<td>
						<form method="POST" action="?/uncomplete">
							<input type="hidden" name="id" value={todo.id} />
							<button class="pure-button pure-button-small" type="submit">Mark active</button>
						</form>
					</td>
				</tr>
			{/each}
		</tbody>
	</table>
{/if}

<a class="pure-button" href={`/todos/${data.category}`}>Active items</a>
<a class="pure-button" href="/todos">All to-dos</a>
<p><a class="pure-button" href="/auth/logout">Log out</a></p>
