import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useProductState, useProductDispatch } from '../context/ProductContext';
import ProductForm from '../components/ProductForm';

const EditProduct: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { products } = useProductState();
  const dispatch = useProductDispatch();
  const navigate = useNavigate();

  const product = products.find(p => p.id === Number(id));
  if (!product) return <div>Không tìm thấy sản phẩm.</div>;

  const handleUpdate = (payload: any) => {
    dispatch({ type: 'UPDATE', payload: { ...payload, id: product.id } });
    navigate(`/products/${product.id}`);
  };

  return (
    <div>
      <h2>Chỉnh sửa sản phẩm</h2>
      <ProductForm initial={product} onSubmit={handleUpdate} submitLabel="Cập nhật" />
    </div>
  );
};

export default EditProduct;
