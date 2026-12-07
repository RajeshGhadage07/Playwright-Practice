//Array
const Fruit = ["Apple", "Banana", "Cherry", "Date", "Elderberry"];

//Accessing elements
console.log(Fruit[0]); // Apple
console.log(Fruit[2]); // Cherry

//Changing Values
Fruit[1] = "Big Banana";
console.log(Fruit[1])

//Add Value at end of the array
Fruit.push("Fig", "Grape");
console.log(Fruit)
console.log(Fruit.length)

//Remove Value at the end of the array
Fruit.pop();
console.log(Fruit)
console.log(Fruit.length)

//Add Value at the beginning of the array
Fruit.unshift("Apricot");
console.log(Fruit)
console.log(Fruit.length)