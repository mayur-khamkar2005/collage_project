import { createSlice } from '@reduxjs/toolkit';

const isBrowser = typeof window !== 'undefined';

const loadCartFromStorage = () => {
  if (!isBrowser) {
    return [];
  }

  try {
    const cart = localStorage.getItem('cart');
    return cart ? JSON.parse(cart) : [];
  } catch {
    return [];
  }
};

const calculateTotal = (items) => {
  return items.reduce((total, item) => total + (item.price * item.quantity), 0);
};

const persistCart = (items) => {
  if (!isBrowser) {
    return;
  }

  localStorage.setItem('cart', JSON.stringify(items));
};

const initialItems = loadCartFromStorage();

const initialState = {
  items: initialItems,
  total: calculateTotal(initialItems),
  itemCount: initialItems.reduce((count, item) => count + item.quantity, 0)
};

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addToCart: (state, action) => {
      const { product, quantity = 1 } = action.payload;
      const existingItem = state.items.find(item => item._id === product._id);

      if (existingItem) {
        existingItem.quantity += quantity;
      } else {
        state.items.push({
          _id: product._id,
          name: product.name,
          price: product.price,
          image: product.image,
          quantity
        });
      }

      state.total = calculateTotal(state.items);
      state.itemCount = state.items.reduce((count, item) => count + item.quantity, 0);
      persistCart(state.items);
    },
    removeFromCart: (state, action) => {
      const productId = action.payload;
      state.items = state.items.filter(item => item._id !== productId);
      state.total = calculateTotal(state.items);
      state.itemCount = state.items.reduce((count, item) => count + item.quantity, 0);
      persistCart(state.items);
    },
    updateQuantity: (state, action) => {
      const { productId, quantity } = action.payload;
      const item = state.items.find(item => item._id === productId);
      
      if (item) {
        item.quantity = Math.max(1, quantity);
        state.total = calculateTotal(state.items);
        state.itemCount = state.items.reduce((count, item) => count + item.quantity, 0);
        persistCart(state.items);
      }
    },
    clearCart: (state) => {
      state.items = [];
      state.total = 0;
      state.itemCount = 0;
      if (isBrowser) {
        localStorage.removeItem('cart');
      }
    }
  }
});

export const { addToCart, removeFromCart, updateQuantity, clearCart } = cartSlice.actions;
export default cartSlice.reducer;
