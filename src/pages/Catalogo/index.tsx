import "./style.css";
import Tenis from "../../assets/nike-air-jordan-mid-removebg-preview.png";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useLayoutEffect } from "react";

export default function Catalogo() {
  useLayoutEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    gsap.to(".tenis", {
      x: 0,
      opacity: 1,
      scrollTrigger: {
        trigger: ".grid_tenis",
        // markers: true,
        start: "top 100px",
        end: "bottom 500px",
        scrub: true,
      },
    });

    return () => {
      gsap.killTweensOf(".tenis");
    };
  }, []);

  return (
    <>
      <main>
        <section className="container">
          <div className="details">
            <div className="text">
              <span className="gender">men's shoes</span>
              <span className="model_shoes">nike air jordan</span>
              <span className="description">
                Experience the iconic style and unmatched comfort of the Nike
                Air Jordan, designed for performance and everyday wear. A
                timeless sneaker that blends innovation with heritage.
              </span>
            </div>

            <div className="grid_bubble">
              <div className="bubble-wrapper">
                <div className="bubble bubble0"></div>
                <div className="bubble bubble1"></div>
                <div className="bubble bubble2"></div>
                <div className="bubble bubble3"></div>
                <div className="bubble bubble4"></div>
                <div className="bubble bubble5"></div>
              </div>
              <div className="grid_tenis">
                <img className="tenis" src={Tenis}></img>
                <div className="box-shadow"></div>
              </div>
              <div className="list_colum">
                <p className="list_colum">size</p>
                <ul className="size">
                  <li>35</li>
                  <li>36</li>
                  <li>37</li>
                </ul>
                <ul className="size">
                  <li>38</li>
                  <li>39</li>
                  <li>41</li>
                  <li>42</li>
                </ul>
              </div>
            </div>
          </div>

          <div className="teste2 ">
            <div className="texto2"></div>
            <div className="tenis2"></div>
            <div className="size2"></div>
          </div>
        </section>
      </main>

      <main>
        <section className="container transition">
          <div className="details">
            <div className="glass-card">
              <div className="text">
                <span className="gender">men's shoes</span>
                <span className="model_shoes">nike air jordan</span>
                <span className="description">
                  Experience the iconic style and unmatched comfort of the Nike
                  Air Jordan, designed for performance and everyday wear. A
                  timeless sneaker that blends innovation with heritage.
                </span>
              </div>
            </div>

            {/* <div className="bubble"></div> */}
            <div className="grid_bubble">
              <div className="bubble-wrapper">
                <div className="bubble bubble0"></div>
                <div className="bubble bubble1"></div>
                <div className="bubble bubble2"></div>
                <div className="bubble bubble3"></div>
                <div className="bubble bubble4"></div>
                <div className="bubble bubble5"></div>
              </div>

              <div className="grid_tenis">
                <img className="tenis" src={Tenis}></img>
                <div className="box-shadow"></div>
              </div>
              <div className="list_colum">
                <p className="list_colum">size</p>
                <ul className="size">
                  <li>35</li>
                  <li>36</li>
                  <li>37</li>
                </ul>
                <ul className="size">
                  <li>38</li>
                  <li>39</li>
                  <li>41</li>
                  <li>42</li>
                </ul>
                <button className="button_compra">buy</button>
              </div>
            </div>
          </div>
          <div className="teste2 "></div>
          <div className="texto2"></div>
          <div className="tenis2"></div>
          <div className="size2"></div>
        </section>
      </main>
    </>
  );
}
