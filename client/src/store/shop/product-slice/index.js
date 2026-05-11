import { createSlice , createAsyncThunk} from "@reduxjs/toolkit";
import axios from "axios";

const initialState = {

    isLoading: false,
    productList: [],
    productDetails: null
}


const API_BASE_URL = "http://localhost:5000/api/shop/products";



export const fetchAllFilteredProducts = createAsyncThunk('/products/fetchAllFilteredProducts' , async( { filters, sort } )=>{

      const result = await axios.post(`${API_BASE_URL}/get` , { filters, sort },{
        headers:{
            'Content-Type': 'application/json'
              
        }
 });
 return result?.data;


})


export const fetchProductDetails = createAsyncThunk('/products/fetchProductDetails' , async( payload )=>{
      const id = typeof payload === "string" ? payload : payload?.id;

      if (!id) {
        throw new Error("Product id is required");
      }

      const result = await axios.get(`${API_BASE_URL}/get/${id}`,{
        headers:{
            'Content-Type': 'application/json'
              
        }
 });
 return result?.data;


})




const shoppingProductSlice = createSlice({


  name: 'shoppingProducts',
  initialState,
  reducers: {},

  extraReducers:(builder)=>{
   
     builder.addCase(fetchAllFilteredProducts.pending, (state, action) =>{

             state.isLoading = true;
             state.productList = [];

     }).addCase(fetchAllFilteredProducts.fulfilled, (state, action) =>{

             state.isLoading = false;
             state.productList = action.payload.data;

     }).addCase(fetchAllFilteredProducts.rejected, (state, action) =>{

             state.isLoading = false;
             state.productList = [];

     }).addCase(fetchProductDetails.pending, (state, action) =>{

             state.isLoading = true;
        

     }).addCase(fetchProductDetails.fulfilled, (state, action) =>{

             state.isLoading = false;
             state.productDetails = action.payload.data;

     }).addCase(fetchProductDetails.rejected, (state, action) =>{

             state.isLoading = false;
             state.productDetails = null;

     })


  }





})

export default shoppingProductSlice.reducer;

