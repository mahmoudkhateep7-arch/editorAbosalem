
import { configureStore, createSlice } from '@reduxjs/toolkit'

const headerHieght = createSlice({
  name: 'layout', initialState: {
    topBarHight: window.innerWidth < 580 ? 183.55555725097656 : window.innerWidth < 930 ? 104.875
      : 80.8888931274414

  }, reducers: {
    setHight: (state, action) => {
      state.topBarHight = action.payload
    }

  }
})


export const { setHight } = headerHieght.actions

export const store = configureStore({
  reducer: {
    layout: headerHieght.reducer
  }
})

export type Dispatcher = typeof store.dispatch

export type RootStat = ReturnType<typeof store.getState>