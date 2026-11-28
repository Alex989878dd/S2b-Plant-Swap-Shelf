# Plant Swap Shelf — SvelteKit

The SvelteKit application provides the user interface and communicates with the Express API.

## Running the application

1. Run `npm install`.
2. Create a `.env` file using `.env.example`.
3. Set `PLANT_API_URL` to `http://localhost:3001`.
4. Run `npm run dev`.

The application runs on http://localhost:5173.

## Main features

- View and add plants.
- Mark plants as swapped or available.
- Delete plants.
- Filter plants by light needs.
- View individual plant details.

The Express API must be running in a separate terminal.