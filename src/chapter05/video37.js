console.log("Video 37");

// khai báo mảng, mảng có thể chứa nhiều kiểu dữ liệu khác nhau
const names = ["Alice", "Bob", "Charlie", true, 123, null];
console.log("Start: ", names);

// thay đổi giá trị của phần tử thứ 4 trong mảng
names[3] = "David"; 
console.log("Changed: ", names);

names.push("Eve"); // thêm phần tử vào cuối mảng
console.log("Add last: ", names);

names.unshift("Zara"); // thêm phần tử vào đầu mảng
console.log("Add first: ", names);

names.pop(); // xóa phần tử cuối cùng trong mảng
console.log("Remove last: ", names);

names.shift(); // xóa phần tử đầu tiên trong mảng
console.log("Remove first: ", names);

// CÚ PHÁP DUYỆT MẢNG
// 1. for loop
console.log("For loop:");
for (let i = 0; i < names.length; i++) {
    console.log("Index: ", i, "Value: ", names[i]);
}
// 2. for-each
console.log("For-each:");
names.forEach(function (name, value) {
    console.log("Value: ", value, "Name: ", name);
})
//3. for-each with arrow function
console.log("For-each with arrow function:");
names.forEach((name, value) => {
    console.log("Value: ", value, "Name: ", name);
})