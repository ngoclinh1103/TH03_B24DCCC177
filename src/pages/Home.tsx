import React, { useState, useMemo, useEffect } from 'react';
import { useProductState } from '../context/ProductContext';
import ProductCard from '../components/ProductCard';
import SearchBar from '../components/SearchBar';
import Filter from '../components/Filter';
import Pagination from '../components/Pagination';

const ITEMS_PER_PAGE = 6;

const Home: React.FC = () => {
  const { products } = useProductState();
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('Tất cả');
  const [min, setMin] = useState('');
  const [max, setMax] = useState('');
  const [page, setPage] = useState(1);

  const filtered = useMemo(() => {
    let list = products.slice();
    if (search.trim()) list = list.filter(p => p.ten.toLowerCase().includes(search.toLowerCase()));
    if (category !== 'Tất cả') list = list.filter(p => p.danhMuc === category);
    const minN = Number(min);
    const maxN = Number(max);
    if (!isNaN(minN) && min !== '') list = list.filter(p => p.gia >= minN);
    if (!isNaN(maxN) && max !== '') list = list.filter(p => p.gia <= maxN);
    return list;
  }, [products, search, category, min, max]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / ITEMS_PER_PAGE));
  const pageProducts = filtered.slice((page - 1) * ITEMS_PER_PAGE, page * ITEMS_PER_PAGE);

  useEffect(() => setPage(1), [search, category, min, max]);

  return (
    <div>
      <h2>Danh sách sản phẩm</h2>
      <div className="controls">
        <SearchBar value={search} onChange={setSearch} />
        <Filter category={category} onCategoryChange={setCategory} min={min} max={max} onMinChange={setMin} onMaxChange={setMax} />
      </div>

      <p>Tổng: {filtered.length} sản phẩm • Trang {page} / {totalPages}</p>

      <div className="grid">
        {pageProducts.map(p => <ProductCard key={p.id} product={p} />)}
        {pageProducts.length === 0 && <p>Không có sản phẩm phù hợp.</p>}
      </div>

      <Pagination current={page} totalPages={totalPages} onPageChange={setPage} />
    </div>
  );
};

export default Home;

