import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { ProductProvider } from './context/ProductContext';
import Home from './pages/Home';
import ProductDetail from './pages/ProductDetail';
import AddProduct from './pages/AddProduct';
import EditProduct from './pages/EditProduct';

const App: React.FC = () => {
  return (
    <ProductProvider>
      <Router>
        <header>
          <h1>Quản lý sản phẩm</h1>
          <nav>
            <Link to="/">Trang chủ</Link> | <Link to="/add">Thêm sản phẩm</Link>
          </nav>
        </header>
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/products/:id" element={<ProductDetail />} />
            <Route path="/add" element={<AddProduct />} />
            <Route path="/edit/:id" element={<EditProduct />} />
          </Routes>
        </main>
      </Router>
    </ProductProvider>
  );
};

export default App;