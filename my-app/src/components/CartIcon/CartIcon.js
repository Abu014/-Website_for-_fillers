import React from "react";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import "./CartIcon.css";

export default function CartIcon() {
  const navigate = useNavigate();
  const cartItems = useSelector((state) => state.cart); // Достаем корзину из Redux
  // Считаем общее количество товаров в корзине
  const totalItems = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );
  return (
    <div className="cart-icon" onClick={() => navigate("/cart")}>
      🛒
      {totalItems > 0 && (
        <span className="cart-count">{totalItems}</span> // Отображаем общее количество товаров
      )}
    </div>
  );
}
