import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import type { FilmState, SearchResult, ShowDetails } from "../types/types";
import axiosApi from "../axios/axiosApi";

const initialState: FilmState = {
  items: [],
  isLoading: false,
  error: null,
  currentShow: null,
};

export const fetchFilms = createAsyncThunk<SearchResult[], string>(
  "films/fetchFilms",
  async (userInput) => {
    const response = await axiosApi.get<SearchResult[]>(
      `/search/shows?q=${userInput}`,
    );
    return response.data;
  },
);

export const fetchOneFilm = createAsyncThunk<ShowDetails, string>(
  "films/fetchOneFilm",
  async (idFilm) => {
    const response = await axiosApi.get<ShowDetails>(`/shows/${idFilm}`);
    return response.data;
  },
);

export const slice = createSlice({
  name: "films",
  initialState,
  reducers: {},
  extraReducers(builder) {
    builder.addCase(fetchFilms.pending, (state) => {
      state.isLoading = true;
      state.error = null;
    });
    builder.addCase(fetchFilms.fulfilled, (state, action) => {
      state.isLoading = false;
      state.error = null;

      state.items = action.payload.map((film) => film.show);
    });

    builder.addCase(fetchFilms.rejected, (state) => {
      state.isLoading = false;
      state.error = "Error! Failed to fetch films from API!";
    });

    builder.addCase(fetchOneFilm.pending, (state) => {
      state.isLoading = true;
      state.error = null;
    });
    builder.addCase(fetchOneFilm.fulfilled, (state, action) => {
      state.isLoading = false;
      state.error = null;

      state.currentShow = action.payload;
    });

    builder.addCase(fetchOneFilm.rejected, (state) => {
      state.isLoading = false;
      state.error = "Error! Failed to fetch films from API!";
    });
  },
});
