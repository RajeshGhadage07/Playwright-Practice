/*let balance = 5000;
let withdraw = 3000;

Rules:

withdraw <= balance → Transaction Successful

withdraw > balance → Insufficient Balance

withdraw <= 0 → Invalid Amount*/

let balance = 5000
let withdraw = 9000

if (withdraw <= 0){
  console.log("Invalid amount")
}else if (withdraw<= balance){
  console.log("Transaction Successful")
}else{
  console.log("Insufficient balance")
}