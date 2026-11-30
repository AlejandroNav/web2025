
function calculatePrice(price, discount, isMember) {

    if (
        !Number.isFinite(price) ||
        !Number.isFinite(discount) ||
        typeof isMember !== "boolean"
    ) {
        return "Invalid input";
    }
    if (price >= 0 && discount >= 0 && discount <= 100){
        let res = price - price * discount / 100
        if (isMember) {
            res *= 0.9
        }
        return Math.round(res * 100) / 100;
    }
    else {
        return "Invalid input"
    }
}

console.log(calculatePrice(100, 20, false));
console.log(calculatePrice(100, 20, true));
console.log(calculatePrice(250, 15, true));
console.log(calculatePrice(500, 0, false));
console.log(calculatePrice(-100, 20, true));
console.log(calculatePrice(100, 120, false));
console.log(calculatePrice("100", 20, true));
