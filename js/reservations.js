const form = document.getElementById("resForm");
const fullName = document.getElementById("fullName");
const email = document.getElementById("email");
const guests = document.getElementById("guests");
const resDate = document.getElementById("resDate");

const nameErr = document.getElementById("nameErr");
const emailErr = document.getElementById("emailErr");
const guestsErr = document.getElementById("guestsErr");
const dateErr = document.getElementById("dateErr");
const resOk = document.getElementById("resOk");

function isEmailValid(val) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val);
}

if (form) {
  form.addEventListener("submit", (e) => {
    e.preventDefault();

    nameErr.textContent = "";
    emailErr.textContent = "";
    guestsErr.textContent = "";
    dateErr.textContent = "";
    resOk.style.display = "none";

    let valid = true;

    if (fullName.value.trim().length < 3) {
      nameErr.textContent = "اكتب اسمك (3 حروف على الأقل).";
      valid = false;
    }

    if (!isEmailValid(email.value.trim())) {
      emailErr.textContent = "اكتب بريد إلكتروني صحيح.";
      valid = false;
    }

    if (!guests.value) {
      guestsErr.textContent = "اختار عدد الأفراد.";
      valid = false;
    }

    if (!resDate.value) {
      dateErr.textContent = "اختار تاريخ الحجز.";
      valid = false;
    }

    if (valid) {
      resOk.textContent = `تم استلام حجزك يا ${fullName.value.trim()} ليوم ${resDate.value}.`;
      resOk.style.display = "block";
      form.reset();
    }
  });
}