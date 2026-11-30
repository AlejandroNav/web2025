function rollDice(sides, modifier = 0) {
    if (!Number.isInteger(sides) || !Number.isInteger(modifier) || sides < 2 || sides > 100) {
        return "Invalid input";
    }

    const die = Math.floor(Math.random()*sides) +1
    return die + modifier
    // Return result with modifier
}

console.log(rollDice(2));
console.log(rollDice(20, 5));
console.log(rollDice(6, -2));
console.log(rollDice(1));
console.log(rollDice("20"));
console.log(rollDice(20, 2.5));