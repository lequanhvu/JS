// filter() trong array trả về một mảng mới chứa các phần tử thỏa mãn điều kiện trong function.
//  Nó không thay đổi mảng gốc mà trả về một mảng mới.

const numbers = [1, 2, 3, 4, 5];

// Cú pháp filter() với function thông thường
const filteredNumbers1 = numbers.filter(function (value) {
    return value > 2;
});

// Cú pháp filter() với arrow function
const filteredNumbers2 = numbers.filter((value) => {
    return value < 4;
});

// Cú pháp filter() với arrow function rút gọn
const filteredNumbers3 = numbers.filter(value => value % 2 === 0);


console.log("Original array: ", numbers);
console.log("Filtered array 1 (value > 2): ", filteredNumbers1);
console.log("Filtered array 2 (value < 4): ", filteredNumbers2);
console.log("Filtered array 3 (value % 2 === 0): ", filteredNumbers3);