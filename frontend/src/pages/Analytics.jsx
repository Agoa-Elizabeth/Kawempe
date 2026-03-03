import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { Users, Calendar, BarChart, Megaphone, Download } from 'lucide-react'
import api from '../api/axios'

const Analytics = () => {
   const [timeRange, setTimeRange] = useState('month')
   const [stats, setStats] = useState({
      totalMembers: 2450,
      activeEvents: 12,
      avgAttendance: 88,
      totalAnnouncements: 45
   })

   return (
      <div className="flex min-h-screen bg-gray-50">
         {/* Sidebar */}
         <div className="w-64 bg-white border-r">
            <div className="p-6">
               <div className="space-y-2">
                  <Link to="/members" className="block px-4 py-3 text-gray-600 hover:bg-gray-50 rounded-lg cursor-pointer">
                     Member Management
                  </Link>
                  <Link to="/event-management" className="block px-4 py-3 text-gray-600 hover:bg-gray-50 rounded-lg cursor-pointer">
                     Event Management
                  </Link>
                  <Link to="/analytics" className="block px-4 py-3 bg-gray-100 rounded-lg font-medium text-gray-900">
                     Analytics & Reports
                  </Link>
               </div>
            </div>
            <div className="absolute bottom-8 left-6">
               <button className="px-4 py-2 text-gray-600 hover:bg-gray-50 rounded-lg">
                  Settings
               </button>
            </div>
         </div>

         {/* Main Content */}
         <div className="flex-1">
            <div className="max-w-7xl mx-auto px-8 py-8">
               {/* Header */}
               <div className="mb-8">
                  <h1 className="text-3xl font-bold text-gray-900 mb-2">Analytics & Reports</h1>
                  <p className="text-gray-600">Track community engagement and growth metrics</p>
               </div>

               {/* Time Range Selector */}
               <div className="flex items-center justify-between mb-6">
                  <div className="flex gap-2">
                     <button
                        onClick={() => setTimeRange('week')}
                        className={`px-4 py-2 rounded-lg text-sm font-medium ${timeRange === 'week'
                           ? 'bg-primary text-white'
                           : 'bg-white border border-gray-300 text-gray-700 hover:bg-gray-50'
                           }`}
                     >
                        Last Week
                     </button>
                     <button
                        onClick={() => setTimeRange('month')}
                        className={`px-4 py-2 rounded-lg text-sm font-medium ${timeRange === 'month'
                           ? 'bg-primary text-white'
                           : 'bg-white border border-gray-300 text-gray-700 hover:bg-gray-50'
                           }`}
                     >
                        Last Month
                     </button>
                     <button
                        onClick={() => setTimeRange('quarter')}
                        className={`px-4 py-2 rounded-lg text-sm font-medium ${timeRange === 'quarter'
                           ? 'bg-primary text-white'
                           : 'bg-white border border-gray-300 text-gray-700 hover:bg-gray-50'
                           }`}
                     >
                        Last Quarter
                     </button>
                     <button
                        onClick={() => setTimeRange('year')}
                        className={`px-4 py-2 rounded-lg text-sm font-medium ${timeRange === 'year'
                           ? 'bg-primary text-white'
                           : 'bg-white border border-gray-300 text-gray-700 hover:bg-gray-50'
                           }`}
                     >
                        Last Year
                     </button>
                  </div>
                  <button className="px-4 py-2 border border-gray-300 rounded-lg text-sm font-medium hover:bg-gray-50 flex items-center gap-2">
                     <Download className="w-4 h-4" /> Export Report
                  </button>
               </div>

               {/* Key Metrics Grid */}
               <div className="grid grid-cols-4 gap-6 mb-8">
                  <div className="bg-white rounded-lg p-6 border">
                     <div className="flex items-center justify-between mb-4">
                        <div className="text-sm font-medium text-gray-600">Total Members</div>
                        <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                           <Users className="w-5 h-5 text-blue-600" />
                        </div>
                     </div>
                     <div className="text-3xl font-bold text-gray-900 mb-2">{stats.totalMembers.toLocaleString()}</div>
                     <div className="flex items-center gap-2 text-sm">
                        <span className="text-green-600 font-medium">↑ 12%</span>
                        <span className="text-gray-500">vs last month</span>
                     </div>
                  </div>

                  <div className="bg-white rounded-lg p-6 border">
                     <div className="flex items-center justify-between mb-4">
                        <div className="text-sm font-medium text-gray-600">Active Events</div>
                        <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                           <Calendar className="w-5 h-5 text-purple-600" />
                        </div>
                     </div>
                     <div className="text-3xl font-bold text-gray-900 mb-2">{stats.activeEvents}</div>
                     <div className="flex items-center gap-2 text-sm">
                        <span className="text-green-600 font-medium">↑ 4%</span>
                        <span className="text-gray-500">vs last month</span>
                     </div>
                  </div>

                  <div className="bg-white rounded-lg p-6 border">
                     <div className="flex items-center justify-between mb-4">
                        <div className="text-sm font-medium text-gray-600">Avg. Attendance</div>
                        <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                           <BarChart className="w-5 h-5 text-green-600" />
                        </div>
                     </div>
                     <div className="text-3xl font-bold text-gray-900 mb-2">{stats.avgAttendance}%</div>
                     <div className="flex items-center gap-2 text-sm">
                        <span className="text-green-600 font-medium">↑ 3%</span>
                        <span className="text-gray-500">vs last month</span>
                     </div>
                  </div>

                  <div className="bg-white rounded-lg p-6 border">
                     <div className="flex items-center justify-between mb-4">
                        <div className="text-sm font-medium text-gray-600">Announcements</div>
                        <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center">
                           <Megaphone className="w-5 h-5 text-orange-600" />
                        </div>
                     </div>
                     <div className="text-3xl font-bold text-gray-900 mb-2">{stats.totalAnnouncements}</div>
                     <div className="flex items-center gap-2 text-sm">
                        <span className="text-gray-600 font-medium">→ 0%</span>
                        <span className="text-gray-500">vs last month</span>
                     </div>
                  </div>
               </div>

               {/* Charts Row */}
               <div className="grid grid-cols-2 gap-6 mb-8">
                  {/* Member Growth Chart */}
                  <div className="bg-white rounded-lg p-6 border">
                     <div className="flex items-center justify-between mb-6">
                        <div>
                           <h3 className="text-lg font-bold text-gray-900">Member Growth</h3>
                           <p className="text-sm text-gray-600">New member registrations over time</p>
                        </div>
                        <button className="text-sm text-primary hover:underline">View Details</button>
                     </div>

                     <div className="h-64 flex items-end justify-between gap-2">
                        {['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'].map((month, i) => {
                           const height = 30 + Math.random() * 70
                           return (
                              <div key={month} className="flex-1 flex flex-col items-center">
                                 <div className="w-full flex flex-col items-center justify-end h-56">
                                    <div className="text-xs text-gray-600 mb-1">{Math.floor(150 + Math.random() * 100)}</div>
                                    <div
                                       className="w-full bg-gradient-to-t from-blue-500 to-blue-400 rounded-t hover:opacity-80 transition-opacity cursor-pointer"
                                       style={{ height: `${height}%` }}
                                    ></div>
                                 </div>
                                 <div className="text-xs text-gray-500 mt-2">{month}</div>
                              </div>
                           )
                        })}
                     </div>
                  </div>

                  {/* Event Attendance Chart */}
                  <div className="bg-white rounded-lg p-6 border">
                     <div className="flex items-center justify-between mb-6">
                        <div>
                           <h3 className="text-lg font-bold text-gray-900">Event Attendance</h3>
                           <p className="text-sm text-gray-600">Registered vs actual attendance</p>
                        </div>
                        <button className="text-sm text-primary hover:underline">View Details</button>
                     </div>

                     <div className="h-64 flex items-end justify-between gap-3">
                        {['Week 1', 'Week 2', 'Week 3', 'Week 4'].map((week, i) => (
                           <div key={week} className="flex-1 flex flex-col items-center">
                              <div className="w-full flex gap-1 items-end h-56">
                                 <div className="flex-1 flex flex-col items-center justify-end">
                                    <div className="text-xs text-gray-600 mb-1">{Math.floor(80 + Math.random() * 40)}</div>
                                    <div
                                       className="w-full bg-blue-500 rounded-t"
                                       style={{ height: `${60 + Math.random() * 30}%` }}
                                    ></div>
                                 </div>
                                 <div className="flex-1 flex flex-col items-center justify-end">
                                    <div className="text-xs text-gray-600 mb-1">{Math.floor(70 + Math.random() * 30)}</div>
                                    <div
                                       className="w-full bg-green-500 rounded-t"
                                       style={{ height: `${50 + Math.random() * 30}%` }}
                                    ></div>
                                 </div>
                              </div>
                              <div className="text-xs text-gray-500 mt-2">{week}</div>
                           </div>
                        ))}
                     </div>

                     <div className="flex items-center justify-center gap-6 mt-4 pt-4 border-t">
                        <div className="flex items-center gap-2">
                           <div className="w-3 h-3 bg-blue-500 rounded"></div>
                           <span className="text-sm text-gray-600">Registered</span>
                        </div>
                        <div className="flex items-center gap-2">
                           <div className="w-3 h-3 bg-green-500 rounded"></div>
                           <span className="text-sm text-gray-600">Attended</span>
                        </div>
                     </div>
                  </div>
               </div>

               {/* Event Category Distribution & Top Events */}
               <div className="grid grid-cols-3 gap-6 mb-8">
                  {/* Event Category Distribution */}
                  <div className="bg-white rounded-lg p-6 border">
                     <h3 className="text-lg font-bold text-gray-900 mb-4">Event Categories</h3>
                     <div className="space-y-4">
                        {[
                           { name: 'Social', count: 45, color: 'bg-blue-500', percentage: 38 },
                           { name: 'Tech', count: 32, color: 'bg-purple-500', percentage: 27 },
                           { name: 'Sports', count: 28, color: 'bg-green-500', percentage: 23 },
                           { name: 'Arts', count: 15, color: 'bg-orange-500', percentage: 12 }
                        ].map((category) => (
                           <div key={category.name}>
                              <div className="flex items-center justify-between mb-2">
                                 <span className="text-sm font-medium text-gray-700">{category.name}</span>
                                 <span className="text-sm text-gray-600">{category.count} events</span>
                              </div>
                              <div className="w-full bg-gray-200 rounded-full h-2">
                                 <div
                                    className={`${category.color} h-2 rounded-full transition-all`}
                                    style={{ width: `${category.percentage}%` }}
                                 ></div>
                              </div>
                           </div>
                        ))}
                     </div>
                  </div>

                  {/* Top Performing Events */}
                  <div className="col-span-2 bg-white rounded-lg p-6 border">
                     <div className="flex items-center justify-between mb-4">
                        <h3 className="text-lg font-bold text-gray-900">Top Performing Events</h3>
                        <button className="text-sm text-primary hover:underline">View All</button>
                     </div>

                     <div className="space-y-3">
                        {[
                           { name: 'Annual Summer Festival', attendees: 245, capacity: 250, rating: 4.9 },
                           { name: 'Tech Innovation Workshop', attendees: 89, capacity: 100, rating: 4.8 },
                           { name: 'Community Garden Day', attendees: 156, capacity: 200, rating: 4.7 },
                           { name: 'Yoga in the Park', attendees: 45, capacity: 50, rating: 4.9 }
                        ].map((event, i) => (
                           <div key={i} className="flex items-center justify-between p-3 hover:bg-gray-50 rounded-lg">
                              <div className="flex items-center gap-3 flex-1">
                                 <div className="w-10 h-10 bg-gradient-to-br from-blue-400 to-purple-500 rounded-lg flex items-center justify-center text-white font-bold">
                                    {i + 1}
                                 </div>
                                 <div className="flex-1">
                                    <div className="font-medium text-gray-900">{event.name}</div>
                                    <div className="text-sm text-gray-600">
                                       {event.attendees}/{event.capacity} attendees
                                    </div>
                                 </div>
                              </div>
                              <div className="flex items-center gap-4">
                                 <div className="text-right">
                                    <div className="flex items-center gap-1">
                                       <span className="text-yellow-500">⭐</span>
                                       <span className="font-semibold text-gray-900">{event.rating}</span>
                                    </div>
                                 </div>
                                 <div className="w-24">
                                    <div className="w-full bg-gray-200 rounded-full h-2">
                                       <div
                                          className="bg-green-500 h-2 rounded-full"
                                          style={{ width: `${(event.attendees / event.capacity) * 100}%` }}
                                       ></div>
                                    </div>
                                 </div>
                              </div>
                           </div>
                        ))}
                     </div>
                  </div>
               </div>

               {/* Member Activity & Engagement */}
               <div className="grid grid-cols-2 gap-6">
                  {/* Member Activity Heatmap */}
                  <div className="bg-white rounded-lg p-6 border">
                     <h3 className="text-lg font-bold text-gray-900 mb-4">Member Activity Heatmap</h3>
                     <p className="text-sm text-gray-600 mb-4">Most active times for community engagement</p>

                     <div className="space-y-2">
                        {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((day) => (
                           <div key={day} className="flex items-center gap-2">
                              <div className="w-12 text-xs text-gray-600">{day}</div>
                              <div className="flex-1 flex gap-1">
                                 {Array.from({ length: 24 }).map((_, hour) => {
                                    const intensity = Math.random()
                                    return (
                                       <div
                                          key={hour}
                                          className="flex-1 h-6 rounded"
                                          style={{
                                             backgroundColor: intensity > 0.7 ? '#3B82F6' :
                                                intensity > 0.4 ? '#93C5FD' :
                                                   intensity > 0.2 ? '#DBEAFE' : '#F3F4F6'
                                          }}
                                          title={`${hour}:00 - ${intensity > 0.7 ? 'High' : intensity > 0.4 ? 'Medium' : 'Low'} activity`}
                                       ></div>
                                    )
                                 })}
                              </div>
                           </div>
                        ))}
                     </div>

                     <div className="flex items-center justify-between mt-4 pt-4 border-t">
                        <span className="text-xs text-gray-500">Less Active</span>
                        <div className="flex gap-1">
                           <div className="w-4 h-4 bg-gray-100 rounded"></div>
                           <div className="w-4 h-4 bg-blue-100 rounded"></div>
                           <div className="w-4 h-4 bg-blue-300 rounded"></div>
                           <div className="w-4 h-4 bg-blue-500 rounded"></div>
                        </div>
                        <span className="text-xs text-gray-500">More Active</span>
                     </div>
                  </div>

                  {/* Engagement Metrics */}
                  <div className="bg-white rounded-lg p-6 border">
                     <h3 className="text-lg font-bold text-gray-900 mb-4">Engagement Metrics</h3>

                     <div className="space-y-6">
                        <div>
                           <div className="flex items-center justify-between mb-2">
                              <span className="text-sm font-medium text-gray-700">Event Registration Rate</span>
                              <span className="text-sm font-bold text-gray-900">76%</span>
                           </div>
                           <div className="w-full bg-gray-200 rounded-full h-3">
                              <div className="bg-blue-500 h-3 rounded-full" style={{ width: '76%' }}></div>
                           </div>
                        </div>

                        <div>
                           <div className="flex items-center justify-between mb-2">
                              <span className="text-sm font-medium text-gray-700">Member Retention</span>
                              <span className="text-sm font-bold text-gray-900">92%</span>
                           </div>
                           <div className="w-full bg-gray-200 rounded-full h-3">
                              <div className="bg-green-500 h-3 rounded-full" style={{ width: '92%' }}></div>
                           </div>
                        </div>

                        <div>
                           <div className="flex items-center justify-between mb-2">
                              <span className="text-sm font-medium text-gray-700">Announcement Open Rate</span>
                              <span className="text-sm font-bold text-gray-900">68%</span>
                           </div>
                           <div className="w-full bg-gray-200 rounded-full h-3">
                              <div className="bg-purple-500 h-3 rounded-full" style={{ width: '68%' }}></div>
                           </div>
                        </div>

                        <div>
                           <div className="flex items-center justify-between mb-2">
                              <span className="text-sm font-medium text-gray-700">Community Satisfaction</span>
                              <span className="text-sm font-bold text-gray-900">4.7/5.0</span>
                           </div>
                           <div className="w-full bg-gray-200 rounded-full h-3">
                              <div className="bg-yellow-500 h-3 rounded-full" style={{ width: '94%' }}></div>
                           </div>
                        </div>

                        <div className="pt-4 border-t">
                           <div className="grid grid-cols-2 gap-4">
                              <div className="text-center p-3 bg-blue-50 rounded-lg">
                                 <div className="text-2xl font-bold text-blue-900">1,847</div>
                                 <div className="text-xs text-blue-700">Total Check-ins</div>
                              </div>
                              <div className="text-center p-3 bg-green-50 rounded-lg">
                                 <div className="text-2xl font-bold text-green-900">4.2</div>
                                 <div className="text-xs text-green-700">Avg Events/Member</div>
                              </div>
                           </div>
                        </div>
                     </div>
                  </div>
               </div>
            </div>
         </div>
      </div>
   )
}

export default Analytics
