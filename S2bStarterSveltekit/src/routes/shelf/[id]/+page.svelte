<script>
	let { data } = $props();

	// Gets the plant loaded by the server.
	let plant = $derived(data.plant);
</script>

<svelte:head>
	<title>{plant.name} | Plant Swap Shelf</title>
</svelte:head>

<main>
	<a href="/shelf">← Back to shelf</a>

	<h1>{plant.name}</h1>

	<p><strong>Species:</strong> {plant.species}</p>
	<p><strong>Light needs:</strong> {plant.lightNeeds}</p>
	<p><strong>Status:</strong> {plant.swapped ? 'Swapped' : 'Available'}</p>
</main>

<style>
	main {
		max-width: 600px;
		margin: 2rem auto;
		padding: 0 1rem;
		font-family: system-ui, sans-serif;
	}
</style>