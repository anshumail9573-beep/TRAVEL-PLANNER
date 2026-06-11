import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { Provider } from 'react-redux'
import { ToastContainer } from 'react-toastify'
import store from './store'
import Layout from './components/Layout'
import PrivateRoute from './components/PrivateRoute'

// Pages
import Landing from './pages/Landing'
import Login from './pages/Login'
import Register from './pages/Register'
import Dashboard from './pages/Dashboard'
import TripPlanner from './pages/TripPlanner'
import DestinationExplorer from './pages/DestinationExplorer'
import BudgetTracker from './pages/BudgetTracker'
import PackingList from './pages/PackingList'
import TravelJournal from './pages/TravelJournal'
import UserProfile from './pages/UserProfile'
import AdminDashboard from './pages/AdminDashboard'
import NotFound from './pages/NotFound'

import 'react-toastify/dist/ReactToastify.css'

function App() {
  return (
    <Provider store={store}>
      <Router>
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<Landing />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          {/* Protected Routes */}
          <Route element={<Layout />}>
            <Route
              path="/dashboard"
              element={
                <PrivateRoute>
                  <Dashboard />
                </PrivateRoute>
              }
            />
            <Route
              path="/trip-planner"
              element={
                <PrivateRoute>
                  <TripPlanner />
                </PrivateRoute>
              }
            />
            <Route
              path="/destinations"
              element={
                <PrivateRoute>
                  <DestinationExplorer />
                </PrivateRoute>
              }
            />
            <Route
              path="/budget-tracker"
              element={
                <PrivateRoute>
                  <BudgetTracker />
                </PrivateRoute>
              }
            />
            <Route
              path="/packing-list"
              element={
                <PrivateRoute>
                  <PackingList />
                </PrivateRoute>
              }
            />
            <Route
              path="/travel-journal"
              element={
                <PrivateRoute>
                  <TravelJournal />
                </PrivateRoute>
              }
            />
            <Route
              path="/profile"
              element={
                <PrivateRoute>
                  <UserProfile />
                </PrivateRoute>
              }
            />
            <Route
              path="/admin"
              element={
                <PrivateRoute adminOnly>
                  <AdminDashboard />
                </PrivateRoute>
              }
            />
          </Route>

          {/* 404 Route */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Router>
      <ToastContainer position="bottom-right" autoClose={3000} />
    </Provider>
  )
}

export default App
