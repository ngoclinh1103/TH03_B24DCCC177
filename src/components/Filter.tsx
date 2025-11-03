import React from 'react';
import { Category } from '../pages/types';

export type FilterProps = {
  category: string;
  onCategoryChange: (c: string) => void;
  min: string;
  max: string;
  onMinChange: (v: string) => void;
  onMaxChange: (v: string) => void;
};

const categories: (Category | 'Tất cả')[] = ['Tất cả', 'Điện tử', 'Quần áo', 'Đồ ăn', 'Sách', 'Khác'];

const Filter: React.FC<FilterProps> = ({ category, onCategoryChange, min, max, onMinChange, onMaxChange }) => (
  <div className="filter">
    <select value={category} onChange={(e) => onCategoryChange(e.target.value)}>
      {categories.map((c) => (
        <option key={c} value={c}>{c}</option>
      ))}
    </select>
    <input placeholder="Giá min" value={min} onChange={(e) => onMinChange(e.target.value)} />
    <input placeholder="Giá max" value={max} onChange={(e) => onMaxChange(e.target.value)} />
  </div>
);

export default Filter;
