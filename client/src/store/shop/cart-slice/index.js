import axios from "axios";
import {createSlice, createAsyncThunk} from '@reduxjs/toolkit';
const initialState = {
    cartItems : [],
    isLoading : false
}
export const addToCart = createAsyncThunk(
  "cart/addToCart",
  async ({ userId, productId, quantity }) => {
      console.log(userId, productId, quantity);
    
    try {
      const response = await axios.post('http://localhost:5000/api/shop/cart/add', {
        userId,
        productId,
        quantity
      });
      
      return response.data;
    } catch (err) {
      console.error("Add to cart failed:", err.response?.data || err.message);
      return rejectWithValue(err.response?.data || "Add to cart failed");
    }
  }
);


export const fetchCartItems = createAsyncThunk("cart/fetchCartItems", async (userId) => {
    const response = await axios.get(`http://localhost:5000/api/shop/cart/get/${userId}`);
    // console.log(userId)
    return response.data
});

export const updateCartQuantity = createAsyncThunk("cart/updateCartQuantity", async ({userId, productId, quantity}) => {
    const response = await axios.put('http://localhost:5000/api/shop/cart/update-cart', {
        userId, productId, quantity
    });

    
    return response.data
});


export const deleteCartItems = createAsyncThunk("cart/deleteCartItems", async ({userId, productId}) => {
    const response = await axios.delete(`http://localhost:5000/api/shop/cart/${userId}/${productId}`);
    return response.data
});

const shoppingCartSlice = createSlice({
    name : 'shoppingCart',
    initialState,
    reducers : {},
    extraReducers : (builder) => {
        builder.addCase(addToCart.pending, (state) => {
            state.isLoading = true
        }).addCase(addToCart.fulfilled, (state, action) => {
            state.isLoading = false;
            state.cartItems = action?.payload?.data
        }).addCase(addToCart.rejected, (state) => {
            state.isLoading = false;
            state.cartItems = []
        }).addCase(fetchCartItems.pending, (state) => {
            state.isLoading = true
        }).addCase(fetchCartItems.fulfilled, (state, action) => {
            state.isLoading = false;
            state.cartItems = action?.payload?.data
        }).addCase(fetchCartItems.rejected, (state) => {
            state.isLoading = false;
            state.cartItems = []
        }).addCase(updateCartQuantity.pending, (state) => {
            state.isLoading = true
        }).addCase(updateCartQuantity.fulfilled, (state, action) => {
            state.isLoading = false;
            state.cartItems = action?.payload?.data
        }).addCase(updateCartQuantity.rejected, (state) => {
            state.isLoading = false;
            state.cartItems = []
        }).addCase(deleteCartItems.pending, (state) => {
            state.isLoading = true
        }).addCase(deleteCartItems.fulfilled, (state, action) => {
            state.isLoading = false;
            state.cartItems = action?.payload?.data
        }).addCase(deleteCartItems.rejected, (state) => {
            state.isLoading = false;
            state.cartItems = []
        })
    }
})
export default shoppingCartSlice.reducer;