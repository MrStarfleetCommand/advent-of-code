import {buildTable} from '../script.js';
const puzzles = [
	[
		await frequency((a, b) => b.count - a.count),
		await frequency((a, b) => a.count - b.count),
	],
];
document.querySelector('table').append(await buildTable(puzzles));

async function frequency(sortAlgorithm) {
	const numbers = (await (await fetch('input-1.txt')).text()).trim().split('\n').map(Number);
	const frq = [];

	function getItemFromList(i) {
		for (const obj of frq) {
			if (obj.val === i) {
				return obj;
			}
		}
		return null;
	}

	for (const i of numbers) {
		if (getItemFromList(i)) {
			getItemFromList(i).count++;
		} else {
			frq.push({val: i, count: 1});
		}
	}

	frq.sort(sortAlgorithm);
	return frq[0].val * frq[1].val * frq[2].val;
}
