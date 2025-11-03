import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App';
import './index.css';
import { ProductProvider } from './context/ProductContext';

// React 18: tạo root
const rootElement = document.getElementById('root');

if (!rootElement) {
throw new Error('Không tìm thấy root div. Hãy chắc chắn rằng index.html có <div id="root"></div>');
}

const root = ReactDOM.createRoot(rootElement);

root.render(
<React.StrictMode> <ProductProvider> <BrowserRouter> <App /> </BrowserRouter> </ProductProvider>
</React.StrictMode>
);

