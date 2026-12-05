<script lang="ts">
	import { authClient } from '../../lib/auth-client';

	let mode = $state<'signIn' | 'signUp'>('signIn');
	let error = $state('');

	async function submit(event: SubmitEvent) {
		event.preventDefault();
		error = '';
		const form = new FormData(event.currentTarget as HTMLFormElement);
		const email = String(form.get('email') || '');
		const password = String(form.get('password') || '');
		const result =
			mode === 'signUp'
				? await authClient.signUp.email({ name: email, email, password })
				: await authClient.signIn.email({ email, password });

		if (result.error) {
			error = result.error.message || 'Authentication failed';
			return;
		}
		window.location.href = '/todos';
	}
</script>

<svelte:head>
	<title>Kelvin's To-Do List</title>
</svelte:head>

<h1>{mode === 'signIn' ? 'Log in' : 'Create account'}</h1>

<form class="pure-form pure-form-stacked" onsubmit={submit}>
	<label for="email">Email</label>
	<input id="email" name="email" type="email" required />
	<label for="password">Password</label>
	<input id="password" name="password" type="password" minlength="8" required />
	<button class="pure-button pure-button-primary" type="submit">
		{mode === 'signIn' ? 'Log in' : 'Create account'}
	</button>
</form>

{#if error}
	<p>{error}</p>
{/if}

<button class="pure-button" type="button" onclick={() => (mode = mode === 'signIn' ? 'signUp' : 'signIn')}>
	{mode === 'signIn' ? 'Create an account' : 'Use an existing account'}
</button>
<a class="pure-button" href="/">Back</a>
