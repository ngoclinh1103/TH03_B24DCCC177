import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useProductState } from '../context/ProductContext';

const ProductDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { products } = useProductState();
  const navigate = useNavigate();

  const product = products.find(p => p.id === Number(id));
  if (!product) return <div>Không tìm thấy sản phẩm. <button onClick={() => navigate(-1)}>Quay lại</button></div>;

  return (
    <div>
      <h2>{product.ten}</h2>
      <p>Danh mục: {product.danhMuc}</p>
      <p>Giá: {product.gia.toLocaleString()}₫</p>
      <p>Số lượng: {product.soLuong}</p>
      <p>Mô tả: {product.moTa}</p>
      <button onClick={() => navigate(-1)}>Quay lại</button>
    </div>
  );
};

export default ProductDetail;
