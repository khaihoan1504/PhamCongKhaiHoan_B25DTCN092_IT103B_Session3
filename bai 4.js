let tongSach = 0;
let tongSachMat = 0;
let hetHang = 0;

while (true) {
  let request = prompt("Tiếp tục kiểm kê sách tiếp theo? (có/không)");
  if (request === "không") {
    console.log("kết thúc và in thống kê");
    break;
  }
  if (request === "có") {
    let bookCode = prompt("nhập mã sách (chuỗi, không được để trống)");
    let bookName = prompt("Nhập tên sách");
    let bookQuantity = +prompt(
      "Số lượng thực tế đang có trong kho (số nguyên ≥ 0)",
    );
    let bookCondition = +prompt("Tình trạng sách nhập 1(Bình thường (có thể cho mượn), 2(Mất (không còn trong kho))):");
    tongSach++;
    switch (bookCondition) {
      case 1:
        if (bookQuantity === 0) {
          console.log("Sách hết (vẫn còn trong hệ thống)");
          hetHang++;
        } else if (bookQuantity >= 10) {
          console.log("Sách tồn kho nhiều");
        } else if (bookQuantity >= 1 && bookQuantity <= 9) {
          console.log("Sách tồn kho bình thường");
        }
        break;
      case 2:
        console.log("Sách mất");
        tongSachMat++;
        break;

      default:
        console.log("vui lòng nhập 1 hoặc 2!!!!");
        break;
    }
  } else {
    alert("Vui lòng nhập có hoặc không");
  }
}
console.log("======= Báo cáo =======");
console.log(`Tổng số sách đã kiểm kê: ${tongSach} cuốn`);
console.log(`Số sách mất: ${tongSachMat} cuốn`);
console.log(`Số sách hết hàng: ${hetHang} cuốn`);
