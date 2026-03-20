import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import API from "../../api/axiosInstance";
import toast from "react-hot-toast";

export const fetchCart = createAsyncThunk("cart/fetch", async (_, { rejectWithValue }) => {
  try {
    const { data } = await API.get("/cart");
    return data;
  } catch (err) {
    return rejectWithValue(err.response?.data?.message);
  }
});

export const addToCart = createAsyncThunk("cart/add", async ({ productId, quantity = 1 }, { rejectWithValue }) => {
  try {
    const { data } = await API.post("/cart/add", { productId, quantity });
    toast.success("Added to cart!");
    return data;
  } catch (err) {
    toast.error(err.response?.data?.message || "Failed to add");
    return rejectWithValue(err.response?.data?.message);
  }
});

export const updateCartItem = createAsyncThunk("cart/update", async ({ productId, quantity }, { rejectWithValue }) => {
  try {
    const { data } = await API.put("/cart/update", { productId, quantity });
    return data;
  } catch (err) {
    return rejectWithValue(err.response?.data?.message);
  }
});

export const removeFromCart = createAsyncThunk("cart/remove", async (productId, { rejectWithValue }) => {
  try {
    const { data } = await API.delete(`/cart/remove/${productId}`);
    toast.success("Item removed");
    return data;
  } catch (err) {
    return rejectWithValue(err.response?.data?.message);
  }
});

export const clearCart = createAsyncThunk("cart/clear", async (_, { rejectWithValue }) => {
  try {
    const { data } = await API.delete("/cart/clear");
    return data;
  } catch (err) {
    return rejectWithValue(err.response?.data?.message);
  }
});

const cartSlice = createSlice({
  name: "cart",
  initialState: { items: [], total: 0, loading: false, error: null },
  reducers: {
    resetCart(state) { state.items = []; state.total = 0; },
  },
  extraReducers: (builder) => {
    const setCart = (state, action) => {
      state.loading = false;
      state.items = action.payload.cart?.items || [];
      state.total = action.payload.total || 0;
    };
    builder
      .addCase(fetchCart.pending, (s) => { s.loading = true; })
      .addCase(fetchCart.fulfilled, setCart)
      .addCase(fetchCart.rejected, (s) => { s.loading = false; })
      .addCase(addToCart.fulfilled, setCart)
      .addCase(updateCartItem.fulfilled, setCart)
      .addCase(removeFromCart.fulfilled, setCart)
      .addCase(clearCart.fulfilled, (s) => { s.items = []; s.total = 0; });
  },
});

export const { resetCart } = cartSlice.actions;
export default cartSlice.reducer;
