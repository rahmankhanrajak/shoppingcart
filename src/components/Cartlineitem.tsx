import React, {
  memo,
  useMemo,
  type ChangeEvent,
  type ReactElement,
} from 'react';
import type {
  CartItemType,
  ReducerAction,
  ReducerActionType,
} from '../context/CartProvider';
import img from '../images/apple-iphone-12-r1.jpg';

type PropsType = {
  item: CartItemType;
  REDUCER_ACTIONS: ReducerActionType;
  dispatch: React.Dispatch<ReducerAction>;
};

const Cartlineitem = ({
  item,
  dispatch,
  REDUCER_ACTIONS,
}: PropsType): ReactElement => {
  // const img: string = new URL(`../images/${item.sku}.jpg`, import.meta.url)
  //   .href;

  const linetotal: number = item.qty * item.price;
  const highestqty: number = 20 > item.qty ? 20 : item.qty;
  // const optionValues: number[] = [...Array(highestqty).keys()].map(
  //   (i) => i + 1
  // );
  const optionValues: number[] = [1, 2, 3];
  const options: ReactElement[] = optionValues.map((val) => {
    return (
      <option key={`opt${val}`} value={val}>
        {val}
      </option>
    );
  });

  const onChangeQty = (e: ChangeEvent<HTMLSelectElement>) => {
    dispatch({
      type: REDUCER_ACTIONS.QUANTITY,
      payload: { ...item, qty: Number(e.target.value) },
    });
  };
  const onRemoveFromCart = () =>
    dispatch({
      type: REDUCER_ACTIONS.REMOVE,
      payload: item,
    });

  const content = (
    <li>
      <img className='img' src={img} />
      <div>Name: {item.name}</div>
      <div>
        {' '}
        {/* {new Intl.NumberFormat('en-US', {
          style: 'currency',
          currency: 'USD',
        }).format(item.price)} */}
      </div>
      <label>Select</label>
      <select value={item.qty} onChange={onChangeQty}>
        {options}
      </select>
      <div>
        {new Intl.NumberFormat('en-US', {
          style: 'currency',
          currency: 'USD',
        }).format(linetotal)}
      </div>
      <button onClick={onRemoveFromCart}>REMOVE</button>
    </li>
  );

  return content;
};

function areItemsEqual(
  { item: prevItem }: PropsType,
  { item: nextItem }: PropsType
) {
  return Object.keys(prevItem).every((key) => {
    return (
      prevItem[key as keyof CartItemType] == nextItem[key as keyof CartItemtype]
    ); 
  });
}

const MemoizedCatLineItem = memo<typeof Cartlineitem>(
  Cartlineitem,
  areItemsEqual
);
export default MemoizedCatLineItem;
