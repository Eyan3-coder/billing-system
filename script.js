// ==============================
// MODAL HANDLING
// ==============================
const modal = document.getElementById("paymentModal");
const closeModal = document.getElementById("closeModal");
const selectedPackageEl = document.getElementById("selectedPackage");
const packages = document.querySelectorAll(".package button");

let selectedPackage = null; // Stores the package user clicked

// Open modal when user clicks "Subscribe"
packages.forEach((btn) => {
  btn.addEventListener("click", (e) => {
    const packageEl = e.target.closest(".package");
    const time = packageEl.querySelector(".time").textContent;
    const showAmount = packageEl.querySelector(".amount-show").textContent;
    const amount = packageEl.querySelector(".amount").textContent;

    // Save package details globally
    selectedPackage = { time, showAmount, amount };

    // Update modal content
    selectedPackageEl.textContent = `Package: ${time} - ${showAmount}`;
    paymentStatus.textContent = "";
    phoneInput.value = "";

    // Show modal
    modal.style.display = "flex";
  });
});

// Close modal when user clicks the close button
closeModal.addEventListener("click", () => {
  modal.style.display = "none";
});

// Close modal if user clicks outside it
window.addEventListener("click", (e) => {
  if (e.target === modal) {
    modal.style.display = "none";
  }
});

// ==============================
// PAYMENT HANDLING
// ==============================
const phoneInput = document.getElementById("phoneInput");
const payButton = document.getElementById("payNowBtn");
const paymentStatus = document.getElementById("paymentStatus");

payButton.addEventListener("click", async () => {
  let customerPhone = phoneInput.value.trim();

  // Validate phone number presence
  if (customerPhone === "") {
    paymentStatus.textContent = "Enter phone number!!!";
    setTimeout(() => (paymentStatus.textContent = ""), 3000);
    return;
  }

  // Normalize phone number to international format (254XXXXXXXXX)
  let normalizedPhone = null;
  if (/^254\d{9}$/.test(customerPhone)) {
    normalizedPhone = customerPhone; // Already correct
  } else if (/^0\d{9}$/.test(customerPhone)) {
    normalizedPhone = "254" + customerPhone.substring(1); // Convert from 07XXXXXXXX
  } else {
    paymentStatus.textContent =
      "Enter valid phone number (e.g., 0712345678 or 254712345678)";
    setTimeout(() => (paymentStatus.textContent = ""), 3000);
    return;
  }

  // Ensure user selected a package
  if (!selectedPackage) {
    paymentStatus.textContent = "Please select a package first!";
    setTimeout(() => (paymentStatus.textContent = ""), 3000);
    return;
  }

  // ==============================
  // SEND DATA TO BACKEND (example)
  // ==============================
  try {
    // Uncomment and update with your real backend API
    
    const response = await fetch("https://4c2176424313.ngrok-free.app/products", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        phone: normalizedPhone,
        amount: selectedPackage.amount,
      }),
    });    

    paymentStatus.textContent = `Processing payment for ${normalizedPhone}...`;

    // Simulate success
    setTimeout(() => {
      paymentStatus.textContent = "Payment request sent successfully!";
    }, 2000);
  } catch (error) {
    console.error("Error:", error);
    paymentStatus.textContent = "Payment failed. Please try again.";
  }

  // Clear status after 3 seconds
  setTimeout(() => (paymentStatus.textContent = ""), 3000);
});
