import Categorymenu from "../component/Categorymenu"
import FoodItem from "../component/FoodItem"
import Navbar from "../component/Navbar"
import Cart from '../component/Cart'
const Home = () => {
  return (
    <div >
    <Navbar/>
    <Categorymenu/>
    <FoodItem/>
    <Cart/>
    </div>
  )
}

export default Home
