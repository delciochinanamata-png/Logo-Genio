import React from "react";
import NavBar from "./others/navbar";
import OneLogo from "./payment/oneLogo";
import TwoLogos from "./payment/twoLogos";
import Footer from "./others/footer";
import localStorage from "localStorage";

var onelogod;
if (localStorage.getItem("onelogod")) {
  onelogod = localStorage.getItem("onelogod");
} else {
  onelogod = null;
}

var twologod;
if (localStorage.getItem("twologod")) {
  twologod = localStorage.getItem("twologod");
} else {
  twologod = null;
}

export default function App() {
  return (
    <div>
      <NavBar />
      <br />

      {onelogod === "true" && twologod === "true" ? (
        <img
          style={{
            display: " block",
            marginLeft: "auto",
            marginRight: "auto",
            width: "20%",
          }}
          src={require("./img/thankyou.png")}
        />
      ) : null}

      <br />

      <br />
      <></>
      <br />

      <div className="container">
        <OneLogo />
        <TwoLogos />
      </div>
      <Footer />
    </div>
  );
}
