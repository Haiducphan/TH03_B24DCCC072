import React, { useMemo, useState } from 'react';
import { useProducts } from '../state/ProductContext';
import SearchBar from '../components/SearchBar';
import FilterBar from '../components/FilterBar';
import ProductList from '../components/ProductList';
import Pagination from '../components/Pagination';

const PAGE_SIZE = 6;

export default function Home(){
  const { state } = useProducts();
  const [query, setQuery] = useState('');
  const [filters, setFilters] = useState({ category: '', min: '', max: '' });
  const [page, setPage] = useState(1);

  const filtered = useMemo(()=>{
    let list = state.products;
    if(query.trim()){
      const q = query.toLowerCase();
      list = list.filter(p => p.ten.toLowerCase().includes(q));
    }
    if(filters.category){
      list = list.filter(p => p.danhMuc === filters.category);
    }
    const min = Number(filters.min);
    if(filters.min && !Number.isNaN(min)){
      list = list.filter(p => p.gia >= min);
    }
    const max = Number(filters.max);
    if(filters.max && !Number.isNaN(max)){
      list = list.filter(p => p.gia <= max);
    }
    return list;
  }, [state.products, query, filters]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const current = filtered.slice((page-1)*PAGE_SIZE, page*PAGE_SIZE);

  // reset to page 1 when filters change
  React.useEffect(()=>{ setPage(1); }, [query, filters]);

  return (
    <div>
      <div className="card">
        <div className="row" style={{justifyContent:'space-between'}}>
          <SearchBar query={query} onChange={setQuery} />
          <div className="muted">Tổng: <b>{filtered.length}</b> sản phẩm • Trang <b>{page}</b>/{totalPages}</div>
        </div>
        <FilterBar category={filters.category} min={filters.min} max={filters.max} onChange={(c)=> setFilters(prev=>({...prev, ...c}))} />
      </div>

      <ProductList products={current} />
      <Pagination page={page} totalPages={totalPages} onPage={setPage} />
    </div>
  );
}
