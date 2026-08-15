import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";



const initialState = {
  wallpapers: [],
  wallpaper: null,
  loading: false,
  error: null
}

export const fetchWallpapers = createAsyncThunk(
  "wallpaper/fetchWallpaper",
  async (token) => {
    const response = await fetch("http://localhost:5000/api/wallpapers", {
      headers: {
        Authorization: `Bearer ${token}`
      }
    });
    const data = await response.json();
    console.log(data)
    return data;
  }
)

export const fetchWallpaperById = createAsyncThunk(
  "wallpaper/fetchWallpaperById",
  async ({id,token}) => {
    const response = await fetch(`http://localhost:5000/api/wallpapers/${id}`, {
      headers: {
        Authorization: `Bearer ${token}`
      }
    }
    );
    const data = await response.json();
    console.log(data)
    return data;

  }
)



const wallpaperSlice = createSlice({
  name: "wallpaper",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder.addCase(
      fetchWallpapers.pending,
      (state, action) => {
        state.loading = true
      }
    )
      .addCase(
        fetchWallpapers.fulfilled,
        (state, action) => {
          state.loading = false;
          state.wallpapers = action.payload.data
        }
      )
      .addCase(
        fetchWallpapers.rejected,
        (state, action) => {
          state.loading = false;
          state.error = action.error.message
        }
      )

      .addCase(
        fetchWallpaperById.pending,
        (state) => {
          state.loading = true;
          
        }
      )
      .addCase(
        fetchWallpaperById.fulfilled,
        (state,action) => {
          state.loading = false;
          state.wallpaper = action.payload.data
        }
      )
      .addCase(
        fetchWallpaperById.rejected,
        (state,action) => {
          state.loading = false;
          state.error = action.error.message
        }
      )


  }

})



export default wallpaperSlice.reducer;