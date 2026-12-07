const fruits = ["Apple", "Mango", "Banana"];

fruits.forEach(function(fruit, index, arr) {

    console.log("Before Change:", arr);

    // changing current fruit
    arr[index] = fruit.toUpperCase();

    console.log("After Change:", arr);
    
    console.log("After Change:", fruits);

    console.log("-------------------");
});