let yeuCauDaXuLy = 0;
let thanhCong = 0;
let tuChoi = 0;
let chpXetDuyet = 0;

while (true) {
  let request = prompt("Có yêu cầu đặt mượn trước mới không? (có/không)");
  if (request === "không") {
    console.log("kết thúc ca, in báo cáo tổng hợp");
    break;
  }
  if (request === "có") {
    let userName = prompt("Nhập tên bạn đọc");
    let bookCode = prompt(" mã sách đặt trước");
    let bookName = prompt("Nhập tên sách");
    let day = +prompt("Số ngày sự kiến chờ");

    let prioritize = +prompt(
      "nhập số (1:  Sinh viên bình thường ; 2:  Giảng viên/Nghiên cứu sinh ; 3: Nhân viên thư viện/ đặc cách",
    );

    if (day > 45) {
      console.log("Từ chối: Thời gian chờ quá lâu (>45 ngày)");
      tuChoi++;
      yeuCauDaXuLy++;
    } else if (prioritize === 3) {
      console.log("Đặt trước thành công - Ưu tiên đặc cách cao nhất");
      thanhCong++;
      yeuCauDaXuLy++;
    } else if (prioritize === 2 && day <= 30) {
      console.log("Đặt trước thành công - Ưu tiên giảng viên/nghiên cứu");
      thanhCong++;
      yeuCauDaXuLy++;
    } else if (prioritize === 1 && day <= 21) {
      console.log("Đặt trước thành công");
      thanhCong++;
      yeuCauDaXuLy++;
    } else {
      console.log("Đặt trước tạm thời - Chờ xét duyệt thêm");
      chpXetDuyet++;
    }
  } else {
    console.log("Vui lòng nhập có hoặc không!!!!!");
  }
}

console.log(`========= Báo cáo =======`);
console.log(`Tổng số yêu cầu đã xử lý: ${yeuCauDaXuLy}`);
console.log(`Số yêu cầu được đặt trước thành công: ${thanhCong}`);
console.log(`Số yêu cầu bị từ chối: ${tuChoi}`);
console.log(`Số yêu cầu chờ xét duyệt: ${chpXetDuyet}`);
