import type { HandleClientError } from '@sveltejs/kit/hooks';
import { ApiError, isNetworkError } from '#lib/api/client.ts';

// Unexpected errors in load functions would otherwise all show as
// "Internal Error". Pass on what the API said, and mark connection problems
// so +error.svelte can show the offline page. Anything else, including
// errors thrown with error(), keeps SvelteKit's default status and message.
export const handleError: HandleClientError = ({ error }) => {
	if (isNetworkError(error)) return { message: (error as ApiError).message, offline: true };
	if (error instanceof ApiError) return { message: error.message };
};
