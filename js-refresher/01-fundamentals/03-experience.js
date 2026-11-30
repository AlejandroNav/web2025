function calculateLevel(xp) {
    if (!Number.isInteger(xp) || xp < 0) {
        return "Invalid XP";
    }
    const xpPerLevel = 1000;
    const level = Math.floor(xp / xpPerLevel) + 1;
    return Math.min(20, level);
}
console.log(calculateLevel(0));
console.log(calculateLevel(999));
console.log(calculateLevel(1000));
console.log(calculateLevel(3500));
console.log(calculateLevel(19000));
console.log(calculateLevel(50000));
console.log(calculateLevel(-100));
console.log(calculateLevel("3000"));