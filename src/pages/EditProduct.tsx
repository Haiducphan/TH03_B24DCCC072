import React from 'react';
import ProductForm from '../components/ProductForm';
import { useProducts } from '../state/ProductContext';
import { useNavigate, useParams } from 'react-router-dom';

export default function EditProduct(){
  const { id } = useParams();
  const { state, update } = useProducts();
  const nav = useNavigate();
  const p = state.products.find(x => String(x.id) === id);
  if(!p) return <div className="card">Không tìm thấy sản phẩm.</div>;
  return (
    <div>
      <h2>Chỉnh sửa sản phẩm</h2>
      <ProductForm
        initial={p}
        submitLabel="Cập nhật"
        onSubmit={(data)=>{ update(data as any); nav(`/products/${p.id}`); }}
      />
    </div>
  );
}
