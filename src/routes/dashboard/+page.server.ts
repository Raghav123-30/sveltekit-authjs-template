import { fail, redirect } from '@sveltejs/kit';

export const load = async (event) => {
	const session = await event.locals.auth();

	if (!session?.user?.email) {
		return fail(401, { type: 'error', error: 'Unauthenticated' });
	}
	return { session };
};
