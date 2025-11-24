import React from "react";
import { Link } from "react-router-dom";
import "./Sale.css";

export default function Sale() {
  return (
    <div className="sale">
      <p className="sale-title">
        Действующие акции и скидки на товары в нашем магазине.
      </p>
      <p className="sale-text">
        Следите за обновлениями, чтобы не пропустить выгодные предложения!
      </p>
      <div className="sale-list">
        <div className="sale-item">
          <strong>АКЦИЯ 1: -10% на первый заказ!</strong>
          <div>Закажите корейские филлеры впервые — получите скидку 10%.</div>
          <div>
            Качество, которому доверяют профессионалы, — теперь выгоднее!
          </div>
        </div>
        <div className="sale-item">
          <strong>🎁 ПОДАРОК при покупке от 3-х филлеров</strong>
          <div>
            Купите любые 3 филлера — и получите бесплатный подарок в заказ!
          </div>
          <div>Ухаживайте за своей кожей — мы позаботимся о вашем бонусе.</div>
        </div>
        <div className="sale-item">
          <strong>
            💎 Брендовая неделя: скидки до -15% на топовые корейские филлеры
          </strong>
          <div>
            Только до 10.01.2025 — лучшие бренды из Кореи по специальной цене!
          </div>
          <div>Выбирайте качество и экономьте с умом.</div>
        </div>
        <div className="sale-item">
          <strong>📦 Бесплатная доставка по Казахстану</strong>
          <div>При заказе от 20 000 ₸ — доставка за наш счёт!</div>
          <div>Быстро, удобно, надёжно.</div>
        </div>
        <div className="sale-item">
          <strong>🔄 Акция «1+1=3»</strong>
          <div>Купи 2 любых филлера — третий получи бесплатно!</div>
          <div>Успей воспользоваться, количество подарков ограничено.</div>
        </div>
        <div className="sale-item">
          <strong>🌟 Специальные условия для косметологов</strong>
          <div>
            Вы косметолог? Получите персональные цены и доступ к закрытым
            скидкам.
          </div>
          <div>Просто напишите нам — и начнём сотрудничество!</div>
        </div>
      </div>
      <div className="sale-action">
        <Link to="/catalog" className="sale-btn">
          Начать покупку
        </Link>
      </div>
    </div>
  );
}
