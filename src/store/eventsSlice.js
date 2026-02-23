import { createSlice } from '@reduxjs/toolkit';
import eventsData from '../data/events';

const eventsSlice = createSlice({
  name: 'events',
  
  initialState: {
    items: eventsData,
    searchQuery: '',
    favorites: JSON.parse(localStorage.getItem('favorites')) || [],
  },

  reducers: {
    setSearchQuery: (state, action) => {
      state.searchQuery = action.payload;
    },

    toggleFavorite: (state, action) => {
      const id = action.payload;
      
      if (state.favorites.includes(id)) {
        state.favorites = state.favorites.filter(favId => favId !== id);
      }
      
      else {
        state.favorites.push(id);
      }

      localStorage.setItem('favorites', JSON.stringify(state.favorites));
    },
  },
});

export const { setSearchQuery, toggleFavorite } = eventsSlice.actions;
export default eventsSlice.reducer;