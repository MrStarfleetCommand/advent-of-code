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
