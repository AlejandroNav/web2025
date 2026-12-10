function rollDice(sides) {
    if (
        !Number.isInteger(sides) ||
        sides < 2 ||
        sides > 100
    ) {
        return "Invalid input";
    }

    return Math.floor(Math.random() * sides) + 1;
}
function calculateDamage(quantity, sides, modifier = 0, isCritical = false, hasResistance = false) {
    if (
        !Number.isInteger(quantity) ||
        !Number.isInteger(sides) ||
        !Number.isInteger(modifier) ||
        typeof isCritical !== "boolean" ||
        typeof hasResistance !== "boolean" ||
        quantity < 1 ||
        quantity > 100 ||
        sides < 2 ||
        sides > 100
    ) {
        return "Invalid input";
    }

    const diceCount = isCritical ? quantity * 2 : quantity;
    let totalDamage = 0;
    for (let i = 0; i < diceCount; i++) {
        totalDamage += rollDice(sides);
    }
    totalDamage += modifier;

    if (hasResistance) {
        totalDamage = Math.floor(totalDamage / 2);
    }

    return Math.max(0, totalDamage);
}

console.log(calculateDamage(2, 6, 3));
console.log(calculateDamage(2, 6, 3, true));
console.log(calculateDamage(2, 6, 3, false, true));
console.log(calculateDamage(2, 6, 3, true, true));
console.log(calculateDamage(1, 6, -10));
console.log(calculateDamage(0, 6));
console.log(calculateDamage(2, 1));
console.log(calculateDamage(2, 6, 2.5));
console.log(calculateDamage(2, 6, 3, "true"));