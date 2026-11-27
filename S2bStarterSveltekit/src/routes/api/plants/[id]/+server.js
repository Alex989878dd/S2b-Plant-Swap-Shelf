import { json } from '@sveltejs/kit';
import { updatePlant, deletePlant } from '#lib/server/plantApi.js';

// Updates the swapped status of a plant.
export async function PATCH({ params, request }) {
	try {
		const changes = await request.json();
		const updated = await updatePlant(params.id, changes);

		if (!updated) {
			return json({ error: 'Plant not found' }, { status: 404 });
		}

		return json(updated);
	} catch (err) {
		console.error(err.message);
		return json({ error: 'Could not update plant' }, { status: 502 });
	}
}

// Deletes a plant through the Express API.
export async function DELETE({ params }) {
	try {
		const deleted = await deletePlant(params.id);

		if (!deleted) {
			return json({ error: 'Plant not found' }, { status: 404 });
		}

		return new Response(null, { status: 204 });
	} catch (err) {
		console.error(err.message);
		return json({ error: 'Could not delete plant' }, { status: 502 });
	}
}