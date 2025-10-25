import React, { useState } from 'react';
import useCart from '../hooks/useCart';
import Cartlineitem from './Cartlineitem';

export const Cart = () => {
  const [confirm, setconfirm] = useState(false);
  const { dispatch, REDUCER_ACTIONS, totalItems, totalPrice, cart, } = useCart();
  const onSubmitOrder = () => {
    dispatch({ type: REDUCER_ACTIONS.SUBMIT });
    setconfirm(true);
  };
  const pageContent = confirm ? (
    <h2>done</h2>
  ) : (
    <>
      <h2>Cart</h2>
      <ul>
        {cart.map((item) => {
          return (
            <Cartlineitem
              key={item.sku}
              item={item}
              dispatch={dispatch}
              REDUCER_ACTIONS={REDUCER_ACTIONS}
            />
          );
        })}
      </ul>
      <div>
        <p>Total Items: {totalItems} i</p>
        <p>Total Price: {totalPrice} i</p>
        <button disabled={!totalItems} onClick={onSubmitOrder}>
          Order{' '}
        </button>
      </div>
    </>
  );
  const content = <main>{pageContent}</main>;

  return content;
};
