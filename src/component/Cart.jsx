// // import { IoMdClose } from "react-icons/io";
// // import ItemCard from "./ItemCard";
// // import { FaCartArrowDown } from "react-icons/fa";
// // import {useSelector} from 'react-redux'
// // import { useState } from "react";
// // import { MdTranslate } from "react-icons/md";
// // const Cart = () => {
// //   const [activecart, setActivecard]= useState(true);
// //   const cartItems = useSelector((state)=>state.cart.cart);
// //  console.log(cartItems);
// //   return (

// //     <>
// //       <div className={`fixed right-0 top-0 w-full p-5  lg:w-[20vw] h-full bg-white ${activecart ? "translate-x-0 ":"translate-x-full" }`}>
// //         <div className="flex justify-between items-center my-3">
// //           <span className="text-xl font-bold text-gray-800 ">My Order</span>
// //           <IoMdClose   onClick={() =>setActivecart(false)} className="border-2 bordr-gray-600 text-gray-600 font-bold p-1 text-2xl rounded-mb hover:text-red-300 hover:border-red-300 curser-pointer" />
// //         </div>
// //         <ItemCard />
// //         <ItemCard />
// //         <ItemCard />
// //         <ItemCard />
// //         <div className="absolute bottom-0 ">
// //           <h3 className="font-semibold text-gray-800 ">Items :</h3>
// //           <h3 className="font-semibold text-gray-800 ">Total Amount :</h3>
// //           <hr className="w-[90vw] lg:w-[18vw] my-2" />
// //           <button className="bg-green-500 mb-5 font-bold px-3 text-white py-2 rounded-lg lg:w-[18vw] w-[90vw]">CheckOut</button>
// //         </div>
// //       </div>

// //     </>
// //   )
// // }

// // export default Cart

// import { IoMdClose } from "react-icons/io";
// import ItemCard from "./ItemCard";
// import { useSelector } from "react-redux";
// import { useState } from "react";
// import { FaShoppingCart } from "react-icons/fa";
// import FoodItem from "./FoodItem";

// const Cart = () => {
//   const  totalqty= cartItems.reduce((totalQty,item)=> totalQty + item.qty , 0)

//   const [activecart, setActivecart] = useState(true);

//   const cartItems = useSelector((state) => state.cart.cart);

//   console.log(cartItems);

//   return (
//     <>
//       <div
//         className={`fixed right-0 top-0 w-full p-5 lg:w-[20vw] h-full bg-white transition-all duration-300 ${activecart ? "translate-x-0" : "translate-x-full"
//           } transition-all duration-500 z-50 `}
//       >
//         <div className="flex justify-between items-center my-3">
//           <span className="text-xl font-bold text-gray-800">
//             My Order
//           </span>

//           <IoMdClose
//             onClick={() => setActivecart(false)}
//             className="border-2 border-gray-600 text-gray-600 font-bold p-1 text-2xl rounded-md hover:text-red-300 hover:border-red-300 cursor-pointer"
//           />
//         </div>

//         {
//           cartItems.length > 0 ? cartItems.map((food) => {
//             return(  <ItemCard key={food.id} id={food.id} name={food.name} price={food.price} image={food.image} qty={food.qty} />
//           );
//         }): <h2 className="text-center text-xl font-bold text-gray-800">Your cart is empty</h2>
//       }



//         <div className="absolute bottom-0">
//           <h3 className="font-semibold text-gray-800">
//             Items : {totalqty}
//           </h3>

//           <h3 className="font-semibold text-gray-800">
//             Total Amount :
//           </h3>

//           <hr className="w-[90vw] lg:w-[18vw] my-2" />

//           <button className="bg-green-500 mb-5 font-bold px-3 text-white py-2 rounded-lg lg:w-[18vw] w-[90vw]">
//             CheckOut
//           </button>
//         </div>


//       </div>
//       <FaShoppingCart onClick={() => {
//         setActivecart(!activecart)
//       }} className={`rounded-full bg-white  shadow-md text-5xl p-3 fixed bottom-4 right-4 ${totalqty > 0 &&  "animate-bounce delay-500 transition-all "}`} />
//     </>
//   );
// };

// export default Cart;
import { IoMdClose } from "react-icons/io";
import ItemCard from "./ItemCard";
import { useSelector } from "react-redux";
import { useState } from "react";
import { FaShoppingCart } from "react-icons/fa";
import {useNavigate} from 'react-router-dom'
const Cart = () => {

  const [activecart, setActivecart] = useState(false);

  const cartItems = useSelector((state) => state.cart.cart);

  const totalqty = cartItems.reduce(
    (totalQty, item) => totalQty + item.qty,
    0
  );
  
   const totalPrice = cartItems.reduce(
    (totalprice, item) => totalprice + item.qty * item.price , 0
  );

  console.log(cartItems);
 const navigat = useNavigate();
  return (
    <>
      <div
        className={`fixed right-0 top-0 w-full p-5 lg:w-[20vw] h-full bg-white transition-all duration-300 ${
          activecart ? "translate-x-0" : "translate-x-full"
        } transition-all duration-500 z-50`}
      >
        <div className="flex justify-between items-center my-3">
          <span className="text-xl font-bold text-gray-800">
            My Order
          </span>

          <IoMdClose
            onClick={() => setActivecart(false)}
            className="border-2 border-gray-600 text-gray-600 font-bold p-1 text-2xl rounded-md hover:text-red-300 hover:border-red-300 cursor-pointer"
          />
        </div>

        {
          cartItems.length > 0 ? (
            cartItems.map((food) => {
              return (
                <ItemCard
                  key={food.id}
                  id={food.id}
                  name={food.name}
                  price={food.price}
                  image={food.image}
                  qty={food.qty}
                />
              );
            })
          ) : (
            <h2 className="text-center text-xl font-bold text-gray-800">
              Your cart is empty
            </h2>
          )
        }

        <div className="absolute bottom-0">
          <h3 className="font-semibold text-gray-800">
            Items : {totalqty}
          </h3>

          <h3 className="font-semibold text-gray-800">
            Total Amount :{totalPrice}
          </h3>

          <hr className="w-[90vw] lg:w-[18vw] my-2" />

          <button onClick={()=>navigat("/success")} className="bg-green-500 mb-5 font-bold px-3 text-white py-2 rounded-lg lg:w-[18vw] w-[90vw]">
            Order Now
          </button>
        </div>
      </div>

      <FaShoppingCart
        onClick={() => {
          setActivecart(!activecart);
        }}
        className={`rounded-full bg-white shadow-md text-5xl p-3 fixed bottom-4 right-4 ${
          totalqty > 0 && "animate-bounce delay-500 transition-all"
        }`}
      />
    </>
  );
};

export default Cart;