import React, { useEffect, useState } from "react";

function Success() {
  const [message, setMessage] = useState("Processing payment...");
  const [paymentId, setPaymentId] = useState("");
  const [orderId, setOrderId] = useState("");

  useEffect(() => {
    // URL params read karna
    const params = new URLSearchParams(window.location.search);
    const payment_id = params.get("payment_id");
    const payment_status = params.get("payment_status");
    const order_id = params.get("order_id");

    setPaymentId(payment_id);
    setOrderId(order_id);

    // Backend ko call karke status update karna
    if (order_id && payment_id && payment_status) {
      fetch(
        `http://localhost:8080/backendday3/payment-success.php?order_id=${order_id}&payment_id=${payment_id}&payment_status=${payment_status}`
      )
        .then((res) => res.text())
        .then((data) => {
          setMessage("Payment processed! ✅");
          console.log("DB Update Response:", data);
        })
        .catch((err) => {
          setMessage("Payment processed, but DB update failed ❌");
          console.error(err);
        });
    } else {
      setMessage("Payment parameters missing ❌");
    }
  }, []);

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h2>{message}</h2>
      {paymentId && <p>Payment ID: {paymentId}</p>}
      {orderId && <p>Order ID: {orderId}</p>}
      <p>Please wait while we redirect you...</p>
    </div>
  );
}

export default Success;
