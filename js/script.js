const API_URL =
"https://script.google.com/macros/s/AKfycbxL2XCCtRyA7BzZUT_5VI-ZtZVeulqXJ1axsP3jqhXgZFtZDLmZaqFXt6ehRZJ-APMq/exec";

const params = new URLSearchParams(window.location.search);
const code = params.get("code");

const statusBox = document.getElementById("verifyStatus");

if (!code) {
    statusBox.innerHTML = "⚠️ لا يوجد كود تحقق";
} else {
    statusBox.innerHTML = "⚠️ تم إيقاف الربط مؤقتاً";
}
