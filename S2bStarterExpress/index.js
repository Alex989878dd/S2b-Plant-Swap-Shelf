import 'dotenv/config';
import express from 'express';
import mongoose from 'mongoose';
import * as plantData from './lib/plantData.js';

const app = express();
const PORT = process.env.PORT || 3001;
const lightOptions = ['low', 'medium', 'bright'];

app.use(express.json());

// Logs incoming API requests.
app.use((req, res, next) => {
	console.log(`[plant-api] ${req.method} ${req.path}`);
	next();
});

// GET all plants, with optional light needs filtering.
app.get('/api/plants', async (req, res) => {
	try {
		const { light } = req.query;

		if (light && !lightOptions.includes(light)) {
			return res.status(400).json({ error: 'Invalid light filter' });
		}

		const plants = await plantData.getAll(light);
		res.json(plants);
	} catch (err) {
		console.error(err.message);
		res.status(500).json({ error: 'Could not read plants' });
	}
});

// GET a single plant by its ID.
app.get('/api/plants/:id', async (req, res) => {
	try {
		if (!mongoose.isValidObjectId(req.params.id)) {
			return res.status(404).json({ error: 'Plant not found' });
		}

		const plant = await plantData.getById(req.params.id);

		if (!plant) {
			return res.status(404).json({ error: 'Plant not found' });
		}

		res.json(plant);
	} catch (err) {
		console.error(err.message);
		res.status(500).json({ error: 'Could not read plant' });
	}
});

// POST a new plant.
app.post('/api/plants', async (req, res) => {
	try {
		const { name, species, lightNeeds } = req.body || {};

		if (!name || !species || !lightOptions.includes(lightNeeds)) {
			return res.status(400).json({
				error: 'Name, species and valid light needs are required'
			});
		}

		const plant = await plantData.create({
			name,
			species,
			lightNeeds
		});

		res.status(201).json(plant);
	} catch (err) {
		console.error(err.message);
		res.status(500).json({ error: 'Could not create plant' });
	}
});

// PATCH the swapped status of a plant.
app.patch('/api/plants/:id', async (req, res) => {
	try {
		if (!mongoose.isValidObjectId(req.params.id)) {
			return res.status(404).json({ error: 'Plant not found' });
		}

		if (typeof req.body?.swapped !== 'boolean') {
			return res.status(400).json({ error: 'Swapped must be a boolean' });
		}

		const updated = await plantData.update(req.params.id, {
			swapped: req.body.swapped
		});

		if (!updated) {
			return res.status(404).json({ error: 'Plant not found' });
		}

		res.json(updated);
	} catch (err) {
		console.error(err.message);
		res.status(500).json({ error: 'Could not update plant' });
	}
});

// DELETE a plant by its ID.
app.delete('/api/plants/:id', async (req, res) => {
	try {
		if (!mongoose.isValidObjectId(req.params.id)) {
			return res.status(404).json({ error: 'Plant not found' });
		}

		const removed = await plantData.remove(req.params.id);

		if (!removed) {
			return res.status(404).json({ error: 'Plant not found' });
		}

		res.status(204).send();
	} catch (err) {
		console.error(err.message);
		res.status(500).json({ error: 'Could not delete plant' });
	}
});

// Connects to MongoDB before starting the API server.
async function start() {
	try {
		await mongoose.connect(process.env.MONGODB_URI);
		console.log('Connected to MongoDB');
	} catch (err) {
		console.error('Could not connect to MongoDB:', err.message);
		process.exit(1);
	}

	app.listen(PORT, () => {
		console.log(`Plant Swap Shelf API listening on http://localhost:${PORT}`);
	});
}

start();