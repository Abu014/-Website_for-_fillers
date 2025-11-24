import About from "../About/About";
import CartPage from "../CartPage/CartPage";
import Catalog from "../Catalog/Catalog";
import Delivery from "../Delivery/Delivery";
import Header from "../Header/Header";
import Main from "../Main/Main";
import OrderPage from "../OrderPage/OrderPage";
import ProductPage from "../ProductPage/ProductPage";
import Sale from "../Sale/Sale";
import "./App.css";
import { Routes, Route } from "react-router-dom";

function App() {
  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<Main />} />
        <Route path="catalog" element={<Catalog />} />
        <Route path="/product/:id" element={<ProductPage />} />
        <Route path="/cart" element={<CartPage />} />
        <Route path="/sale" element={<Sale />} />
        <Route path="/delivery" element={<Delivery />} />
        <Route path="/about" element={<About />} />
        <Route path="/order" component={<OrderPage />} />
      </Routes>
    </>
  );
}

export default App;
