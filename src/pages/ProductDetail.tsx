import React from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { useProducts } from '../state/ProductContext';

export default function ProductDetail(){
  const { id } = useParams();
  const nav = useNavigate();
  const { state, remove } = useProducts();
  const product = state.products.find(p => String(p.id) === id);

  if(!product) return <div className="card">Không tìm thấy sản phẩm.</div>;

  return (
    <div className="card">
      <h2 style={{marginTop:0}}>{product.ten}</h2>
      <div className="muted">Danh mục: {product.danhMuc}</div>
      <div className="muted">Giá: {product.gia.toLocaleString()}đ</div>
      <div className="muted">Số lượng: {product.soLuong}</div>
      <p>{product.moTa}</p>
      <div className="row">
        <Link to={`/edit/${product.id}`}><button className="ghost">Sửa</button></Link>
        <button onClick={()=> { if(window.confirm('Xóa sản phẩm này?')) { remove(product.id); nav('/'); } }}>Xóa</button>
        <Link to="/"><button className="ghost">Quay lại</button></Link>
      </div>
    </div>
  );
}
