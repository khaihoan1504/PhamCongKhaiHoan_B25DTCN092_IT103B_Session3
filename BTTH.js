// Xây dựng chức năng đnăg nhập

let password = "";
let count = 0;
let isLoginSuccessfull = false;
do {
  password = prompt("Nhập mật khẩu");

  if (password !== "admin123") {
    count++;
    if (count === 3) {
      alert("Tài khoản đã bị khoá");
    }
  } else {
    alert("Đăng nhập thành công");
    // Gán lại giá trạng thái đăng nhập thành công cho biến isLoginSuccessfull
    isLoginSuccessfull = true;
  }
} while (count < 3 && password !== "admin123");

if (isLoginSuccessfull) {
  let choice;
  let totaBook;
  let totaPrice = 0;
  //Nhập sách vào kho

  do {
    choice = prompt("Vui lòng nhập lựa chọn: ");
    switch (choice) {
      case 1:
        totaBook = +prompt("Nhập số lượng sách")

        // Nhập giá cho từng cuốn sách
        for( let i = 0; i < totaBook; i++){
            let price = prompt(`Nhập giá trị cho từng cuốn sách ${i +1}`);

            if(price <= 0 || isNaN(price)){
                alert(`"Giá tiền cảu sản phảm thứ ${i + 1} không hợp lệ `);
                continue;
            }
            // Tính tổng gia tiền của các cuốn sách
            totaPrice +=price
        }

        alert(`Tổng tiền của lô sách: ${totaPrice}`);
        break;
      case 2:
        for(let i = 0; i <= 3; i++){
            for(let j = 0; j <= 5; j++){
                console.log(`Khu vực ${i+1} - kệ ${j+1}`);

                if( i === 2 && j === 3){
                    console.log("Đang sửa chữa");
                    continue;// Loại bỏ thông báo này khỏi log bên dưới
                }

            }
        }
        break;
      case 3:
        alert("Hẹn gặp lại!");
        break;

      default:
        alert("Nhập sai lựa chọn");
        break;
    }
  } while (choice !== 3);
}
