import { Search, Bell, Settings, LogOut, Users, BookOpen, Calendar, FileText, Music, Play, CreditCard, Gift, Home } from 'lucide-react'

const App = (props) => {
  const { userName = "Sherry Wolf", userRole = "Piano Tutor" } = props

  const sidebarItems = [
    { icon: Home, label: "Home", active: true },
    { icon: Users, label: "My Students" },
    { icon: BookOpen, label: "My Courses" },
    { icon: Calendar, label: "Calendar" },
    { icon: FileText, label: "Assignment" },
    { icon: Music, label: "Music Library" },
    { icon: Play, label: "Practice Studio" },
    { icon: CreditCard, label: "Payment Summary" },
    { icon: Gift, label: "Refer & Earn" },
    { icon: Settings, label: "Settings" },
    { icon: LogOut, label: "Logout" }
  ]

  const upcomingLessons = [
    { date: "21 July", time: "2:00 - 3:00 Pm", course: "Introduction to Piano", student: "Eunice Robot & Arnold Hayes" },
    { date: "22 July", time: "4:00 - 5:00 Pm", course: "Finger Warmups", student: "Eunice Robot & Arnold Hayes" },
    { date: "23 July", time: "3:00 - 4:00 Pm", course: "Simple Chords", student: "Eunice Robot & Arnold Hayes" },
    { date: "24 July", time: "5:00 - 6:00 Pm", course: "Rhythm Basics", student: "Eunice Robot & Arnold Hayes" },
    { date: "25 July", time: "2:00 - 3:00 Pm", course: "Simple Melodies", student: "Eunice Robot & Arnold Hayes" },
    { date: "26 July", time: "7:00 - 8:00 Pm", course: "Treble & Bass Clef", student: "Eunice Robot & Arnold Hayes" },
    { date: "24 July", time: "5:00 - 6:00 Pm", course: "Rhythm Basics", student: "Eunice Robot & Arnold Hayes" },
    { date: "22 July", time: "4:00 - 5:00 Pm", course: "Finger Warmups", student: "Eunice Robot & Arnold Hayes" }
  ]

  return (
    <div className="flex h-screen bg-gray-50">
      {/* Sidebar */}
      <div className="w-64 bg-gradient-to-b from-purple-600 to-purple-800 text-white">
        <div className="p-6">
          <h1 className="text-2xl font-bold">UPKRAFT</h1>
        </div>
        <nav className="mt-8">
          {sidebarItems.map((item, index) => (
            <div key={index} className={`flex items-center px-6 py-3 text-sm ${item.active ? 'bg-purple-700 border-r-4 border-white' : 'hover:bg-purple-700'}`}>
              <item.icon className="w-5 h-5 mr-3" />
              {item.label}
            </div>
          ))}
        </nav>
      </div>

      {/* Main Content */}
      <div className="flex-1 overflow-auto">
        {/* Header */}
        <div className="bg-white px-6 py-4 border-b border-gray-200">
          <div className="flex items-center justify-between">
            <div className="flex items-center flex-1 max-w-md">
              <div className="relative w-full">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                <input
                  type="text"
                  placeholder="Search here"
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                />
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <Bell className="w-6 h-6 text-gray-600" />
              <div className="flex items-center space-x-2">
                <img
                  src="https://csspicker.dev/api/image/?q=professional+woman+teacher&image_type=photo"
                  alt="Profile"
                  className="w-8 h-8 rounded-full"
                />
                <div className="text-sm">
                  <div className="font-medium">{userName}</div>
                  <div className="text-gray-500">{userRole}</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Dashboard Content */}
        <div className="p-6">
          <div className="grid grid-cols-12 gap-6">
            {/* Profile Card */}
            <div className="col-span-3">
              <div className="bg-white rounded-xl p-6 border border-gray-200">
                <h3 className="text-lg font-semibold mb-4">Profile</h3>
                <div className="text-center">
                  <div className="relative inline-block mb-4">
                    <img
                      src="https://csspicker.dev/api/image/?q=professional+woman+teacher&image_type=photo"
                      alt="Profile"
                      className="w-20 h-20 rounded-full"
                    />
                    <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-green-500 rounded-full border-2 border-white"></div>
                  </div>
                  <h4 className="font-semibold text-lg">{userName}</h4>
                  <p className="text-gray-600 text-sm">{userRole}</p>
                  <div className="mt-4 space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-purple-600">Students</span>
                      <span className="font-semibold">30</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-purple-600">Course</span>
                      <span className="font-semibold">6</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-purple-600">Reward</span>
                      <span className="font-semibold">3</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Stats Cards */}
            <div className="col-span-6">
              <div className="grid grid-cols-2 gap-4 mb-6">
                <div className="bg-white rounded-xl p-6 border border-gray-200">
                  <div className="text-3xl font-bold text-purple-600 mb-1">30</div>
                  <div className="text-gray-600 text-sm">Total Active Students</div>
                  <div className="mt-4">
                    <div className="text-2xl font-bold text-purple-600 mb-1">80%</div>
                    <div className="text-gray-600 text-sm">Tutor CSAT Score</div>
                  </div>
                  <div className="mt-4">
                    <div className="text-2xl font-bold text-purple-600 mb-1">15%</div>
                    <div className="text-gray-600 text-sm">Assignment Completion Rate</div>
                  </div>
                </div>
                <div className="bg-white rounded-xl p-6 border border-gray-200">
                  <div className="text-3xl font-bold text-purple-600 mb-1">30</div>
                  <div className="text-gray-600 text-sm">Total Active Students</div>
                  <div className="mt-4">
                    <div className="text-2xl font-bold text-purple-600 mb-1">80%</div>
                    <div className="text-gray-600 text-sm">Tutor CSAT Score</div>
                  </div>
                  <div className="mt-4">
                    <div className="text-2xl font-bold text-purple-600 mb-1">15%</div>
                    <div className="text-gray-600 text-sm">Assignment Completion Rate</div>
                  </div>
                </div>
              </div>

              {/* Upcoming Lessons */}
              <div className="bg-white rounded-xl border border-gray-200">
                <div className="p-6 border-b border-gray-200">
                  <div className="flex items-center justify-between">
                    <h3 className="text-lg font-semibold">Upcoming Lessons</h3>
                    <button className="text-purple-600 text-sm hover:underline">View All</button>
                  </div>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Date</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Time</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Course</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Student Name</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                      {upcomingLessons.map((lesson, index) => (
                        <tr key={index} className="hover:bg-gray-50">
                          <td className="px-6 py-4 text-sm text-gray-900">{lesson.date}</td>
                          <td className="px-6 py-4 text-sm text-gray-900">{lesson.time}</td>
                          <td className="px-6 py-4 text-sm text-gray-900">{lesson.course}</td>
                          <td className="px-6 py-4 text-sm text-gray-900">{lesson.student}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>

            {/* Right Column */}
            <div className="col-span-3 space-y-6">
              {/* Refer and Earn Card */}
              <div className="bg-gradient-to-br from-purple-600 to-purple-800 rounded-xl p-6 text-white">
                <h3 className="text-lg font-semibold mb-2">Refer and Earn</h3>
                <p className="text-sm text-purple-100 mb-4">Invite friends and earn money rewards for every successful referral</p>
                <button className="bg-yellow-400 text-purple-800 px-4 py-2 rounded-lg text-sm font-semibold hover:bg-yellow-300">
                  Refer Now →
                </button>
                <img
                  src="https://csspicker.dev/api/image/?q=happy+woman+pointing&image_type=photo"
                  alt="Refer illustration"
                  className="absolute right-4 bottom-4 w-16 h-16 rounded-full"
                />
              </div>

              {/* Performance Cards */}
              <div className="bg-white rounded-xl p-6 border border-gray-200">
                <h3 className="text-lg font-semibold mb-4">Overall Course Performance</h3>
                <div className="text-center">
                  <div className="text-3xl font-bold text-orange-500 mb-1">7.6<span className="text-lg text-gray-500">/10</span></div>
                </div>
              </div>

              <div className="bg-white rounded-xl p-6 border border-gray-200">
                <h3 className="text-lg font-semibold mb-4">Feedback Pending</h3>
                <div className="text-center">
                  <div className="text-3xl font-bold text-red-500 mb-1">12</div>
                  <div className="text-sm text-gray-600">Feedback Pending</div>
                </div>
              </div>

              <div className="bg-white rounded-xl p-6 border border-gray-200">
                <h3 className="text-lg font-semibold mb-4">Overall Student Performance</h3>
                <div className="text-center">
                  <div className="text-3xl font-bold text-orange-500 mb-1">6.6<span className="text-lg text-gray-500">/10</span></div>
                </div>
              </div>

              <button className="w-full bg-purple-600 text-white py-3 rounded-lg font-semibold hover:bg-purple-700">
                Give Feedback →
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default App