function welcomeUser() {
  document.getElementById("welcome").textContent =
    "أهلاً وسهلاً بك في صفحتنا التعليمية! نتمنى لك قراءة ممتعة.";
}

function changeBackground() {
  if (document.body.style.backgroundColor === "rgb(255, 243, 205)") {
    document.body.style.backgroundColor = "#f0f4f8";
  } else {
    document.body.style.backgroundColor = "#fff3cd";
  }
}
