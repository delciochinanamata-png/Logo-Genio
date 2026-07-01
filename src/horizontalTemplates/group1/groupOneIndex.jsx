import React, { useRef } from "react";
import Template from "./template";
import TemplateTextColor from "./templateTextColor";
import TemplateColor from "./templateColor";

import GoogleFontLoader from "react-google-font-loader";

export default function App(props) {
  const compName = props.compName;
  const compSlogan = props.compSlogan;
  const compColor = props.compColor;
  const compFonts = props.compFonts;

  function getRandomImg() {
    const randomIndex = Math.floor(Math.random() * props.icons.length);
    return randomIndex;
  }

  function getRandomColor() {
    const randomIndex = Math.floor(Math.random() * 4);
    return randomIndex;
  }



  return (
    <div className="container " style={{ minWidth: "100%" }}>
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
        style={{
          textAlign: "center",
          margin: "20px",
          fontFamily: "Quicksans",
          fontWeight: "bold",
          color: "#808080",
        }}
      >
        Horizontal: group 1
        <div
          style={{
            borderTop: "1px solid #808080",
            height: "1px",
            lineHeight: "0.1em",
          }}
        ></div>
      </div>
      <div className="row">
        <Template
          icon={props.icons[getRandomImg()].raster_sizes[7].formats[0].preview_url}
          compName={compName}
          compSlogan={compSlogan}
          compColor={compColor}
          compFonts={compFonts[0]}
        />
        <Template
          icon={props.icons[getRandomImg()].raster_sizes[7].formats[0].preview_url}
          compName={compName}
          compSlogan={compSlogan}
          compColor={compColor}
          compFonts={compFonts[1]}
        />
        <Template
          icon={props.icons[getRandomImg()].raster_sizes[7].formats[0].preview_url}
          compName={compName}
          compSlogan={compSlogan}
          compColor={compColor}
          compFonts={compFonts[2]}
        />
        <Template
          icon={props.icons[getRandomImg()].raster_sizes[7].formats[0].preview_url}
          compName={compName}
          compSlogan={compSlogan}
          compColor={compColor}
          compFonts={compFonts[3]}
        />

        <Template
          icon={props.icons[getRandomImg()].raster_sizes[7].formats[0].preview_url}
          compName={compName}
          compSlogan={compSlogan}
          compColor={compColor}
          compFonts={compFonts[0]}
        />
        <Template
          icon={props.icons[getRandomImg()].raster_sizes[7].formats[0].preview_url}
          compName={compName}
          compSlogan={compSlogan}
          compColor={compColor}
          compFonts={compFonts[1]}
        />
        <Template
          icon={props.icons[getRandomImg()].raster_sizes[7].formats[0].preview_url}
          compName={compName}
          compSlogan={compSlogan}
          compColor={compColor}
          compFonts={compFonts[2]}
        />
        <Template
          icon={props.icons[getRandomImg()].raster_sizes[7].formats[0].preview_url}
          compName={compName}
          compSlogan={compSlogan}
          compColor={compColor}
          compFonts={compFonts[3]}
        />

        <TemplateTextColor
          icon={props.icons[getRandomImg()].raster_sizes[7].formats[0].preview_url}
          compName={compName}
          compSlogan={compSlogan}
          compColor={compColor[0]}
          compFonts={compFonts[0]}
        />
        <TemplateTextColor
          icon={props.icons[getRandomImg()].raster_sizes[7].formats[0].preview_url}
          compName={compName}
          compSlogan={compSlogan}
          compColor={compColor[0]}
          compFonts={compFonts[1]}
        />
        <TemplateTextColor
          icon={props.icons[getRandomImg()].raster_sizes[7].formats[0].preview_url}
          compName={compName}
          compSlogan={compSlogan}
          compColor={compColor[0]}
          compFonts={compFonts[2]}
        />
        <TemplateTextColor
          icon={props.icons[getRandomImg()].raster_sizes[7].formats[0].preview_url}
          compName={compName}
          compSlogan={compSlogan}
          compColor={compColor[0]}
          compFonts={compFonts[3]}
        />
        <TemplateTextColor
          icon={props.icons[getRandomImg()].raster_sizes[7].formats[0].preview_url}
          compName={compName}
          compSlogan={compSlogan}
          compColor={compColor[0]}
          compFonts={compFonts[0]}
        />
        <TemplateTextColor
          icon={props.icons[getRandomImg()].raster_sizes[7].formats[0].preview_url}
          compName={compName}
          compSlogan={compSlogan}
          compColor={compColor[0]}
          compFonts={compFonts[1]}
        />
        <TemplateTextColor
          icon={props.icons[getRandomImg()].raster_sizes[7].formats[0].preview_url}
          compName={compName}
          compSlogan={compSlogan}
          compColor={compColor[0]}
          compFonts={compFonts[2]}
        />
        <TemplateTextColor
          icon={props.icons[getRandomImg()].raster_sizes[7].formats[0].preview_url}
          compName={compName}
          compSlogan={compSlogan}
          compColor={compColor[0]}
          compFonts={compFonts[3]}
        />
        <TemplateColor
          icon={props.icons[getRandomImg()].raster_sizes[7].formats[0].preview_url}
          compName={compName}
          compSlogan={compSlogan}
          compColor={compColor[getRandomColor()]}
          compFonts={compFonts[0]}
        />
        <TemplateColor
          icon={props.icons[getRandomImg()].raster_sizes[7].formats[0].preview_url}
          compName={compName}
          compSlogan={compSlogan}
          compColor={compColor[getRandomColor()]}
          compFonts={compFonts[1]}
        />
        <TemplateColor
          icon={props.icons[getRandomImg()].raster_sizes[7].formats[0].preview_url}
          compName={compName}
          compSlogan={compSlogan}
          compColor={compColor[getRandomColor()]}
          compFonts={compFonts[2]}
        />
        <TemplateColor
          icon={props.icons[getRandomImg()].raster_sizes[7].formats[0].preview_url}
          compName={compName}
          compSlogan={compSlogan}
          compColor={compColor[getRandomColor()]}
          compFonts={compFonts[3]}
        />
        <TemplateColor
          icon={props.icons[getRandomImg()].raster_sizes[7].formats[0].preview_url}
          compName={compName}
          compSlogan={compSlogan}
          compColor={compColor[getRandomColor()]}
          compFonts={compFonts[0]}
        />
        <TemplateColor
          icon={props.icons[getRandomImg()].raster_sizes[7].formats[0].preview_url}
          compName={compName}
          compSlogan={compSlogan}
          compColor={compColor[getRandomColor()]}
          compFonts={compFonts[1]}
        />
        <TemplateColor
          icon={props.icons[getRandomImg()].raster_sizes[7].formats[0].preview_url}
          compName={compName}
          compSlogan={compSlogan}
          compColor={compColor[getRandomColor()]}
          compFonts={compFonts[2]}
        />
        <TemplateColor
          icon={props.icons[getRandomImg()].raster_sizes[7].formats[0].preview_url}
          compName={compName}
          compSlogan={compSlogan}
          compColor={compColor[getRandomColor()]}
          compFonts={compFonts[3]}
        />
      </div>
    </div>
  );
}
