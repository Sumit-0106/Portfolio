import React, { useRef } from "react";
import "./Nav.css";
import { Link } from "react-scroll";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";

function Nav() {
  const menu = useRef(null);
  const mobile = useRef(null);

  useGSAP(() => {
    let t1 = gsap.timeline();
    t1.from("nav h1", {
      y: 100,
      opacity: 0,
      duration: 0.7,
      opacity: 0,
    });

    t1.from("nav ul li", {
      y: 100,
      opacity: 0,
      duration: 0.1,
      opacity: 0,
      stagger: 1,
    });
  });

  const toggleMenu = () => {
    mobile.current?.classList.toggle("activemobile");
    menu.current?.classList.toggle("activeham");
  };

  return (
    <nav>
      <h1>PORTFOLIO</h1>

      <ul className="desktopmenu">
        {["home", "about", "contact", "project"].map((item) => (
          <Link
            key={item}
            to={item}
            activeClass="active"
            spy={true}
            smooth={true}
            offset={-70}
            duration={500}
          >
            <li>{item.toUpperCase()}</li>
          </Link>
        ))}
      </ul>

      <div className="hamburger" ref={menu} onClick={toggleMenu}>
        <div className="ham"></div>
        <div className="ham"></div>
        <div className="ham"></div>
      </div>

      <ul className="mobilemenu" ref={mobile}>
        {["home", "about", "contact", "project"].map((item) => (
          <Link
            key={item}
            to={item}
            activeClass="active"
            spy={true}
            smooth={true}
            offset={-70}
            duration={500}
            onClick={toggleMenu}
          >
            <li>{item.toUpperCase()}</li>
          </Link>
        ))}
      </ul>
    </nav>
  );
}

export default Nav;
