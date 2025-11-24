import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import "./CartPage.css";
import {
  clearCart,
  decreaseQuantity,
  increaseQuantity,
  removeFromCart,
} from "../reduxComponent/action";
import OrderPage from "../OrderPage/OrderPage";

export default function CartPage() {
  const [showOrderForm, setShowOrderForm] = useState(false);
  const cartItems = useSelector((state) => state.cart);
  const dispatch = useDispatch();

  const handleOpenOrderForm = () => {
    setShowOrderForm(true); // Открытие формы
  };
  const handleCloseOrderForm = () => {
    setShowOrderForm(false); // Закрытие формы
  };
  // Функция для удаления товара из корзины
  const handleRemoveItem = (productId) => {
    dispatch(removeFromCart(productId));
  };
  // Функция для удаления товара из корзины (уменьшаем количество на 1)
  const handleDecreaseQuantity = (productId) => {
    dispatch(decreaseQuantity(productId));
  };
  // Функция для увеличения количества товара
  const handleIncreaseQuantity = (productId) => {
    dispatch(increaseQuantity(productId));
  };
  // Функция для очистки корзины
  const handleClearCart = () => {
    dispatch(clearCart());
  };

  // Считаем общую сумму товаров в корзине
  const totalPrice = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  // Считаем общее количество товаров
  const totalItems = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  return (
    <div className="cart">
      <p className="cart-title">Корзина</p>
      {cartItems.length === 0 ? (
        <p className="cart-clear">Ваша корзина пуста.</p>
      ) : (
        <div className="full-cart">
          <p>Общая сумма: {totalPrice} ₽</p>
          <p>Общее количество товаров:{totalItems}</p>
          <button className="clear-btn" onClick={handleClearCart}>
            Очистить корзину
          </button>
          {cartItems.map((item, index) => (
            <div className="cart-info" key={index}>
              <img className="cart-img" src={item.img} alt={item.name} />
              <div className="cart-sum">
                {item.name} - {item.price} KZT x {item.quantity} шт
                <button
                  onClick={() => handleDecreaseQuantity(item.id)}
                  style={{ fontSize: "20px" }}
                >
                  -
                </button>
                <button
                  onClick={() => handleIncreaseQuantity(item.id)}
                  style={{ fontSize: "20px" }}
                >
                  +
                </button>
                <button onClick={() => handleRemoveItem(item.id)}>╳</button>
              </div>
            </div>
          ))}

          {!showOrderForm && (
            <button className="place-order" onClick={handleOpenOrderForm}>
              Оформить заказ
            </button>
          )}
        </div>
      )}
      {showOrderForm && <OrderPage onCancel={handleCloseOrderForm} />}
    </div>
  );
}
