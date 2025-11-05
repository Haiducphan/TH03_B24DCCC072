import React from 'react';
import { Product } from '../types/Product';
import ProductCard from './ProductCard';

export default function ProductList({products}:{products:Product[]}){
  if(products.length === 0) return <div className="card">Không có sản phẩm phù hợp.</div>;
  return (
    <div className="grid">
      {products.map(p => <ProductCard key={p.id} p={p} />)}
    </div>
  );
}
