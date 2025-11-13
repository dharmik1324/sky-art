
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";

const initialState = {
    isLoading : false,
    ProductList: [],
    productDetails : null
}

export const fetchAllFilteredProducts = createAsyncThunk("/products/fetchAllProducts", async ({filterParams, sortParams}) => {
    const query = new URLSearchParams({
        ...filterParams,
        sortBy : sortParams
    })
    const result = await axios.get(`http://localhost:5000/api/shop/products/get?${query}`);
    return result.data;
});

export const fetchProductsDetails = createAsyncThunk("/products/fetchProductsDetails", async (id) => {
    const result = await axios.get(`http://localhost:5000/api/shop/products/get/${id}`);
    return result.data;
});


 const shopProductSlice = createSlice({
    name: 'shoppingProducts',
    initialState,
    reducers : {            
        setProductDetails: (state) =>{
        state.productDetails = null
    }},
    extraReducers : (builder) => {
        builder.addCase(fetchAllFilteredProducts.pending,(state, action) => {
            state.isLoading = true
        }).addCase(fetchAllFilteredProducts.fulfilled,(state, action) => {
            state.isLoading = false,
            state.ProductList = action.payload?.data;
        }).addCase(fetchAllFilteredProducts.rejected,(state) => {
            state.isLoading = false,
            state.ProductList = []
        }).addCase(fetchProductsDetails.pending,(state, action) => {
            state.isLoading = true
        }).addCase(fetchProductsDetails.fulfilled,(state, action) => {
            state.isLoading = false,
            state.productDetails = action.payload;
        }).addCase(fetchProductsDetails.rejected,(state) => {
            state.isLoading = false,
            state.productDetails = null
        });
    }
});
export const {setProductDetails} = shopProductSlice.actions;

export default shopProductSlice.reducer;