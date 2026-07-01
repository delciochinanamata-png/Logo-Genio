import React from "react";
import GoogleFontLoader from "react-google-font-loader";

export default function App() {
  return (
    <div style={{ borderBottom: "1px solid silver" }}>
      <GoogleFontLoader
        fonts={[
          {
            font: "Pacifico",
          },
          {
            font: "Quicksans",
          },
        ]}
        subsets={["cyrillic-ext", "greek"]}
      />
      <nav className="navbar navbar-expand-lg bg-body-tertiary">
        <div className="container-fluid">
          <a
            className="navbar-brand"
            href="/"
            style={{ color: "#7431fa", fontFamily: "pacifico" }}
          >
            <h3> Logo Gênio </h3>
          </a>

          <div className="" id="navbarText">
            <ul className="navbar-nav me-auto mb-2 mb-lg-0">
              <li className="nav-item">
                <a
                  className="nav-link"
                  href="https://delciotechnology.com/index.php/contact-us/"
                  style={{ fontWeight: "bold", fontFamily: "quicksans" }}
                >
                  Contact us
                </a>
              </li>
            </ul>
          </div>
        </div>
      </nav>
    </div>
  );
}
