const language = "JavaScript";

console.log(`Learning ${language} again!`);


function getRatingLabel(rating) {
    if (
        typeof rating !== "number" ||
        !Number.isInteger(rating) ||
        rating < 1 ||
        rating > 10
    ) {
        return "Invalid rating";
    } else if (rating <= 3) {
        return "Bad";
    } else if (rating <= 5) {
        return "Mediocre";
    } else if (rating <= 7) {
        return "Ok";
    } else if (rating <= 9) {
        return "Good";
    } else {
        return "Great";
    }
}

console.log(getRatingLabel(2));
console.log(getRatingLabel(5));
console.log(getRatingLabel(7));
console.log(getRatingLabel(9));
console.log(getRatingLabel(10));
console.log(getRatingLabel(11));
console.log(getRatingLabel("8"));
