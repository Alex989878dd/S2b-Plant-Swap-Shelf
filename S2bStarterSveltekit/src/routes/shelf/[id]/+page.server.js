import { error } from '@sveltejs/kit';
import { fetchPlant } from '#lib/server/plantApi.js';

// Loads a single plant using its ID from the URL.
export async function load({ params }) {
	const plant = await fetchPlant(params.id);

	// Returns a 404 if the plant does not exist.
	if (!plant) {
		error(404, 'Plant not found');
	}

	return { plant };
}