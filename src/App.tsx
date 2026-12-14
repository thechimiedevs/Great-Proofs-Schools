import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import AdminLayout from './components/AdminLayout'
import Children from './screens/admin/Children'
import Dashboard from './screens/admin/Dashboard'
import Inbox from './screens/admin/Inbox'
import Questions from './screens/admin/Questions'
import Certificate from './screens/kids/Certificate'
import Days from './screens/kids/Days'
import Home from './screens/kids/Home'
import LockedIn from './screens/kids/LockedIn'
import Login from './screens/kids/Login'
import Messages from './screens/kids/Messages'
import Quiz from './screens/kids/Quiz'
import Register from './screens/kids/Register'
import Results from './screens/kids/Results'
import Welcome from './screens/kids/Welcome'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Children & parents */}
        <Route path="/" element={<Welcome />} />
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />
        <Route path="/home" element={<Home />} />
        <Route path="/days" element={<Days />} />
        <Route path="/quiz" element={<Quiz />} />
        <Route path="/locked-in" element={<LockedIn />} />
        <Route path="/results" element={<Results />} />
        <Route path="/messages" element={<Messages />} />
        <Route path="/certificate" element={<Certificate />} />

        {/* School admin portal */}
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<Dashboard />} />
          <Route path="questions" element={<Questions />} />
          <Route path="children" element={<Children />} />
          <Route path="inbox" element={<Inbox />} />
          <Route path="*" element={<Navigate to="/admin" replace />} />
        </Route>

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  )
}
