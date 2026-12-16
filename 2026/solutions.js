import {buildTable} from '../script.js';
const puzzles = [
	[
		await frequency((a, b) => b.count - a.count),
		await frequency((a, b) => a.count - b.count),
	],
	[
		(async () => {
			function mod(n, d) {
				return ((n % d) + d) % d;
			}

			let distance = 0;
			let pos = 'r';
			const program = (await (await fetch('input-2.txt')).text()).trim();
			const waypoints = {
				r: 0,
				o: 1,
				y: 2,
				g: 3,
				b: 4,
				v: 5,
			};

			for (const waypoint of program) {
				distance += mod(waypoints[waypoint] - waypoints[pos], 6) || 6;
				pos = waypoint;
			}

			return distance;
		})(),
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
