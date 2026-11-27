import mongoose from 'mongoose';

// Defines the structure of a plant document.
const plantSchema = new mongoose.Schema(
	{
		name: { type: String, required: true },
		species: { type: String, required: true },
		lightNeeds: {
			type: String,
			enum: ['low', 'medium', 'bright'],
			required: true
		},
		swapped: { type: Boolean, default: false }
	},
	{
		// Includes a plain "id" in JSON responses for SvelteKit.
		toJSON: { virtuals: true }
	}
);

// Creates the Plant model using the "plants" collection.
const Plant = mongoose.model('Plant', plantSchema);

export default Plant;
