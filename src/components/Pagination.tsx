import React from 'react';

interface Props{
  page: number;
  totalPages: number;
  onPage: (p: number) => void;
}
export default function Pagination({page, totalPages, onPage}: Props){
  if(totalPages <= 1) return null;
  const pages = Array.from({length: totalPages}, (_,i)=> i+1);
  return (
    <div className="row" style={{justifyContent:'center', marginTop:16}}>
      <button className="ghost" onClick={()=> onPage(Math.max(1, page-1))} disabled={page===1}>Previous</button>
      {pages.map(p=> (
        <button key={p} className={p===page?'':'ghost'} onClick={()=> onPage(p)}>{p}</button>
      ))}
      <button className="ghost" onClick={()=> onPage(Math.min(totalPages, page+1))} disabled={page===totalPages}>Next</button>
    </div>
  );
}
