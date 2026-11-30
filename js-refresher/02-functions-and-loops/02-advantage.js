function rollDice(sides, modifier = 0) {
    if (!Number.isInteger(sides) || !Number.isInteger(modifier) || sides < 2 || sides > 100) {
        return "Invalid input";
    }

    const die = Math.floor(Math.random() * sides) + 1
    return die + modifier
}

function rollAttack(modifier = 0, mode = "normal") {
    if (!Number.isInteger(modifier)) {
        return "Invalid input";
    }

    switch (mode) {
        case "normal":
            return rollDice(20) + modifier;
        case "advantage":
            return Math.max(rollDice(20), rollDice(20)) + modifier;
        case "disadvantage":
            return Math.min(rollDice(20), rollDice(20)) + modifier;
        default:
            return "Invalid input";
    }
}

console.log(rollAttack(5));
console.log(rollAttack(5, "normal"));
console.log(rollAttack(1, "advantage"));
console.log(rollAttack(1, "disadvantage"));
console.log(rollAttack(5, "critical"));
console.log(rollAttack(2.5, "normal"));