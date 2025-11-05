import React from 'react';

interface Props{
  query: string;
  onChange: (v: string) => void;
}
export default function SearchBar({query, onChange}: Props){
  return (
    <input
      placeholder="🔎 Tìm theo tên sản phẩm..."
      value={query}
      onChange={(e)=> onChange(e.target.value)}
    />
  );
}
