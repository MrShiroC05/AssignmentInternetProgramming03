let score = document.getElementById('score');
let coffee = document.getElementById('coffee');

// score
let scores = [78, 92, 45, 67, 88, 54, 39, 81, 95, 72]

let totalText = "<h1>Student Scores</h1>";
let total = 0;
let passCount = 0;

for (let i = 0; i < scores.length; i++) {
    totalText += `<p>Score ${i + 1}: ${scores[i]}</p>`;
    total += scores[i];
    if (scores[i] >= 50) {
        passCount++;
    }
}

totalText += `<p>Total Scores: ${total}</p>
<p>Average Score: ${(total / scores.length).toFixed(2)}</p>
<p>Passing Scores: ${passCount}</p>
<p>Failing Scores: ${scores.length - passCount}</p>`;

score.innerHTML = totalText;

// coffee

let coffeeSales = [120, 85, 150, 95, 200, 60, 175];

let coffeeText = "<h1>Coffee Sales</h1>";
let coffeeTotal = 0;
let coffeeHighest = 0;
let coffeeLowest = 0;
for (let i = 0; i < coffeeSales.length; i++) {
    let result = "";

    if (i === 0) {
        coffeeHighest = coffeeSales[i];
        coffeeLowest = coffeeSales[i];
    }
    else if (coffeeSales[i] > coffeeHighest) {
        coffeeHighest = coffeeSales[i];
    }
    else if (coffeeSales[i] < coffeeLowest) {
        coffeeLowest = coffeeSales[i];
    }

    if (coffeeSales[i] >= 150) {
        result = "Excellent";
    }
    else if (coffeeSales[i] >= 100) {
        result = "Good";
    }
    else {
        result = "Needs Improvement";
    }
    coffeeText += `<p>Day ${i + 1}: ${coffeeSales[i]} cups - ${result}</p>`;
    coffeeTotal += coffeeSales[i];
}

coffeeText += `<p>Total Sales: ${coffeeTotal} cups</p>
<p>Average Sales: ${(coffeeTotal / coffeeSales.length).toFixed(2)} cups</p>
<p>Highest Sales: ${coffeeHighest} cups</p>
<p>Lowest Sales: ${coffeeLowest} cups</p>`;

coffee.innerHTML = coffeeText;