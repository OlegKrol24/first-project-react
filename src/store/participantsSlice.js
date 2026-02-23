import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

export const fetchParticipants = createAsyncThunk(
  'participants/fetchParticipants',
  async (eventId) => {
    console.log(`Завантаження учасників для події №${eventId}`);
    await new Promise((resolve) => setTimeout(resolve, 1000));
    return [
        { id: 1, name: "Олександр Іванов", email: "alex@mail.com" },
        { id: 2, name: "Марія Коваль", email: "maria@mail.com" },
        { id: 3, name: "Іван Петренко", email: "ivan@mail.com" },
        { id: 4, name: "Олена Сидоренко", email: "olena@mail.com" },
        { id: 5, name: "Сергій Кравченко", email: "sergiy@mail.com" },
        { id: 6, name: "Наталія Бондаренко", email: "natalia@mail.com" },
        { id: 7, name: "Дмитро Левченко", email: "dmitro@mail.com" },
    ];
  }
);

const participantsSlice = createSlice({
  name: 'participants',

  initialState: {
    items: [],
    loading: false,
    error: null,
  },

  reducers: {},

  extraReducers: (builder) => {
    builder
      .addCase(fetchParticipants.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchParticipants.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload;
      })
      .addCase(fetchParticipants.rejected, (state) => {
        state.loading = false;
        state.error = "Не вдалося завантажити учасників";
      });
  },
});

export default participantsSlice.reducer;