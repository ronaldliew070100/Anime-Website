import { createSlice } from "@reduxjs/toolkit";
import { LIMIT, INITIAL_PAGE } from "../constant/common";

const initialState = {
  searchTerm: "",
  debouncedSearchTerm: "",
  page: INITIAL_PAGE,
  limit: LIMIT,
};

const animeSlice = createSlice({
  name: "anime",
  initialState,
  reducers: {
    setSearchTerm: (state, action) => {
      state.searchTerm = action.payload;
    },
    setDebouncedSearchTerm: (state, action) => {
      state.debouncedSearchTerm = action.payload;
      state.page = INITIAL_PAGE;
    },
    setPage: (state, action) => {
      state.page = action.payload;
    },
    setLimit: (state, action) => {
      state.limit = action.payload;
    },
  },
});

export const { setSearchTerm, setDebouncedSearchTerm, setPage, setLimit } =
  animeSlice.actions;
export default animeSlice.reducer;
