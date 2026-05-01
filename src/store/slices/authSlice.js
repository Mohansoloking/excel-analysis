import { createSlice } from '@reduxjs/toolkit'

const token = localStorage.getItem('token')

const authSlice = createSlice({
  name: 'auth',
  initialState: {
    token: token || null,
    user: token ? { email: 'demo@user.com' } : null,
  },
  reducers: {
    loginSuccess: (state, action) => {
      state.token = action.payload
      state.user = { email: 'demo@user.com' }
      localStorage.setItem('token', action.payload)
    },
    logout: (state) => {
      state.token = null
      state.user = null
      localStorage.removeItem('token')
    }
  }
})

export const { loginSuccess, logout } = authSlice.actions
export default authSlice.reducer
