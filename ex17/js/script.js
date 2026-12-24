const form = document.getElementById("registerForm");
const fullnameInput = document.getElementById("fullname");
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");
const confirmPasswordInput = document.getElementById("confirmPassword");
const formSummary = document.getElementById("formSummary");

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function setFieldState(input, msgEl, isValid, message) {
  input.classList.remove("loi", "ok");
  msgEl.classList.remove("loi", "ok");

  if (isValid) {
    input.classList.add("ok");
    msgEl.classList.add("ok");
    msgEl.textContent = `✓ ${message}`;
  } else {
    input.classList.add("loi");
    msgEl.classList.add("loi");
    msgEl.textContent = `✗ ${message}`;
  }
}

function validateFullname() {
  const msgEl = document.getElementById("fullnameMsg");
  const value = fullnameInput.value.trim();

  if (!value) {
    setFieldState(fullnameInput, msgEl, false, "Họ và tên không được để trống");
    return false;
  }
  if (value.length < 2) {
    setFieldState(fullnameInput, msgEl, false, "Họ và tên phải có ít nhất 2 ký tự");
    return false;
  }
  setFieldState(fullnameInput, msgEl, true, "Hợp lệ");
  return true;
}

function validateEmail() {
  const msgEl = document.getElementById("emailMsg");
  const value = emailInput.value.trim();

  if (!value) {
    setFieldState(emailInput, msgEl, false, "Email không được để trống");
    return false;
  }
  if (!value.includes("@")) {
    setFieldState(emailInput, msgEl, false, "Email không hợp lệ (thiếu ký tự @)");
    return false;
  }
  const domainPart = value.split("@")[1] || "";
  if (!domainPart.includes(".")) {
    setFieldState(emailInput, msgEl, false, "Email không hợp lệ (thiếu tên miền)");
    return false;
  }
  if (!EMAIL_REGEX.test(value)) {
    setFieldState(emailInput, msgEl, false, "Email không đúng định dạng chuẩn");
    return false;
  }
  setFieldState(emailInput, msgEl, true, "Hợp lệ");
  return true;
}

function validatePassword() {
  const msgEl = document.getElementById("passwordMsg");
  const value = passwordInput.value;

  if (!value) {
    setFieldState(passwordInput, msgEl, false, "Mật khẩu không được để trống");
    return false;
  }
  if (value.length < 6) {
    setFieldState(passwordInput, msgEl, false, "Mật khẩu phải có ít nhất 6 ký tự");
    return false;
  }
  setFieldState(passwordInput, msgEl, true, "Hợp lệ");
  return true;
}

function validateConfirmPassword() {
  const msgEl = document.getElementById("confirmPasswordMsg");
  const confirmValue = confirmPasswordInput.value;
  const passwordValue = passwordInput.value;

  if (!confirmValue) {
    setFieldState(confirmPasswordInput, msgEl, false, "Vui lòng xác nhận mật khẩu");
    return false;
  }
  if (confirmValue !== passwordValue) {
    setFieldState(confirmPasswordInput, msgEl, false, "Mật khẩu xác nhận không khớp");
    return false;
  }
  setFieldState(confirmPasswordInput, msgEl, true, "Hợp lệ");
  return true;
}

fullnameInput.addEventListener("input", () => {
  formSummary.textContent = "";
  validateFullname();
});

emailInput.addEventListener("input", () => {
  formSummary.textContent = "";
  validateEmail();
});

passwordInput.addEventListener("input", () => {
  formSummary.textContent = "";
  validatePassword();
  if (confirmPasswordInput.value.length > 0 || confirmPasswordInput.classList.contains("loi") || confirmPasswordInput.classList.contains("ok")) {
    validateConfirmPassword();
  }
});

confirmPasswordInput.addEventListener("input", () => {
  formSummary.textContent = "";
  validateConfirmPassword();
});

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const isFullnameOk = validateFullname();
  const isEmailOk = validateEmail();
  const isPasswordOk = validatePassword();
  const isConfirmOk = validateConfirmPassword();

  if (isFullnameOk && isEmailOk && isPasswordOk && isConfirmOk) {
    formSummary.style.color = "#16a34a";
    formSummary.textContent = "Đăng ký hợp lệ! Dữ liệu sẵn sàng gửi.";
  } else {
    formSummary.style.color = "#dc2626";
    formSummary.textContent = "Vui lòng kiểm tra lại các trường báo lỗi.";
    const firstInvalid = form.querySelector("input.loi");
    if (firstInvalid) firstInvalid.focus();
  }
});
