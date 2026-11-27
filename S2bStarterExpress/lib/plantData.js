import Plant from '../models/Plant.js';

// Returns all plants or filters them by light needs.
export async function getAll(light) {
	const filter = light ? { lightNeeds: light } : {};
	return Plant.find(filter);
}

// Returns a single plant by its ID.
export async function getById(id) {
	return Plant.findById(id);
}

// Creates and saves a new plant.
export async function create(data) {
	return Plant.create(data);
}

// Updates a plant and returns the updated document.
export async function update(id, changes) {
	return Plant.findByIdAndUpdate(id, changes, {
		new: true,
		runValidators: true
	});
}

// Removes a plant from the database.
export async function remove(id) {
	return Plant.findByIdAndDelete(id);
}