import React, { useState } from "react";
import GetLogos from "./getLogos";
import GoogleFontLoader from "react-google-font-loader";
import { ProgressBar } from "react-milestone";
import NavBar from "./others/navbar";
import Footer from "./others/footer";
import localStorage from "localStorage";
import OneLogo from "./payment/oneLogo";
import TwoLogos from "./payment/twoLogos";
import "./styles.css";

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

function logoDetails(
  searchCompName,
  searchCompSlogan,
  searchCompCategory,
  searchCompPrefColor,
  searchCompFontArray
) {
  const myObj = {
    searchCompName: searchCompName,
    searchCompSlogan: searchCompSlogan,
    searchCompCategory: searchCompCategory,
    searchCompPrefColor: searchCompPrefColor,
    searchCompFontArray: searchCompFontArray,
  };

  localStorage.setItem("logoDetails", JSON.stringify(myObj));

  window.location.href = "/getlogos";
}

const homePAgeSlogan = [
  "What Gets Attention 🔍👀",
  "What Creates a Strong First Impression 😲",
  "the Foundation of Your Brand Identity 🆔🤎",
  "Separates You from the Competition 🚀",
  "What Creates Loyalty to Your Brand 🤝❤️",
];

export default function App() {
  const [logoSloganCount, setLoganSloganCount] = useState(0);
  const [companyName, setCompanyName] = useState("");
  const [slogan, setSlogan] = useState("");
  const [category, setCategory] = useState("");
  const [prefColor, setPrefColor] = useState("");
  const [fontsArray, setFontsArray] = useState([]);

  // variables to display the inputs
  const [inputOne, SetInputOne] = useState(false);
  const [inputTwo, SetInputTwo] = useState(false);
  const [inputThree, setInputThree] = useState(false);
  const [inputFour, setInputFour] = useState(false);

  const focusInput = (id) => {
    document.getElementById(id).style.border = "2px solid #7431fa";

    if (fontsArray.length === 3) {
      setTimeout(function () {
        setInputFour(true);
      }, 300);
    }
  };

  if (logoSloganCount <= 3) {
    setTimeout(function () {
      setLoganSloganCount(logoSloganCount + 1);
    }, 2500);
  }

  if (fontsArray.length > 0 && fontsArray.length < 5) {
    //console.log(fontsArray);
  }

  if (fontsArray.length === 4) {
    logoDetails(companyName, slogan, category, prefColor, fontsArray);
  } else {
    return (
      <div>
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
        <GoogleFontLoader
          fonts={[
            {
              font: "Alegreya",
            },
            {
              font: "Open Sans",
            },
            {
              font: "Anton",
            },
            {
              font: "Roboto",
            },
            {
              font: "Abril Fatface",
            },
            {
              font: "Poppins",
            },
            {
              font: "Great Vibes",
            },
            {
              font: "Montserrat",
            },
            {
              font: "Lato",
            },
            {
              font: "Karla",
            },
            {
              font: "Libre Baskerville",
            },
            {
              font: "Lobster",
            },
            {
              font: "Lora",
            },
            {
              font: "Nunito",
            },
            {
              font: "Lato",
            },
            {
              font: "Merriweather",
            },
            {
              font: "Oswald",
            },
            {
              font: "EB Garamond",
            },
            {
              font: "Oxygen",
            },
            {
              font: "Philosopher",
            },
            {
              font: "Mulish",
            },
            {
              font: "Playfair Display",
            },
            {
              font: "Source Sans Pro",
            },
            {
              font: "Raleway",
            },
            {
              font: "Cabin",
            },
            {
              font: "Roboto Slab",
            },
            {
              font: "Ubuntu",
            },
            {
              font: "Work Sans",
            },
            {
              font: "Yellowtail",
            },
            {
              font: "Oswald",
            },
            {
              font: "Bevan",
            },
            {
              font: "Fredoka",
            },
            {
              font: "Graduate",
            },
            {
              font: "Dancing Script",
            },
            {
              font: "Flavors",
            },
            {
              font: "Fresca",
            },
            {
              font: "Changa One",
            },
            {
              font: "Alice",
            },
            {
              font: "Anton",
            },
            {
              font: "Damion",
            },
            {
              font: "Londrina Solid",
            },
            {
              font: "Bitter",
            },
            {
              font: "Nixie One",
            },
            {
              font: "Chewy",
            },
            {
              font: "Gudea",
            },
            {
              font: "Bangers",
            },
            {
              font: "Cuprum",
            },
            {
              font: "Permanent Marker",
            },
            {
              font: "Metrophobic",
            },
            {
              font: "Arvo",
            },
            {
              font: "Walter",
            },
            {
              font: "Sancreek",
            },
            {
              font: "Goudy Bookletter",
            },
            {
              font: "Allerta",
            },
            {
              font: "Knewave",
            },
            {
              font: "Yanone Kaffeesatz",
            },
            {
              font: "Viga",
            },
          ]}
          subsets={["cyrillic-ext", "greek"]}
        />
        <NavBar />

        <br />

        <div className="container" style={{ padding: "10px" }}>
          <div
            className="row"
            style={{
              textAlign: "center",
              marginTop: "20px",
              marginBottom: "50px",
              height: "100px",
              fontFamily: "pacifico",
              color: "#666666",
            }}
          >
            <div
              className="col-2"
              style={{ padding: "5px", textAlign: "right" }}
            >
              <h2>Logo is</h2>
            </div>
            <div className="col-10" style={{}}>
              <h1
                style={{
                  borderRadius: "5px",
                  padding: "5px",
                  color: "#110132",
                  textAlign: "left",
                }}
              >
                " {homePAgeSlogan[logoSloganCount]} "
              </h1>
            </div>
          </div>

          {inputOne === false ? (
            <>
              <div
                className="row"
                style={{
                  backgroundColor: "#fff",
                  padding: "30px",
                  borderRadius: "10px",
                  boxShadow:
                    "0 4px 8px 0 rgba(0, 0, 0, 0.2), 0 6px 20px 0 rgba(0, 0, 0, 0.19)",
                }}
              >
                <h5 style={{ fontFamily: "Quicksans" }}>
                  Company <strong>Name</strong>
                </h5>
                <div className="col-lg-8 col-md-8 col-sm-12">
                  <input
                    style={{
                      height: "50px",
                      backgroundColor: "#f2f2f2",
                      border: "3px solid #d9d9d9",
                    }}
                    onChange={(e) => setCompanyName(e.target.value)}
                    type="text"
                    className="form-control"
                    id="inputPassword2"
                    placeholder="Write the name of your company..."
                    maxLength="20"
                  />

                  <small style={{ color: "gray", margin: "5px" }}>
                    limited to 20 characters
                  </small>
                </div>
                <div className="col-lg-4 col-md-4 col-sm-12 ">
                  <button
                    onClick={() => {
                      if (companyName) {
                        SetInputOne(true);
                      } else {
                        alert("Fill out all forms please!");
                      }
                    }}
                    type="submit"
                    className="btn col-12"
                    style={{
                      height: "50px",
                      backgroundColor: "#7431fa",
                      color: "white",
                      fontFamily: "quicksans",
                      fontWeight: "bold",
                    }}
                  >
                    Next
                  </button>
                </div>
              </div>

              <br />
            </>
          ) : null}
          {inputOne === true && inputTwo === false ? (
            <>
              <div>
                <ProgressBar
                  percentage={33.33}
                  milestoneCount={4}
                  style={{ marginBottom: "50px", marginTop: "-50px" }}
                >
                  {({
                    containerStyles,
                    completedBarStyles,
                    milestoneElements,
                  }) => {
                    return (
                      <div
                        style={{
                          ...containerStyles,
                          backgroundColor: "#ddcdfe",
                        }}
                      >
                        <div style={completedBarStyles} />
                        {milestoneElements.map((milestone) => milestone)}
                      </div>
                    );
                  }}
                </ProgressBar>
                <div
                  className="row"
                  style={{
                    backgroundColor: "#fff",
                    padding: "30px",
                    borderRadius: "10px",
                    boxShadow:
                      "0 4px 8px 0 rgba(0, 0, 0, 0.2), 0 6px 20px 0 rgba(0, 0, 0, 0.19)",
                  }}
                >
                  <div className="col-lg-8 col-md-8 col-sm-12">
                    <h5 style={{ fontFamily: "Quicksans" }}>
                      Company <strong>Slogan </strong>
                      <small style={{ color: "#a6a6a6" }}>
                        (a short phrase that highlights the company's activity)
                      </small>
                    </h5>
                    <input
                      style={{
                        height: "50px",
                        backgroundColor: "#f2f2f2",
                        border: "3px solid #d9d9d9",
                      }}
                      onChange={(e) => setSlogan(e.target.value)}
                      type="text"
                      className="form-control"
                      id="inputPassword2"
                      placeholder="Write your company slogan..."
                      maxLength="25"
                    />
                    <small style={{ color: "gray", margin: "5px" }}>
                      limited to 25 characters
                    </small>
                  </div>
                  <div className="col-lg-4 col-md-4 col-sm-12 ">
                    <h5 style={{ fontFamily: "Quicksans" }}>
                      <strong>Category</strong>
                    </h5>
                    <input
                      style={{
                        height: "50px",
                        backgroundColor: "#f2f2f2",
                        border: "3px solid #d9d9d9",
                      }}
                      onChange={(e) => setCategory(e.target.value)}
                      type="text"
                      className="form-control"
                      id="inputPassword2"
                      placeholder="apps"
                      maxLength="15"
                    />
                    <small style={{ color: "gray", margin: "5px" }}>
                      limited to 15 characters
                    </small>
                  </div>
                  <div className="col-lg-12 col-md-12 col-sm-12 ">
                    <button
                      onClick={() => {
                        if (slogan && category) {
                          SetInputTwo(true);
                        } else {
                          alert("Fill out all forms please!");
                        }
                      }}
                      type="submit"
                      className="btn col-12"
                      style={{
                        marginTop: "20px",
                        height: "50px",
                        backgroundColor: "#7431fa",
                        color: "white",
                        fontFamily: "quicksans",
                        fontWeight: "bold",
                      }}
                    >
                      Next
                    </button>
                  </div>
                </div>
              </div>

              <br />
              <br />
            </>
          ) : null}
          {onelogod === "true" && inputOne === false ? <OneLogo /> : null}
          {twologod === "true" && inputOne === false ? <TwoLogos /> : null}
          {inputOne === true && inputTwo === true && inputThree === false ? (
            <>
              <br />
              <br />
              <div>
                <ProgressBar
                  percentage={66.66}
                  milestoneCount={4}
                  style={{ marginBottom: "50px", marginTop: "-50px" }}
                >
                  {({
                    containerStyles,
                    completedBarStyles,
                    milestoneElements,
                  }) => {
                    return (
                      <div
                        style={{
                          ...containerStyles,
                          backgroundColor: "#ddcdfe",
                        }}
                      >
                        <div style={completedBarStyles} />
                        {milestoneElements.map((milestone) => milestone)}
                      </div>
                    );
                  }}
                </ProgressBar>
                <div
                  className="container"
                  style={{
                    backgroundColor: "#fff",
                    padding: "30px",
                    borderRadius: "10px",
                    boxShadow:
                      "0 4px 8px 0 rgba(0, 0, 0, 0.2), 0 6px 20px 0 rgba(0, 0, 0, 0.19)",
                  }}
                >
                  <h5 className="col-12" style={{ fontFamily: "Quicksans" }}>
                    What is the <strong>Color</strong> preference
                  </h5>
                  <div className="row">
                    <div
                      onClick={() => {
                        setPrefColor([
                          "#0955ff",
                          "#4d85ff",
                          "#99b9ff",
                          "#e6eeff",
                        ]);
                        setInputThree(true);
                      }}
                      className="col-lg-4 col-md-6 col-sm-12"
                      style={{ padding: "10px" }}
                    >
                      <div
                        style={{
                          height: "35px",
                          background: "#0955ff",
                          borderTopLeftRadius: "10px",
                          borderTopRightRadius: "10px",
                        }}
                      ></div>
                      <div
                        style={{
                          height: "35px",
                          background: "#4d85ff",
                        }}
                      ></div>
                      <div
                        style={{
                          height: "35px",
                          background: "#99b9ff",
                        }}
                      ></div>
                      <div
                        style={{
                          height: "35px",
                          background: "#e6eeff",
                          borderBottomLeftRadius: "10px",
                          borderBottomRightRadius: "10px",
                        }}
                      ></div>
                    </div>
                    <div
                      onClick={() => {
                        setPrefColor([
                          "#1fab89",
                          "#3ddbb4",
                          "#7ee7cd",
                          "#bef3e6",
                        ]);
                        setInputThree(true);
                      }}
                      className="col-lg-4 col-md-6 col-sm-12"
                      style={{ padding: "10px" }}
                    >
                      <div
                        style={{
                          height: "35px",
                          background: "#1fab89",
                          borderTopLeftRadius: "10px",
                          borderTopRightRadius: "10px",
                        }}
                      ></div>
                      <div
                        style={{
                          height: "35px",
                          background: "#3ddbb4",
                        }}
                      ></div>
                      <div
                        style={{
                          height: "35px",
                          background: "#7ee7cd",
                        }}
                      ></div>
                      <div
                        style={{
                          height: "35px",
                          background: "#bef3e6",
                          borderBottomLeftRadius: "10px",
                          borderBottomRightRadius: "10px",
                        }}
                      ></div>
                    </div>
                    <div
                      onClick={() => {
                        setPrefColor([
                          "#7a08fa",
                          "#a050fb",
                          "#c99bfd",
                          "#f1e6fe",
                        ]);
                        setInputThree(true);
                      }}
                      className="col-lg-4 col-md-6 col-sm-12"
                      style={{ padding: "10px" }}
                    >
                      <div
                        style={{
                          height: "35px",
                          background: "#7a08fa",
                          borderTopLeftRadius: "10px",
                          borderTopRightRadius: "10px",
                        }}
                      ></div>
                      <div
                        style={{
                          height: "35px",
                          background: "#a050fb",
                        }}
                      ></div>
                      <div
                        style={{
                          height: "35px",
                          background: "#c99bfd",
                        }}
                      ></div>
                      <div
                        style={{
                          height: "35px",
                          background: "#f1e6fe",
                          borderBottomLeftRadius: "10px",
                          borderBottomRightRadius: "10px",
                        }}
                      ></div>
                    </div>
                    <div
                      onClick={() => {
                        setPrefColor([
                          "#b80257",
                          "#fc0377",
                          "#fd4ea0",
                          "#fe9ac9",
                        ]);
                        setInputThree(true);
                      }}
                      className="col-lg-4 col-md-6 col-sm-12"
                      style={{ padding: "10px" }}
                    >
                      <div
                        style={{
                          height: "35px",
                          background: "#b80257",
                          borderTopLeftRadius: "10px",
                          borderTopRightRadius: "10px",
                        }}
                      ></div>
                      <div
                        style={{
                          height: "35px",
                          background: "#fc0377",
                        }}
                      ></div>
                      <div
                        style={{
                          height: "35px",
                          background: "#fd4ea0",
                        }}
                      ></div>
                      <div
                        style={{
                          height: "35px",
                          background: "#fe9ac9",
                          borderBottomLeftRadius: "10px",
                          borderBottomRightRadius: "10px",
                        }}
                      ></div>
                    </div>

                    <div
                      onClick={() => {
                        setPrefColor([
                          "#573936",
                          "#7d524f",
                          "#a77672",
                          "#c4a4a1",
                        ]);
                        setInputThree(true);
                      }}
                      className="col-lg-4 col-md-6 col-sm-12"
                      style={{ padding: "10px" }}
                    >
                      <div
                        style={{
                          height: "35px",
                          background: "#573936",
                          borderTopLeftRadius: "10px",
                          borderTopRightRadius: "10px",
                        }}
                      ></div>
                      <div
                        style={{
                          height: "35px",
                          background: "#7d524f",
                        }}
                      ></div>
                      <div
                        style={{
                          height: "35px",
                          background: "#a77672",
                        }}
                      ></div>
                      <div
                        style={{
                          height: "35px",
                          background: "#c4a4a1",
                          borderBottomLeftRadius: "10px",
                          borderBottomRightRadius: "10px",
                        }}
                      ></div>
                    </div>
                    <div
                      onClick={() => {
                        setPrefColor([
                          "#ff3757",
                          "#ff6680",
                          "#ff99aa",
                          "#ffccd5",
                        ]);
                        setInputThree(true);
                      }}
                      className="col-lg-4 col-md-6 col-sm-12"
                      style={{ padding: "10px" }}
                    >
                      <div
                        style={{
                          height: "35px",
                          background: "#ff3757",
                          borderTopLeftRadius: "10px",
                          borderTopRightRadius: "10px",
                        }}
                      ></div>
                      <div
                        style={{
                          height: "35px",
                          background: "#ff6680",
                        }}
                      ></div>
                      <div
                        style={{
                          height: "35px",
                          background: "#ff99aa",
                        }}
                      ></div>
                      <div
                        style={{
                          height: "35px",
                          background: "#ffccd5",
                          borderBottomLeftRadius: "10px",
                          borderBottomRightRadius: "10px",
                        }}
                      ></div>
                    </div>
                    <div
                      onClick={() => {
                        setPrefColor([
                          "#292929",
                          "#4d4d4d",
                          "#737373",
                          "#999999",
                        ]);
                        setInputThree(true);
                      }}
                      className="col-lg-4 col-md-6 col-sm-12"
                      style={{ padding: "10px" }}
                    >
                      <div
                        style={{
                          height: "35px",
                          background: "#292929",
                          borderTopLeftRadius: "10px",
                          borderTopRightRadius: "10px",
                        }}
                      ></div>
                      <div
                        style={{
                          height: "35px",
                          background: "#4d4d4d",
                        }}
                      ></div>
                      <div
                        style={{
                          height: "35px",
                          background: "#737373",
                        }}
                      ></div>
                      <div
                        style={{
                          height: "35px",
                          background: "#999999",
                          borderBottomLeftRadius: "10px",
                          borderBottomRightRadius: "10px",
                        }}
                      ></div>
                    </div>
                    <div
                      onClick={() => {
                        setPrefColor([
                          "#bd580f",
                          "#ed711b",
                          "#f2995a",
                          "#f7c5a1",
                        ]);
                        setInputThree(true);
                      }}
                      className="col-lg-4 col-md-6 col-sm-12"
                      style={{ padding: "10px" }}
                    >
                      <div
                        style={{
                          height: "35px",
                          background: "#bd580f",
                          borderTopLeftRadius: "10px",
                          borderTopRightRadius: "10px",
                        }}
                      ></div>
                      <div
                        style={{
                          height: "35px",
                          background: "#ed711b",
                        }}
                      ></div>
                      <div
                        style={{
                          height: "35px",
                          background: "#f2995a",
                        }}
                      ></div>
                      <div
                        style={{
                          height: "35px",
                          background: "#f7c5a1",
                          borderBottomLeftRadius: "10px",
                          borderBottomRightRadius: "10px",
                        }}
                      ></div>
                    </div>
                    <div
                      onClick={() => {
                        setPrefColor([
                          "#bd9d0f",
                          "#eeca2b",
                          "#f2d65a",
                          "#f7e7a1",
                        ]);
                        setInputThree(true);
                      }}
                      className="col-lg-4 col-md-6 col-sm-12"
                      style={{ padding: "10px" }}
                    >
                      <div
                        style={{
                          height: "35px",
                          background: "#bd9d0f",
                          borderTopLeftRadius: "10px",
                          borderTopRightRadius: "10px",
                        }}
                      ></div>
                      <div
                        style={{
                          height: "35px",
                          background: "#eeca2b",
                        }}
                      ></div>
                      <div
                        style={{
                          height: "35px",
                          background: "#f2d65a",
                        }}
                      ></div>
                      <div
                        style={{
                          height: "35px",
                          background: "#f7e7a1",
                          borderBottomLeftRadius: "10px",
                          borderBottomRightRadius: "10px",
                        }}
                      ></div>
                    </div>
                  </div>
                </div>
              </div>
            </>
          ) : null}
          {inputOne === true &&
          inputTwo === true &&
          inputThree === true &&
          inputFour === false ? (
            <>
              <div>
                <ProgressBar
                  percentage={99.99}
                  milestoneCount={4}
                  style={{ marginBottom: "50px", marginTop: "-50px" }}
                >
                  {({
                    containerStyles,
                    completedBarStyles,
                    milestoneElements,
                  }) => {
                    return (
                      <div
                        style={{
                          ...containerStyles,
                          backgroundColor: "#ddcdfe",
                        }}
                      >
                        <div style={completedBarStyles} />
                        {milestoneElements.map((milestone) => milestone)}
                      </div>
                    );
                  }}
                </ProgressBar>
                <div
                  className="container"
                  style={{
                    backgroundColor: "#fff",
                    padding: "30px",
                    borderRadius: "10px",
                    boxShadow:
                      "0 4px 8px 0 rgba(0, 0, 0, 0.2), 0 6px 20px 0 rgba(0, 0, 0, 0.19)",
                  }}
                >
                  <h5 className="col-12" style={{ fontFamily: "Quicksans" }}>
                    Choose 4 <strong>Font</strong> Combination
                  </h5>
                  <div className="row">
                    <div
                      className="col-lg-4 col-md-6 col-sm-12"
                      style={{ padding: "10px" }}
                    >
                      <div
                        id="1"
                        onClick={() => {
                          focusInput(1);
                          setFontsArray((fontsArray) => [
                            ...fontsArray,
                            {
                              id: 1,
                              font1: "Alegreya",
                              font2: "Source Sans Pro",
                            },
                          ]);
                        }}
                        style={{
                          textAlign: "center",
                          boxShadow: "0 4px 8px 0 rgba(0, 0, 0, 0.2)",
                          padding: "10px",
                        }}
                      >
                        <h3 style={{ fontFamily: "Alegreya" }}>Alegreya</h3>
                        <h6 style={{ fontFamily: "Source Sans Pro" }}>
                          Source Sans Pro
                        </h6>
                      </div>
                    </div>

                    <div
                      className="col-lg-4 col-md-6 col-sm-12"
                      style={{ padding: "10px" }}
                    >
                      <div
                        id="2"
                        onClick={() => {
                          focusInput(2);
                          setFontsArray((fontsArray) => [
                            ...fontsArray,
                            {
                              id: 2,
                              font1: "Anton",
                              font2: "Roboto",
                            },
                          ]);
                        }}
                        style={{
                          textAlign: "center",
                          boxShadow: "0 4px 8px 0 rgba(0, 0, 0, 0.2)",
                          padding: "10px",
                        }}
                      >
                        <h3 style={{ fontFamily: "Anton" }}>Anton</h3>
                        <h6 style={{ fontFamily: "Roboto" }}>Roboto</h6>
                      </div>
                    </div>
                    <div
                      className="col-lg-4 col-md-6 col-sm-12"
                      style={{ padding: "10px" }}
                    >
                      <div
                        id="3"
                        onClick={() => {
                          focusInput(3);
                          setFontsArray((fontsArray) => [
                            ...fontsArray,
                            {
                              id: 3,
                              font1: "Abril Fatface",
                              font2: "Poppins",
                            },
                          ]);
                        }}
                        style={{
                          textAlign: "center",
                          boxShadow: "0 4px 8px 0 rgba(0, 0, 0, 0.2)",
                          padding: "10px",
                        }}
                      >
                        <h3 style={{ fontFamily: "Abril Fatface" }}>
                          Abril Fatface
                        </h3>
                        <h6 style={{ fontFamily: "Poppins" }}>Poppins</h6>
                      </div>
                    </div>
                    <div
                      className="col-lg-4 col-md-6 col-sm-12"
                      style={{ padding: "10px" }}
                    >
                      <div
                        id="4"
                        onClick={() => {
                          focusInput(4);
                          setFontsArray((fontsArray) => [
                            ...fontsArray,
                            {
                              id: 4,
                              font1: "Great Vibes",
                              font2: "Montserrat",
                            },
                          ]);
                        }}
                        style={{
                          textAlign: "center",
                          boxShadow: "0 4px 8px 0 rgba(0, 0, 0, 0.2)",
                          padding: "10px",
                        }}
                      >
                        <h3 style={{ fontFamily: "Great Vibes" }}>
                          Great Vibes
                        </h3>
                        <h6 style={{ fontFamily: "Montserrat" }}>Montserrat</h6>
                      </div>
                    </div>
                    <div
                      className="col-lg-4 col-md-6 col-sm-12"
                      style={{ padding: "10px" }}
                    >
                      <div
                        id="5"
                        onClick={() => {
                          focusInput(5);
                          setFontsArray((fontsArray) => [
                            ...fontsArray,
                            {
                              id: 5,
                              font1: "Lato",
                              font2: "Karla",
                            },
                          ]);
                        }}
                        style={{
                          textAlign: "center",
                          boxShadow: "0 4px 8px 0 rgba(0, 0, 0, 0.2)",
                          padding: "10px",
                        }}
                      >
                        <h3 style={{ fontFamily: "Lato" }}>Lato</h3>
                        <h6 style={{ fontFamily: "Karla" }}>Karla</h6>
                      </div>
                    </div>
                    <div
                      className="col-lg-4 col-md-6 col-sm-12"
                      style={{ padding: "10px" }}
                    >
                      <div
                        id="6"
                        onClick={() => {
                          focusInput(6);
                          setFontsArray((fontsArray) => [
                            ...fontsArray,
                            {
                              id: 6,
                              font1: "Libre Baskerville",
                              font2: "Source Sans Pro",
                            },
                          ]);
                        }}
                        style={{
                          textAlign: "center",
                          boxShadow: "0 4px 8px 0 rgba(0, 0, 0, 0.2)",
                          padding: "10px",
                        }}
                      >
                        <h3 style={{ fontFamily: "Libre Baskerville" }}>
                          Libre Baskerville
                        </h3>
                        <h6 style={{ fontFamily: "Source Sans Pro" }}>
                          Source Sans Pro
                        </h6>
                      </div>
                    </div>
                    <div
                      className="col-lg-4 col-md-6 col-sm-12"
                      style={{ padding: "10px" }}
                    >
                      <div
                        id="7"
                        onClick={() => {
                          focusInput(7);
                          setFontsArray((fontsArray) => [
                            ...fontsArray,
                            {
                              id: 7,
                              font1: "Lobster",
                              font2: "Open Sans",
                            },
                          ]);
                        }}
                        style={{
                          textAlign: "center",
                          boxShadow: "0 4px 8px 0 rgba(0, 0, 0, 0.2)",
                          padding: "10px",
                        }}
                      >
                        <h3 style={{ fontFamily: "Lobster" }}>Lobster</h3>
                        <h6 style={{ fontFamily: "Open Sans" }}>Open Sans</h6>
                      </div>
                    </div>
                    <div
                      className="col-lg-4 col-md-6 col-sm-12"
                      style={{ padding: "10px" }}
                    >
                      <div
                        id="8"
                        onClick={() => {
                          focusInput(8);
                          setFontsArray((fontsArray) => [
                            ...fontsArray,
                            {
                              id: 8,
                              font1: "Lora",
                              font2: "Nunito",
                            },
                          ]);
                        }}
                        style={{
                          textAlign: "center",
                          boxShadow: "0 4px 8px 0 rgba(0, 0, 0, 0.2)",
                          padding: "10px",
                        }}
                      >
                        <h3 style={{ fontFamily: "Lora" }}>Lora</h3>
                        <h6 style={{ fontFamily: "Nunito" }}>Nunito</h6>
                      </div>
                    </div>
                    <div
                      className="col-lg-4 col-md-6 col-sm-12"
                      style={{ padding: "10px" }}
                    >
                      <div
                        id="9"
                        onClick={() => {
                          focusInput(9);
                          setFontsArray((fontsArray) => [
                            ...fontsArray,
                            {
                              id: 9,
                              font1: "Lora",
                              font2: "Lato",
                            },
                          ]);
                        }}
                        style={{
                          textAlign: "center",
                          boxShadow: "0 4px 8px 0 rgba(0, 0, 0, 0.2)",
                          padding: "10px",
                        }}
                      >
                        <h3 style={{ fontFamily: "Lora" }}>Lora</h3>
                        <h6 style={{ fontFamily: "Lato" }}>Lato</h6>
                      </div>
                    </div>
                    <div
                      className="col-lg-4 col-md-6 col-sm-12"
                      style={{ padding: "10px" }}
                    >
                      <div
                        id="10"
                        onClick={() => {
                          focusInput(10);
                          setFontsArray((fontsArray) => [
                            ...fontsArray,
                            {
                              id: 10,
                              font1: "Merriweather",
                              font2: "Lato",
                            },
                          ]);
                        }}
                        style={{
                          textAlign: "center",
                          boxShadow: "0 4px 8px 0 rgba(0, 0, 0, 0.2)",
                          padding: "10px",
                        }}
                      >
                        <h3 style={{ fontFamily: "Merriweather" }}>
                          Merriweather
                        </h3>
                        <h6 style={{ fontFamily: "Lato" }}>Lato</h6>
                      </div>
                    </div>
                    <div
                      className="col-lg-4 col-md-6 col-sm-12"
                      style={{ padding: "10px" }}
                    >
                      <div
                        id="11"
                        onClick={() => {
                          focusInput(11);
                          setFontsArray((fontsArray) => [
                            ...fontsArray,
                            {
                              id: 11,
                              font1: "Oswald",
                              font2: "EB Garamond",
                            },
                          ]);
                        }}
                        style={{
                          textAlign: "center",
                          boxShadow: "0 4px 8px 0 rgba(0, 0, 0, 0.2)",
                          padding: "10px",
                        }}
                      >
                        <h3 style={{ fontFamily: "Oswald" }}>Oswald</h3>
                        <h6 style={{ fontFamily: "EB Garamond" }}>
                          EB Garamond
                        </h6>
                      </div>
                    </div>
                    <div
                      className="col-lg-4 col-md-6 col-sm-12"
                      style={{ padding: "10px" }}
                    >
                      <div
                        id="12"
                        onClick={() => {
                          focusInput(12);
                          setFontsArray((fontsArray) => [
                            ...fontsArray,
                            {
                              id: 12,
                              font1: "Oxygen",
                              font2: "Open Sans",
                            },
                          ]);
                        }}
                        style={{
                          textAlign: "center",
                          boxShadow: "0 4px 8px 0 rgba(0, 0, 0, 0.2)",
                          padding: "10px",
                        }}
                      >
                        <h3 style={{ fontFamily: "Oxygen" }}>Oxygen</h3>
                        <h6 style={{ fontFamily: "Open Sans" }}>Open Sans</h6>
                      </div>
                    </div>
                    <div
                      className="col-lg-4 col-md-6 col-sm-12"
                      style={{ padding: "10px" }}
                    >
                      <div
                        id="13"
                        onClick={() => {
                          focusInput(13);
                          setFontsArray((fontsArray) => [
                            ...fontsArray,
                            {
                              id: 13,
                              font1: "Philosopher",
                              font2: "Mulish",
                            },
                          ]);
                        }}
                        style={{
                          textAlign: "center",
                          boxShadow: "0 4px 8px 0 rgba(0, 0, 0, 0.2)",
                          padding: "10px",
                        }}
                      >
                        <h3 style={{ fontFamily: "Philosopher" }}>
                          Philosopher
                        </h3>
                        <h6 style={{ fontFamily: "Mulish" }}>Mulish</h6>
                      </div>
                    </div>
                    <div
                      className="col-lg-4 col-md-6 col-sm-12"
                      style={{ padding: "10px" }}
                    >
                      <div
                        id="14"
                        onClick={() => {
                          focusInput(14);
                          setFontsArray((fontsArray) => [
                            ...fontsArray,
                            {
                              id: 14,
                              font1: "Playfair Display",
                              font2: "Source Sans Pro",
                            },
                          ]);
                        }}
                        style={{
                          textAlign: "center",
                          boxShadow: "0 4px 8px 0 rgba(0, 0, 0, 0.2)",
                          padding: "10px",
                        }}
                      >
                        <h3 style={{ fontFamily: "Playfair Display" }}>
                          Playfair Display
                        </h3>
                        <h6 style={{ fontFamily: "Source Sans Pro" }}>
                          Source Sans Pro
                        </h6>
                      </div>
                    </div>
                    <div
                      className="col-lg-4 col-md-6 col-sm-12"
                      style={{ padding: "10px" }}
                    >
                      <div
                        id="15"
                        onClick={() => {
                          focusInput(15);
                          setFontsArray((fontsArray) => [
                            ...fontsArray,
                            {
                              id: 15,
                              font1: "Raleway",
                              font2: "Source Sans Pro",
                            },
                          ]);
                        }}
                        style={{
                          textAlign: "center",
                          boxShadow: "0 4px 8px 0 rgba(0, 0, 0, 0.2)",
                          padding: "10px",
                        }}
                      >
                        <h3 style={{ fontFamily: "Raleway" }}>Raleway</h3>
                        <h6 style={{ fontFamily: "Source Sans Pro" }}>
                          Source Sans Pro
                        </h6>
                      </div>
                    </div>
                    <div
                      className="col-lg-4 col-md-6 col-sm-12"
                      style={{ padding: "10px" }}
                    >
                      <div
                        id="16"
                        onClick={() => {
                          focusInput(16);
                          setFontsArray((fontsArray) => [
                            ...fontsArray,
                            {
                              id: 16,
                              font1: "Raleway",
                              font2: "Lato",
                            },
                          ]);
                        }}
                        style={{
                          textAlign: "center",
                          boxShadow: "0 4px 8px 0 rgba(0, 0, 0, 0.2)",
                          padding: "10px",
                        }}
                      >
                        <h3 style={{ fontFamily: "Raleway" }}>Raleway</h3>
                        <h6 style={{ fontFamily: "Lato" }}>Lato</h6>
                      </div>
                    </div>
                    <div
                      className="col-lg-4 col-md-6 col-sm-12"
                      style={{ padding: "10px" }}
                    >
                      <div
                        id="17"
                        onClick={() => {
                          focusInput(17);
                          setFontsArray((fontsArray) => [
                            ...fontsArray,
                            {
                              id: 17,
                              font1: "Roboto",
                              font2: "Cabin",
                            },
                          ]);
                        }}
                        style={{
                          textAlign: "center",
                          boxShadow: "0 4px 8px 0 rgba(0, 0, 0, 0.2)",
                          padding: "10px",
                        }}
                      >
                        <h3 style={{ fontFamily: "Roboto" }}>Roboto</h3>
                        <h6 style={{ fontFamily: "Cabin" }}>Cabin</h6>
                      </div>
                    </div>
                    <div
                      className="col-lg-4 col-md-6 col-sm-12"
                      style={{ padding: "10px" }}
                    >
                      <div
                        id="18"
                        onClick={() => {
                          focusInput(18);
                          setFontsArray((fontsArray) => [
                            ...fontsArray,
                            {
                              id: 18,
                              font1: "Roboto Slab",
                              font2: "Roboto",
                            },
                          ]);
                        }}
                        style={{
                          textAlign: "center",
                          boxShadow: "0 4px 8px 0 rgba(0, 0, 0, 0.2)",
                          padding: "10px",
                        }}
                      >
                        <h3 style={{ fontFamily: "Roboto Slab" }}>
                          Roboto Slab
                        </h3>
                        <h6 style={{ fontFamily: "Roboto" }}>Roboto</h6>
                      </div>
                    </div>
                    <div
                      className="col-lg-4 col-md-6 col-sm-12"
                      style={{ padding: "10px" }}
                    >
                      <div
                        id="19"
                        onClick={() => {
                          focusInput(19);
                          setFontsArray((fontsArray) => [
                            ...fontsArray,
                            {
                              id: 19,
                              font1: "Ubuntu",
                              font2: "Open Sans",
                            },
                          ]);
                        }}
                        style={{
                          textAlign: "center",
                          boxShadow: "0 4px 8px 0 rgba(0, 0, 0, 0.2)",
                          padding: "10px",
                        }}
                      >
                        <h3 style={{ fontFamily: "Ubuntu" }}>Ubuntu</h3>
                        <h6 style={{ fontFamily: "Open Sans" }}>Open Sans</h6>
                      </div>
                    </div>
                    <div
                      className="col-lg-4 col-md-6 col-sm-12"
                      style={{ padding: "10px" }}
                    >
                      <div
                        id="20"
                        onClick={() => {
                          focusInput(20);
                          setFontsArray((fontsArray) => [
                            ...fontsArray,
                            {
                              id: 20,
                              font1: "Work Sans",
                              font2: "Open Sans",
                            },
                          ]);
                        }}
                        style={{
                          textAlign: "center",
                          boxShadow: "0 4px 8px 0 rgba(0, 0, 0, 0.2)",
                          padding: "10px",
                        }}
                      >
                        <h3 style={{ fontFamily: "Work Sans" }}>Work Sans</h3>
                        <h6 style={{ fontFamily: "Open Sans" }}>Open Sans</h6>
                      </div>
                    </div>
                    <div
                      className="col-lg-4 col-md-6 col-sm-12"
                      style={{ padding: "10px" }}
                    >
                      <div
                        id="21"
                        onClick={() => {
                          focusInput(21);
                          setFontsArray((fontsArray) => [
                            ...fontsArray,
                            {
                              id: 21,
                              font1: "Yellowtail",
                              font2: "Lato",
                            },
                          ]);
                        }}
                        style={{
                          textAlign: "center",
                          boxShadow: "0 4px 8px 0 rgba(0, 0, 0, 0.2)",
                          padding: "10px",
                        }}
                      >
                        <h3 style={{ fontFamily: "Yellowtail" }}>Yellowtail</h3>
                        <h6 style={{ fontFamily: "Lato" }}>Lato</h6>
                      </div>
                    </div>
                    <div
                      className="col-lg-4 col-md-6 col-sm-12"
                      style={{ padding: "10px" }}
                    >
                      <div
                        id="22"
                        onClick={() => {
                          focusInput(22);
                          setFontsArray((fontsArray) => [
                            ...fontsArray,
                            {
                              id: 22,
                              font1: "Oswald",
                              font2: "Open Sans",
                            },
                          ]);
                        }}
                        style={{
                          textAlign: "center",
                          boxShadow: "0 4px 8px 0 rgba(0, 0, 0, 0.2)",
                          padding: "10px",
                        }}
                      >
                        <h3 style={{ fontFamily: "Oswald" }}>Oswald</h3>
                        <h6 style={{ fontFamily: "Open Sans" }}>Open Sans</h6>
                      </div>
                    </div>
                    <div
                      className="col-lg-4 col-md-6 col-sm-12"
                      style={{ padding: "10px" }}
                    >
                      <div
                        id="23"
                        onClick={() => {
                          focusInput(23);
                          setFontsArray((fontsArray) => [
                            ...fontsArray,
                            {
                              id: 23,
                              font1: "Bevan",
                              font2: "Oxygen",
                            },
                          ]);
                        }}
                        style={{
                          textAlign: "center",
                          boxShadow: "0 4px 8px 0 rgba(0, 0, 0, 0.2)",
                          padding: "10px",
                        }}
                      >
                        <h3 style={{ fontFamily: "Bevan" }}>Bevan</h3>
                        <h6 style={{ fontFamily: "Oxygen" }}>Oxygen</h6>
                      </div>
                    </div>
                    <div
                      className="col-lg-4 col-md-6 col-sm-12"
                      style={{ padding: "10px" }}
                    >
                      <div
                        id="24"
                        onClick={() => {
                          focusInput(24);
                          setFontsArray((fontsArray) => [
                            ...fontsArray,
                            {
                              id: 24,
                              font1: "Pacifico",
                              font2: "Quicksans",
                            },
                          ]);
                        }}
                        style={{
                          textAlign: "center",
                          boxShadow: "0 4px 8px 0 rgba(0, 0, 0, 0.2)",
                          padding: "10px",
                        }}
                      >
                        <h3 style={{ fontFamily: "Pacifico" }}>Pacifico</h3>
                        <h6 style={{ fontFamily: "Quicksans" }}>Quicksans</h6>
                      </div>
                    </div>
                    <div
                      className="col-lg-4 col-md-6 col-sm-12"
                      style={{ padding: "10px" }}
                    >
                      <div
                        id="25"
                        onClick={() => {
                          focusInput(25);
                          setFontsArray((fontsArray) => [
                            ...fontsArray,
                            {
                              id: 25,
                              font1: "Fredoka",
                              font2: "Raleway",
                            },
                          ]);
                        }}
                        style={{
                          textAlign: "center",
                          boxShadow: "0 4px 8px 0 rgba(0, 0, 0, 0.2)",
                          padding: "10px",
                        }}
                      >
                        <h3 style={{ fontFamily: "Fredoka" }}>Fredoka</h3>
                        <h6 style={{ fontFamily: "Raleway" }}>Raleway</h6>
                      </div>
                    </div>
                    <div
                      className="col-lg-4 col-md-6 col-sm-12"
                      style={{ padding: "10px" }}
                    >
                      <div
                        id="26"
                        onClick={() => {
                          focusInput(26);
                          setFontsArray((fontsArray) => [
                            ...fontsArray,
                            {
                              id: 26,
                              font1: "Graduate",
                              font2: "Dancing Script",
                            },
                          ]);
                        }}
                        style={{
                          textAlign: "center",
                          boxShadow: "0 4px 8px 0 rgba(0, 0, 0, 0.2)",
                          padding: "10px",
                        }}
                      >
                        <h3 style={{ fontFamily: "Graduate" }}>Graduate</h3>
                        <h6 style={{ fontFamily: "Dancing Script" }}>
                          Dancing Script
                        </h6>
                      </div>
                    </div>
                    <div
                      className="col-lg-4 col-md-6 col-sm-12"
                      style={{ padding: "10px" }}
                    >
                      <div
                        id="27"
                        onClick={() => {
                          focusInput(27);
                          setFontsArray((fontsArray) => [
                            ...fontsArray,
                            {
                              id: 27,
                              font1: "Flavors",
                              font2: "Fresca",
                            },
                          ]);
                        }}
                        style={{
                          textAlign: "center",
                          boxShadow: "0 4px 8px 0 rgba(0, 0, 0, 0.2)",
                          padding: "10px",
                        }}
                      >
                        <h3 style={{ fontFamily: "Flavors" }}>Flavors</h3>
                        <h6 style={{ fontFamily: "Fresca" }}>Fresca</h6>
                      </div>
                    </div>
                    <div
                      className="col-lg-4 col-md-6 col-sm-12"
                      style={{ padding: "10px" }}
                    >
                      <div
                        id="28"
                        onClick={() => {
                          focusInput(28);
                          setFontsArray((fontsArray) => [
                            ...fontsArray,
                            {
                              id: 28,
                              font1: "Changa One",
                              font2: "Alice",
                            },
                          ]);
                        }}
                        style={{
                          textAlign: "center",
                          boxShadow: "0 4px 8px 0 rgba(0, 0, 0, 0.2)",
                          padding: "10px",
                        }}
                      >
                        <h3 style={{ fontFamily: "Changa One" }}>Changa One</h3>
                        <h6 style={{ fontFamily: "Alice" }}>Alice</h6>
                      </div>
                    </div>
                    <div
                      className="col-lg-4 col-md-6 col-sm-12"
                      style={{ padding: "10px" }}
                    >
                      <div
                        id="29"
                        onClick={() => {
                          focusInput(29);
                          setFontsArray((fontsArray) => [
                            ...fontsArray,
                            {
                              id: 29,
                              font1: "Anton",
                              font2: "Damion",
                            },
                          ]);
                        }}
                        style={{
                          textAlign: "center",
                          boxShadow: "0 4px 8px 0 rgba(0, 0, 0, 0.2)",
                          padding: "10px",
                        }}
                      >
                        <h3 style={{ fontFamily: "Anton" }}>Anton</h3>
                        <h6 style={{ fontFamily: "Damion" }}>Daminon</h6>
                      </div>
                    </div>
                    <div
                      className="col-lg-4 col-md-6 col-sm-12"
                      style={{ padding: "10px" }}
                    >
                      <div
                        id="30"
                        onClick={() => {
                          focusInput(30);
                          setFontsArray((fontsArray) => [
                            ...fontsArray,
                            {
                              id: 30,
                              font1: "Londrina Solid",
                              font2: "Fresca",
                            },
                          ]);
                        }}
                        style={{
                          textAlign: "center",
                          boxShadow: "0 4px 8px 0 rgba(0, 0, 0, 0.2)",
                          padding: "10px",
                        }}
                      >
                        <h3 style={{ fontFamily: "Londrina Solid" }}>
                          Londrina Solid
                        </h3>
                        <h6 style={{ fontFamily: "Fresca" }}>Fresca</h6>
                      </div>
                    </div>
                    <div
                      className="col-lg-4 col-md-6 col-sm-12"
                      style={{ padding: "10px" }}
                    >
                      <div
                        id="31"
                        onClick={() => {
                          focusInput(31);
                          setFontsArray((fontsArray) => [
                            ...fontsArray,
                            {
                              id: 31,
                              font1: "Chewy",
                              font2: "Gudea",
                            },
                          ]);
                        }}
                        style={{
                          textAlign: "center",
                          boxShadow: "0 4px 8px 0 rgba(0, 0, 0, 0.2)",
                          padding: "10px",
                        }}
                      >
                        <h3 style={{ fontFamily: "Chewy" }}>chewy</h3>
                        <h6 style={{ fontFamily: "Gudea" }}>Gudea</h6>
                      </div>
                    </div>
                    <div
                      className="col-lg-4 col-md-6 col-sm-12"
                      style={{ padding: "10px" }}
                    >
                      <div
                        id="32"
                        onClick={() => {
                          focusInput(32);
                          setFontsArray((fontsArray) => [
                            ...fontsArray,
                            {
                              id: 32,
                              font1: "Bangers",
                              font2: "Cuprum",
                            },
                          ]);
                        }}
                        style={{
                          textAlign: "center",
                          boxShadow: "0 4px 8px 0 rgba(0, 0, 0, 0.2)",
                          padding: "10px",
                        }}
                      >
                        <h3 style={{ fontFamily: "Bangers" }}>Bangers</h3>
                        <h6 style={{ fontFamily: "Cuprum" }}>Cuprum</h6>
                      </div>
                    </div>
                    <div
                      className="col-lg-4 col-md-6 col-sm-12"
                      style={{ padding: "10px" }}
                    >
                      <div
                        id="33"
                        onClick={() => {
                          focusInput(33);
                          setFontsArray((fontsArray) => [
                            ...fontsArray,
                            {
                              id: 33,
                              font1: "Permanent Marker",
                              font2: "Metrophobic",
                            },
                          ]);
                        }}
                        style={{
                          textAlign: "center",
                          boxShadow: "0 4px 8px 0 rgba(0, 0, 0, 0.2)",
                          padding: "10px",
                        }}
                      >
                        <h3 style={{ fontFamily: "Permanent Marker" }}>
                          Permanent Marker
                        </h3>
                        <h6 style={{ fontFamily: "Metrophobic" }}>
                          Metrophobic
                        </h6>
                      </div>
                    </div>
                    <div
                      className="col-lg-4 col-md-6 col-sm-12"
                      style={{ padding: "10px" }}
                    >
                      <div
                        id="34"
                        onClick={() => {
                          focusInput(34);
                          setFontsArray((fontsArray) => [
                            ...fontsArray,
                            {
                              id: 34,
                              font1: "Sancreek",
                              font2: "Goudy Bookletter",
                            },
                          ]);
                        }}
                        style={{
                          textAlign: "center",
                          boxShadow: "0 4px 8px 0 rgba(0, 0, 0, 0.2)",
                          padding: "10px",
                        }}
                      >
                        <h3 style={{ fontFamily: "Sancreek" }}>Sancreek</h3>
                        <h6 style={{ fontFamily: "Goudy Bookletter" }}>
                          Goudy Bookletter
                        </h6>
                      </div>
                    </div>
                    <div
                      className="col-lg-4 col-md-6 col-sm-12"
                      style={{ padding: "10px" }}
                    >
                      <div
                        id="35"
                        onClick={() => {
                          focusInput(35);
                          setFontsArray((fontsArray) => [
                            ...fontsArray,
                            {
                              id: 35,
                              font1: "Knewave",
                              font2: "Yanone Kaffeesatz",
                            },
                          ]);
                        }}
                        style={{
                          textAlign: "center",
                          boxShadow: "0 4px 8px 0 rgba(0, 0, 0, 0.2)",
                          padding: "10px",
                        }}
                      >
                        <h3 style={{ fontFamily: "Knewave" }}>Knewave</h3>
                        <h6 style={{ fontFamily: "Yanone Kaffeesatz" }}>
                          Yanone Kaffeesatz
                        </h6>
                      </div>
                    </div>
                    <div
                      className="col-lg-4 col-md-6 col-sm-12"
                      style={{ padding: "10px" }}
                    >
                      <div
                        id="36"
                        onClick={() => {
                          focusInput(36);
                          setFontsArray((fontsArray) => [
                            ...fontsArray,
                            {
                              id: 36,
                              font1: "Viga",
                              font2: "Oxygen",
                            },
                          ]);
                        }}
                        style={{
                          textAlign: "center",
                          boxShadow: "0 4px 8px 0 rgba(0, 0, 0, 0.2)",
                          padding: "10px",
                        }}
                      >
                        <h3 style={{ fontFamily: "Viga" }}>Viga</h3>
                        <h6 style={{ fontFamily: "Oxygen" }}>Oxygen</h6>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </>
          ) : null}
        </div>
        {companyName === "" ? (
          <div className="container" style={{ fontFamily: "quicksans" }}>
            <div
              className="col-12"
              style={{
                textAlign: "center",
                marginTop: "100px",
                marginBottom: "100px",
              }}
            >
              <h2>How it works</h2>
            </div>

            <div className="row">
              <div
                className="col-lg-6 col-md-6 col-sm-12"
                style={{ textAlign: "center" }}
              >
                <img width="300" src={require("./img/compname.png")} />
                <br />
                <br />
              </div>
              <div
                className="col-lg-6 col-md-6 col-sm-12"
                style={{ textAlign: "justify" }}
              >
                <h3 style={{ textAlign: "center" }}>
                  Company<strong> Name</strong> & <strong>Fonts</strong>
                </h3>
                <br />
                <p>
                  A Company name is one of the things that lives a great
                  impression a memorable feeling that helps the user remember
                  you company.
                </p>
                <p>
                  Selecting the right font and is one of the most important
                  things you need to do for your company.
                </p>
              </div>
            </div>
            <br />
            <br />
            <br />
            <br />
            <div className="row">
              <div
                className="col-lg-6 col-md-6 col-sm-12"
                style={{ textAlign: "justify" }}
              >
                <h3 style={{ textAlign: "center" }}>
                  Company<strong> Slogan </strong>&<strong> Category</strong>
                </h3>
                <br />
                <p>
                  Company slogan a the quickest way to tell your clients/users
                  what your company is all about or what they value the most.
                </p>
                <p>
                  {" "}
                  Make sure to choose a slogan that aligns with the users
                  expectation and needs.
                </p>
              </div>

              <div
                className="col-lg-6 col-md-6 col-sm-12"
                style={{ textAlign: "center" }}
              >
                <img width="300" src={require("./img/compname2.png")} />
                <br />
              </div>
            </div>

            <br />
            <br />
            <br />
            <br />

            <div className="row">
              <div
                className="col-lg-6 col-md-6 col-sm-12"
                style={{ textAlign: "center" }}
              >
                <img width="300" src={require("./img/colors.PNG")} />
                <br />
                <br />
              </div>
              <div
                className="col-lg-6 col-md-6 col-sm-12"
                style={{ textAlign: "justify" }}
              >
                <h3 style={{ textAlign: "center" }}>
                  Company<strong> Colors</strong>
                </h3>
                <br />
                <p>
                  The combination of colors is a great way to create good
                  impressions.
                </p>

                <p>
                  Since color have meanings, selecting a color is not just
                  because you think it looks good, you need to ensure that the
                  meaning behind that color aligns with your company goals.
                </p>
              </div>
            </div>
            <br />
            <br />
            <br />
            <br />
            <div className="row">
              <div
                className="col-lg-6 col-md-6 col-sm-12"
                style={{ textAlign: "justify" }}
              >
                <h3 style={{ textAlign: "center" }}>
                  <strong>Result</strong>
                </h3>
                <br />
                <p>
                  If you make the right choices, you have a high chance of
                  ending um with a great logo.
                </p>
              </div>

              <div
                className="col-lg-6 col-md-6 col-sm-12"
                style={{ textAlign: "center" }}
              >
                <img width="300" src={require("./img/result.png")} />
              </div>
            </div>
          </div>
        ) : null}
        <Footer />
      </div>
    );
  }
}
