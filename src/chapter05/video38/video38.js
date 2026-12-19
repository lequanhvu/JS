// phương thức map() tạo ra một mảng mới với các phần tử được biến đổi từ mảng ban đầu. Nó không thay đổi mảng gốc
//  mà trả về một mảng mới.

// Lưu ý: map() sẽ trả về mảng mới cùng với những thay đổi được thực hiện trong function. Nên cần phải tạo một biến mới
// để hứng giá trị trả về của map() nếu muốn sử dụng mảng mới này
const numbers = [1, 2, 3, 4, 5];

// Cú pháp map() với function thông thường
const newNumbers1 = numbers.map(function (value) {
    return value * 2;
});

// Cú pháp map() với arrow function
const newNumbers2 = numbers.map((value) => {
    return value + 2;
});

// cú pháp map() với arrow function rút gọn
const newNumbers3 = numbers.map(value => value * 2);

console.log("Original array: ", numbers);
console.log("New array 1: ", newNumbers1);
console.log("New array 2: ", newNumbers2);
console.log("New array 3: ", newNumbers3);