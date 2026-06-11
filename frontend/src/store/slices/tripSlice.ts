import { createSlice, PayloadAction } from '@reduxjs/toolkit'

export interface Trip {
  id: string
  title: string
  description?: string
  destination: string
  startDate: string
  endDate: string
  budget: number
  spent: number
  status: 'planning' | 'ongoing' | 'completed'
  collaborators?: string[]
  createdAt: string
  updatedAt: string
}

interface TripState {
  trips: Trip[]
  currentTrip: Trip | null
  loading: boolean
  error: string | null
}

const initialState: TripState = {
  trips: [],
  currentTrip: null,
  loading: false,
  error: null,
}

const tripSlice = createSlice({
  name: 'trips',
  initialState,
  reducers: {
    fetchTripsStart: (state) => {
      state.loading = true
      state.error = null
    },
    fetchTripsSuccess: (state, action: PayloadAction<Trip[]>) => {
      state.trips = action.payload
      state.loading = false
    },
    fetchTripsFailure: (state, action: PayloadAction<string>) => {
      state.loading = false
      state.error = action.payload
    },
    addTrip: (state, action: PayloadAction<Trip>) => {
      state.trips.push(action.payload)
    },
    updateTrip: (state, action: PayloadAction<Trip>) => {
      const index = state.trips.findIndex((t) => t.id === action.payload.id)
      if (index !== -1) {
        state.trips[index] = action.payload
      }
    },
    deleteTrip: (state, action: PayloadAction<string>) => {
      state.trips = state.trips.filter((t) => t.id !== action.payload)
    },
    setCurrentTrip: (state, action: PayloadAction<Trip | null>) => {
      state.currentTrip = action.payload
    },
  },
})

export const {
  fetchTripsStart,
  fetchTripsSuccess,
  fetchTripsFailure,
  addTrip,
  updateTrip,
  deleteTrip,
  setCurrentTrip,
} = tripSlice.actions
export default tripSlice.reducer
