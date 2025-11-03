import { reducer, initialState, Action } from './ProductContext';
import { Product } from '../types/types';

const sampleProduct: Product = { id: 999, ten: 'Test', danhMuc: 'Khác', gia: 1000, soLuong: 1, moTa: 'x' };

test('reducer: ADD adds product', () => {
  const action: Action = { type: 'ADD', payload: sampleProduct };
  const next = reducer(initialState, action);
  expect(next.products.find(p => p.id === 999)).toBeDefined();
});

test('reducer: UPDATE updates product', () => {
  const added = reducer(initialState, { type: 'ADD', payload: sampleProduct });
  const updatedPayload = { ...sampleProduct, ten: 'Updated' };
  const next = reducer(added, { type: 'UPDATE', payload: updatedPayload });
  expect(next.products.find(p => p.id === 999)?.ten).toBe('Updated');
});

test('reducer: DELETE removes product', () => {
  const added = reducer(initialState, { type: 'ADD', payload: sampleProduct });
  const next = reducer(added, { type: 'DELETE', payload: 999 });
  expect(next.products.find(p => p.id === 999)).toBeUndefined();
});

// thêm export để tránh TS1208
export {};
