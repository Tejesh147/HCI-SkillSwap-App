import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { NavBar } from './NavBar';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { ChevronLeft, Info } from 'lucide-react';

const daysOfWeek = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
const timeSlots = [
  '9:00 AM', '10:00 AM', '11:00 AM', '12:00 PM',
  '1:00 PM', '2:00 PM', '3:00 PM', '4:00 PM', '5:00 PM', '6:00 PM'
];

type AvailabilityMap = Record<string, boolean>;

export function AvailabilitySchedule() {
  const navigate = useNavigate();
  const [availability, setAvailability] = useState<AvailabilityMap>({});

  const toggleSlot = (day: string, time: string) => {
    const key = `${day}-${time}`;
    setAvailability(prev => ({
      ...prev,
      [key]: !prev[key]
    }));
  };

  const isSlotAvailable = (day: string, time: string) => {
    return availability[`${day}-${time}`] || false;
  };

  const handleSave = () => {
    // In real app, save to backend
    console.log('Availability saved:', availability);
    navigate('/profile');
  };

  return (
    <div className="min-h-screen bg-background">
      <NavBar />
      
      <div className="max-w-7xl mx-auto p-6">
        <div className="mb-6">
          <Button variant="ghost" onClick={() => navigate('/profile')} className="gap-2">
            <ChevronLeft className="h-4 w-4" />
            Back to Profile
          </Button>
        </div>

        <div className="bg-white rounded-2xl shadow-sm p-6">
          <div className="flex items-start justify-between mb-6">
            <div>
              <h1 className="text-slate-900 mb-2">My Availability</h1>
              <p className="text-slate-500">Set your available time slots for booking</p>
            </div>
            <Button onClick={handleSave} className="hover:scale-105 transition-transform">
              Save Availability
            </Button>
          </div>

          {/* Info Banner */}
          <div className="bg-blue-50 border border-blue-100 rounded-xl p-4 mb-6 flex gap-3">
            <Info className="h-5 w-5 text-blue-600 shrink-0 mt-0.5" />
            <div>
              <p className="text-slate-900 mb-1">How it works</p>
              <p className="text-slate-600">
                Click on time slots to mark when you're available. Only your available slots will be shown to others when they try to book a session with you.
              </p>
            </div>
          </div>

          {/* Legend */}
          <div className="flex gap-4 mb-6">
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 bg-slate-100 rounded border border-slate-200" />
              <span className="text-slate-600">Unavailable</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 bg-green-100 rounded border border-green-300" />
              <span className="text-slate-600">Available</span>
            </div>
          </div>

          {/* Schedule Grid */}
          <div className="overflow-x-auto">
            <div className="min-w-[800px]">
              {/* Header */}
              <div className="grid grid-cols-8 gap-2 mb-2">
                <div className="text-slate-600">Time</div>
                {daysOfWeek.map(day => (
                  <div key={day} className="text-center text-slate-600">
                    {day.slice(0, 3)}
                  </div>
                ))}
              </div>

              {/* Time Slots */}
              <div className="space-y-2">
                {timeSlots.map((time) => (
                  <div key={time} className="grid grid-cols-8 gap-2">
                    <div className="flex items-center text-slate-600 py-2">
                      {time}
                    </div>
                    {daysOfWeek.map((day) => {
                      const available = isSlotAvailable(day, time);
                      return (
                        <button
                          key={`${day}-${time}`}
                          onClick={() => toggleSlot(day, time)}
                          className={`
                            py-3 rounded-lg border-2 transition-all hover:scale-105
                            ${available 
                              ? 'bg-green-100 border-green-300 hover:bg-green-200' 
                              : 'bg-slate-50 border-slate-200 hover:bg-slate-100'
                            }
                          `}
                        />
                      );
                    })}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Summary */}
          <div className="mt-6 pt-6 border-t border-slate-100">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-slate-600">
                  Available slots: <span className="text-slate-900">
                    {Object.values(availability).filter(Boolean).length}
                  </span>
                </p>
              </div>
              <div className="flex gap-2">
                <Button variant="outline" onClick={() => setAvailability({})}>
                  Clear All
                </Button>
                <Button onClick={handleSave}>
                  Save Availability
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}