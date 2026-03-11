const accountNumber = localStorage.getItem("account")

if(!accountNumber){

window.location.href="index.html"

}



// CHECK BALANCE
async function checkBalance(){

const res = await fetch("http://localhost:3000/api/balance/"+accountNumber)

const data = await res.json()

document.getElementById("result").innerText="Balance: "+data.balance

}



// DEPOSIT
async function deposit(){

const amount = document.getElementById("amount").value

const res = await fetch("http://localhost:3000/api/deposit",{

method:"POST",

headers:{
"Content-Type":"application/json"
},

body:JSON.stringify({
accountNumber,
amount:Number(amount)
})

})

const data = await res.json()

document.getElementById("result").innerText=data.message+" | Balance: "+data.balance

}



// WITHDRAW
async function withdraw(){

const amount = document.getElementById("amount").value

const res = await fetch("http://localhost:3000/api/withdraw",{

method:"POST",

headers:{
"Content-Type":"application/json"
},

body:JSON.stringify({
accountNumber,
amount:Number(amount)
})

})

const data = await res.json()

document.getElementById("result").innerText=data.message+" | Balance: "+data.balance

}



// LOGOUT
function logout(){

localStorage.removeItem("account")

window.location.href="index.html"

}