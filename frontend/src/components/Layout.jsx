import { Link, useLocation, useNavigate } from 'react-router-dom'
import { Home, Facebook, Twitter, Instagram, Mail } from 'lucide-react'
import { useAuth } from '../context/AuthContext'

const Layout = ({ children }) => {
   const location = useLocation()
   const navigate = useNavigate()
   const { user, member, isAuthenticated, logout } = useAuth()

   const isActive = (path) => location.pathname === path

   const handleLogout = async () => {
      await logout()
      navigate('/login')
   }

   return (
      <div className="min-h-screen bg-gray-50">
         <nav className="bg-white shadow-sm">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
               <div className="flex justify-between h-16">
                  <div className="flex items-center">
                     <div className="flex items-center gap-2">
                        <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
                           <Home className="w-6 h-6 text-white" />
                        </div>
                        <span className="text-xl font-bold text-gray-900">Community Hub</span>
                     </div>
                     <div className="hidden md:flex ml-10 space-x-8">
                        <Link to="/events" className={`${isActive('/events') ? 'text-primary border-b-2 border-primary' : 'text-gray-700'} px-3 py-2 text-sm font-medium`}>
                           Events
                        </Link>
                        <Link to="/groups" className={`${isActive('/groups') ? 'text-primary border-b-2 border-primary' : 'text-gray-700'} px-3 py-2 text-sm font-medium`}>
                           Groups
                        </Link>
                        <Link to="/announcements" className={`${isActive('/announcements') ? 'text-primary border-b-2 border-primary' : 'text-gray-700'} px-3 py-2 text-sm font-medium`}>
                           Announcements
                        </Link>
                     </div>
                  </div>
                  <div className="flex items-center gap-4">
                     {isAuthenticated ? (
                        <>
                           <span className="text-sm text-gray-700">
                              Welcome, {member?.name || user?.username}
                           </span>
                           <Link to="/profile" className="text-gray-700 hover:text-gray-900 px-3 py-2 text-sm font-medium">
                              Profile
                           </Link>
                           <button
                              onClick={handleLogout}
                              className="bg-gray-200 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-300 text-sm font-medium"
                           >
                              Logout
                           </button>
                        </>
                     ) : (
                        <>
                           <Link to="/login" className="text-gray-700 hover:text-gray-900 px-3 py-2 text-sm font-medium">
                              Log In
                           </Link>
                           <Link to="/signup" className="bg-primary text-white px-4 py-2 rounded-lg hover:bg-blue-600 text-sm font-medium">
                              Join Community
                           </Link>
                        </>
                     )}
                  </div>
               </div>
            </div>
         </nav>
         <main>{children}</main>
         <footer className="bg-white border-t mt-16">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
               <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                  <div>
                     <div className="flex items-center gap-2 mb-4">
                        <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
                           <Home className="w-6 h-6 text-white" />
                        </div>
                        <span className="text-lg font-bold">Community Hub</span>
                     </div>
                     <p className="text-gray-600 text-sm">Building stronger bonds through shared experiences and accessible engagement.</p>
                  </div>
                  <div>
                     <h3 className="font-semibold mb-4">Quick Links</h3>
                     <ul className="space-y-2 text-sm text-gray-600">
                        <li>Upcoming Events</li>
                        <li>Member Directory</li>
                        <li>Announcements</li>
                     </ul>
                  </div>
                  <div>
                     <h3 className="font-semibold mb-4">Support</h3>
                     <ul className="space-y-2 text-sm text-gray-600">
                        <li>Help Center</li>
                        <li>Privacy Policy</li>
                        <li>Contact Us</li>
                     </ul>
                  </div>
                  <div>
                     <h3 className="font-semibold mb-4">Connect</h3>
                     <div className="flex gap-4 text-gray-600">
                        <Facebook className="w-5 h-5 hover:text-primary cursor-pointer" />
                        <Twitter className="w-5 h-5 hover:text-primary cursor-pointer" />
                        <Instagram className="w-5 h-5 hover:text-primary cursor-pointer" />
                        <Mail className="w-5 h-5 hover:text-primary cursor-pointer" />
                     </div>
                  </div>
               </div>
               <div className="mt-8 pt-8 border-t text-center text-sm text-gray-600">
                  © 2026 Community Hub. All rights reserved.
               </div>
            </div>
         </footer>
      </div>
   )
}

export default Layout
