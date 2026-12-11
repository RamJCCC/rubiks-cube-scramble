// Ramith Weerasinghe Kulatunga, December 4, 2026

/* Cube Timer: makes a random scramble for a Rubik's cube,
   times the solve and keeps the best and average of the session.
*/

"use strict";

// Elements the script reads or changes
const scrambleElem = document.querySelector("#scramble");
const timeElem = document.querySelector("#time");
const messageElem = document.querySelector("#message");
const goalInput = document.querySelector("#goal");
const countElem = document.querySelector("#count");
const bestElem = document.querySelector("#best");
const averageElem = document.querySelector("#average");
const solvesList = document.querySelector("#solves");
const startStopButton = document.querySelector("#startStop");
const newScrambleButton = document.querySelector("#newScramble");
const clearButton = document.querySelector("#clear");

// The six faces of the cube and the three ways to turn one. (no middle turns like a real scramble algo)
const faces = ["U", "D", "L", "R", "F", "B"];
const turns = ["", "'", "2"];
const scrambleLength = 20;

// Session numbers
let running = false;
let startTime = 0;
let count = 0;
let total = 0;
let best = 0;

// Builds a scramble of 20 moves, never the same face twice in a row
function makeScramble() {
	let scramble = "";
	let lastFace = "";

	for (let i = 0; i < scrambleLength; i++) {
		let face = faces[Math.floor(Math.random() * faces.length)];

		while (face === lastFace) {
			face = faces[Math.floor(Math.random() * faces.length)];
		}

		const turn = turns[Math.floor(Math.random() * turns.length)];
		scramble += face + turn + " ";
		lastFace = face;
	}

	scrambleElem.textContent = scramble.trim();
}
// I didn't add a live timer because async functions are out of scope for this class
function startTimer() {
	running = true;
	startTime = Date.now(); // Get the current time
	timeElem.textContent = "0.00";
	timeElem.style.color = "#ff5800";
	startStopButton.textContent = "Stop";
	messageElem.textContent = "Solving...";
	messageElem.style.color = "";
}

function stopTimer() {
	// Date.now() is in milliseconds, so divide by 1000 for seconds
	const seconds = (Date.now() - startTime) / 1000;

	running = false;
	timeElem.textContent = seconds.toFixed(2);
	timeElem.style.color = "";
	startStopButton.textContent = "Start";

	checkGoal(seconds);

	count++;
	total += seconds;

	if (count === 1 || seconds < best) {
		best = seconds;
	}

	showSession(seconds);
	makeScramble();
}

/* compares the solve to the goal time and to the best time so far.
   It runs before the new solve is added to the session numbers. */
function checkGoal(seconds) {
	const goal = parseFloat(goalInput.value);

	if (isNaN(goal) || goal <= 0) {
		messageElem.textContent = "Enter a goal time above 0 to get a result.";
		messageElem.style.color = "";
	} else if (seconds <= goal && count > 0 && seconds < best) {
		messageElem.textContent = "Under the goal and a new best time.";
		messageElem.style.color = "#4cd787";
	} else if (seconds <= goal) {
		const under = goal - seconds;
		messageElem.textContent = `Under the goal by ${under.toFixed(2)} seconds.`;
		messageElem.style.color = "#4cd787";
	} else {
		const over = seconds - goal;
		messageElem.textContent = `Over the goal by ${over.toFixed(2)} seconds.`;
		messageElem.style.color = "#ff8a65";
	}
}

// Updates the count, best and average, and adds the solve to the list
function showSession(seconds) {
	const average = total / count;

	countElem.textContent = count;
	bestElem.textContent = best.toFixed(2);
	averageElem.textContent = average.toFixed(2);
	solvesList.innerHTML += `<li>${seconds.toFixed(2)}</li>`;
}

function handleStartStopClick() {
	if (running) {
		stopTimer();
	} else {
		startTimer();
	}
}

// Clearing only works while the timer is stopped
function handleClearClick() {
	if (!running) {
		count = 0;
		total = 0;
		best = 0;
		countElem.textContent = "0";
		bestElem.textContent = "none";
		averageElem.textContent = "none";
		solvesList.innerHTML = "";
		timeElem.textContent = "0.00";
		messageElem.textContent = "Session cleared.";
		messageElem.style.color = "";
	}
}

startStopButton.addEventListener("click", handleStartStopClick);
newScrambleButton.addEventListener("click", makeScramble);
clearButton.addEventListener("click", handleClearClick);

// First scramble when the page loads
makeScramble();
