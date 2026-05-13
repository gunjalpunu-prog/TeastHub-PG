
// // import {  createSlice } from "@reduxjs/toolkit";

// // const CardSlice = createSlice(
// //     {
// //      name:'cart',
// //      initialState:{
// //         cart:[],
// //      },
// //      reducers:{
// //         addtoCart: (state,action)=>{
// //             const existingItem = state.cart.find((item)=> item.id === action.payload.id);
// //              if(existingItem){ 
// //                 state.cart = state.cart.map((item)=> item.id === action.payload.id ? {...item,qty : item.qty + 1}  : item);
// //              }else{
// //                   state.cart.push(action.payload);
// //              }
        
// //         },
// //         removeCart:(state,action)=>{
// //             state.cart =  state.cart.filter((item)=> item.id !== action.payload.id);
// //         }
// //      },
// //     }
// // )

// // export const {addtoCart,removeCart} = CardSlice.actions;
// // export default CardSlice.reducer;

// import { createSlice } from "@reduxjs/toolkit";
// import { act } from "react";

// const CardSlice = createSlice({
//   name: "cart",

//   initialState: {
//     cart: [],
//   },

//   reducers: {

//     addtoCart: (state, action) => {

//       const existingItem = state.cart.find(
//         (item) => item.id === action.payload.id
//       );

//       if (existingItem) {

//         state.cart = state.cart.map((item) =>
//           item.id === action.payload.id
//             ? { ...item, qty: item.qty + 1 }
//             : item
//         );

//       } else {

//         state.cart.push({
//           ...action.payload,
//           qty: 1,
//         });

//       }
//     },

//     removeCart: (state, action) => {

//       state.cart = state.cart.filter(
//         (item) => item.id !== action.payload.id
//       );
      
//     },
//     incrementQty :(state,action)=>{
//       state.cart= state.cart.map((item)=> item.id === action.payload.id ? {...item.qty +1 }:item);

//     },
//     decrementQty:(state,action)=>{
//       state.cart = state.cart.map((item)=> item.id === action.payload.id ? {...item.qty -1}:item);
//     }
   
//   },
// });

// export const { addtoCart, removeCart , incrementQty,decrementQty} = CardSlice.actions;

// export default CardSlice.reducer;
import { createSlice } from "@reduxjs/toolkit";

const CardSlice = createSlice({
  name: "cart",

  initialState: {
    cart: [],
  },

  reducers: {

    addtoCart: (state, action) => {

      const existingItem = state.cart.find(
        (item) => item.id === action.payload.id
      );

      if (existingItem) {

        state.cart = state.cart.map((item) =>
          item.id === action.payload.id
            ? { ...item, qty: item.qty + 1 }
            : item
        );

      } else {

        state.cart.push({
          ...action.payload,
          qty: 1,
        });

      }
    },

    removeCart: (state, action) => {

      state.cart = state.cart.filter(
        (item) => item.id !== action.payload.id
      );

    },

    incrementQty: (state, action) => {

      state.cart = state.cart.map((item) =>
        item.id === action.payload.id
          ? { ...item, qty: item.qty + 1 }
          : item
      );

    },

    decrementQty: (state, action) => {

      state.cart = state.cart.map((item) =>
        item.id === action.payload.id
          ? { ...item, qty: item.qty - 1 }
          : item
      );

    },

  },
});

export const {
  addtoCart,
  removeCart,
  incrementQty,
  decrementQty,
} = CardSlice.actions;

export default CardSlice.reducer;