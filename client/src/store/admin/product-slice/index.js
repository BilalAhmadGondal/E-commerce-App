import { createSlice , createAsyncThunk} from "@reduxjs/toolkit";
import axios from "axios";


const initialState = {

     isLoading: false,
     productList: []



}
const API_BASE_URL = "http://localhost:5000/api/admin/products";

export const addNewProduct = createAsyncThunk('/products/addNewProduct' , async(formData)=>{

      const result = await axios.post(`${API_BASE_URL}/add` , formData,{
        headers:{
            'Content-Type': 'application/json'
              
        }
 });
 return result?.data;


})



export const fetchAllProducts = createAsyncThunk('/products/fetchAllProducts' , async( formData)=>{

      const result = await axios.get(`${API_BASE_URL}/get` , formData,{
        headers:{
            'Content-Type': 'application/json'
              
        }
 });
 return result?.data;


})



export const editaProduct = createAsyncThunk('/products/editaProduct' , async({id,formData})=>{

      const result = await axios.put(`${API_BASE_URL}/update/${id}` , formData,{
        headers:{
            'Content-Type': 'application/json'
              
        }
 });
 return result?.data;


})


export const deleteaProduct = createAsyncThunk('/products/deleteaProduct' , async({id})=>{

      const result = await axios.delete(`${API_BASE_URL}/delete/${id}` 

 );
 return result?.data;


})




const AdminProductSlice = createSlice({

   name: 'adminProduct',
   initialState,
   reducers: { },
extraReducers : (builder)=>{
   
    builder.addCase(fetchAllProducts.pending, (state)=>{

      state.isLoading = true;
    }).addCase(fetchAllProducts.fulfilled, (state,action)=>{
        
        state.isLoading = false;
        state.productList = action.payload.data;
         
    }).addCase(fetchAllProducts.rejected, (state,action)=>{
        console.log(action.payload);
        
        state.isLoading = false;
        state.productList = [];
         
    })
   

}





});

export default AdminProductSlice.reducer;