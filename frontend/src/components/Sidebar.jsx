import { Link, useLocation } from 'react-router-dom'
import { Users, Calendar, BarChart, Settings } from 'lucide-react'

const Sidebar = () => {
   const location = useLocation()

   const menuItems = [
      { path: '/members', label: 'Member Management', icon: Users },
      { path: '/events-admin', label: 'Event Management', icon: Calendar },
      { path: '/analytics', label: 'Analytics & Reports', icon: BarChart },
   ]

   return (
      <div className="w-64 bg-white border-r min-h-screen p-4">
         {menuItems.map((item) => {
            const IconComponent = item.icon
            return (
               <Link
                  key={item.path}
                  to={item.path}
                  className={`flex items-center gap-3 px-4 py-3 rounded-lg mb-2 ${location.pathname === item.path
                     ? 'bg-blue-50 text-primary font-medium'
                     : 'text-gray-700 hover:bg-gray-50'
                     }`}
               >
                  <IconComponent className="w-5 h-5" />
                  <span>{item.label}</span>
               </Link>
            )
         })}
         <div className="mt-8 pt-8 border-t">
            <Link to="/" className="flex items-center gap-3 px-4 py-3 text-gray-700 hover:bg-gray-50 rounded-lg">
               <Settings className="w-5 h-5" />
               <span>Settings</span>
            </Link>
         </div>
      </div>
   )
}

export default Sidebar
