
import { createSlice } from '@reduxjs/toolkit';
import Products from '../Data/ProductsContext';  

const initialState = {
  items: Products,
  filterItems: Products,
  searchItems: "",
  selectedCateagry: "All"
};

// search product and search category
const filterProducts = (state) => {
  return state.items.filter((product) => {
    const matchSearch = product.title.toLowerCase().includes(state.searchItems.toLowerCase());
    const matchCategory = state.selectedCateagry === 'All' ||
      product.category === state.selectedCateagry;
    return matchSearch && matchCategory;
  });
};

const ProductSlice = createSlice({
  name: 'Products',
  initialState,
  reducers: {
    setSearchItem: (state, action) => {
      state.searchItems = action.payload;
      state.filterItems = filterProducts(state);
    },
    setselectedCateagry: (state, action) => {
      state.selectedCateagry = action.payload;
      state.filterItems = filterProducts(state);
    }
  }
});

export const { setSearchItem, setselectedCateagry } = ProductSlice.actions;
export default ProductSlice.reducer;
