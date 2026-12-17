import { fetchStats } from '#lib/api/stats.ts';
import { listTracks } from '#lib/api/tracks.ts';
import { listSessions } from '#lib/api/sessions.ts';
import { parseTempoFilter } from '#lib/tempo.ts';
import type { PageLoad } from './$types';

export const load: PageLoad = async ({ url }) => {
	const requested = Number(url.searchParams.get('track'));
	const trackFilter = Number.isInteger(requested) && requested > 0 ? requested : null;
	const tempoFilter = parseTempoFilter(url.searchParams.get('tempo'));
	const [stats, tracks, takes] = await Promise.all([
		fetchStats(),
		listTracks(),
		listSessions({ trackId: trackFilter ?? undefined, tempo: tempoFilter })
	]);
	return { stats, tracks, takes: takes.sessions, hasMore: takes.hasMore, trackFilter, tempoFilter };
};
