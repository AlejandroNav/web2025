function rollDice(sides, modifier = 0) {
    if (!Number.isInteger(sides) || !Number.isInteger(modifier) || sides < 2 || sides > 100) {
        return "Invalid input";
    }

    const die = Math.floor(Math.random() * sides) + 1
    return die + modifier
}

function rollMultipleDice(quantity, sides, modifier = 0) {
    if (
        !Number.isInteger(quantity) ||
        !Number.isInteger(sides) ||
        !Number.isInteger(modifier) ||
        sides < 2 ||
        sides > 100 ||
        quantity < 1 ||
        quantity > 100
    ) {
        return "Invalid input";
    }

    // Declare a variable to accumulate the results
    let total = 0;

    // Roll the dice using a loop
    for (let i = 0; i < quantity; i++) {
        const dieResult = rollDice(sides)
        total = total + dieResult

    }
    return total + modifier  // Return the total plus modifier
}

console.log(rollMultipleDice(4, 2));
console.log(rollMultipleDice(4, 20, 5));
console.log(rollMultipleDice(8, 6));
console.log(rollMultipleDice(0, 6));
console.log(rollMultipleDice(3, 6.5));