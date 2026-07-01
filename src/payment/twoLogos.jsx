import React, { useRef } from "react";
import localStorage from "localStorage";
import NavBar from "./../others/navbar";
import G1template from "./../horizontalTemplates/group1/template";
import G1templateColor from "./../horizontalTemplates/group1/templateColor";
import G1templateTextColor from "./../horizontalTemplates/group1/templateTextColor";
import G2template from "./../horizontalTemplates/group2/template";
import G2templateColor from "./../horizontalTemplates/group2/templateColor";
import G2templateTextColor from "./../horizontalTemplates/group2/templateTextColor";
import G3template from "./../horizontalTemplates/group3/template";
import G3templateColor from "./../horizontalTemplates/group3/templateColor";
import G3templateTextColor from "./../horizontalTemplates/group3/templateTextColor";
// vertical are under
import VerticalG1template from "./../verticalTemplates/group1/template";
import VerticalG1templateColor from "./../verticalTemplates/group1/templateColor";
import VerticalG1templateTextColor from "./../verticalTemplates/group1/templateTextColor";
import VerticalG2template from "./../verticalTemplates/group2/template";
import VerticalG2templateColor from "./../verticalTemplates/group2/templateColor";
import VerticalG2templateTextColor from "./../verticalTemplates/group2/templateTextColor";
import VerticalG3template from "./../verticalTemplates/group3/template";
import VerticalG3templateColor from "./../verticalTemplates/group3/templateColor";
import VerticalG3templateTextColor from "./../verticalTemplates/group3/templateTextColor";
import html2canvas from "html2canvas";

var logoSpecifications = JSON.parse(localStorage.getItem("logoSpecifications"));
var twologod;
if (localStorage.getItem("twologod")) {
  twologod = localStorage.getItem("twologod");
} else {
  twologod = null;
}

const showDiscount = () => {
  if (twologod !== "true") {
    if (
      window.confirm(
        "Do you want a special discount? Pay Standard Logo for Just $1.99!"
      )
    ) {
      window.location.href = "https://buy.stripe.com/4gw3dR8bE1av0Sc9AD";
    }
  }
};

