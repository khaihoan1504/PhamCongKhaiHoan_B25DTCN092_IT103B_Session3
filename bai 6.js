let daXuLy = 0;
let nghiemTrong = 0;
let trungBinh = 0;
let nhe = 0;
let caiThien = 0;
let tichCuc = 0;

while (true) {
  let request = prompt(
    "Có khiếu nại/phản hồi mới từ bạn đọc không? (có/không)",
  );
  if (request === "không") {
    alert("kết thúc ca, in báo cáo tổng hợp");
    break;
  }
  if (request === "có") {
    let userName = prompt("Tên bạn đọc (không được để trống)");
    if (userName === null) {
      alert("Tên bạn đọc (không được để trống)");
      break;
    }
    let code = prompt("Mã thẻ bạn đọc (nếu có, có thể để trống)");
    let choice = +prompt(
      `Loại phản hồi (nhập số): 
        1. Phàn nàn / Khiếu nại 
        2. Đề xuất cải thiện 
        3. Phản hồi tích cực / Khen ngợi`,
    );
    let level = +prompt(`
        Mức độ nghiêm trọng (chỉ áp dụng khi loại = 1, nhập số):
                1. Nhẹ (có thể xử lý nhanh) 
                2. Trung bình 
                3. Nghiêm trọng (cần báo cáo lãnh đạo)`);
    if (isNaN(level) || level === null) {
      alert("vui lòng nhập số không được để trống!!!");
      break;
    }
    let content = prompt("Nội dung ngắn gọn");
    switch (choice) {
      case 1:
        if (level === 3) {
          console.log("→ Chuyển ngay lãnh đạo - Khiếu nại nghiêm trọng");
          nghiemTrong++;
        } else if (level === 2) {
          console.log("→ Ghi nhận, sẽ xử lý trong ngày - Khiếu nại trung bình");
          trungBinh++;
        } else if (level === 1) {
          console.log("→ Xử lý ngay tại quầy - Khiếu nại nhẹ");
          nhe++;
        }
        break;
      case 2:
        console.log("→ Cảm ơn! Đề xuất đã được ghi nhận");
        caiThien++;
        break;
      case 3:
        console.log("→ Cảm ơn bạn đã phản hồi tích cực!");
        tichCuc++;
        break;

      default:
        alert("Vui lòng chọn 1, 2, 3 !!!!!");
        break;
    }
    daXuLy++;
    console.log(`Đã xử lý xong phản hồi của: ${userName}`);
  }
}

console.log("=========== Báo Cáo ========");
console.log(`Tổng số phản hồi/khiếu nại đã xử lý: ${daXuLy}`);
console.log(`Số khiếu nại nghiêm trọng (mức 3): ${nghiemTrong}`);
console.log(`Số khiếu nại trung bình (mức 2): ${trungBinh}`);
console.log(`Số khiếu nại nhẹ (mức 1): ${nhe}`);
console.log(`Số đề xuất cải thiện: ${caiThien}`);
console.log(`Số phản hồi tích cực: ${tichCuc}`);
