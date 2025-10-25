import React from 'react'
import { Nav } from './Nav'
import useCart from '../hooks/useCart'

type PropsType={
  viewCart:boolean,
  setViewCart:React.Dispatch<React.SetStateAction<boolean>>
}

export const Header = ({viewCart,setViewCart}:PropsType) => {
//  const {totalItems, totalPrice}=useCart()

 
//   const content=(
//     <header>
//       <div>
//         <h1>Acme</h1>
//         <div>
//           <p>Total Items:{totalItems} </p>
//           <p>Total Price: {totalPrice} </p>
//         </div>
//       </div>
//       <Nav viewCart={viewCart} setViewCart={setViewCart}  />
//     </header>
//   )
// return(
//   <div>Header</div>
// )

  const {totalItems, totalPrice}=useCart()

  const button=viewCart?
  <button onClick={()=>setViewCart(!viewCart)}>View Products</button>:
  <button onClick={()=>setViewCart(!viewCart)}>View Cart</button>
    const content=(<nav>
      {button}  
    </nav>)
  return ( 
    <div >
      <p>Total Items:{totalItems} </p>
      <p>Total Price:{totalPrice} </p>
      {content}
      <Nav viewCart={viewCart} setViewCart={setViewCart}/>
    </div>
  ) 
}
 