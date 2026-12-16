export async function buildTable(puzzles) {
	const tbody = document.createElement('tbody');
	for (const puzzle of puzzles) {
		const row = document.createElement('tr');
		for (const solution of puzzle) {
			row.append(document.createElement('td').innerText = await solution());
		}
		tbody.append(row);
	}
	return tbody;
}
