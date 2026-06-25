import { createAsyncThunk } from "@reduxjs/toolkit";
import type { FilmState, SearchResult } from "../types/types";
import axiosApi from "../axios/axiosApi";

const initialState: FilmState = {
  items: [],
  isLoading: false,
  error: null,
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
