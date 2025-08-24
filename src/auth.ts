import { SvelteKitAuth } from '@auth/sveltekit';
import Google from '@auth/sveltekit/providers/google';
import { CLIENT_ID, CLIENT_SECRET, AUTH_SECRET } from '$env/static/private';

export const { handle, signIn, signOut } = SvelteKitAuth({
	providers: [
		Google({
			clientId: CLIENT_ID,
			clientSecret: CLIENT_SECRET
		})
	],
	secret: AUTH_SECRET,
	trustHost: true
});
