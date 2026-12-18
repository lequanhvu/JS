
function calculateAverage(a, b, c) {
    return (a + b + c) / 3;
}

function evaluate(number) {
    switch (true) {
        case number >= 9:
            return "excellent";
        case number >= 8 && number < 9:
            return "good";
        case number >= 5 && number < 8:
            return "average";
        case number > 0 && number < 5:
            return "poor";
        default:
            return "invalid";
    }
}

const math = 9, literature = 8, english = 7;

console.log(`Average score: ${calculateAverage(math, literature, english)}
Ranking: ${evaluate(calculateAverage(math, literature, english))}`);


