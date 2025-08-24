<script lang="ts">
	import Button from '$lib/components/ui/button/button.svelte';
	import Card from '$lib/components/ui/card/card.svelte';
	import { signIn } from '@auth/sveltekit/client';
</script>

<div class="grid min-h-screen">
	<Card class="mx-auto w-full max-w-md self-center">
		<Button onclick={() => signIn('google', { redirectTo: '/dashboard' })}
			>Sign in with google</Button
		>
	</Card>
</div>
