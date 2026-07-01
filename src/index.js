import ReactDOM from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./App";
import Download from "./download";
import Payment from "./payment";
import GetLogos from "./getLogos";
import PayOneLogo from "./confirmPayment/payonelogo";
import PayTwoLogo from "./confirmPayment/paytwologo";

import Privacy from "./others/privacyPolicy";
import Terms from "./others/termsCondition";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route index element={<Home />} />
        <Route path="/download" element={<Download />} />
        <Route path="/payment" element={<Payment />} />
        <Route path="/getlogos" element={<GetLogos />} />
        <Route path="/payonelogo" element={<PayOneLogo />} />
        <Route path="/paytwologo" element={<PayTwoLogo />} />
        <Route path="/terms" element={<Terms />} />
        <Route path="/privacy" element={<Privacy />} />
        <Route path="*" element={<h1>page does not exist</h1>} />
      </Routes>
    </BrowserRouter>
  );
}

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<App />);
