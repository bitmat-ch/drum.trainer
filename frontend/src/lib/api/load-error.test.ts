import { isHttpError } from '@sveltejs/kit';
import { describe, expect, it } from 'vitest';
import { ApiError, NETWORK_ERROR_STATUS, OFFLINE_MESSAGE } from './client.ts';
import { loadError } from './load-error.ts';

function thrown(fn: () => unknown): unknown {
	try {
		fn();
	} catch (e) {
		return e;
	}
	throw new Error('did not throw');
}

describe('loadError', () => {
	it('rethrows a connection error unchanged, so the offline page shows', () => {
		const offline = new ApiError(NETWORK_ERROR_STATUS, OFFLINE_MESSAGE);
		expect(thrown(() => loadError(offline, 'Failed to load track'))).toBe(offline);
	});

	it('shows the not-found message for a 404', () => {
		const e = thrown(() => loadError(new ApiError(404, 'not found'), 'Failed to load track', 'Track not found'));
		expect(isHttpError(e, 404)).toBe(true);
		expect(isHttpError(e) && e.body.message).toBe('Track not found');
	});

	it('keeps other API statuses with the general message', () => {
		const e = thrown(() => loadError(new ApiError(403, 'forbidden'), 'Failed to load track', 'Track not found'));
		expect(isHttpError(e, 403)).toBe(true);
		expect(isHttpError(e) && e.body.message).toBe('Failed to load track');
	});

	it('uses 500 for errors without an HTTP status', () => {
		const e = thrown(() => loadError(new TypeError('boom'), 'Failed to load Explore'));
		expect(isHttpError(e, 500)).toBe(true);
		expect(isHttpError(e) && e.body.message).toBe('Failed to load Explore');
	});
});
