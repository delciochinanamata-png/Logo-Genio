import "./styles.css";
import React, { useEffect, useState } from "react";
import IconsAll from "./iconsAll";
import axios from "axios";
import localStorage from "localStorage";
import NavBar from "./others/navbar";
import Footer from "./others/footer";

function removeStor() {
  localStorage.setItem("onelogod", "");
  localStorage.setItem("twologod", "");
}

const logoDetails = JSON.parse(localStorage.getItem("logoDetails"));

export default function App() {
  removeStor();

  const [iconsArray, setIconsArray] = useState(null);

  const compName = logoDetails.searchCompName;
  const compSlogan = logoDetails.searchCompSlogan;
  const compCategory = logoDetails.searchCompCategory;
  const compColor = logoDetails.searchCompPrefColor;
  const compFonts = logoDetails.searchCompFontArray;

  //console.log(logoDetails);

  //getting token

  const getLogos = () => {

        const AuthStr = "Bearer ".concat(process.env.REACT_APP_FLATICON);
 
          axios
            .get(
              "https://iconfinder-api-auth.herokuapp.com/v4/icons/search?query=" +
                compCategory +
                "&count=70&premium=0%vector=0",
              { headers: { Authorization: AuthStr } }
            )
            .then((response) => {
              // If request is good...
              //setIconsArray(response.data.icons);



              const filtered = response.data.icons.filter((icon)=>{

                return icon.raster_sizes[7] !== undefined

              })


              setIconsArray(filtered);

              if (response.data.icons === 0) {
                alert(
                  "Infelizmente não temos icons para a categoria que nos forneceu, tente outra categoria por favor!"
                );
                window.location.href = "/";
              }
            })
            .catch((error) => {
              // console.log("error 2 " + error);
            });
       
  };

  const addLetterLogos = () => {
   
      const AuthStr = "Bearer ".concat(process.env.REACT_APP_FLATICON);
 
      axios
        .get(
          "https://iconfinder-api-auth.herokuapp.com/v4/icons/search?query="  +
          compName.charAt(0) +
            "%20letter&count=70&premium=0%vector=0",
          { headers: { Authorization: AuthStr } }
        )
        .then((response) => {
          // If request is good...
          //setIconsArray(response.data.icons);



          const filtered = response.data.icons.filter((icon)=>{

            return icon.raster_sizes[7] !== undefined

          })


          setIconsArray([...iconsArray, ...filtered]);

          if (response.data.icons === 0) {
            alert(
              "Infelizmente não temos icons para a categoria que nos forneceu, tente outra categoria por favor!"
            );
            window.location.href = "/";
          }
        })
        .catch((error) => {
          // console.log("error 2 " + error);
        });
  };

  useEffect(() => {
    getLogos();
  }, []);



  if (iconsArray !== null && iconsArray.length < 150) {
    addLetterLogos();
  }

  if (iconsArray) {
    //console.log(iconsArray);

    return (
      <div>
        <NavBar />
        <div style={{ backgroundColor: "#f2f2f2" }}>
          <IconsAll
            icons={iconsArray}
            compName={compName}
            compSlogan={compSlogan}
            compColor={compColor}
            compFonts={compFonts}
          />
        </div>
        <a
          className="col-10 btn"
          href="/getlogos"
          role="button"
          style={{
            backgroundColor: "#7431fa",
            color: "#fff",
            margin: "0 auto",
            display: "block",
            marginTop: "30px",
            marginBottom: "30px",
          }}
        >
          Start all over
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="20"
            height="20"
            fill="currentColor"
            className="bi bi-arrow-clockwise"
            viewBox="0 0 16 16"
          >
            <path
              fill-rule="evenodd"
              d="M8 3a5 5 0 1 0 4.546 2.914.5.5 0 0 1 .908-.417A6 6 0 1 1 8 2v1z"
            />
            <path d="M8 4.466V.534a.25.25 0 0 1 .41-.192l2.36 1.966c.12.1.12.284 0 .384L8.41 4.658A.25.25 0 0 1 8 4.466z" />
          </svg>
        </a>
        <Footer />
      </div>
    );
  } else {
    return (
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          height: "100vh",
        }}
      >
        <img src={require("./img/loading.gif")} alt="logo" />
      </div>
    );
  }
}
