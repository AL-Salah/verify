const params = new URLSearchParams(window.location.search);
const code = params.get("code");

const statusBox = document.getElementById("verifyStatus");

fetch("products.json")
  .then(res => res.json())
  .then(products => {

    if (!code) {
      statusBox.innerHTML = "⚠️ لا يوجد كود تحقق";
      return;
    }

    const product = products[code];

    if (!product) {
      statusBox.innerHTML = "❌ الكود غير موجود";
      return;
    }

    statusBox.innerHTML = "✅ تم التحقق بنجاح";

    document.getElementById("productName").textContent =
      product.product;

    document.getElementById("codeValue").textContent =
      code;

    document.getElementById("modelValue").textContent =
      product.model;

    document.getElementById("statusValue").textContent =
      product.status === "Active"
        ? "منتج أصلي"
        : product.status;

    document.getElementById("countValue").textContent =
      product.verifyCount;

    document.getElementById("productImage").src =
      product.image;
  })
  .catch(() => {
    statusBox.innerHTML = "⚠️ خطأ في تحميل البيانات";
  });
