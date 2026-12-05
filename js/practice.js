// PART A: warm-up page (practice.html). Write your five tasks below the helper.

const results = document.querySelector("#results");

// Helper (provided): writes one line into the page.
function show(text) {
  const li = document.createElement("li");
  li.textContent = text;
  results.appendChild(li);
}

// Task 1: Variables
const myName = "Julia";
const myCity = "Oakville";
let visits = 0;
visits = visits + 1;

show(`Hello, ${myName} from ${myCity}. Visits: ${visits}.`);

// Task 2: Function and if (ticketLabel)
function ticketLabel(age) {
  if (age < 12) {
    return "Child";
  } else if (age < 65) {
    return "Adult";
  } else {
    return "Senior";
  }
}

show("Age 8: " + ticketLabel(8));
show("Age 30: " + ticketLabel(30));
show("Age 70: " + ticketLabel(70));

// Task 3: Array of places
const places = ["Toronto", "Oakville", "Mississauga", "Hamilton", "Windsor"];
show("Number of places: " + places.length);
show("Last place: " + places[places.length - 1]);

for (const place of places) {
  show("Place: " + place);
}

// Task 4: Array of objects
const menu = [
  { title: "Matcha Latte", category: "Drinks", price: 7 },
  { title: "Pistachio Donut", category: "Snacks", price: 5 },
  { title: "Hojicha Latte", category: "Drinks", price: 7 },
  { title: "Earl Grey Crepe Cake", category: "Snacks", price: 6 }
];

for (const item of menu) {
  show(item.title + ": $" + item.price);
}

// Task 5: Function with a loop (totalPrice)
function totalPrice(list) {
  let total = 0;

  for (const item of list) {
    total = total + item.price;
  }
  return total;
}

show("Total price: $" + totalPrice(menu));