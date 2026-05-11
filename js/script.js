// use prompt to collect username
const playerName = prompt('Welcome to Bear Hunter Ninja! Please enter your name to get started:');

// alert
alert(`Hi ${playerName} Let\'s Play!!`);

// use prompt to collect user's choice
const userChoice = prompt('Who are you: Bear, Ninja, or Hunter?');

// hardcode bear
const cpuChoice = 'Bear';

// output
const userMessage = `${playerName}, You picked ${userChoice}!`;
const cpuMessage = `The computer picked ${cpuChoice}!`;

// to webpage
document.getElementById('user-result').innerHTML = userMessage;
document.getElementById('cpu-result').innerHTML = cpuMessage;

// to console
console.log(userMessage);
console.log(cpuMessage);
