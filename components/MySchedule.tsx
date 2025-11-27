import { useState } from 'react';
import { NavBar } from './NavBar';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { ChevronLeft, ChevronRight, MessageCircle } from 'lucide-react';

const monthNames = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

const scheduledSessions = [
  {
    id: 1,
    date: 15,
    person: 'Alex Kim',
    avatar: 'AK',
    time: '3:00 PM',
    location: 'Main St Library',
    skill: 'Web Development'
  },
  {
    id: 2,
    date: 18,
    person: 'Jordan Lee',
    avatar: 'JL',
    time: '10:00 AM',
    location: 'Coffee House',
    skill: 'Cooking'
  },
  {
    id: 3,
    date: 22,
    person: 'Sam Patel',
    avatar: 'SP',
    time: '2:00 PM',
    location: 'Yoga Studio',
    skill: 'Yoga'
  },
  {
    id: 4,
    date: 25,
    person: 'Alex Kim',
    avatar: 'AK',
    time: '4:00 PM',
    location: 'Main St Library',
    skill: 'Web Development'
  }
];

export function MySchedule() {
  const [currentDate, setCurrentDate] = useState(new Date());

  const previousMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1));
  };

  const nextMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1));
  };

  return (
    <div className="min-h-screen bg-background">
      <NavBar />
      
      <div className="max-w-7xl mx-auto p-6">
        <div className="mb-6">
          <h1 className="text-slate-900 mb-2">My Schedule</h1>
          <p className="text-slate-500">View and manage your upcoming sessions</p>
        </div>

        <div className="grid grid-cols-12 gap-6">
          {/* Left Panel - Profile Card */}
          <div className="col-span-12 lg:col-span-3">
            <div className="bg-white rounded-2xl shadow-sm p-6 space-y-4">
              <div className="text-center">
                <div className="w-20 h-20 rounded-full bg-slate-200 flex items-center justify-center text-slate-600 mx-auto mb-3">
                  ME
                </div>
                <h3 className="text-slate-900">My Profile</h3>
                <p className="text-slate-500">San Francisco, CA</p>
              </div>

              <div className="pt-4 border-t border-slate-100 space-y-3">
                <div className="flex justify-between">
                  <span className="text-slate-500">Total Sessions</span>
                  <span className="text-slate-900">24</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">This Month</span>
                  <span className="text-slate-900">4</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Active Matches</span>
                  <span className="text-slate-900">3</span>
                </div>
              </div>
            </div>
          </div>

          {/* Main Content - Schedule */}
          <div className="col-span-12 lg:col-span-9">
            <div className="bg-white rounded-2xl shadow-sm p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-slate-900">
                  {monthNames[currentDate.getMonth()]} {currentDate.getFullYear()}
                </h2>
                <div className="flex gap-2">
                  <Button variant="outline" size="icon" onClick={previousMonth}>
                    <ChevronLeft className="h-4 w-4" />
                  </Button>
                  <Button variant="outline" size="icon" onClick={nextMonth}>
                    <ChevronRight className="h-4 w-4" />
                  </Button>
                </div>
              </div>

              <div className="space-y-4">
                {scheduledSessions.length > 0 ? (
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead>
                        <tr className="border-b border-slate-100">
                          <th className="text-left py-3 px-4 text-slate-600">Date</th>
                          <th className="text-left py-3 px-4 text-slate-600">Person</th>
                          <th className="text-left py-3 px-4 text-slate-600">Time</th>
                          <th className="text-left py-3 px-4 text-slate-600">Location</th>
                          <th className="text-left py-3 px-4 text-slate-600">Skill</th>
                          <th className="text-right py-3 px-4 text-slate-600">Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {scheduledSessions.map((session) => (
                          <tr key={session.id} className="border-b border-slate-50 hover:bg-slate-50">
                            <td className="py-4 px-4">
                              <Badge variant="secondary">
                                {monthNames[currentDate.getMonth()].slice(0, 3)} {session.date}
                              </Badge>
                            </td>
                            <td className="py-4 px-4">
                              <div className="flex items-center gap-3">
                                <div className="w-10 h-10 rounded-full bg-slate-200 flex items-center justify-center text-slate-600">
                                  {session.avatar}
                                </div>
                                <span className="text-slate-900">{session.person}</span>
                              </div>
                            </td>
                            <td className="py-4 px-4 text-slate-600">{session.time}</td>
                            <td className="py-4 px-4 text-slate-600">{session.location}</td>
                            <td className="py-4 px-4 text-slate-600">{session.skill}</td>
                            <td className="py-4 px-4">
                              <div className="flex gap-2 justify-end">
                                <Button size="sm" variant="outline">
                                  <MessageCircle className="h-4 w-4" />
                                </Button>
                                <Button size="sm" variant="outline">
                                  Reschedule
                                </Button>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                ) : (
                  <div className="text-center py-12">
                    <p className="text-slate-500">No sessions scheduled for this month</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}