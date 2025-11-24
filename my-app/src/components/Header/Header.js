import React, { useState } from "react";
import "./Header.css";
import { Link } from "react-router-dom";
import CartIcon from "../CartIcon/CartIcon";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <header className="header">
      <Link className="logo" to="/">
        PerfectContour
      </Link>
      <nav className={`navbar ${isOpen ? "active" : ""}`}>
        <ul>
          <li>
            <Link className="header-link" to="/catalog">
              Каталог
            </Link>
          </li>
          <li>
            <Link className="header-link" to="/sale">
              Акции
            </Link>
          </li>
          <li>
            <Link className="header-link" to="/about">
              О нас
            </Link>
          </li>
          <li>
            <Link className="header-link" to="/delivery">
              Доставка
            </Link>
          </li>
          <li>
            <Link className="header-link" to="/cart">
              <CartIcon />
            </Link>
          </li>
        </ul>
      </nav>
      <button className="burger" onClick={() => setIsOpen(!isOpen)}>
        <div className="bar"></div>
        <div className="bar"></div>
        <div className="bar"></div>
      </button>
    </header>
  );
}
