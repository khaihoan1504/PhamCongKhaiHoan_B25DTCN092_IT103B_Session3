let giaHanThanhCong = 0;
let giaHanKhongThanhCong = 0;
while (true) {
  let request = prompt("Có yêu cầu gia hạn mới không? (có/không)");
  if (request === "không") {
    console.log("kết thúc chương trình");
    break;
  }
  if (request === "có") {
    let userName = prompt("Nhập tên bạn đọc");
    let bookName = prompt("Nhập tên sách");
    let presentDay = +prompt("Số ngày đã mượn hiện tại (số nguyên ≥ 1)");
    let extendDay = +prompt("Số ngày muốn gia hạn thêm (số nguyên ≥ 1)");

    let sum = presentDay + extendDay;
    if (sum > 60) {
      console.log("Không được gia hạn: Tổng thời gian vượt quá 60 ngày tối đa");
      giaHanKhongThanhCong++;
    } else if (presentDay > 45) {
      console.log("Không được gia hạn: Đã mượn quá lâu (>45 ngày)");
      giaHanKhongThanhCong++;
    } else {
      console.log("Gia hạn thành công");
      giaHanThanhCong++;
    }
  } else {
    alert("Hãy nhập có hoặc không !!!!");
  }
}
console.log("====== thống kê ca làm việc =======");
console.log(`Số lần gia hạn thành công là: ${giaHanThanhCong}`);
console.log(`Số lần gia hạn không thành công là: ${giaHanKhongThanhCong}`);
