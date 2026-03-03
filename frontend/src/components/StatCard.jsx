const StatCard = ({ title, value, change, color = 'blue', icon }) => {
   const colorClasses = {
      blue: 'bg-blue-50 text-blue-600 border-blue-100',
      green: 'bg-green-50 text-green-600 border-green-100',
      yellow: 'bg-yellow-50 text-yellow-600 border-yellow-100',
      purple: 'bg-purple-50 text-purple-600 border-purple-100',
   }

   return (
      <div className={`${colorClasses[color]} rounded-lg p-6 border`}>
         <div className="flex items-center justify-between mb-2">
            <div className="text-sm font-medium">{icon && <span className="mr-2">{icon}</span>}{title}</div>
         </div>
         <div className="text-4xl font-bold mb-2">{value}</div>
         {change && (
            <div className="text-sm">
               {change}
            </div>
         )}
      </div>
   )
}

export default StatCard
