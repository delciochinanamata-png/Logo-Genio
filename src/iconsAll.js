import React from "react";

import HorizontalG1 from "./horizontalTemplates/group1/groupOneIndex";
import HorizontalG2 from "./horizontalTemplates/group2/groupTwoIndex";
import HorizontalG3 from "./horizontalTemplates/group3/groupThreeIndex";
// vertical is are under
import VerticalG1 from "./verticalTemplates/group1/groupOneIndex";
import VerticalG2 from "./verticalTemplates/group2/groupTwoIndex";
import VerticalG3 from "./verticalTemplates/group3/groupThreeIndex";

export default function App(props) {
  const compName = props.compName;
  const compSlogan = props.compSlogan;
  const compColor = props.compColor;
  const compFonts = props.compFonts;

  //console.log(props);

  return (
    <div>
      <></>
      <br />
      <br />
      <div>
        <HorizontalG1
          icons={props.icons}
          compName={compName}
          compSlogan={compSlogan}
          compColor={compColor}
          compFonts={compFonts}
        />
      </div>
      <br />
      <></>
      <br />

      <div>
        <VerticalG1
          icons={props.icons}
          compName={compName}
          compSlogan={compSlogan}
          compColor={compColor}
          compFonts={compFonts}
        />
      </div>
      <br />

      <></>
      <br />
      <div>
        <HorizontalG2
          icons={props.icons}
          compName={compName}
          compSlogan={compSlogan}
          compColor={compColor}
          compFonts={compFonts}
        />
      </div>
      <br />
      <></>
      <br />
      <div>
        <VerticalG2
          icons={props.icons}
          compName={compName}
          compSlogan={compSlogan}
          compColor={compColor}
          compFonts={compFonts}
        />
      </div>
      <br />
      <></>
      <br />

      <div>
        <HorizontalG3
          icons={props.icons}
          compName={compName}
          compSlogan={compSlogan}
          compColor={compColor}
          compFonts={compFonts}
        />
      </div>
      <br />
      <></>
      <br />
      <div>
        <VerticalG3
          icons={props.icons}
          compName={compName}
          compSlogan={compSlogan}
          compColor={compColor}
          compFonts={compFonts}
        />
      </div>
      <br />
      <></>
      <br />
      <div>
        <HorizontalG1
          icons={props.icons}
          compName={compName}
          compSlogan={compSlogan}
          compColor={compColor}
          compFonts={compFonts}
        />
      </div>
      <br />
      <></>
      <br />
      <div>
        <VerticalG1
          icons={props.icons}
          compName={compName}
          compSlogan={compSlogan}
          compColor={compColor}
          compFonts={compFonts}
        />
      </div>
      <br />
      <></>
      <br />
      <div>
        <HorizontalG2
          icons={props.icons}
          compName={compName}
          compSlogan={compSlogan}
          compColor={compColor}
          compFonts={compFonts}
        />
      </div>
      <br />
      <></>
      <br />
      <div>
        <VerticalG2
          icons={props.icons}
          compName={compName}
          compSlogan={compSlogan}
          compColor={compColor}
          compFonts={compFonts}
        />
      </div>
      <br />
      <></>
      <br />
      <div>
        <HorizontalG3
          icons={props.icons}
          compName={compName}
          compSlogan={compSlogan}
          compColor={compColor}
          compFonts={compFonts}
        />
      </div>
      <br />
      <></>
      <br />
      <div>
        <VerticalG3
          icons={props.icons}
          compName={compName}
          compSlogan={compSlogan}
          compColor={compColor}
          compFonts={compFonts}
        />
      </div>
    </div>
  );
}
