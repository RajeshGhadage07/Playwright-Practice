/*Write a program that prints numbers from 1 to 100. 
However, for multiples of 3, print "Fizz" instead of the number, 
and for multiples of 5, print "Buzz." 
For numbers that are multiples of both 3 and 5, print "FizzBuzz." */


let num = 34
if (num%3 === 0){
    console.log("Fizz");
    }
else if(num%5 === 0){
    console.log("Buzz");
}
else if (num %3 === 0 && num%5 === 0){
    console.log("FizzBuzz");
}
else{
    console.log("Not in scope");
}