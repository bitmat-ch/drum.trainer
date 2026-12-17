import { error, redirect } from '@sveltejs/kit';
import { getTrack } from '#lib/api/tracks.ts';
import type { PageLoad } from './$types';
import { loadError } from '#lib/api/load-error.ts';

export const load: PageLoad = async ({ params }) => {
	const id = Number(params.id);
	if (!Number.isInteger(id)) error(400, 'Invalid track ID');
	let track;
	try {
		track = await getTrack(id);
	} catch (e: unknown) {
		loadError(e, 'Failed to load track', 'Track not found');
	}
	// Removed tracks have no notes; the track page explains why.
	if (track.disabled) redirect(303, `/tracks/${id}`);
	return { track };
};
