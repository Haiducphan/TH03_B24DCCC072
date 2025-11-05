# Products CRUD (CRA + TypeScript)

Ứng dụng quản lý sản phẩm: CRUD, tìm kiếm, lọc, phân trang, chi tiết.  
State: `useContext` + `useReducer` + `createContext`.  
Router: React Router v6.

## Chạy dự án (yêu cầu Node 18+)
```bash
npm i
npm start
```
Mặc định dữ liệu được lưu vào `localStorage`. Để reset dữ liệu, xóa key `products_cra_ts` trong DevTools.

## Cấu trúc
- `src/state/ProductContext.tsx`: Context & Reducer (actions: add, update, delete)
- `src/pages/*`: Trang Home, Add, Edit, Detail
- `src/components/*`: SearchBar, FilterBar, ProductForm, ProductList, ProductCard, Pagination
- `src/data/initialProducts.ts`: Dữ liệu mẫu (>= 10 sp)
