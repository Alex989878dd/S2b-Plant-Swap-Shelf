import { error } from '@sveltejs/kit';
import { fetchPlants } from '$lib/server/plantApi.js';

// Loads plants from the Express API.
export async function load() {
	try {
		const plants = await fetchPlants();
		return { plants };
	} catch (err) {
		console.error(err.message);
		error(502, 'Could not load plants');
	}
}