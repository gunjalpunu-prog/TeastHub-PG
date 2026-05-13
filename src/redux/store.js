import {configureStore} from '@reduxjs/toolkit'
import CardSlice from '../redux/slices/CardSlice'
import CategorySlice from './slices/CategorySlice';
import SearchSlice from '../redux/slices/SearchSlice'
const store = configureStore({
  reducer:{
    cart: CardSlice,
    category:CategorySlice,
    search: SearchSlice,
  } ,

});

export default store;