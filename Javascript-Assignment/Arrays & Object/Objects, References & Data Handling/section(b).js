// ===== Section 8 (Additional): Nested Objects, Arrays of Objects & Complex Structures =====

// ################ a. Nested Objects ################

// ---- a.P1 ----
console.log("--- a.P1 ---");
var book = { title: "Wings of Fire", publisher: { name: "Universities Press", year: 1999 } };
console.log(book.publisher.name); // Universities Press

// ---- a.P2 ----
console.log("--- a.P2 ---");
var order = {
  orderId: 101,
  customer: { name: "Kabir", address: { city: "Pune", pincode: 411001 } }
};
order.customer.address.city = "Hyderabad";
order.customer.address.landmark = "Near Charminar";
console.log(JSON.stringify(order, null, 2));

// ---- a.P3 ----
console.log("--- a.P3 ---");
var hotel = {
  name: "Sea View",
  location: { city: "Goa", pincode: 403001, state: "Goa" }
};
delete hotel.location.pincode;
console.log(hotel); // pincode removed

// ---- a.Q4 ----
console.log("--- a.Q4 ---");
var movie = { title: "Inception", details: { director: "Nolan", year: 2010 } };
movie.details.year = 2010;
movie.details.rating = 8.8;
console.log(movie.details); // { director: 'Nolan', year: 2010, rating: 8.8 }

// ---- a.Q5 ----
console.log("--- a.Q5 ---");
var product = { id: 501, info: { brand: "Sony", price: 45000 } };
delete product.info.price;
console.log(product.info.brand); // Sony
console.log(product.info.price); // undefined

// ################ b. Arrays of Objects ################

// ---- b.P1 ----
console.log("--- b.P1 ---");
var bookList = [
  { title: "Atomic Habits", price: 400 },
  { title: "Deep Work", price: 350 },
  { title: "Ikigai", price: 300 },
  { title: "Zero to One", price: 450 }
];
console.log(bookList[2].title); // Ikigai

// ---- b.P2 ----
console.log("--- b.P2 ---");
var products = [
  { name: "Laptop", price: 50000 },
  { name: "Mobile", price: 20000 },
  { name: "Tablet", price: 15000 }
];
products.push({ name: "Smartwatch", price: 8000 });
products[0].price = 55000;
console.log(products);

// ---- b.P3 ----
console.log("--- b.P3 ---");
var movies = [
  { title: "Interstellar", rating: 8.6 },
  { title: "Inception", rating: 8.8 },
  { title: "Tenet", rating: 7.5 },
  { title: "Dunkirk", rating: 7.8 },
  { title: "Gravity", rating: 8.7 }
];
var topMovies = movies.filter(function (m) { return m.rating >= 8; });
topMovies.sort(function (a, b) { return b.rating - a.rating; });
console.log(topMovies); // Inception 8.8, Gravity 8.7, Interstellar 8.6

// ---- b.P4 ----
console.log("--- b.P4 ---");
var cars = [
  { brand: "Hyundai", price: 900000 },
  { brand: "Tata", price: 750000 },
  { brand: "Honda", price: 1100000 },
  { brand: "Maruti", price: 650000 }
];
cars.sort(function (a, b) { return a.price - b.price; });
console.log(cars); // Maruti, Tata, Hyundai, Honda

// ---- b.P5 ----
console.log("--- b.P5 ---");
var courses = [
  { name: "HTML", fees: 3000 },
  { name: "CSS", fees: 2500 },
  { name: "JavaScript", fees: 5000 },
  { name: "React", fees: 7000 }
];
var totalFees = 0;
for (var i = 0; i < courses.length; i++) {
  totalFees += courses[i].fees;
}
console.log("Total:", totalFees);                    // 17500
console.log("Average:", totalFees / courses.length); // 4375

// ---- b.Q6 ----
console.log("--- b.Q6 ---");
var books = [
  { title: "Atomic Habits", price: 400 },
  { title: "Deep Work", price: 350 }
];
books.push({ title: "Ikigai", price: 300 });
books[0].price = 450;
console.log(books[2].title); // Ikigai
console.log(books[0].price); // 450

// ---- b.Q7 ----
console.log("--- b.Q7 ---");
var orders = [
  { id: 1, amount: 1500 },
  { id: 2, amount: 2200 },
  { id: 3, amount: 1800 }
];
var result = [];
for (var j = 0; j < orders.length; j++) {
  if (orders[j].amount > 1600) {
    result.push(orders[j]);
  }
}
console.log(result.length); // 2

// ################ c. Objects Inside Objects and Arrays ################

// ---- c.P1 ----
console.log("--- c.P1 ---");
var library = {
  name: "City Library",
  books: [
    { title: "Wings of Fire", author: "A. P. J. Abdul Kalam" },
    { title: "The Alchemist", author: "Paulo Coelho" }
  ]
};
console.log(library.books[1].author); // Paulo Coelho

// ---- c.P2 ----
console.log("--- c.P2 ---");
var store = {
  name: "Tech World",
  customers: [
    { name: "Ravi", city: "Delhi" },
    { name: "Sneha", city: "Jaipur" },
    { name: "Harsh", city: "Mumbai" }
  ]
};
console.log(store.customers[1].city); // Jaipur

// ---- c.P3 ----
console.log("--- c.P3 ---");
var shop = {
  shopName: "Gadget Hub",
  items: [
    { name: "Mouse", price: 800 },
    { name: "Keyboard", price: 1500 },
    { name: "Monitor", price: 12000 }
  ]
};
shop.items[1].price = 1800;
console.log(shop.items);

// ---- c.Q4 ----
console.log("--- c.Q4 ---");
var college = {
  name: "Code Institute",
  batches: [
    { id: "A1", strength: 30 },
    { id: "B1", strength: 25 }
  ]
};
college.batches[1].strength = 28;
console.log(college.batches[1].id);       // B1
console.log(college.batches[1].strength); // 28

// ---- c.Q5 ----
console.log("--- c.Q5 ---");
var platform = {
  name: "LearnHub",
  courses: [
    { title: "Python", duration: 40 },
    { title: "Java", duration: 50 },
    { title: "C++", duration: 45 }
  ]
};
var total = 0;
for (var k = 0; k < platform.courses.length; k++) {
  total += platform.courses[k].duration;
}
console.log(total); // 135

// ################ Extra Mixed Questions ################

// ---- Extra 6 ----
console.log("--- Extra 6 ---");
var gadgets = [
  { name: "Headphones", price: 2500 },
  { name: "Smartwatch", price: 8000 },
  { name: "Speaker", price: 3500 },
  { name: "Camera", price: 22000 },
  { name: "Powerbank", price: 1500 }
];
var cheap = gadgets.filter(function (p) { return p.price < 20000; });
cheap.sort(function (a, b) { return a.price - b.price; });
console.log(cheap); // Powerbank, Headphones, Speaker, Smartwatch

// ---- Extra 7 ----
console.log("--- Extra 7 ---");
var films = [
  { title: "Avatar", rating: 7.8 },
  { title: "Endgame", rating: 8.4 },
  { title: "Joker", rating: 8.4 },
  { title: "Tenet", rating: 7.4 },
  { title: "Dune", rating: 8.0 }
];
films.sort(function (a, b) { return b.rating - a.rating; });
console.log(films);
var titles = films
  .filter(function (f) { return f.rating >= 8; })
  .map(function (f) { return f.title; });
console.log(titles); // [ 'Endgame', 'Joker', 'Dune' ]