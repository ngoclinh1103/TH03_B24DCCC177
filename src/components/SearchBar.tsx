import React from 'react';

export type SearchBarProps = {
  value: string;
  onChange: (v: string) => void;
};

const SearchBar: React.FC<SearchBarProps> = ({ value, onChange }) => (
  <input
    placeholder="Tìm kiếm theo tên..."
    value={value}
    onChange={(e) => onChange(e.target.value)}
  />
);

export default SearchBar;

