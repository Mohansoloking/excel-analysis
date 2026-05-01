import { configureStore } from '@reduxjs/toolkit'
import authReducer from './slices/authSlice'
import excelReducer from './slices/excelSlice'
import chartReducer from './slices/chartSlice'

const store = configureStore({
  reducer: {
    auth: authReducer,
    excel: excelReducer,
    charts: chartReducer,
  }
})

export default store
