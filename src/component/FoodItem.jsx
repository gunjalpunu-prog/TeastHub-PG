// import FoodCard from './FoodCard'
// import { foodData } from '../data/foodData'
// import toast, { Toaster } from 'react-hot-toast';
// import { useSelector } from 'react-redux';
// const FoodItem = () => {
//   const categoris= useSelector((state)=>state.category.category);
//   const handleteste = (name) =>toast.success(`Added ${name}`)
//   return (
//     <>
//       <Toaster
//         position="top-center"
//         reverseOrder={false}
//       />
//       <div className='flex flex-wrap gap-15 ml-19 justify-center lg:justify-start mx-6 my-10'>
//         {
//     foodData.filter((food)=>{
//       if(categoris === "All"){
//         return food;
//       } else{
//        return categoris === food.category ;
//       }
//     }).map((food)=>{
//       <FoodCard key={food.id} id={food.id} name={food.name} price={food.price} description={food.description} category={food.category} rating={food.rating} image={food.image}  handleteste={handleteste}/>
//     })



//           // foodData.map((food) => {
//           //   return <FoodCard key={food.id} id={food.id} name={food.name} price={food.price} description={food.description} category={food.category} rating={food.rating} image={food.image}  handleteste={handleteste}/>
//           // })
//         }
       
//       </div>
//     </>
//   )
// }

// export default FoodItem

import FoodCard from './FoodCard'
import { foodData } from '../data/foodData'
import toast, { Toaster } from 'react-hot-toast';
import { useSelector } from 'react-redux';


const FoodItem = () => {

  const search = useSelector((state)=> state.search.search);

  const categoris = useSelector((state) => state.category.category);

  const handleteste = (name) => toast.success(`Added ${name}`)

  return (
    <>
      <Toaster
        position="top-center"
        reverseOrder={false}
      />

      <div className='flex flex-wrap gap-15 ml-19 justify-center lg:justify-start mx-6 my-10'>
        {
          foodData.filter((food) => {
            if (categoris === "All") {
              return food.name.toLowerCase().includes(search.toLowerCase());
            } else {
              return( 
              categoris === food.category && food.name.toLowerCase().includes(search.toLowerCase())
               );
            }
          }).map((food) => {
            return (
              <FoodCard
                key={food.id}
                id={food.id}
                name={food.name}
                price={food.price}
                description={food.description}
                category={food.category}
                rating={food.rating}
                image={food.image}
                handleteste={handleteste}
              />
            )
          })
        }
      </div>
    </>
  )
}

export default FoodItem
