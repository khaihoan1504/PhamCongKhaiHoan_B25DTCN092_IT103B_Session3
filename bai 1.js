let borrowedTurn = +prompt("Hôm nay có bao nhiêu lượt mượn sách");
let count = 0;
if (isNaN(borrowedTurn) || borrowedTurn <= 0) {
    console.log("Số lần mượn không hợp lệ !!!!")
} else {
  for (let i = 1; i <= borrowedTurn; i++) {
    console.log("Thông tin lượt mượn thứ " + i);
    let userName = prompt("Nhập tên người mượn");
    let bookName = prompt("Tên sách");
    let borrowedDay = +prompt("Số ngày mượn (từ 1 đến 30 ngày)");

    if (borrowedDay > 14) {
      console.log(`Cảnh báo: Thời gian mượn vượt quy định (tối đa 14 ngày)`);
    } else if (borrowedDay <= 14) {
      console.log(`Mượn thành công`);
    }
    count += borrowedDay;
    console.log("Tên người mượn: ", userName);
    console.log("Tên sách: ", bookName);
    console.log("Số ngày mượn: ", borrowedDay);
  }
}
console.log(`----------- Kết Quả--------------`)
console.log(`Tổng số lần mượn trong ngày hôm nay là: ${borrowedTurn} lần`)
console.log(`Tổng số ngày mượn của tất cả mọi người là: ${count} ngày`);
