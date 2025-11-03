import React, { useState, useEffect } from 'react';
import { Product, Category } from '../pages/types';

type Props = {
  initial?: Partial<Product>;
  onSubmit: (p: Omit<Product, 'id'> | Product) => void;
  submitLabel?: string;
};

const categories: Category[] = ['Điện tử','Quần áo','Đồ ăn','Sách','Khác'];

const ProductForm: React.FC<Props> = ({ initial = {}, onSubmit, submitLabel = 'Lưu' }) => {
  const [ten, setTen] = useState(initial.ten || '');
  const [danhMuc, setDanhMuc] = useState<Category>(initial.danhMuc || 'Khác');
  const [gia, setGia] = useState(initial.gia?.toString() || '');
  const [soLuong, setSoLuong] = useState(initial.soLuong?.toString() || '');
  const [moTa, setMoTa] = useState(initial.moTa || '');
  const [errors, setErrors] = useState<Record<string,string>>({});

  useEffect(() => setErrors({}), [ten, gia, soLuong, danhMuc]);

  const validate = () => {
    const e: Record<string,string> = {};
    if (!ten || ten.trim().length < 3) e.ten = 'Tên phải ít nhất 3 ký tự.';
    const g = Number(gia);
    if (!gia || isNaN(g) || g <= 0) e.gia = 'Giá phải là số dương.';
    const s = Number(soLuong);
    if (!soLuong || isNaN(s) || !Number.isInteger(s) || s < 0) e.soLuong = 'Số lượng phải là số nguyên không âm.';
    if (!danhMuc) e.danhMuc = 'Vui lòng chọn danh mục.';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    const payload = { ten: ten.trim(), danhMuc, gia: Number(gia), soLuong: Number(soLuong), moTa };
    onSubmit(initial.id ? { ...payload, id: initial.id } : payload);
  };

  return (
    <form onSubmit={handleSubmit} className="product-form">
      <div>
        <label>Tên</label>
                <input value={ten} onChange={(e) => setTen(e.target.value)} />
        {errors.ten && <div className="error">{errors.ten}</div>}
      </div>

      <div>
        <label>Danh mục</label>
        <select value={danhMuc} onChange={(e) => setDanhMuc(e.target.value as Category)}>
          {categories.map((c) => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>
        {errors.danhMuc && <div className="error">{errors.danhMuc}</div>}
      </div>

      <div>
        <label>Giá</label>
        <input value={gia} onChange={(e) => setGia(e.target.value)} />
        {errors.gia && <div className="error">{errors.gia}</div>}
      </div>

      <div>
        <label>Số lượng</label>
        <input value={soLuong} onChange={(e) => setSoLuong(e.target.value)} />
        {errors.soLuong && <div className="error">{errors.soLuong}</div>}
      </div>

      <div>
        <label>Mô tả</label>
        <textarea value={moTa} onChange={(e) => setMoTa(e.target.value)} />
      </div>

      <button type="submit">{submitLabel}</button>
    </form>
  );
};

export default ProductForm;
