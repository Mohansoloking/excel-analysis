import { createSlice } from '@reduxjs/toolkit'

const excelSlice = createSlice({
  name: 'excel',
  initialState: {
    sheets: {}, // { sheetName: [rows] }
    columns: [],
    rows: [],
    fileName: null,
    history: []
  },
  reducers: {
    setWorkbook: (state, action) => {
      const { sheets, firstSheetRows, columns, fileName } = action.payload
      state.sheets = sheets
      state.rows = firstSheetRows
      state.columns = columns
      state.fileName = fileName
      state.history.unshift({ fileName, date: new Date().toISOString() })
      state.history = state.history.slice(0, 20)
    }
  }
})

export const { setWorkbook } = excelSlice.actions
export default excelSlice.reducer
