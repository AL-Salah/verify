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
                data.product || "-";

            document.getElementById("codeValue").textContent =
                data.code || "-";

            document.getElementById("modelValue").textContent =
                data.model || "-";

            document.getElementById("countValue").textContent =
                data.verifyCount || "0";

            document.getElementById("statusValue").textContent =
                data.status === "Active"
                ? "منتج أصلي"
                : data.status;

            if (data.image) {

                let imageUrl = data.image;

                if (imageUrl.includes("drive.google.com/file/d/")) {

                    const fileId =
                        imageUrl.split("/d/")[1].split("/")[0];

                    imageUrl =
                        `https://drive.google.com/uc?export=view&id=${fileId}`;
                }

                document.getElementById("productImage").src =
                    imageUrl;
            }

        })
        .catch(error => {

            console.error(error);

            statusBox.innerHTML =
                "⚠️ تعذر الاتصال بخدمة التحقق";
        });

}
