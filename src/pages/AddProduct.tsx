import React from 'react';
import ProductForm from '../components/ProductForm';
import { useProductState, useProductDispatch } from '../context/ProductContext';
import { useNavigate } from 'react-router-dom';

const AddProduct: React.FC = () => {
  const dispatch = useProductDispatch();
  const { products } = useProductState();
  const navigate = useNavigate();

  const handleAdd = (payload: any) => {
    const maxId = products.length ? Math.max(...products.map(p => p.id)) : 0;
    const newProduct = { ...payload, id: maxId + 1 };
    dispatch({ type: 'ADD', payload: newProduct });
    navigate('/');
  };

  return (
    <div>
      <h2>Thêm sản phẩm</h2>
      <ProductForm onSubmit={handleAdd} />
    </div>
  );
};

export default AddProduct;
