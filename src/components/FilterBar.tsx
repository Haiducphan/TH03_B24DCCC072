import React from 'react';
import { Category } from '../types/Product';

interface Props{
  category: string;
  min: string;
  max: string;
  onChange: (changes: Partial<Record<'category'|'min'|'max', string>>) => void;
}
const categories: Category[] = ['Điện tử','Quần áo','Đồ ăn','Sách','Khác'];

export default function FilterBar({category, min, max, onChange}: Props){
  return (
    <div className="row" style={{marginTop:8}}>
      <select value={category} onChange={e=>onChange({category:e.target.value})} style={{maxWidth:220}}>
        <option value="">-- Tất cả danh mục --</option>
        {categories.map(c=>(<option key={c} value={c}>{c}</option>))}
      </select>
      <input
        style={{maxWidth:160}}
        placeholder="Giá min"
        value={min}
        onChange={e=>onChange({min:e.target.value})}
      />
      <input
        style={{maxWidth:160}}
        placeholder="Giá max"
        value={max}
        onChange={e=>onChange({max:e.target.value})}
      />
    </div>
  );
}
