function calculateModifier(score) {
    if (!Number.isInteger(score) || score < 0 || score > 30) {
        return "Invalid Score";
    }
    mod = Math.floor((score - 10) / 2);
    if (score >= 10) {
        return `+${mod}`
    } else {
        return `${mod}`
    }
}

console.log(calculateModifier(7));
console.log(calculateModifier(9));
console.log(calculateModifier(10));
console.log(calculateModifier(14));
console.log(calculateModifier(17));
console.log(calculateModifier(20));
console.log(calculateModifier(30));
console.log(calculateModifier(31));
console.log(calculateModifier("18"));