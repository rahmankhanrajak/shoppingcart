import React, { type ReactElement } from 'react';
import useCart from '../hooks/useCart';
import useProducts from '../hooks/useProducts';
import { type UseProductsContextType } from '../context/ProductsProvider';
import Product from './Product';

export const ProductLIst = () => {
  const { dispatch, REDUCER_ACTIONS, cart } = useCart();
  const { products } = useProducts();

  let pageContent: ReactElement | ReactElement[] = <p>Loading..</p>;
  if (products?.length) {
    pageContent = products.map((product) => {
      const inCart: boolean = cart.some((item) => item.sku == product.sku);
      return (
        <Product
          key={product.sku}
          product={product}
          dispatch={dispatch}
          REDUCER_ACTIONS={REDUCER_ACTIONS}
          inCart={inCart}
        />
      );
    });
  }

const content=(
  <main>
    {pageContent}
  </main>
)


  return content 
};
