<svelte:head>
	<title>To-Do List</title>
</svelte:head>

<h1>To-Do List</h1>

<form method="POST">
	<label for="text">New to-do</label>
	<input id="text" name="text" required />
	<button type="submit">Add</button>
</form>

<h2>To-do items</h2>
<p>No active to-do items.</p>

<a href="/done">Done items</a>
