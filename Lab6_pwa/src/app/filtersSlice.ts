import { createSlice } from "@reduxjs/toolkit";

export interface filtersState {
  containerName: string;
  minPrice: number;
  maxPrice: number;
  minDate: string;
  maxDate: string;
}

const initialState: filtersState = {
  containerName: "",
  minPrice: 0,
  maxPrice: 0,
  minDate: "",
  maxDate: "",
};

export const filtersSlice = createSlice({
  name: "filters",
  initialState,
  reducers: {
    setContainerNameSearch: (state, action) => {
      state.containerName = action.payload.ContainerNameSearch.toLowerCase();
    },
    setContainerMinPrice: (state, action) => {
      state.minPrice = parseInt(action.payload.ContainerMinPrice) || 0;
    },
    setContainerMaxPrice: (state, action) => {
      state.maxPrice = parseInt(action.payload.ContainerMaxPrice) || 0;
    },
    setContainerMinDate: (state, action) => {
      state.minDate = action.payload.ContainerMinDate || "";
    },
    setContainerMaxDate: (state, action) => {
      state.maxDate = action.payload.ContainerMaxDate || "";
    },
  },
});

export const {
  setContainerNameSearch,
  setContainerMinPrice,
  setContainerMaxPrice,
  setContainerMinDate,
  setContainerMaxDate,
} = filtersSlice.actions;

export default filtersSlice.reducer;