export default function App() {
  const componentRef = useRef(null);
  const componentRef2 = useRef(null);

  const handleDownload = () => {
    if (componentRef.current) {
      html2canvas(componentRef.current, {
        useCORS: true,
        backgroundColor: null,
      }).then((canvas) => {
        const imgData = canvas.toDataURL("image/png");
        const link = document.createElement("a");
        link.href = imgData;
        link.download = "logo 1.png";
        link.click();
      });
    }

    handleDownload2();
  };

  const handleDownload2 = () => {
    if (componentRef2.current) {
      html2canvas(componentRef2.current, {
        useCORS: true,
        backgroundColor: null,
      }).then((canvas) => {
        const imgData = canvas.toDataURL("aimage/png");
        const link = document.createElement("a");
        link.href = imgData;
        link.download = "logo 2.png";
        link.click();
      });
    }
  };

  return (
    <div>
      <div className="container">
        <div
          className="col"
          style={{ marginTop: "50px", marginBottom: "10px" }}
        >
          <div
            className="card rounded-3 shadow-sm"
            style={{ backgroundColor: "#f2f2f2" }}
          >
            <div className="card-header py-3" style={{ textAlign: "center" }}>
              <h4 className="my-0 fw-normal">
                Standard{" "}
                <strong>
                  {twologod === "true"
                    ? "click in the button below to download"
                    : null}
                </strong>
              </h4>
            </div>
            <div
              className=""
              style={{
                margin: "auto",
                marginTop: "10px",
                marginBottom: "10px",
                backgroundColor: "white",
              }}
            >
              <div ref={componentRef}>
                {logoSpecifications.templateName === "hGroup1template" ? (
                  <div style={{ marginTop: "-20px" }}>
                    <G1template
                      watermark={twologod}
                      icon={logoSpecifications.cicon}
                      compName={logoSpecifications.cname}
                      compSlogan={logoSpecifications.cslogan}
                      compFonts={logoSpecifications.cfonts}
                    />
                  </div>
                ) : null}

                {logoSpecifications.templateName === "hGroup1templateColor" ? (
                  <div style={{ marginTop: "-20px" }}>
                    <G1templateColor
                      watermark={twologod}
                      icon={logoSpecifications.cicon}
                      compName={logoSpecifications.cname}
                      compSlogan={logoSpecifications.cslogan}
                      compFonts={logoSpecifications.cfonts}
                      compColor={logoSpecifications.ccolor}
                    />
                  </div>
                ) : null}

                {logoSpecifications.templateName ===
                "hGroup1templateTextColor" ? (
                  <div style={{ marginTop: "-20px" }}>
                    <G1templateTextColor
                      watermark={twologod}
                      icon={logoSpecifications.cicon}
                      compName={logoSpecifications.cname}
                      compSlogan={logoSpecifications.cslogan}
                      compFonts={logoSpecifications.cfonts}
                      compColor={logoSpecifications.ccolor}
                    />
                  </div>
                ) : null}

                {logoSpecifications.templateName === "hGroup2template" ? (
                  <div style={{ marginTop: "-20px" }}>
                    <G2template
                      watermark={twologod}
                      icon={logoSpecifications.cicon}
                      compName={logoSpecifications.cname}
                      compSlogan={logoSpecifications.cslogan}
                      compFonts={logoSpecifications.cfonts}
                    />
                  </div>
                ) : null}

                {logoSpecifications.templateName === "hGroup2templateColor" ? (
                  <div style={{ marginTop: "-20px" }}>
                    <G2templateColor
                      watermark={twologod}
                      icon={logoSpecifications.cicon}
                      compName={logoSpecifications.cname}
                      compSlogan={logoSpecifications.cslogan}
                      compFonts={logoSpecifications.cfonts}
                      compColor={logoSpecifications.ccolor}
                    />
                  </div>
                ) : null}

                {logoSpecifications.templateName ===
                "hGroup2templateTextColor" ? (
                  <div style={{ marginTop: "-20px" }}>
                    <G2templateTextColor
                      watermark={twologod}
                      icon={logoSpecifications.cicon}
                      compName={logoSpecifications.cname}
                      compSlogan={logoSpecifications.cslogan}
                      compFonts={logoSpecifications.cfonts}
                      compColor={logoSpecifications.ccolor}
                    />
                  </div>
                ) : null}

                {logoSpecifications.templateName === "hGroup3template" ? (
                  <div style={{ marginTop: "-20px" }}>
                    <G3template
                      watermark={twologod}
                      icon={logoSpecifications.cicon}
                      compName={logoSpecifications.cname}
                      compSlogan={logoSpecifications.cslogan}
                      compFonts={logoSpecifications.cfonts}
                      compColor={logoSpecifications.ccolor}
                    />
                  </div>
                ) : null}

                {logoSpecifications.templateName === "hGroup3templateColor" ? (
                  <div style={{ marginTop: "-20px" }}>
                    <G3templateColor
                      watermark={twologod}
                      icon={logoSpecifications.cicon}
                      compName={logoSpecifications.cname}
                      compSlogan={logoSpecifications.cslogan}
                      compFonts={logoSpecifications.cfonts}
                      compColor={logoSpecifications.ccolor}
                    />
                  </div>
                ) : null}

                {logoSpecifications.templateName ===
                "hGroup3templateTextColor" ? (
                  <div style={{ marginTop: "-20px" }}>
                    <G3templateTextColor
                      watermark={twologod}
                      icon={logoSpecifications.cicon}
                      compName={logoSpecifications.cname}
                      compSlogan={logoSpecifications.cslogan}
                      compFonts={logoSpecifications.cfonts}
                      compColor={logoSpecifications.ccolor}
                    />
                  </div>
                ) : null}

                {logoSpecifications.templateName === "vGroup1template" ? (
                  <div style={{ marginTop: "-20px" }}>
                    <VerticalG1template
                      watermark={twologod}
                      icon={logoSpecifications.cicon}
                      compName={logoSpecifications.cname}
                      compSlogan={logoSpecifications.cslogan}
                      compFonts={logoSpecifications.cfonts}
                      compColor={logoSpecifications.ccolor}
                    />
                  </div>
                ) : null}

                {logoSpecifications.templateName === "vGroup1templateColor" ? (
                  <div style={{ marginTop: "-20px" }}>
                    <VerticalG1templateColor
                      watermark={twologod}
                      icon={logoSpecifications.cicon}
                      compName={logoSpecifications.cname}
                      compSlogan={logoSpecifications.cslogan}
                      compFonts={logoSpecifications.cfonts}
                      compColor={logoSpecifications.ccolor}
                    />
                  </div>
                ) : null}

                {logoSpecifications.templateName ===
                "vGroup1templateTextColor" ? (
                  <div style={{ marginTop: "-20px" }}>
                    <VerticalG1templateTextColor
                      watermark={twologod}
                      icon={logoSpecifications.cicon}
                      compName={logoSpecifications.cname}
                      compSlogan={logoSpecifications.cslogan}
                      compFonts={logoSpecifications.cfonts}
                      compColor={logoSpecifications.ccolor}
                    />
                  </div>
                ) : null}

                {logoSpecifications.templateName === "vGroup2template" ? (
                  <div style={{ marginTop: "-20px" }}>
                    <VerticalG2template
                      watermark={twologod}
                      icon={logoSpecifications.cicon}
                      compName={logoSpecifications.cname}
                      compSlogan={logoSpecifications.cslogan}
                      compFonts={logoSpecifications.cfonts}
                      compColor={logoSpecifications.ccolor}
                    />
                  </div>
                ) : null}

                {logoSpecifications.templateName === "vGroup2templateColor" ? (
                  <div style={{ marginTop: "-20px" }}>
                    <VerticalG2templateColor
                      watermark={twologod}
                      icon={logoSpecifications.cicon}
                      compName={logoSpecifications.cname}
                      compSlogan={logoSpecifications.cslogan}
                      compFonts={logoSpecifications.cfonts}
                      compColor={logoSpecifications.ccolor}
                    />
                  </div>
                ) : null}

                {logoSpecifications.templateName ===
                "vGroup2templateTextColor" ? (
                  <div style={{ marginTop: "-20px" }}>
                    <VerticalG2templateTextColor
                      watermark={twologod}
                      icon={logoSpecifications.cicon}
                      compName={logoSpecifications.cname}
                      compSlogan={logoSpecifications.cslogan}
                      compFonts={logoSpecifications.cfonts}
                      compColor={logoSpecifications.ccolor}
                    />
                  </div>
                ) : null}

                {logoSpecifications.templateName === "vGroup3template" ? (
                  <div style={{ marginTop: "-20px" }}>
                    <VerticalG3template
                      watermark={twologod}
                      icon={logoSpecifications.cicon}
                      compName={logoSpecifications.cname}
                      compSlogan={logoSpecifications.cslogan}
                      compFonts={logoSpecifications.cfonts}
                      compColor={logoSpecifications.ccolor}
                    />
                  </div>
                ) : null}

                {logoSpecifications.templateName === "vGroup3templateColor" ? (
                  <div style={{ marginTop: "-20px" }}>
                    <VerticalG3templateColor
                      watermark={twologod}
                      icon={logoSpecifications.cicon}
                      compName={logoSpecifications.cname}
                      compSlogan={logoSpecifications.cslogan}
                      compFonts={logoSpecifications.cfonts}
                      compColor={logoSpecifications.ccolor}
                    />
                  </div>
                ) : null}

                {logoSpecifications.templateName ===
                "vGroup3templateTextColor" ? (
                  <div style={{ marginTop: "-20px" }}>
                    <VerticalG3templateTextColor
                      watermark={twologod}
                      icon={logoSpecifications.cicon}
                      compName={logoSpecifications.cname}
                      compSlogan={logoSpecifications.cslogan}
                      compFonts={logoSpecifications.cfonts}
                      compColor={logoSpecifications.ccolor}
                    />
                  </div>
                ) : null}
              </div>
            </div>
            <div
              onClick={showDiscount}
              className=""
              style={{
                margin: "auto",
                marginBottom: "10px",
                backgroundColor: "white",
                borderRadius: "200px",
                height: "400px",
              }}
            >
              <div ref={componentRef2}>
                {logoSpecifications.templateName === "hGroup1template" ? (
                  <div style={{ marginTop: "-20px" }}>
                    <G1template
                      watermark={twologod}
                      height="400px"
                      borderRadius="200px"
                      icon={logoSpecifications.cicon}
                      compName={logoSpecifications.cname}
                      compSlogan={logoSpecifications.cslogan}
                      compFonts={logoSpecifications.cfonts}
                    />
                  </div>
                ) : null}
                {logoSpecifications.templateName === "hGroup1templateColor" ? (
                  <div style={{ marginTop: "-20px" }}>
                    <G1templateColor
                      watermark={twologod}
                      height="400px"
                      borderRadius="200px"
                      icon={logoSpecifications.cicon}
                      compName={logoSpecifications.cname}
                      compSlogan={logoSpecifications.cslogan}
                      compFonts={logoSpecifications.cfonts}
                      compColor={logoSpecifications.ccolor}
                    />
                  </div>
                ) : null}
                {logoSpecifications.templateName ===
                "hGroup1templateTextColor" ? (
                  <div style={{ marginTop: "-20px" }}>
                    <G1templateTextColor
                      watermark={twologod}
                      height="400px"
                      borderRadius="200px"
                      icon={logoSpecifications.cicon}
                      compName={logoSpecifications.cname}
                      compSlogan={logoSpecifications.cslogan}
                      compFonts={logoSpecifications.cfonts}
                      compColor={logoSpecifications.ccolor}
                    />
                  </div>
                ) : null}
                {logoSpecifications.templateName === "hGroup2template" ? (
                  <div style={{ marginTop: "-20px" }}>
                    <G2template
                      watermark={twologod}
                      height="400px"
                      borderRadius="200px"
                      icon={logoSpecifications.cicon}
                      compName={logoSpecifications.cname}
                      compSlogan={logoSpecifications.cslogan}
                      compFonts={logoSpecifications.cfonts}
                    />
                  </div>
                ) : null}
                {logoSpecifications.templateName === "hGroup2templateColor" ? (
                  <div style={{ marginTop: "-20px" }}>
                    <G2templateColor
                      watermark={twologod}
                      height="400px"
                      borderRadius="200px"
                      icon={logoSpecifications.cicon}
                      compName={logoSpecifications.cname}
                      compSlogan={logoSpecifications.cslogan}
                      compFonts={logoSpecifications.cfonts}
                      compColor={logoSpecifications.ccolor}
                    />
                  </div>
                ) : null}
                {logoSpecifications.templateName ===
                "hGroup2templateTextColor" ? (
                  <div style={{ marginTop: "-20px" }}>
                    <G2templateTextColor
                      watermark={twologod}
                      height="400px"
                      borderRadius="200px"
                      icon={logoSpecifications.cicon}
                      compName={logoSpecifications.cname}
                      compSlogan={logoSpecifications.cslogan}
                      compFonts={logoSpecifications.cfonts}
                      compColor={logoSpecifications.ccolor}
                    />
                  </div>
                ) : null}
                {logoSpecifications.templateName === "hGroup3template" ? (
                  <div style={{ marginTop: "-20px" }}>
                    <G3template
                      watermark={twologod}
                      height="400px"
                      borderRadius="200px"
                      icon={logoSpecifications.cicon}
                      compName={logoSpecifications.cname}
                      compSlogan={logoSpecifications.cslogan}
                      compFonts={logoSpecifications.cfonts}
                      compColor={logoSpecifications.ccolor}
                    />
                  </div>
                ) : null}
                {logoSpecifications.templateName === "hGroup3templateColor" ? (
                  <div style={{ marginTop: "-20px" }}>
                    <G3templateColor
                      watermark={twologod}
                      height="400px"
                      borderRadius="200px"
                      icon={logoSpecifications.cicon}
                      compName={logoSpecifications.cname}
                      compSlogan={logoSpecifications.cslogan}
                      compFonts={logoSpecifications.cfonts}
                      compColor={logoSpecifications.ccolor}
                    />
                  </div>
                ) : null}
                {logoSpecifications.templateName ===
                "hGroup3templateTextColor" ? (
                  <div style={{ marginTop: "-20px" }}>
                    <G3templateTextColor
                      watermark={twologod}
                      height="400px"
                      borderRadius="200px"
                      icon={logoSpecifications.cicon}
                      compName={logoSpecifications.cname}
                      compSlogan={logoSpecifications.cslogan}
                      compFonts={logoSpecifications.cfonts}
                      compColor={logoSpecifications.ccolor}
                    />
                  </div>
                ) : null}
                {logoSpecifications.templateName === "vGroup1template" ? (
                  <div style={{ marginTop: "-20px" }}>
                    <VerticalG1template
                      watermark={twologod}
                      height="400px"
                      borderRadius="200px"
                      icon={logoSpecifications.cicon}
                      compName={logoSpecifications.cname}
                      compSlogan={logoSpecifications.cslogan}
                      compFonts={logoSpecifications.cfonts}
                      compColor={logoSpecifications.ccolor}
                    />
                  </div>
                ) : null}
                {logoSpecifications.templateName === "vGroup1templateColor" ? (
                  <div style={{ marginTop: "-20px" }}>
                    <VerticalG1templateColor
                      watermark={twologod}
                      height="400px"
                      borderRadius="200px"
                      icon={logoSpecifications.cicon}
                      compName={logoSpecifications.cname}
                      compSlogan={logoSpecifications.cslogan}
                      compFonts={logoSpecifications.cfonts}
                      compColor={logoSpecifications.ccolor}
                    />
                  </div>
                ) : null}
                {logoSpecifications.templateName ===
                "vGroup1templateTextColor" ? (
                  <div style={{ marginTop: "-20px" }}>
                    <VerticalG1templateTextColor
                      watermark={twologod}
                      height="400px"
                      borderRadius="200px"
                      icon={logoSpecifications.cicon}
                      compName={logoSpecifications.cname}
                      compSlogan={logoSpecifications.cslogan}
                      compFonts={logoSpecifications.cfonts}
                      compColor={logoSpecifications.ccolor}
                    />
                  </div>
                ) : null}
                {logoSpecifications.templateName === "vGroup2template" ? (
                  <div style={{ marginTop: "-20px" }}>
                    <VerticalG2template
                      watermark={twologod}
                      height="400px"
                      borderRadius="200px"
                      icon={logoSpecifications.cicon}
                      compName={logoSpecifications.cname}
                      compSlogan={logoSpecifications.cslogan}
                      compFonts={logoSpecifications.cfonts}
                      compColor={logoSpecifications.ccolor}
                    />
                  </div>
                ) : null}
                {logoSpecifications.templateName === "vGroup2templateColor" ? (
                  <div style={{ marginTop: "-20px" }}>
                    <VerticalG2templateColor
                      watermark={twologod}
                      height="400px"
                      borderRadius="200px"
                      icon={logoSpecifications.cicon}
                      compName={logoSpecifications.cname}
                      compSlogan={logoSpecifications.cslogan}
                      compFonts={logoSpecifications.cfonts}
                      compColor={logoSpecifications.ccolor}
                    />
                  </div>
                ) : null}
                {logoSpecifications.templateName ===
                "vGroup2templateTextColor" ? (
                  <div style={{ marginTop: "-20px" }}>
                    <VerticalG2templateTextColor
                      watermark={twologod}
                      height="400px"
                      borderRadius="200px"
                      icon={logoSpecifications.cicon}
                      compName={logoSpecifications.cname}
                      compSlogan={logoSpecifications.cslogan}
                      compFonts={logoSpecifications.cfonts}
                      compColor={logoSpecifications.ccolor}
                    />
                  </div>
                ) : null}
                {logoSpecifications.templateName === "vGroup3template" ? (
                  <div style={{ marginTop: "-20px" }}>
                    <VerticalG3template
                      watermark={twologod}
                      height="400px"
                      borderRadius="200px"
                      icon={logoSpecifications.cicon}
                      compName={logoSpecifications.cname}
                      compSlogan={logoSpecifications.cslogan}
                      compFonts={logoSpecifications.cfonts}
                      compColor={logoSpecifications.ccolor}
                    />
                  </div>
                ) : null}
                {logoSpecifications.templateName === "vGroup3templateColor" ? (
                  <div style={{ marginTop: "-20px" }}>
                    <VerticalG3templateColor
                      watermark={twologod}
                      height="400px"
                      borderRadius="200px"
                      icon={logoSpecifications.cicon}
                      compName={logoSpecifications.cname}
                      compSlogan={logoSpecifications.cslogan}
                      compFonts={logoSpecifications.cfonts}
                      compColor={logoSpecifications.ccolor}
                    />
                  </div>
                ) : null}
                {logoSpecifications.templateName ===
                "vGroup3templateTextColor" ? (
                  <div style={{ marginTop: "-20px" }}>
                    <VerticalG3templateTextColor
                      watermark={twologod}
                      height="400px"
                      borderRadius="200px"
                      icon={logoSpecifications.cicon}
                      compName={logoSpecifications.cname}
                      compSlogan={logoSpecifications.cslogan}
                      compFonts={logoSpecifications.cfonts}
                      compColor={logoSpecifications.ccolor}
                    />
                  </div>
                ) : null}
              </div>
            </div>
            <div
              className="col-5"
              style={{
                margin: "auto",
                marginBottom: "10px",
                backgroundColor: "white",
                borderRadius: "200px",
              }}
            >
              {twologod === "true" ? (
                <button
                  onClick={handleDownload}
                  type="button"
                  className="w-100 btn btn-lg"
                  style={{
                    backgroundColor: "green",
                    color: "#fff",
                  }}
                >
                  Download Now
                </button>
              ) : (
                <button
                  onClick={() => (window.location.href = "/paytwologo")}
                  type="button"
                  class="w-100 btn btn-lg"
                  style={{
                    backgroundColor: "#7431fa",
                    color: "#fff",
                  }}
                >
                  Free Download?
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
