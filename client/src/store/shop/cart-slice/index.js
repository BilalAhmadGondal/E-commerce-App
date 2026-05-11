import { createAsyncThunk , createSlice} from "@reduxjs/toolkit";

import axios from "axios";



const initialState = {
    cartItems: [],
    isLoading: false
}

const API_BASE_URL = "http://localhost:5000/api/shop/cart";

export const addToCart = createAsyncThunk('cart/addToCart', async({userId, productId, quantity})=>{

     
  const response = await axios.post(`${API_BASE_URL}/add`, {

    userId, productId, quantity
  })

  return response.data;

   
     
});


export const fetchCartItems = createAsyncThunk('cart/fetchCartItems', async(userId)=>{

     
  const response = await axios.get(`${API_BASE_URL}/get/${userId}` 
  );

  return response.data;

   
     
});

export const deleteCartItem = createAsyncThunk('cart/deleteCartItem', async({userId, productId})=>{

     
  const response = await axios.delete(`${API_BASE_URL}/${userId}/${productId}`
  );

  return response.data;

   
     
});

export const updateCartItem = createAsyncThunk('cart/updateCartItem ', async({userId, productId, quantity})=>{

     
  const response = await axios.put(`${API_BASE_URL}/update`, {

    userId, productId, quantity
  })

  return response.data;

   
     
});






const shoppingCartSlice = createSlice({

    name: 'shoppingCart',
    initialState,
    reducer: {},

    extraReducers: (builder)=>{

        builder.addCase(addToCart.pending, (state)=>{

            state.isLoading = true
        }).addCase(addToCart.fulfilled, (state,action )=>{

            state.isLoading = false,
            state.cartItems = action.payload.data;
        }).addCase(addToCart.rejected, (state,action )=>{

            state.isLoading = false,
            state.cartItems = [];
        }).addCase(fetchCartItems.pending, (state)=>{

            state.isLoading = true
        }).addCase(fetchCartItems.fulfilled, (state,action )=>{

            state.isLoading = false,
            state.cartItems = action.payload.data;
        }).addCase(fetchCartItems.rejected, (state,action )=>{

            state.isLoading = false,
            state.cartItems = [];
        }).addCase(updateCartItem.pending, (state)=>{

            state.isLoading = true
        }).addCase(updateCartItem.fulfilled, (state,action )=>{

            state.isLoading = false,
            state.cartItems = action.payload.data;
        }).addCase(updateCartItem.rejected, (state,action )=>{

            state.isLoading = false,
            state.cartItems = [];
        }).addCase(deleteCartItem.pending, (state)=>{

            state.isLoading = true
        }).addCase(deleteCartItem.fulfilled, (state,action )=>{

            state.isLoading = false,
            state.cartItems = action.payload.data;
        }).addCase(deleteCartItem.rejected, (state,action )=>{

            state.isLoading = false,
            state.cartItems = [];
        })


    }

})

export default shoppingCartSlice.reducer;