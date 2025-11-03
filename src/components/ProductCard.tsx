import React from 'react';
import { Product } from '../types/types';
import { Link, useNavigate } from 'react-router-dom';
import { useProductDispatch } from '../context/ProductContext';

const ProductCard: React.FC<{ product: Product }> = ({ product }) => {
  const dispatch = useProductDispatch();
  const navigate = useNavigate();

  const handleDelete = () => {
    if (window.confirm('Bạn có chắc muốn xóa sản phẩm này?')) {
      dispatch({ type: 'DELETE', payload: product.id });
    }
  };

  return (
    <div className="card">
      <h4>{product.ten}</h4>
      <p>{product.danhMuc} • {product.gia.toLocaleString()}₫</p>
      <p>Số lượng: {product.soLuong}</p>
      <div className="card-actions">
        <button onClick={() => navigate(`/products/${product.id}`)}>Chi tiết</button>
        <Link to={`/edit/${product.id}`}>Sửa</Link>
        <button onClick={handleDelete}>Xóa</button>
      </div>
    </div>
  );
};

export default ProductCard;
