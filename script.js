function buildTable(puzzles) {
	const tbody = document.createElement('tbody');
	for (let i = 0; i < puzzles.length; i++) {
		const row = document.createElement('tr');
		const cell = document.createElement('td');
		row.append(cell);
		cell.innerText = i + 1;
		for (const solution of puzzles[i]) {
			const cell = document.createElement('td');
			row.append(cell);
			cell.innerText = solution;
		}
		tbody.append(row);
	}
	return tbody;
}

async function getInput(i) {
	return (await (await fetch(`input-${i}.txt`)).text()).trim();
}

export {buildTable, getInput};
