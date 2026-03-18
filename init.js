// init.js
let users = JSON.parse(localStorage.getItem("users")) || [];

if(!users.some(u => u.type === "admin")){
  users.push({
    username:"linestay",
    email:"kezateta2000@gmail.com",
    country:"Rwanda",
    phone:"0782008022",
    password:"Mukarugira@123",
    active:true,
    type:"admin"
  });
  localStorage.setItem("users", JSON.stringify(users));
}
