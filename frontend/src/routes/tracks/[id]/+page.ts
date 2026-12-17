import { error } from '@sveltejs/kit';
import { getTrack } from '#lib/api/tracks.ts';
import { listPilots } from '#lib/api/pilots.ts';
import { listSessions } from '#lib/api/sessions.ts';
import type { PageLoad } from './$types';
import { loadError } from '#lib/api/load-error.ts';

export const load: PageLoad = async ({ params }) => {
	const id = Number(params.id);
	if (!Number.isInteger(id)) error(400, 'Invalid track ID');

	try {
		const [track, pilots, takes] = await Promise.all([
			getTrack(id),
			listPilots(id),
			listSessions({ trackId: id, limit: 100 })
		]);
		return { track, pilots, takes: takes.sessions, hasMoreTakes: takes.hasMore };
	} catch (e: unknown) {
		loadError(e, 'Failed to load track', 'Track not found');
	}
};
