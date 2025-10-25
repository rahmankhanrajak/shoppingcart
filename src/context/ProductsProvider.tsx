import { type ReactElement, createContext, useEffect, useState } from 'react';
export type ProductType = {
  sku: string;
  name: string;
  price: number;
};

const initState: ProductType[] = [
  {
    sku: 'item1',
    name: 'widget',
    price: 2,
  },
  {
    sku: 'item2',
    name: 'watch',
    price: 5.5,
  },
  {
    sku: 'item3',
    name: 'strap',
    price: 7,
  },
];

export type UseProductsContextType = {
  products: ProductType[];
};

const initContextState: UseProductsContextType = { products: [] };
export const ProductsContext =
  createContext<UseProductsContextType>(initContextState);

type ChildrenType = { children?: ReactElement | ReactElement[] };

export const ProductsProvider = ({ children }: ChildrenType): ReactElement => {
  const [products, setProducts] = useState<ProductType[]>(initState);

  //   useEffect(()=>{
  //     const fetchProducts=async():Promise<ProductType[]> =>{
  //       const data=await fetch('https://localhost:3000/products').then(res=>{
  //         return res.json()
  //       }).catch(err=>{
  //         if(err instanceof Error) console.log(err.message)
  //       })
  // return data
  //     }
  //     fetchProducts().then(products=>setProducts(products))
  //   },[])

  return (
    <ProductsContext.Provider value={{ products }}>
      {children}
    </ProductsContext.Provider>
  );
};

export default ProductsProvider;
