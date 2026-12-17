// switch case

const score = 7;
switch (true) {
    case score >= 8:
        console.log("Excellent");
        break;
    case score < 8 && score >= 5:
        console.log("Good");
        break;
    case score < 5 && score >= 0:
        console.log("Fail");
        break;
    default:
        console.log("Invalid score");
        break;
}