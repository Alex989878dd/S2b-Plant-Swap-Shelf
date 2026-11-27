<script>
	import { invalidateAll } from "$app/navigation";

	let { data } = $props();

	let name = $state("");
	let species = $state("");
	let lightNeeds = $state("medium");

	// Adds a new plant to the shelf.
	async function addPlant(event) {
		event.preventDefault();

		const res = await fetch("/api/plants", {
			method: "POST",
			headers: { "Content-Type": "application/json" },
			body: JSON.stringify({ name, species, lightNeeds }),
		});

		if (res.ok) {
			name = "";
			species = "";
			lightNeeds = "medium";
			await invalidateAll();
		}
	}

	// Toggles the swapped status.
	async function toggleSwapped(plant) {
		const res = await fetch(`/api/plants/${plant.id}`, {
			method: "PATCH",
			headers: { "Content-Type": "application/json" },
			body: JSON.stringify({ swapped: !plant.swapped }),
		});

		if (res.ok) await invalidateAll();
	}

	// Removes a plant from the shelf.
	async function deletePlant(id) {
		const res = await fetch(`/api/plants/${id}`, {
			method: "DELETE",
		});

		if (res.ok) await invalidateAll();
	}
</script>

<svelte:head>
	<title>Plant Swap Shelf</title>
</svelte:head>

<main>
	<h1>Plant Swap Shelf</h1>
	<a href="/">← Home</a>

	<h2>Available plants</h2>

	<!-- Filter plants by their light requirements. -->
	<nav class="filters">
		<a href="/shelf">All</a>
		<a href="/shelf?light=low">Low</a>
		<a href="/shelf?light=medium">Medium</a>
		<a href="/shelf?light=bright">Bright</a>
	</nav>

	{#each data.plants as plant (plant.id)}
		<div class="plant-card">
			<strong>
				<a href="/shelf/{plant.id}">{plant.name}</a>
			</strong>
			<p>{plant.species}</p>
			<p>Light needs: {plant.lightNeeds}</p>
			<p>Status: {plant.swapped ? "Swapped" : "Available"}</p>

			<button onclick={() => toggleSwapped(plant)}>
				{plant.swapped ? "Mark available" : "Mark swapped"}
			</button>

			<button onclick={() => deletePlant(plant.id)}> Delete </button>
		</div>
	{:else}
		<p>No plants on the shelf yet.</p>
	{/each}

	<h2>Add a plant</h2>

	<form onsubmit={addPlant}>
		<label>
			Name
			<input bind:value={name} required />
		</label>

		<label>
			Species
			<input bind:value={species} required />
		</label>

		<label>
			Light needs
			<select bind:value={lightNeeds}>
				<option value="low">Low</option>
				<option value="medium">Medium</option>
				<option value="bright">Bright</option>
			</select>
		</label>

		<button type="submit">Add plant</button>
	</form>
</main>

<style>
	main {
		max-width: 600px;
		margin: 2rem auto;
		padding: 0 1rem;
		font-family: system-ui, sans-serif;
	}

	.plant-card {
		background: #f2f5f2;
		border-left: 5px solid green;
		padding: 1rem;
		margin: 1rem 0;
	}

	form {
		display: flex;
		flex-direction: column;
		gap: 1rem;
		max-width: 320px;
	}

	label {
		display: flex;
		flex-direction: column;
	}

	button {
		cursor: pointer;
	}

	.filters {
		display: flex;
		gap: 1rem;
		margin-bottom: 1rem;
	}
</style>
