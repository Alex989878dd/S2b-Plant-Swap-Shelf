# Plant Swap Shelf

Creative Web — S2b Checkpoint

A full-stack application for sharing plants, filtering them
by light needs and managing their swapped status.

## Technology stack

- SvelteKit
- Express
- MongoDB Atlas
- Mongoose

## How to run

### Express

1. Open the S2bStarterExpress folder in a terminal.
2. Run `npm install`.
3. Configure `.env` using `.env.example`.
4. Run `npm run dev`.

Port: 3001.

### SvelteKit

1. Open the S2bStarterSveltekit folder in another terminal.
2. Run `npm install`.
3. Configure `.env` using `.env.example`.
4. Run `npm run dev`.

Port: 5173.

Both servers must be running.

## Follow the flow

### 1. Where is it decided?

Express connects to the PlantAlex database, which is named
in MONGODB_URI in the Express .env file.

The plants collection is determined by the Plant model
in models/Plant.js. Mongoose converts the model name
into the lowercase plural collection name.

### 2. Follow the filter

1. The visitor opens /shelf?light=low.
2. load() in src/routes/shelf/+page.server.js reads
   the light parameter from the URL.
3. fetchPlants() in src/lib/server/plantApi.js sends
   a GET request to Express with the light parameter.
4. The GET /api/plants route in index.js calls
   getAll(light) in lib/plantData.js.
5. Plant.find(filter) queries MongoDB for matching plants.
6. Express returns the results as JSON.
7. The results return to load() and are displayed
   by src/routes/shelf/+page.svelte.

### 3. What is a plant's ID?

MongoDB stores the plant ID as an ObjectId in the _id field.
The toJSON virtuals option in models/Plant.js includes
an additional string id in the Express JSON response.

SvelteKit uses plant.id for card keys, PATCH and DELETE
requests, and links to /shelf/{plant.id}. The individual
page uses params.id to fetch the plant without converting
the ID into a number.