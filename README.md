# JavaScript Invoice System

A beginner-friendly Node.js console application that generates a supermarket invoice by collecting customer and item information, calculating totals, applying discounts, and printing a formatted receipt.

## Features

- Enter customer name
- Enter multiple items
- Store items using objects and arrays
- Calculate item totals
- Calculate subtotal
- Apply a 20% discount
- Display the final payable amount

## Technologies Used

- JavaScript
- Node.js
- prompt-sync

## Concepts Practiced

- Variables
- Objects
- Arrays
- Loops
- Functions
- Function Parameters
- Template Literals
- Arithmetic Operations

## Installation

1. Clone this repository.

2. Install the required package:

```bash
npm install prompt-sync
```

## Run the Program

```bash
node invoice.js
```

> Replace `invoice.js` with your actual filename if it is different.

## Sample Output

```
------------------------------------------------------------
                  TONY SUPERMARKET
------------------------------------------------------------

Customer Name: Mukisa Tonny

Item              Qty    Price    Total
--------------------------------------------
Sugar              2      3000     6000
Bread              1      2500     2500

--------------------------------------------
Subtotal:          8500
Discount (20%):    1700
Net Total:         6800
--------------------------------------------
```

## Future Improvements

- Validate user input
- Generate invoice numbers
- Display purchase date
- Save invoices to a file
- Improve console table formatting

## Author

Mukisa Tonny