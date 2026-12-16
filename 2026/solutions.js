import {buildTable, getInput} from '../script.js';
import {mod} from '/helpers.js';
const input1 = await getInput(1);
const input2 = await getInput(2);
const puzzles = [
	[
		frequency((a, b) => b.count - a.count),
		frequency((a, b) => a.count - b.count),
	],
	[
		(() => {
			let distance = 0;
			let pos = 'r';
			const waypoints = {
				r: 0,
				o: 1,
				y: 2,
				g: 3,
				b: 4,
				v: 5,
			};

			for (const waypoint of input2) {
				distance += mod(waypoints[waypoint] - waypoints[pos], 6) || 6;
				pos = waypoint;
			}

			return distance;
		})(),
	],
];

function frequency(sortAlgorithm) {
	const numbers = input1.split('\n').map(Number);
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

document.querySelector('table').append(buildTable(puzzles));
