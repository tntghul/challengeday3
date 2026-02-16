import react,{ useState } from "react";


function App() {

 const handlePayment = async () => {

  const res = await fetch(
    "http://localhost:8080/backendday3/get-order.php",
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        user_id : 1, 
        amount: 10
      })
    }
  );

//   const text = await res.text();
// console.log("RAW RESPONSE:", text);

const data = await res.json();
console.log(data);


  if (data.success) {
  window.location.href = data.payment_url;
}
 else {
    alert("Payment request failed");
  }
};


  return (
    <div style={{ textAlign: "center", marginTop: "100px" }}>
      <h2>Instamojo Test Payment</h2>
      <button onClick={handlePayment}>
        Pay ₹10
      </button>
    </div>
  );
}


export default App;
