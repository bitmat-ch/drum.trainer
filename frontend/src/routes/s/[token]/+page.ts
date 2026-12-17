import { getSharedTrack } from '#lib/api/sharing.ts';
import type { PageLoad } from './$types';
import { loadError } from '#lib/api/load-error.ts';

export const load: PageLoad = async ({ params }) => {
	try {
		return { token: params.token, shared: await getSharedTrack(params.token) };
	} catch (e: unknown) {
		loadError(e, 'Failed to load the shared track', 'This share link doesn’t exist or has been turned off.');
	}
};
