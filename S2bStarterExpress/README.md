# Plant Swap Shelf — Express API

The Express API handles plant data and connects to MongoDB Atlas using Mongoose.

## Running the server

1. Run `npm install`.
2. Create a `.env` file using `.env.example`.
3. Set `MONGODB_URI` and `PORT`.
4. Run `npm run dev`.

The server runs on http://localhost:3001.

## API routes

| Method | Route | Purpose |
| --- | --- | --- |
| GET | /api/plants | List all plants |
| GET | /api/plants?light=low | Filter plants by light needs |
| GET | /api/plants/:id | Get an individual plant |
| POST | /api/plants | Add a plant |
| PATCH | /api/plants/:id | Update the swapped status |
| DELETE | /api/plants/:id | Delete a plant |

## Main files

- `index.js` — API routes and database connection.
- `models/Plant.js` — plant schema and Mongoose model.
- `lib/plantData.js` — database operations.