function rollDice(sides, modifier = 0) {
    if (
        !Number.isInteger(sides) ||
        !Number.isInteger(modifier) ||
        sides < 2 ||
        sides > 100
    ) {
        return "Invalid input";
    }

    const die = Math.floor(Math.random() * sides) + 1;
    return die + modifier;
}

function attack(armorClass, modifier = 0) {
    if (
        !Number.isInteger(armorClass) ||
        !Number.isInteger(modifier) ||
        armorClass < 1 ||
        armorClass > 40
    ) {
        return "Invalid input";
    }

    const naturalRoll = rollDice(20);
    let result = "";
    if (naturalRoll === 20) {
        result= "Critical hit!";
    } else if(naturalRoll === 1) {
        result= "Critical miss"
    }
    else {
        if (naturalRoll+modifier >=armorClass) {
            result= "Hit"
        } else {
            result = "Miss"
        }
    }
console.log(`Natural roll: ${naturalRoll}`);
console.log(`Modifier: ${modifier}`);
console.log(`Attack total: ${naturalRoll + modifier}`);
console.log(`Enemy AC: ${armorClass}`);

return result;
}
console.log(attack(16, 6));