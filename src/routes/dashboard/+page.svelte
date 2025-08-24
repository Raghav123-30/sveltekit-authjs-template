<script lang="ts">
	const { data } = $props();
	import * as Card from '$lib/components/ui/card/index.js';
	import * as Avatar from '$lib/components/ui/avatar/index.js';
	import { signOut } from '@auth/sveltekit/client';
	import Button from '$lib/components/ui/button/button.svelte';
</script>

<div class="grid min-h-screen">
	<Card.Root class="mx-auto w-full max-w-md self-center">
		<Card.CardHeader>
			<Card.CardTitle>Welcome</Card.CardTitle>
			<Card.CardDescription>You have logged in successfully.</Card.CardDescription>
		</Card.CardHeader>
		<Card.CardContent class="space-y-6">
			<div class="flex items-center gap-2">
				<Avatar.Root>
					<Avatar.AvatarImage src={data.session?.user?.image}></Avatar.AvatarImage>
				</Avatar.Root>
				<p class="text-muted-foreground">
					{data.session?.user?.name}
				</p>
			</div>
			<Button onclick={() => signOut()}>SignOut</Button>
		</Card.CardContent>
	</Card.Root>
</div>
