let purchaseCount = 0;
let totalTicketsSold = 0;
let vipTicketsSold = 0;
let grandTotal = 0;

function startPurchasing() {
  let keepGoing = "YES";

  while (keepGoing === "YES") {
    addPurchase();
    keepGoing = prompt("Do you want to make another purchase? (yes/no)")
      .trim()
      .toUpperCase();

    // If user inputs "no"
    if (keepGoing === null) break;

    while (keepGoing !== "YES" && keepGoing !== "NO") {
      alert("Please enter YES or NO.");
      keepGoing = prompt("Do you want to make another purchase? (yes/no)")
        .trim()
        .toUpperCase();
      if (keepGoing === null) break;
    }
  }

  showSummary();
}

function addPurchase() {
  // Ticket Type
  let type = prompt("Enter ticket type (REG, STU, VIP):");
  if (type === null) return;
  type = type.trim().toUpperCase();

  // Validation loop for ticket type
  while (type !== "REG" && type !== "STU" && type !== "VIP") {
    alert("Invalid ticket type. Must be REG, STU, or VIP.");
    type = prompt("Enter ticket type (REG, STU, VIP):");
    if (type === null) return;
    type = type.trim().toUpperCase();
  }

  // Quantity
  let qty = prompt("Enter quantity (whole number >= 1):");
  if (qty === null) return;

  // Validation loop for quantity
  while (true) {
    if (
      qty === "" ||
      isNaN(qty) ||
      qty <= 0 ||
      !Number.isInteger(Number(qty))
    ) {
      alert("Quantity must be a whole number >= 1.");
      qty = prompt("Enter quantity (whole number >= 1):");
      if (qty === null) return;
    } else {
      break;
    }
  }

  qty = Number(qty);

  // Promo Code
  let promo = prompt("Enter promo code (optional):");
  if (promo === null) promo = "";
  promo = promo.trim().toUpperCase();

  // Price
  let price = 0;
  if (type === "REG") price = 12.5;
  if (type === "STU") price = 9.0;
  if (type === "VIP") price = 25.0;

  let subtotal = price * qty;

  // Discount
  if (qty >= 5) {
    subtotal *= 0.9;
  }

  // VIP service fee
  if (type === "VIP" && qty >= 2) {
    subtotal += 5.0;
  }

  // Promo code
  if (promo === "SAVE5") {
    subtotal -= 5.0;
    if (subtotal < 0) subtotal = 0;
  }

  // Tax
  let total = subtotal * 1.13;
  total = total.toFixed(2);

  // Totals
  purchaseCount++;
  totalTicketsSold += qty;
  if (type === "VIP") vipTicketsSold += qty;
  grandTotal += Number(total);

  // Reciept
  let baseSubtotal = price * qty;
  let bulkDiscount = qty >= 5 ? baseSubtotal * 0.1 : 0;
  let vipFee = type === "VIP" && qty >= 2 ? 5.0 : 0;
  let promoAmount = promo === "SAVE5" ? 5.0 : 0;

  let subtotalAfterDiscounts =
    baseSubtotal - bulkDiscount + vipFee - promoAmount;
  if (subtotalAfterDiscounts < 0) subtotalAfterDiscounts = 0;

  let taxAmount = subtotalAfterDiscounts * 0.13;

  document.getElementById("receipt").innerHTML += `
    <table class="receiptTable">
        <tr><th colspan="2">Receipt #${purchaseCount}</th></tr>

        <tr>
            <td>${type} Ticket${qty > 1 ? "s" : ""}</td>
            <td>${qty} x $${price.toFixed(2)}</td>
        </tr>

        <tr><td>Sub Total</td>
            <td>$${baseSubtotal.toFixed(2)}</td></tr>

        <tr><td>Discount</td>
            <td>-$${bulkDiscount.toFixed(2)}</td></tr>

        <tr><td>Promo</td>
            <td>-$${promoAmount.toFixed(2)}</td></tr>

        <tr><td>VIP Fee</td>
            <td>$${vipFee.toFixed(2)}</td></tr>

        <tr><td>Sub total after Discount / Promos</td>
            <td>$${subtotalAfterDiscounts.toFixed(2)}</td></tr>

        <tr><td>Taxes</td>
            <td>$${taxAmount.toFixed(2)}</td></tr>

        <tr><th>Total</th>
            <th>$${total}</th></tr>
    </table>
`;
}

function showSummary() {
  document.getElementById("summary").innerHTML = `
        <table>
            <tr><th colspan="2">Final Summary</th></tr>
            <tr><td>Total Purchases</td><td>${purchaseCount}</td></tr>
            <tr><td>Total Tickets Sold</td><td>${totalTicketsSold}</td></tr>
            <tr><td>VIP Tickets Sold</td><td>${vipTicketsSold}</td></tr>
            <tr><td>Grand Total</td><td>$${grandTotal.toFixed(2)}</td></tr>
        </table>
    `;
}
