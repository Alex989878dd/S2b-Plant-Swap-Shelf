import { error } from '@sveltejs/kit';
import { fetchPlants } from '#lib/server/plantApi.js';

// Reads the light filter from the URL and loads matching plants.
export async function load({ url }) {
	const light = url.searchParams.get('light') || '';

	try {
		const plants = await fetchPlants(light);
		return { plants, light };
	} catch (err) {
		console.error(err.message);
		error(502, 'Could not load plants');
	}
}