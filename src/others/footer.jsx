import React from "react";
import GoogleFontLoader from "react-google-font-loader";

export default function App() {
  return (
    <div
      className=" col-12"
      style={{ position: "relative", marginTop: "10%", bottom: 0 }}
    >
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
      <div
        className=" col-12"
        style={{
          paddingRight: "10px",
          paddingLeft: "10px",
        }}
      >
        <footer className="d-flex flex-wrap justify-content-between align-items-center py-3 my-4 border-top">
          <p className="col-md-4 mb-0 text-muted">© 2023 Logo Gênio, Inc</p>

          <ul className="nav col-md-4 justify-content-end">
            <li className="nav-item">
              <a href="/privacy" className="nav-link px-2 text-muted">
                Privacy policy
              </a>
            </li>
            <li className="nav-item">
              <a href="/terms" className="nav-link px-2 text-muted">
                terms and conditions
              </a>
            </li>
          </ul>
        </footer>
      </div>
    </div>
  );
}
