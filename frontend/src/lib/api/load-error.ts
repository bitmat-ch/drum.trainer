import { error } from '@sveltejs/kit';
import { ApiError, isNetworkError } from './client.ts';

/**
 * Turns a failed API call in a load function into the error page.
 *
 * A connection problem is rethrown unchanged, so hooks.client.ts marks it
 * offline and +error.svelte shows the offline page with "Try again" instead
 * of a generic failure. Anything else keeps the API's status (500 if it has
 * none) and shows `message`, or `notFound` for a 404.
 */
export function loadError(e: unknown, message: string, notFound = message): never {
	if (isNetworkError(e)) throw e;
	const status = e instanceof ApiError && e.status >= 400 && e.status <= 599 ? e.status : 500;
	error(status, status === 404 ? notFound : message);
}
