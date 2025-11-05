import React, { createContext, useContext, useEffect, useReducer } from 'react';
import { Product } from '../types/Product';
import { initialProducts } from '../data/initialProducts';

type Action =
  | { type: 'add'; payload: Omit<Product, 'id'> }
  | { type: 'update'; payload: Product }
  | { type: 'delete'; payload: { id: number } }
  | { type: 'hydrate'; payload: Product[] };

type State = {
  products: Product[];
  nextId: number;
};

const ProductContext = createContext<{
  state: State;
  add: (p: Omit<Product,'id'>) => void;
  update: (p: Product) => void;
  remove: (id: number) => void;
} | null>(null);

function reducer(state: State, action: Action): State {
  switch(action.type){
    case 'hydrate':
      return { products: action.payload, nextId: Math.max(...action.payload.map(p=>p.id), 0) + 1 };
    case 'add':
      const newProduct: Product = { id: state.nextId, ...action.payload };
      return { products: [newProduct, ...state.products], nextId: state.nextId + 1 };
    case 'update':
      return { ...state, products: state.products.map(p=> p.id === action.payload.id ? action.payload : p) };
    case 'delete':
      return { ...state, products: state.products.filter(p=> p.id !== action.payload.id) };
    default:
      return state;
  }
}

const STORAGE_KEY = 'products_cra_ts';

export const ProductProvider: React.FC<{children: React.ReactNode}> = ({children}) => {
  const [state, dispatch] = useReducer(reducer, { products: [], nextId: 1 });

  useEffect(()=>{
    const raw = localStorage.getItem(STORAGE_KEY);
    if(raw){
      try{
        const parsed = JSON.parse(raw) as Product[];
        dispatch({ type: 'hydrate', payload: parsed });
      }catch{
        dispatch({ type: 'hydrate', payload: initialProducts });
      }
    }else{
      dispatch({ type: 'hydrate', payload: initialProducts });
    }
  },[]);

  useEffect(()=>{
    if(state.products.length){
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state.products));
    }
  },[state.products]);

  const value = {
    state,
    add: (p: Omit<Product,'id'>) => dispatch({ type: 'add', payload: p }),
    update: (p: Product) => dispatch({ type: 'update', payload: p }),
    remove: (id: number) => dispatch({ type: 'delete', payload: { id } })
  };

  return <ProductContext.Provider value={value}>{children}</ProductContext.Provider>;
};

export function useProducts(){
  const ctx = useContext(ProductContext);
  if(!ctx) throw new Error('useProducts must be used within ProductProvider');
  return ctx;
}
