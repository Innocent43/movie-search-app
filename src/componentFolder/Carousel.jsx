import React, { useState } from "react";
import { useEffect } from "react";
import img1 from "../assets/images1.jfif";
import img2 from "../assets/images2.jfif";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";

function Carousel() {
  const [item, setItems] = useState([]);
  useEffect(() => {
    fetch("https://api.tvmaze.com/shows?page=1")
      .then((res) => res.json())
      .then((data) => {
        setItems(data);
      });
  }, []);
  const images = item
    .slice(0, 30)
    .map((item) => item.image?.medium)
    .filter(Boolean);
  const [current, setCurrent] = useState(0);
  useEffect(() => {
    if (images.length === 0) return;
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % images.length);
    }, 4000);
    return () => clearInterval(timer);
    if (images.length === 0) return <h1>Loading...</h1>;
  }, [images.length]);

  return (
    <div className="carousel">
      <img src={images[current % images.length]} alt="image" className="img" />
      <img
        src={images[(current + 1) % images.length]}
        alt="image"
        className="img"
      />
      <img
        src={images[(current + 2) % images.length]}
        alt="image"
        className="img"
      />
    </div>
  );
}

export default Carousel;

// export function Scroll() {
//   const [current, setCurrent] = useState(0);
//   const images = [img1, img2, img2, img1, img1, img2];

//   useEffect(() => {
//     const timer = setInterval(() => {
//       setCurrent((prev) => (prev + 1) % images.length);
//     }, 1000);
//     return () => clearInterval(timer);
//   }, []);

//   return (
//     <div className="caroWindow">
//       <div
//         className="wrapper"
//         style={{ transform: `translateX(-${current * 30}%)` }}
//       >
//         {images.map((img) => (
//           <img key={img.id} src={img} alt="image" />
//         ))}
//       </div>
//     </div>
//   );
// }

export function SecondSCroll() {
  const [items, setItems] = useState([]);
  useEffect(() => {
    fetch("https://api.tvmaze.com/shows?page=1")
      .then((res) => res.json())
      .then((data) => {
        setItems(data);
      });
  }, []);
  const image = items
    .slice(30, 50)
    .map((item) => item.image?.medium)
    .filter(Boolean);

  const [emblaRef] = useEmblaCarousel({ loop: true }, [
    Autoplay({ delay: 3000 }),
  ]);
  return (
    <div ref={emblaRef} className="secondcaro">
      <div className="secSCrwrapper">
        {image.map((img, i) => (
          <div className="" key={i}>
            <img src={img} alt="" />
          </div>
        ))}
      </div>
    </div>
  );
}
