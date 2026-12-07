/* let username = "admin";
let password = "1234";

 Rules:

 username = "admin" AND password = "1234" → Login Successful

 username correct but password wrong → Incorrect Password

username wrong → User Not Found */

// let username = "admin";
// let password = "1234";

// if (username === "admin" && password === "1234"){
//   console.log ("Login Successful")
// }else if (username === "admin" && password !== "1234"){
//   console.log (" Incorrect password")
// }else if (username !== "admin"){
//   console.log("User not found")
// } 
// ------------------------------------------------------------------------
// Another way to write the above code is:

let username = "admin " 
let password = "12345"

if (username!== "admin"){
  console.log ("User Not Found")
}else if (password !== "1234"){
  console.log("Incorrect Password")
}else{
  console.log("User not Found")
}