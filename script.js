export async function buildTable(puzzles) {
	const tbody = document.createElement('tbody');
	for (let i = 0; i < puzzles.length; i++) {
		const row = document.createElement('tr');
		row.append(document.createElement('td').innerText = i + 1);
		for (const solution of puzzles[i]) {
			row.append(document.createElement('td').innerText = await solution());
		}
		tbody.append(row);
	}
	return tbody;
}
