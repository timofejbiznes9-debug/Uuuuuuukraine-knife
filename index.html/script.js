document.addEventListener("DOMContentLoaded", function () {
  const quantityInput = document.getElementById("quantity");
  const priceDisplay = document.getElementById("price");
  const form = document.getElementById("orderForm");

  quantityInput.addEventListener("input", () => {
    const qty = parseInt(quantityInput.value) || 1;
    const price = qty >= 2 ? 120 * qty : 130 * qty;
    priceDisplay.textContent = price;
  });

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const name = document.getElementById("name").value;
    const city = document.getElementById("city").value;
    const phone = document.getElementById("phone").value;
    const qty = document.getElementById("quantity").value;

    // === ТУТ ПІДКЛЮЧЕННЯ ДО СЕРВЕРУ ===
    // наприклад, якщо використовуєш сервіс USPACY або будь-який webhook:
    fetch("https://droppp.uspacy.ua/company/v1/incoming_webhooks/run/fWQzk7qqS9NwtZXALj2YUMs8YXE9yXeY", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ 
    name, 
    city, 
    phone, 
    quantity: qty 
  })
})
      .then(() => {
        alert("✅ Дякуємо! Замовлення прийнято!");
        form.reset();
      })
      .catch(() => {
        alert("⚠️ Помилка при відправці. Спробуйте ще раз.");
      });
  });
});
