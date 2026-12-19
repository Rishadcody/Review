import { configureStore } from "@reduxjs/toolkit";
import todoSlice from "/TodoSlice.js"
 export const store = configureStore({
       reducer:{
        todos: todoSlice
       }
 })