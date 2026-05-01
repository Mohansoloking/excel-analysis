import { createSlice } from '@reduxjs/toolkit'

const chartSlice = createSlice({
  name: 'charts',
  initialState: {
    xKey: null,
    yKey: null,
    type2D: 'bar',
  },
  reducers: {
    setX: (state, action) => { state.xKey = action.payload },
    setY: (state, action) => { state.yKey = action.payload },
    setType2D: (state, action) => { state.type2D = action.payload },
  }
})

export const { setX, setY, setType2D } = chartSlice.actions
export default chartSlice.reducer
