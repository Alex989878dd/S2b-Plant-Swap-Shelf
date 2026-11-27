import { PLANT_API_URL } from '$app/env/private';

const API_URL = PLANT_API_URL;

// Gets all plants or filters them by light needs.
export async function fetchPlants(light) {
	const query = light ? `?light=${encodeURIComponent(light)}` : '';
	const res = await fetch(`${API_URL}/api/plants${query}`);

	if (!res.ok) throw new Error('Could not load plants');

	return res.json();
}

// Creates a new plant.
export async function createPlant(data) {
	const res = await fetch(`${API_URL}/api/plants`, {
		method: 'POST',
		headers: { 'Content-Type': 'application/json' },
		body: JSON.stringify(data)
	});

	if (!res.ok) throw new Error('Could not create plant');
	return res.json();
}

// Updates the swapped status.
export async function updatePlant(id, changes) {
	const res = await fetch(`${API_URL}/api/plants/${id}`, {
		method: 'PATCH',
		headers: { 'Content-Type': 'application/json' },
		body: JSON.stringify(changes)
	});

	if (res.status === 404) return null;
	if (!res.ok) throw new Error('Could not update plant');
	return res.json();
}

// Deletes a plant by its ID.
export async function deletePlant(id) {
	const res = await fetch(`${API_URL}/api/plants/${id}`, {
		method: 'DELETE'
	});

	if (res.status === 404) return false;
	if (!res.ok) throw new Error('Could not delete plant');
	return true;
}

// Gets a single plant from Express by its ID.
export async function fetchPlant(id) {
	const res = await fetch(`${API_URL}/api/plants/${id}`);

	if (res.status === 404) return null;
	if (!res.ok) throw new Error('Could not load plant');

	return res.json();
}