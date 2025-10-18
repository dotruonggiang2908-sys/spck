// login.js – xử lý logic đăng nhập / đăng ký

const title = document.getElementById("auth-title");
const switchText = document.getElementById("switch-text");
const authBtn = document.getElementById("auth-btn");

let isLogin = !window.location.search.includes("mode=signup");

// Hàm cập nhật giao diện
function updateMode() {
  title.textContent = isLogin ? "Đăng nhập" : "Đăng ký";
  switchText.innerHTML = isLogin
    ? 'Chưa có tài khoản? <span id="switch-link">Đăng ký</span>'
    : 'Đã có tài khoản? <span id="switch-link">Đăng nhập</span>';

  document.getElementById("switch-link").onclick = () => {
    isLogin = !isLogin;
    clearInputs(); // mỗi lần chuyển chế độ cũng xóa dữ liệu cũ
    updateMode();
  };
}

// Hàm xóa toàn bộ dữ liệu trong ô input
function clearInputs() {
  document.getElementById("username").value = "";
  document.getElementById("password").value = "";
}

updateMode();

// Xử lý khi nhấn nút "Xác nhận"
authBtn.onclick = () => {
  const username = document.getElementById("username").value.trim();
  const password = document.getElementById("password").value.trim();

  if (!username || !password) {
    alert("Vui lòng nhập đủ thông tin!");
    return;
  }

  let users = JSON.parse(localStorage.getItem("users") || "{}");

  if (isLogin) {
    // Đăng nhập
    if (!users[username] || users[username] !== password) {
      alert("Sai tên đăng nhập hoặc mật khẩu!");
      return;
    }
    localStorage.setItem("currentUser", username);
    window.location.href = "./giaodien.html";
  } else {
    // Đăng ký
    if (users[username]) {
      alert("Tài khoản đã tồn tại!");
      return;
    }
    users[username] = password;
    localStorage.setItem("users", JSON.stringify(users));
    alert("Đăng ký thành công! Hãy đăng nhập lại.");
    isLogin = true;
    clearInputs(); // 🧹 Xóa dữ liệu sau khi đăng ký thành công
    updateMode(); // 🔄 Chuyển về chế độ đăng nhập
  }
};
