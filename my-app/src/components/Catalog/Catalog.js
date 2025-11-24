import React from "react";
import "./Catalog.css";
import { useState } from "react";
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";

export default function Catalog() {
  const products = useSelector((state) => state.products);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("");

  const filteredProducts = products.filter(
    (product) =>
      product.name.toLowerCase().includes(search.toLowerCase()) &&
      (filter ? product.category === filter : true)
  );
  return (
    <div className="catalog-container">
      <div className="catalog-controls">
        <input
          type="text"
          placeholder="Поиск..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="catalog-input"
        />
        <select
          onChange={(e) => setFilter(e.target.value)}
          className="catalog-select"
        >
          <option className="select-item" value="">
            Все категории
          </option>
          <option className="select-item" value="Губы">
            Губы
          </option>
          <option className="select-item" value="Лицо">
            Лицо
          </option>
          <option className="select-item" value="Руки">
            Руки
          </option>
          <option className="select-item" value="Антивозрастной">
            Антивозрастной
          </option>
          <option className="select-item" value="Глаза">
            Глаза
          </option>
        </select>
      </div>
      <div className="catalog-grid">
        {filteredProducts.map((product) => (
          <div key={product.id} className="catalog-card">
            <img className="catalog-img" src={product.img}></img>
            <Link
              to={`/product/${product.id}`}
              state={product}
              className="catalog-link"
            >
              <h3 className="catalog-title">{product.name}</h3>
              <p className="catalog-category">{product.category}</p>
              <p className="catalog-price">{product.price} KZT</p>
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}
