import React, { useState } from "react";
import { useEffect } from "react";
import ShowCard from "../componentFolder/ShowCard";
import { GiHamburgerMenu } from "react-icons/gi";
import App from "../App";
import Carousel from "../componentFolder/Carousel";
import { SecondSCroll } from "../componentFolder/Carousel";

function Home({ toggleTheme }) {
  const [search, setSearch] = useState("");
  const [showOnce, setShowOnce] = useState([]);
  const [list, setList] = useState([]);
  const [visible, setVisible] = useState(10);
  const [display, setDisplay] = useState(10);

  useEffect(() => {
    fetch("https://api.tvmaze.com/shows?page=1")
      .then((res) => res.json())
      .then((data) => {
        const mapItem = data.map((show) => ({ show: show }));
        setShowOnce(mapItem);

        console.log(showOnce);
      });
  }, []);
  useEffect(() => {
    if (!search) return;
    fetch(`https://api.tvmaze.com/search/shows?q=${search}`)
      .then((res) => res.json())
      .then((data) => {
        setList(data);
      });
  }, [search]);
  const show = search ? visible : display;
  const add = () => {
    if (search) setVisible(visible + 10);
    else {
      setDisplay(display + 10);
    }
  };

  const displayData = search ? list : showOnce;
  return (
    <div className="homediv">
      <h3 className="nonedestop">ZYVEN MOVIE PLATFORM</h3>
      {/* <span onClick={showToggle}>
        <GiHamburgerMenu />
      </span> */}
      <h1>SEARCH FOR YOUR PREFERED MOVIE</h1>
      <button onClick={toggleTheme}>LIGHT THEME</button>
      <div className="searchdiv">
        <input
          placeholder="Search for movie"
          value={search}
          type="Search"
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>{" "}
      <div className="showcardgrid">
        {displayData.slice(0, show).map((item) => (
          <ShowCard key={item.show.id} show={item.show} />
        ))}
      </div>
      <button onClick={add}>view more</button>
      <Carousel />
      <SecondSCroll />
    </div>
  );
}

export default Home;
