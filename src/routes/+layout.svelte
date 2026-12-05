<script lang="ts">
	import favicon from '#lib/assets/favicon.svg';
	import type { LayoutProps } from './$types';

	let { children }: LayoutProps = $props();
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
	<title>Kelvin's To-Do List</title>
</svelte:head>

<header>
	<h1>Kelvin's To-Do List</h1>
</header>

{@render children()}
