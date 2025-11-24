import React, { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { clearCart } from "./../reduxComponent/action"; // Импортируем экшен для очистки корзины
import { db } from "../../firebase"; // Импортируем Firebase
import { addDoc, collection } from "firebase/firestore";
import "./OrderPage.css";

export default function OrderPage({ onCancel }) {
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart); // Получаем товары из корзины

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [address, setAddress] = useState("");
  const [phone, setPhone] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null); // Для отображения ошибки

  // Считаем общую сумму товаров в корзине
  const totalPrice = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  // Функция для оформления заказа
  const handleOrderSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null); // Сброс ошибки

    // Данные заказа
    const orderData = {
      name,
      email,
      address,
      phone,
      items: cartItems,
      totalPrice,
      createdAt: new Date().toISOString(), // Добавляем дату создания заказа
    };

    console.log("Отправляем данные в Firestore:", orderData);

    try {
      // Отправляем данные в Firestore
      await addDoc(collection(db, "orders"), orderData);
      console.log("Заказ успешно добавлен!");
      onCancel();
      // После успешной отправки очищаем корзину
      dispatch(clearCart());

      // Эмулируем задержку
      setTimeout(() => {
        setLoading(false);
        alert("Заказ успешно оформлен!");
        // Можно перенаправить на страницу подтверждения
      }, 2000);
    } catch (error) {
      setLoading(false);
      setError("Произошла ошибка при оформлении заказа. Попробуйте еще раз.");
    }
  };

  return (
    <div className="overlay">
      {cartItems.length === 0 ? (
        <p>Добавьте товары в корзину для оформления заказа.</p>
      ) : (
        <form onSubmit={handleOrderSubmit} className="order-form">
          <div className="buyer-Info">
            <h3>Информация о покупателе</h3>
            <label>
              Имя:
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </label>
            <br />
            <label>
              Email:
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </label>
            <br />
            <label>
              Адрес:
              <input
                type="text"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                required
              />
            </label>
            <br />
            <label>
              Телефон:
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                required
              />
            </label>
          </div>

          <div>
            <h3>Товары в корзине</h3>
            <ul>
              {cartItems.map((item) => (
                <li key={item.id}>
                  {item.name} x {item.quantity} - {item.price} KZT
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3>Итого: {totalPrice} KZT</h3>
            <button type="submit" disabled={loading} className="submit-order">
              {loading ? "Оформление заказа..." : "Оформить заказ"}
            </button>
          </div>
          <button
            type="button"
            className="cancel-order"
            onClick={onCancel} // Вызываем функцию для отмены
          >
            Отмена
          </button>
        </form>
      )}

      {error && <p style={{ color: "red" }}>{error}</p>}
    </div>
  );
}
