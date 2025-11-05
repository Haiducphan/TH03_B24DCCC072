import React from 'react';
import { Link, Route, Routes } from 'react-router-dom';
import Home from './pages/Home';
import ProductDetail from './pages/ProductDetail';
import AddProduct from './pages/AddProduct';
import EditProduct from './pages/EditProduct';

export default function App() {
  return (
    <div>
      <header>
        <div className="container">
          <h3 style={{ margin: 0 }}>🛒 Quản lý sản phẩm</h3>
          <nav>
            <Link to="/">Trang chủ</Link>
            <Link to="/add">Thêm sản phẩm</Link>
          </nav>
        </div>
      </header>
      <main className="container">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/products/:id" element={<ProductDetail />} />
          <Route path="/add" element={<AddProduct />} />
          <Route path="/edit/:id" element={<EditProduct />} />
        </Routes>
      </main>

    </div>
  );
}
