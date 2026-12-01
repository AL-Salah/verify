const API_URL =
"https://script.google.com/macros/s/AKfycbxL2XCCtRyA7BzZUT_5VI-ZtZVeulqXJ1axsP3jqhXgZFtZDLmZaqFXt6ehRZJ-APMq/exec";

const params = new URLSearchParams(window.location.search);
const code = params.get("code");

const statusBox = document.getElementById("verifyStatus");

if (!code) {

    statusBox.innerHTML = "⚠️ لا يوجد كود تحقق";

} else {

    fetch(`${API_URL}?code=${encodeURIComponent(code)}`)
        .then(response => response.json())
        .then(data => {

            if (!data.found) {
                statusBox.innerHTML = "❌ الكود غير موجود";
                return;
            }

            statusBox.innerHTML = "✅ تم التحقق بنجاح";

            document.getElementById("productName").textContent =
                data.product;

            document.getElementById("codeValue").textContent =
                data.code;

            document.getElementById("modelValue").textContent =
                data.model;

            document.getElementById("countValue").textContent =
                data.verifyCount;

            document.getElementById("statusValue").textContent =
                data.status;

        })
        .catch(error => {

            console.error(error);

            statusBox.innerHTML =
                "⚠️ تعذر الاتصال بخدمة التحقق";
        });
}
