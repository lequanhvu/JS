
// ARROW FUNCTION

// cú pháp định nghĩa function tự động chạy khi bắt đầu trương trình mà không cần gọi tên function
(function greeting() {
    console.log("Hello Video 31");
})();

// cú pháp định nghĩa function mà không cần tên function và keyword function
(a, b) => { return a + b; } // arrow function

// arrow function có thể viết gọn hơn nữa
(a, b) => a + b; // arrow function

// -> Nhược điểm là ko thể sử dụng được

// định nghĩa funcion ngay khi khai báo biến
const sum = (a, b) => a + b; // arrow function

console.log(sum(sum(1, 2), sum(3, 4)));

