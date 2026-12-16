import {txtToHtml, fetchSourceText} from '/parser.js';

(async () => {
	const heading = document.createElement('h1');
	const parserOutput = document.createElement('div');
	const sourceText = await fetchSourceText();

	heading.append(document.title);
	parserOutput.id = 'parser-output';
	parserOutput.innerHTML = txtToHtml(sourceText, '/advent-of-code');
	document.body.append(heading, parserOutput);
})();

export function buildTable(puzzles) {
	const tbody = document.createElement('tbody');
	for (const puzzle of puzzles) {
		const row = document.createElement('tr');
		for (const solution of puzzle) {
			row.append(document.createElement('td').innerText = solution());
		}
		tbody.append(row);
	}
	return tbody;
}
