import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { Cart } from './components/Cart'
import { ProductLIst } from './components/ProductList'
import { Footer } from './components/Footer'
import { Header } from './components/Header'

function App() {
const [viewCart, setviewCart] = useState<boolean>(false)

const pageContent =viewCart?<Cart/>:<ProductLIst/>

const content =(
  <>
  <Header viewCart={viewCart} setViewCart={setviewCart} />
  {pageContent}
  {/* <Footer viewCart={viewCart}/>   */}
  </> 
)

  // return (
  //   <>
       
  //   </>
  // )

  return content;
}

export default App
