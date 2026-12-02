const params = new URLSearchParams(window.location.search);
const code = params.get("code");

const statusBox = document.getElementById("verifyStatus");

const API_URL = "https://script.google.com/macros/s/AKfycbxL2XCCtRyA7BzZUT_5VI-ZtZVeulqXJ1axsP3jqhXgZFtZDLmZaqFXt6ehRZJ-APMq/exec";

if (!code) {
    statusBox.innerHTML = "⚠️ لا يوجد كود تحقق";
} else {
    fetch(`${API_URL}?code=${encodeURIComponent(code)}`)
        .then(res => res.json())
        .then(product => {

            if (!product.found) {
                statusBox.innerHTML = "❌ الكود غير موجود";
                return;
            }

            statusBox.innerHTML = "✅ تم التحقق بنجاح";

            document.getElementById("productName").textContent = product.product;
            document.getElementById("codeValue").textContent = product.code;
            document.getElementById("modelValue").textContent = product.model;

            document.getElementById("statusValue").textContent =
                product.status === "Active"
                    ? "منتج أصلي"
                    : product.status;

            document.getElementById("countValue").textContent = product.verifyCount;

            document.getElementById("productImage").src = product.image;
        })
        .catch(error => {
            console.error(error);
            statusBox.innerHTML = "⚠️ خطأ في الاتصال بالخادم";
        });
}
