async function signup() {

  const name = document.getElementById("name").value;
  const accountNumber = Number(document.getElementById("acc").value);
  const pin = Number(document.getElementById("pin").value);
  const balance = Number(document.getElementById("balance").value);

  // Make sure name is not empty
  if(!name || !accountNumber || !pin || !balance){
    alert("Please fill all fields");
    return;
  }

  const res = await fetch("http://localhost:3000/api/create", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      name,                // send name
      accountNumber,
      pin,
      balance
    })
  });

  const data = await res.json();
  alert(data.message);
  window.location.href = "index.html";
}