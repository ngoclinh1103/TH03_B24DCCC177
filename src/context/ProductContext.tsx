import React, { createContext, useContext, useReducer, ReactNode, Dispatch } from 'react';
import { Product } from '../types/types';
import { initialProducts } from '../data/initialProducts';

export type State = { products: Product[] };

export type Action =
  | { type: 'ADD'; payload: Product }
  | { type: 'UPDATE'; payload: Product }
  | { type: 'DELETE'; payload: number }
  | { type: 'SET_ALL'; payload: Product[] };

export const initialState: State = { products: initialProducts };

export function reducer(state: State, action: Action): State {
  switch (action.type) {
    case 'ADD':
      return { ...state, products: [action.payload, ...state.products] };
    case 'UPDATE':
      return { ...state, products: state.products.map(p => (p.id === action.payload.id ? action.payload : p)) };
    case 'DELETE':
      return { ...state, products: state.products.filter(p => p.id !== action.payload) };
    case 'SET_ALL':
      return { ...state, products: action.payload };
    default:
      return state;
  }
}

const ProductStateContext = createContext<State | undefined>(undefined);
const ProductDispatchContext = createContext<Dispatch<Action> | undefined>(undefined);

export const useProductState = (): State => {
  const ctx = useContext(ProductStateContext);
  if (!ctx) throw new Error('useProductState must be used within ProductProvider');
  return ctx;
};

export const useProductDispatch = (): Dispatch<Action> => {
  const ctx = useContext(ProductDispatchContext);
  if (!ctx) throw new Error('useProductDispatch must be used within ProductProvider');
  return ctx;
};

export const ProductProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [state, dispatch] = useReducer(reducer, initialState);
  return (
    <ProductStateContext.Provider value={state}>
      <ProductDispatchContext.Provider value={dispatch}>{children}</ProductDispatchContext.Provider>
    </ProductStateContext.Provider>
  );
};
