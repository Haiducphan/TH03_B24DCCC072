// src/components/ProductCard.tsx
import React from 'react';
import { Product } from '../types/Product';
import { Link } from 'react-router-dom';
import { useProducts } from '../state/ProductContext';
// Đảm bảo file index.css đã có class .card-image

export default function ProductCard({ p }: { p: Product }) {
  const { remove } = useProducts();

  return (
    <div className="card">

      {/* Thẻ IMG để hiển thị ảnh */}
      <Link to={`/products/${p.id}`}>
        <img
          src={p.hinhAnh} // Dùng dữ liệu hinhAnh
          alt={p.ten}
          className="card-image" // Dùng class .card-image từ index.css
        />
      </Link>

      {/* Thêm padding để nội dung không dính vào ảnh */}
      <div style={{ padding: '16px' }}>
        <h4 style={{ marginTop: 0 }}>{p.ten}</h4>

        {/* ===== PHẦN ĐÁNH GIÁ ĐÃ BỊ XÓA ===== */}

        <div className="muted">
          Danh mục: {p.danhMuc} • Giá: {p.gia.toLocaleString()}đ • SL: {p.soLuong}
        </div>
        <p className="muted" style={{ minHeight: 48, marginBottom: '16px' }}>
          {p.moTa}
        </p>

        <div className="row">
          <Link to={`/products/${p.id}`}>
            <button className="ghost">Chi tiết</button>
          </Link>
          <Link to={`/edit/${p.id}`}>
            <button className="ghost">Sửa</button>
          </Link>
          <button
            onClick={() => {
              if (window.confirm('Xóa sản phẩm này?')) remove(p.id);
            }}
          >
            Xóa
          </button>
        </div>
      </div>
    </div>
  );
}