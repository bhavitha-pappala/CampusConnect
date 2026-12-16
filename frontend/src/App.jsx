
import { Routes, Route } from 'react-router-dom'

import Navbar from './components/Navbar'
import Home from './pages/Home'
import Opportunities from './pages/Opportunities'
import OpportunityDetails from './pages/OpportunityDetails'
import Apply from './pages/Apply'
import Register from './pages/Register'
import Login from './pages/Login'
import Profile from './pages/Profile'
import ProtectedRoute from './components/ProtectedRoute'
import MyApplications from './pages/MyApplications'
import SavedOpportunities from './pages/SavedOpportunities'
import AdminDashboard from './pages/AdminDashboard'
import AdminOpportunities from './pages/AdminOpportunities'
import AdminApplications from './pages/AdminApplications'
import Recommendations from './pages/Recommendations'
import ResumeAnalyzer from './pages/ResumeAnalyzer'
import SkillGap from './pages/SkillGap'
import EligibilityChecker from './pages/EligibilityChecker'

function App() {
  return (
    <>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/opportunities" element={<Opportunities />} />
        <Route
          path="/opportunities/:id"
          element={<OpportunityDetails />}
        />
        <Route path="/apply/:id" element={<Apply />} />
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />
        <Route
  path="/profile"
  element={
    <ProtectedRoute>
      <Profile />
    </ProtectedRoute>
  }
/>
<Route
  path="/my-applications"
  element={
    <ProtectedRoute>
      <MyApplications />
    </ProtectedRoute>
  }
/>
<Route
  path="/admin-opportunities"
  element={
    <ProtectedRoute>
      <AdminOpportunities />
    </ProtectedRoute>
  }
/>
<Route
  path="/saved-opportunities"
  element={
    <ProtectedRoute>
      <SavedOpportunities />
    </ProtectedRoute>
  }
/>
<Route
  path="/admin-dashboard"
  element={
    <ProtectedRoute>
      <AdminDashboard />
    </ProtectedRoute>
  }
/>
<Route
  path="/recommendations"
  element={
    <ProtectedRoute>
      <Recommendations />
    </ProtectedRoute>
  }
/>
<Route
  path="/admin-applications"
  element={
    <ProtectedRoute>
      <AdminApplications />
    </ProtectedRoute>
  }
/>

<Route
  path="/resume-analyzer"
  element={
    <ProtectedRoute>
      <ResumeAnalyzer />
    </ProtectedRoute>
  }
/>

<Route
  path="/skill-gap"
  element={
    <ProtectedRoute>
      <SkillGap />
    </ProtectedRoute>
  }
/>

<Route
  path="/eligibility"
  element={
    <ProtectedRoute>
      <EligibilityChecker />
    </ProtectedRoute>
  }
/>
      </Routes>
    </>
  )
}

export default App
