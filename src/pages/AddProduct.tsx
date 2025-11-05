import React from 'react';
import ProductForm from '../components/ProductForm';
import { useProducts } from '../state/ProductContext';
import { useNavigate } from 'react-router-dom';

export default function AddProduct(){
  const { add } = useProducts();
  const nav = useNavigate();
  return (
    <div>
      <h2>Thêm sản phẩm</h2>
      <ProductForm
        submitLabel="Thêm mới"
        onSubmit={(data)=>{ add(data as any); nav('/'); }}
      />
    </div>
  );
}
