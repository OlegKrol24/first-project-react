import { configureStore } from '@reduxjs/toolkit';
import eventsReducer from './eventsSlice';
import participantsReducer from './participantsSlice';

export const store = configureStore({
  reducer: {
    events: eventsReducer,
    participants: participantsReducer,
  },
});