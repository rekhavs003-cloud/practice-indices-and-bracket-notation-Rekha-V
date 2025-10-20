// Task 1: Multi-dimensional array of 9 books/movies
let library = [
    ["Book1", "Book2", "Book3"],   // Shelf 1
    ["Movie1", "Movie2", "Movie3"], // Shelf 2
    ["Book4", "Movie4", "Book5"]    // Shelf 3
];
// Task 2: Access each element using numbers
console.log(library[0][0]);
console.log(library[0][1]);
console.log(library[0][2]);

console.log(library[1][0]);
console.log(library[1][1]);
console.log(library[1][2]);

console.log(library[2][0]);
console.log(library[2][1]);
console.log(library[2][2]);
// Task 3: Using variables for row and item
for (let row = 0; row < library.length; row++) {
    for (let item = 0; item < library[row].length; item++) {
        console.log(library[row][item]);
    }
}
// Task 4: Print all items on the second shelf
for (let i = 0; i < library[1].length; i++) {
    console.log(library[1][i]);
}
