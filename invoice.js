const prompt = require("prompt-sync")();

// Create invoice object
const invoice = {
  customerName: "",
  items: []
};

// Get customer name
invoice.customerName = prompt("Enter customer name: ");

// Get number of items
let itemCount = parseInt(prompt("Enter number of items: "));

// Loop to collect items
for (let i = 0; i < itemCount; i++) {
  console.log(`\nItem ${i + 1}:`);

  let name = prompt("Enter item name: ");
  let quantity = parseInt(prompt("Enter quantity: "));
  let price = parseFloat(prompt("Enter price: "));

  let item = {
    name: name,
    quantity: quantity,
    price: price
  };

  invoice.items.push(item);
}

// Function to print invoice
function printInvoice(invoice) {
  let total = 0;

  console.log("\n--------------------------------------------");
  console.log("     CAPITAL SHOPPERS SUPERMARKET INVOICE");
  console.log("--------------------------------------------");
  console.log("Customer Name:", invoice.customerName);
  console.log("--------------------------------------------");
  console.log("Item\t\tQty\tPrice\tTotal");
  console.log("--------------------------------------------");

  for (let i = 0; i < invoice.items.length; i++) {
    let item = invoice.items[i];
    let itemTotal = item.quantity * item.price;

    console.log(
      `${item.name}\t\t${item.quantity}\t${item.price.toFixed(2)}\t${itemTotal.toFixed(2)}`
    );

    total += itemTotal;
  }

  let discount = total * 0.1;
  let netTotal = total - discount;

  console.log("--------------------------------------------");
  console.log("Subtotal:\t\t\t", total.toFixed(2));
  console.log("Discount (10%):\t\t\t", discount.toFixed(2));
  console.log("Net Total:\t\t\t", netTotal.toFixed(2));
  console.log("--------------------------------------------");
}

// Call function
printInvoice(invoice);