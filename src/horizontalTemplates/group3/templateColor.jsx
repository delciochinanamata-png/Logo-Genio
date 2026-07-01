import React, { useState, useEffect } from "react";
import GoogleFontLoader from "react-google-font-loader";
import invertColor from "invert-color";
import background from "./../../img/watermark_white.png";

function logoDetails(cicon, cname, cslogan, cfonts, ccolor) {
  const myObj = {
    templateName: "hGroup3templateColor",
    cicon: cicon,
    cname: cname,
    cslogan: cslogan,
    cfonts: cfonts,
    ccolor: ccolor,
  };

  localStorage.setItem("logoSpecifications", JSON.stringify(myObj));

  window.location.href = "/payment";
}

export default function App(props) {
  //console.log(props.icon);
  const compBorderRadius = props.borderRadius;
  const compHeight = props.height;
  const compIcon = props.icon;
  const compName = props.compName;
  const compSlogan = props.compSlogan;
  const compColor = props.compColor;
  const compFonts = props.compFonts;

  const [fontOne, setFontOne] = useState("");
  const [fontTwo, setFontTwo] = useState("");

  useEffect(() => {
    setFontOne(compFonts.font1);
    setFontTwo(compFonts.font2);
  }, []);

  return (
    <div
      onClick={() =>
        logoDetails(compIcon, compName, compSlogan, compFonts, compColor)
      }
      className="col-lg-4 col-mg-6 col-sm-12 "
      style={{ minWidth: "400px", cursor: "pointer", marginTop: "20px" }}
    >
      <div
        className="col-12 d-flex justify-content-center d-flex align-items-center"
        style={{
          height: compHeight != null ? compHeight : "250px",
          borderRadius: compBorderRadius != null ? compBorderRadius : "0px",
          backgroundColor: compColor,
          ...(props.watermark === "true"
            ? {}
            : { backgroundImage: `url(${background})` }),
          backgroundRepeat: "repeat",
        }}
      >
        <div
          className="App"
          style={{
            height: "80px",
            padding: "10px",
            maxWidth: "max-content",
          }}
        >
          <GoogleFontLoader
            fonts={[
              {
                font: fontOne,
              },
              {
                font: fontTwo,
              },
            ]}
            subsets={["cyrillic-ext", "greek"]}
          />
          <div
            style={{
              borderRadius: "3px",
              float: "left",
            }}
          >
            <img
              height="70"
              src={compIcon}
              alt="new"
              style={{
                borderRadius: "5px",
                padding: "5px",
                backgroundColor: invertColor(compColor, {
                  black: "#fff",
                  white: "#fff",
                }),
              }}
            />
          </div>

          <div
            style={{
              float: "left",
              marginLeft: "5px",
              width: "max-content",
              textAlign: "center",
            }}
          >
            <h2
              style={{
                fontFamily: fontOne,
                color: invertColor(compColor, true),
              }}
            >
              {compName}
            </h2>
            <div style={{ paddingRight: "10px", paddingLeft: "10px" }}>
              <div
                style={{
                  borderBottom:
                    "2px solid " + invertColor(compColor, true) + "",
                  height: "10px",
                  lineHeight: "0.1em",
                }}
              ></div>
              <h6
                style={{
                  marginTop: "-15px",
                  fontFamily: fontTwo,
                }}
              >
                <em
                  style={{
                    color: invertColor(compColor, true),
                    backgroundColor: compColor,
                    paddingLeft: "5px",
                    paddingRight: "5px",
                    fontStyle: "normal",
                  }}
                >
                  {compSlogan}
                </em>
              </h6>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
