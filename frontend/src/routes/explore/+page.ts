import { getExplore, type ExploreSort } from '#lib/api/sharing.ts';
import type { PageLoad } from './$types';
import { loadError } from '#lib/api/load-error.ts';

export const load: PageLoad = async ({ url }) => {
	const query = url.searchParams.get('q')?.trim() ?? '';
	const sort: ExploreSort = url.searchParams.get('sort') === 'popular' ? 'popular' : 'newest';
	try {
		return { query, sort, first: await getExplore(query, sort, 1) };
	} catch (e: unknown) {
		loadError(e, 'Failed to load Explore');
	}
};
