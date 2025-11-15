

// Ask the user for their name
let username = prompt("Enter your name");

// Initialize variables
let entryCount = 0;
let total = 0;
let weeklyGas = 0;

function calcGasAvg() {

    total = 0;
    entryCount = 0;

    // Ask for first gas total
    weeklyGas = parseFloat(prompt("Enter your first weekly gas total. Enter -1 when you are done."));

    // Loop until user enters -1
    while (weeklyGas !== -1) {

        total += weeklyGas;   // Add to the running total
        entryCount++;         // Count the valid entry

        // Ask for next weekly gas amount
        weeklyGas = parseFloat(prompt("Enter your next weekly gas total. Enter -1 when you are done."));
    }

    // Calculate average if entries exist
    let averageGas = 0;

    if (entryCount > 0) {
        averageGas = total / entryCount;
    }

    return averageGas;
}

// Call the function to get the average
let gas = calcGasAvg();

// Display the average weekly gas bill
confirm(username + "'s average weekly gas bill is $" + gas.toFixed(2));

// Display how many totals the user entered
if (entryCount === 0) {
    confirm("No gas totals were entered.");
} else if (entryCount === 1) {
    confirm("You entered 1 gas total.");
} else {
    confirm("You entered " + entryCount + " gas totals.");
}