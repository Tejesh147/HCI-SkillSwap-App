import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from './ui/dialog';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Calendar, Clock, MapPin } from 'lucide-react';

const daysOfWeek = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

// Simulated available slots from the host
const availableSlots = [
  { day: 'Monday', time: '10:00 AM', date: 'Nov 25' },
  { day: 'Monday', time: '2:00 PM', date: 'Nov 25' },
  { day: 'Tuesday', time: '11:00 AM', date: 'Nov 26' },
  { day: 'Wednesday', time: '3:00 PM', date: 'Nov 27' },
  { day: 'Thursday', time: '10:00 AM', date: 'Nov 28' },
  { day: 'Thursday', time: '4:00 PM', date: 'Nov 28' },
  { day: 'Friday', time: '1:00 PM', date: 'Nov 29' },
];

interface BookSessionProps {
  isOpen: boolean;
  onClose: () => void;
  hostName: string;
  skillName: string;
}

export function BookSession({ isOpen, onClose, hostName, skillName }: BookSessionProps) {
  const navigate = useNavigate();
  const [selectedSlot, setSelectedSlot] = useState<typeof availableSlots[0] | null>(null);

  const handleConfirmBooking = () => {
    if (selectedSlot) {
      // In real app, save booking to backend
      console.log('Booking confirmed:', selectedSlot);
      onClose();
      // Optionally show success message or navigate
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle>Book a Session with {hostName}</DialogTitle>
          <DialogDescription>
            Select an available time slot to schedule your session
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6 pt-4">
          {/* Session Info */}
          <div className="p-4 bg-accent/30 rounded-xl">
            <h3 className="text-foreground mb-2">{skillName}</h3>
            <div className="flex items-center gap-3 text-muted-foreground">
              <div className="flex items-center gap-1">
                <MapPin className="h-4 w-4" />
                <span>Online</span>
              </div>
              <div className="flex items-center gap-1">
                <Clock className="h-4 w-4" />
                <span>1 hour</span>
              </div>
            </div>
          </div>

          {/* Available Slots */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Calendar className="h-5 w-5 text-slate-600" />
              <h3 className="text-slate-900">Select an Available Time Slot</h3>
            </div>
            
            <div className="grid grid-cols-2 gap-3">
              {availableSlots.map((slot, index) => {
                const isSelected = selectedSlot === slot;
                return (
                  <button
                    key={index}
                    onClick={() => setSelectedSlot(slot)}
                    className={`
                      p-4 rounded-xl border-2 text-left transition-all
                      ${isSelected 
                        ? 'border-slate-900 bg-slate-50' 
                        : 'border-slate-200 hover:border-slate-300 hover:bg-slate-50'
                      }
                    `}
                  >
                    <div className="text-slate-900 mb-1">{slot.day}, {slot.date}</div>
                    <div className="text-slate-600">{slot.time}</div>
                    {isSelected && (
                      <Badge variant="default" className="mt-2">Selected</Badge>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Note */}
          <div className="text-slate-500 text-center">
            <p>You'll receive a confirmation email with session details</p>
          </div>

          {/* Actions */}
          <div className="flex gap-3 pt-4 border-t border-slate-100">
            <Button
              onClick={handleConfirmBooking}
              disabled={!selectedSlot}
              className="flex-1"
            >
              Confirm Booking
            </Button>
            <Button variant="outline" onClick={onClose}>
              Cancel
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}