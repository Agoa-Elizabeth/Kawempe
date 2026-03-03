import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { AuthProvider } from './context/AuthContext'
import Layout from './components/Layout'
import Home from './pages/Home'
import Members from './pages/Members'
import Events from './pages/Events'
import EventDetail from './pages/EventDetail'
import Announcements from './pages/Announcements'
import EventManagement from './pages/EventManagement'
import Profile from './pages/Profile'
import SignUp from './pages/SignUp'
import Login from './pages/Login'
import Analytics from './pages/Analytics'
import Groups from './pages/Groups'
import GroupDetail from './pages/GroupDetail'

function App() {
   return (
      <AuthProvider>
         <Router>
            <Routes>
               {/* Pages without main layout */}
               <Route path="/login" element={<Login />} />
               <Route path="/signup" element={<SignUp />} />
               <Route path="/members" element={<Members />} />
               <Route path="/event-management" element={<EventManagement />} />
               <Route path="/analytics" element={<Analytics />} />

               {/* Pages with main layout */}
               <Route path="/" element={<Layout><Home /></Layout>} />
               <Route path="/events" element={<Layout><Events /></Layout>} />
               <Route path="/events/:id" element={<Layout><EventDetail /></Layout>} />
               <Route path="/announcements" element={<Layout><Announcements /></Layout>} />
               <Route path="/groups" element={<Layout><Groups /></Layout>} />
               <Route path="/groups/:id" element={<Layout><GroupDetail /></Layout>} />
               <Route path="/profile" element={<Layout><Profile /></Layout>} />
            </Routes>
         </Router>
      </AuthProvider>
   )
}

export default App
