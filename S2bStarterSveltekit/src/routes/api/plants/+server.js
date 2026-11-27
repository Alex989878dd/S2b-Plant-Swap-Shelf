import { json } from '@sveltejs/kit';
import { createPlant } from '#lib/server/plantApi.js';

// Sends new plant data to the Express API.
export async function POST({ request }) {
	try {
		const data = await request.json();
		const plant = await createPlant(data);

		return json(plant, { status: 201 });
	} catch (err) {
		console.error(err.message);
		return json({ error: 'Could not create plant' }, { status: 502 });
	}
}