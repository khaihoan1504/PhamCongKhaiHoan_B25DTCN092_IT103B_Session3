// Loại vòng lặp mà biết truocs dược số lần lặp (for)
// for (Khởi tạo; điều kiện dừng; bước nhảy){
//     Block code để viết logic nghiệp vụ
// }

// Ví dụ: In ra các số từ 1 đến 10
// for(let index =1 ; index <= 10; index++){
//     console.log("Số thứ tự", index);
// }
// B1: index = 1
// B2: Kiểm tra điều kiện
// B2.1: Nếu điều kiên đung => Code sẽ chay vào block và in ra index = 1
// B2.1.1: Sau khi thực hiện xong logic trong block code -> tăng giá lên 1 (vào bước nhảy)
// B2.1.2: Đi kiểm tra điều kiện -> Quay về bước B2
// B2.2: Điều kiện sai => Kết thúc vòng lặp

// tính tổng các số từ 1 đến 20

// let sum = 0;
//  for (let i = 1; i <= 20; i++) {
//    sum = sum + i;
//  }
//  console.log(sum);

// // In ra bảng cửu chương
// for (let i = 1; i <= 10; i++) {
//   console.log("bảng cửu chương số: ", i);

//   for (let j = 1; j <= 10; j++) {
//     console.log(`${i} * ${j} = ${i * j}`);
//   }
// }

// // Vòng lặp không biết trước được số lần lặp ( while, do - while)
// // In ra các số từ 1 đến 10
// let i = 1;
// while (i <= 10) {
//   console.log("i = ", i);

//   i++;
// }

// Xây dựng ứng dụng đoán số
// let number = "";
// while (number !== "123") {
//   number = prompt("Vui lòng nhập số");
// }
// console.log("Số bạn đoán đúng là: ",number)

// Xây dựng ứng dụng kiểm tra số nguyên dương
// Xay dung ung dung kiem tra so nguyen dưong

// //cách 1 while
// let number = "";
// while (number <= 0) {
//   number = +prompt("Nhap số nguyên bat ky:");
// }

// console.log("Số vừa nhập là: ", number);

// // cách 2 (do - while)
// let soDuong = "";
// do {
//   soDuong = prompt("nhập số nguyên dương bất kỳ: ");
// } while (soDuong <= 0);
// console.log("Số: ", soDuong);

/// Vòng lặp do - while

// let number = 1;
// do {
//   console.log("number: ", number);
//   number++;
// } while (number <= 10);

// // Giới hạn cập nhật mật khẩu đăng nhập và app ngân hàng

// let count = 0;
// let password = "";

// do {
//   password = prompt("Vui lòng nhập mật khẩu");

//   if (password !== "123") {
//     count++;
//   }
// } while (count < 3 && password !== "123");

// if (count === 3) {
//   alert("Tài khaorn bị khoá");
// } else {
//   alert("Đãng nhập thành công");
// }
