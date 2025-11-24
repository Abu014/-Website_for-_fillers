import React from "react";
import { useNavigate, useParams } from "react-router-dom"; // Хук для получения параметров из URL
import "./ProductPage.css";
import { useDispatch, useSelector } from "react-redux";
import { addToCart } from "./../reduxComponent/action.js";
export default function ProductPage() {
  const navigate = useNavigate(); // Хук для навигации
  const dispatch = useDispatch(); // Хук для работы с Redux

  const { id } = useParams();
  const product = useSelector(
    (state) => state.products.find((p) => p.id === Number(id)) // Ищем товар в Redux
  );

  if (!product) return <div>Товар не найден.</div>;

  const handleAddToCart = () => {
    dispatch(addToCart(product)); // Используем экшен
    alert("Товар добавлен в корзину!");
  };
  const handleBuyNow = () => {
    dispatch(addToCart(product)); // Добавляем товар в корзину
    navigate("/cart"); // Перенаправляем в корзину
  };
  return (
    <div className="product-page">
      <div className="product-details">
        <div className="product-image">
          <img src={product.img} alt={product.name} />
        </div>
        <div className="product-info">
          <h2>{product.name}</h2>
          <p>Описание: {product.description}</p>
          <p>
            <strong>Цена:</strong> {product.price} KZT
          </p>
          <button className="buy-button" onClick={handleBuyNow}>
            Купить
          </button>
          <button className="buy-button" onClick={handleAddToCart}>
            Добавить в корзину
          </button>
        </div>
      </div>
    </div>
  );
}
