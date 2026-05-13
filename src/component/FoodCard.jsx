import { FaStar } from "react-icons/fa";
import { useDispatch } from "react-redux";
import { addtoCart } from "../redux/slices/CardSlice";
const FoodCard = ({name,image, price,description,id,rating,handleteste}) => {
  const dispatch = useDispatch();
  return (
    <div className='font-bold w-[250px] bg-white p-5 flex flex-col gap-2  rounded-lg '>
      <img src={image} alt=""  className=' h-[150px]  w-auto object-cover overflow-hidden hover:scale-110 cursor-grab transition-all duration-500  ease-in-out rounded-2xl' />
      <div>
        <h2 className="text-sm flex justify-between">{name}</h2>
        <span className="text-green-500 ">₹{price}</span>
      </div>
      <p className="text-sm font-normal">{description}</p>
      <div className="flex justify-between ">
        <span className="flex justify-center items-center">
            <FaStar className="mr-1 text-yellow-500 "/>{rating}
            </span>
        <button onClick={()=>{
          dispatch(addtoCart({id,name,price ,rating ,image, qty:1}));
          handleteste(name);
        }} className="p-1 text-white bg-green-500 hover:bg-green-600 rounded-lg text-sm ">Add to Cart</button>
      
      </div>
    </div>
  )
}
//  
export default FoodCard
