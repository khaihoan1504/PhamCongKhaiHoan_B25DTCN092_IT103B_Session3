let bookReturns = +prompt("Hôm nay có bao nhiêu lượt trả sách?");
let count = 0;

if (isNaN(bookReturns) || bookReturns <= 0) {
  alert("Không hợp lệ vui lòng nhập số nguyên dương");
} else {
  for (let i = 1; i <= bookReturns; i++) {
    console.log("Thông tin lượt trả thứ " + i)
    let userName = prompt("Nhập tên người trả");
    let bookName = prompt("Nhập tên sách");
    let borrowedDay = +prompt(
      "Số ngày đã mượn thực tế (người dùng nhập số nguyên từ 1 trở lên)",
    );

    if (isNaN(borrowedDay) || borrowedDay < 1) {
      console.log("Số ngày mượn không hợp lệ vui lòng nhập lại !!!");
    } else {
      if (borrowedDay <= 14) {
        console.log("Trả đúng hạn");
      } else if (borrowedDay >= 15 && borrowedDay <= 21) {
        console.log("Trả muộn nhẹ" + " " + "Phạt nhắc nhở");
        count++;
      } else {
        console.log("Quá hạn nghiêm trọng" + "Cần ghi biên bản phạt");
        count++;
      }
    }
    console.log("Tên người trả: ", userName);
    console.log("Tên sách: ", bookName);
    console.log("Số ngày mượn là: ", borrowedDay);
  }
}
console.log("======= THỐNG KÊ =========");
console.log(`Tổng số lượt trả sách là: ${bookReturns}`);
console.log(`Số lượt trả muộn (≥ 15 ngày) là: ${count}`)

