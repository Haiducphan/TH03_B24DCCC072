import React, { useState } from 'react';
import { Category, Product } from '../types/Product';

interface Props{
  initial?: Partial<Product>;
  onSubmit: (data: Omit<Product, 'id'> | Product) => void;
  submitLabel: string;
}
const categories: Category[] = ['Điện tử','Quần áo','Đồ ăn','Sách','Khác'];

export default function ProductForm({ initial, onSubmit, submitLabel }: Props){
  const [ten, setTen] = useState(initial?.ten ?? '');
  const [danhMuc, setDanhMuc] = useState<Category | ''>((initial?.danhMuc as Category) ?? '');
  const [gia, setGia] = useState(initial?.gia?.toString() ?? '');
  const [soLuong, setSoLuong] = useState(initial?.soLuong?.toString() ?? '');
  const [moTa, setMoTa] = useState(initial?.moTa ?? '');
  const [errors, setErrors] = useState<Record<string,string>>({});

  const validate = () => {
    const e: Record<string,string> = {};
    if(!ten || ten.trim().length < 3) e.ten = 'Tên bắt buộc, tối thiểu 3 ký tự';
    const giaNum = Number(gia);
    if(!gia || Number.isNaN(giaNum) || giaNum <= 0) e.gia = 'Giá bắt buộc, là số dương';
    const slNum = Number(soLuong);
    if(!soLuong || !Number.isInteger(slNum) || slNum <= 0) e.soLuong = 'Số lượng bắt buộc, là số nguyên dương';
    if(!danhMuc) e.danhMuc = 'Vui lòng chọn danh mục';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if(!validate()) return;
    onSubmit({
      ...(initial?.id ? { id: initial.id } as any : {}),
      ten: ten.trim(),
      danhMuc: danhMuc as Category,
      gia: Number(gia),
      soLuong: Number(soLuong),
      moTa: moTa.trim()
    });
  };

  return (
    <form onSubmit={handleSubmit} className="card" style={{maxWidth:700}}>
      <div className="row">
        <div style={{flex:1}}>
          <label>Tên sản phẩm</label>
          <input value={ten} onChange={e=>setTen(e.target.value)} />
          {errors.ten && <div className="error">{errors.ten}</div>}
        </div>
        <div style={{width:220}}>
          <label>Danh mục</label>
          <select value={danhMuc} onChange={e=>setDanhMuc(e.target.value as any)}>
            <option value="">-- Chọn danh mục --</option>
            {categories.map(c=> <option key={c} value={c}>{c}</option>)}
          </select>
          {errors.danhMuc && <div className="error">{errors.danhMuc}</div>}
        </div>
      </div>

      <div className="row">
        <div style={{flex:1}}>
          <label>Giá (đ)</label>
          <input value={gia} onChange={e=>setGia(e.target.value)} />
          {errors.gia && <div className="error">{errors.gia}</div>}
        </div>
        <div style={{flex:1}}>
          <label>Số lượng</label>
          <input value={soLuong} onChange={e=>setSoLuong(e.target.value)} />
          {errors.soLuong && <div className="error">{errors.soLuong}</div>}
        </div>
      </div>

      <div>
        <label>Mô tả</label>
        <textarea rows={4} value={moTa} onChange={e=>setMoTa(e.target.value)} />
      </div>

      <div className="row" style={{justifyContent:'flex-end'}}>
        <button type="submit">{submitLabel}</button>
      </div>
    </form>
  );
}
