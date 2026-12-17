import { getTrack } from '#lib/api/tracks.ts';
import { listPilots } from '#lib/api/pilots.ts';
import { listKits } from '#lib/api/kits.ts';
import { error, redirect } from '@sveltejs/kit';
import type { PageLoad } from './$types';
import { loadError } from '#lib/api/load-error.ts';

export const load: PageLoad = async ({ params }) => {
	const id = parseInt(params.trackId, 10);
	if (isNaN(id)) error(400, 'Invalid track ID');

	let data;
	try {
		const [track, pilots, kits] = await Promise.all([getTrack(id), listPilots(id), listKits()]);
		data = { track, pilots, activeKit: kits.find((k) => k.active) ?? null };
	} catch (e: unknown) {
		loadError(e, 'Failed to load track', 'Track not found');
	}
	// Removed tracks have no notes; the track page explains why.
	if (data.track.disabled) redirect(303, `/tracks/${id}`);
	return data;
};
