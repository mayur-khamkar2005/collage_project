import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  items: [],
  ids: [],
  isLoaded: false
};

const wishlistSlice = createSlice({
  name: 'wishlist',
  initialState,
  reducers: {
    setWishlist: (state, action) => {
      state.items = action.payload;
      state.ids = action.payload.map((item) => item._id);
      state.isLoaded = true;
    },
    clearWishlist: (state) => {
      state.items = [];
      state.ids = [];
      state.isLoaded = false;
    }
  }
});

export const { setWishlist, clearWishlist } = wishlistSlice.actions;
export default wishlistSlice.reducer;
