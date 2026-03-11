async function login(){

const accountNumber = document.getElementById("acc").value
const pin = document.getElementById("pin").value

const res = await fetch("http://localhost:3000/api/login",{

method:"POST",

headers:{
"Content-Type":"application/json"
},

body:JSON.stringify({
accountNumber,
pin
})

})

const data = await res.json()

if(data.success){

localStorage.setItem("account",accountNumber)

window.location.href="dashboard.html"

}else{

alert(data.message)

}

}