import React, { useState, useEffect } from "react";
import GoogleFontLoader from "react-google-font-loader";
import background from "./../../img/watermark.png";

function logoDetails(cicon, cname, cslogan, cfonts, ccolor) {
  const myObj = {
    templateName: "hGroup2templateTextColor",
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
          ...(props.watermark === "true"
            ? {}
            : {
                backgroundImage: `url(${background})`,
                backgroundColor: "white",
              }),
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
              float: "left",
              borderRight: "2px solid #111",
              paddingRight: "6px",
            }}
          >
            <img height="70" src={compIcon} alt="new" />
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
                color: compColor,
              }}
            >
              {compName}
            </h2>
            <h6
              style={{
                fontFamily: fontTwo,
                color: compColor,
              }}
            >
              {compSlogan}
            </h6>
          </div>
        </div>
      </div>
    </div>
  );
}
