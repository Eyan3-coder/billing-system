// ==============================
// VOUCHER HANDLING
// ==============================
const voucherInput = document.getElementById("voucherInput");
const errorMsg = document.querySelector(".error");

function checkInput() {
  if (voucherInput.value === "") {
    errorMsg.textContent = "Please enter the voucher code to continue";
    setTimeout(() => {
      errorMsg.textContent = "";
    }, 3000);
  }
}

//Random voucher generation
const length = 6;

const uppercase = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const lowercase = "abcdefghijklmnopqrstuvwxyz";
const number = "0123456789";

const allChars = uppercase + lowercase + number;

function randomvoucher(){
  let password = "";
  password += uppercase[Math.floor(Math.random() * uppercase.length)];
  password += lowercase[Math.floor(Math.random() * lowercase.length)];
  password += number[Math.floor(Math.random() * number.length)];

  while(length > password.length){
    password += allChars[Math.floor(Math.random() * allChars.length)];
  }
  errorMsg.textContent = password;
}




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
    
    const response = await fetch("http://localhost:5000/products", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        phone: normalizedPhone,
        amount: selectedPackage.amount,
      }),
    });

    //const data = await response.json();
    //console.log("Success:", data);
    

    //paymentStatus.textContent = `Processing payment for ${normalizedPhone}...`;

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
