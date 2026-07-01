import React from "react";
import NavBar from "./../others/navbar";
import localStorage from "localStorage";

function confirmPayment() {
  localStorage.setItem("onelogod", true);

  window.location.href = "/download";
}

export default function App() {
  confirmPayment();
  return (
    <div>
      <NavBar />
    </div>
  );
}
