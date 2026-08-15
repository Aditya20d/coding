import {createSlice} from "@reduxjs/toolkit"

const initialState = {
  count : 0
}


const countSlice = createSlice({
  name : "counter",
  initialState,

  reducers : {
    increement : (state)=>{
      state.count = state.count + 1 ;
    },
    decreement : (state) =>{
      state.count = state.count - 1;
    }
  }
})

export const {increement , decreement}  = countSlice.actions;
export default countSlice.reducer;