import { configureStore } from "@reduxjs/toolkit";
import authReducer from "./auth-slice"
import adminReducer from "./admin/product-slice";
import shopReducer from "./shop/product-slice";
import cartReducer from "./shop/cart-slice";

const store = configureStore({

    reducer : {

         auth : authReducer,
        adminProduct: adminReducer,
       shopProduct: shopReducer,
       shoppingCart: cartReducer

    }
      

})

export default store



