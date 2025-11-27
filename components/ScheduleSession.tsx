import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { NavBar } from "./NavBar";
import { Button } from "./ui/button";
import { Textarea } from "./ui/textarea";
import { Label } from "./ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";
import { Badge } from "./ui/badge";
import { MapPin, Book, ChevronLeft, ChevronRight } from "lucide-react";

const daysOfWeek = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const monthNames = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

export function ScheduleSession() {
  const navigate = useNavigate();
  const { matchId } = useParams();
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState<number | null>(null);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [location, setLocation] = useState("public");
  const [message, setMessage] = useState("");

  const getDaysInMonth = (date: Date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    const firstDay = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    return { firstDay, daysInMonth };
  };

  const { firstDay, daysInMonth } = getDaysInMonth(currentDate);
  const calendarDays = Array.from({ length: 42 }, (_, i) => {
    const dayNumber = i - firstDay + 1;
    return dayNumber > 0 && dayNumber <= daysInMonth ? dayNumber : null;
  });

  const timeSlots = [
    "9:00 AM",
    "10:00 AM",
    "11:00 AM",
    "12:00 PM",
    "1:00 PM",
    "2:00 PM",
    "3:00 PM",
    "4:00 PM",
    "5:00 PM",
  ];

  const previousMonth = () => {
    setCurrentDate(
      new Date(currentDate.getFullYear(), currentDate.getMonth() - 1)
    );
  };

  const nextMonth = () => {
    setCurrentDate(
      new Date(currentDate.getFullYear(), currentDate.getMonth() + 1)
    );
  };

  const handleConfirm = () => {
    // Navigate with query parameter to trigger alert on home page
    navigate("/home?sessionBooked=true");
  };

  return (
    <div className="min-h-screen bg-background">
      <NavBar />

      <div className="max-w-7xl mx-auto p-6">
        <div className="mb-6">
          <Button
            variant="ghost"
            onClick={() => navigate("/home")}
            className="gap-2"
          >
            <ChevronLeft className="h-4 w-4" />
            Back to Dashboard
          </Button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left Panel - Partner Profile */}
          <div className="lg:col-span-3">
            <div className="bg-card rounded-2xl shadow-sm p-6 space-y-4 sticky top-6">
              <div className="text-center">
                <div className="w-20 h-20 rounded-full bg-muted flex items-center justify-center text-foreground mx-auto mb-3">
                  AK
                </div>
                <h3 className="text-foreground">Alex Kim</h3>
                <p className="text-muted-foreground">Web Development</p>
              </div>

              <div className="space-y-3 pt-4 border-t border">
                <div className="flex items-start gap-2">
                  <Badge variant="secondary" className="mt-0.5">
                    Level
                  </Badge>
                  <span className="text-muted-foreground">Intermediate</span>
                </div>
                <div className="flex items-start gap-2">
                  <MapPin className="h-4 w-4 text-muted mt-0.5" />
                  <span className="text-muted-foreground">
                    San Francisco, CA
                  </span>
                </div>
                <div className="flex items-start gap-2">
                  <Book className="h-4 w-4 text-muted mt-0.5" />
                  <span className="text-muted-foreground">Laptop required</span>
                </div>
              </div>
            </div>
          </div>

          {/* Center Panel - Calendar */}
          <div className="lg:col-span-6">
            <div className="bg-card rounded-2xl shadow-sm p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-foreground">
                  {monthNames[currentDate.getMonth()]}{" "}
                  {currentDate.getFullYear()}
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

              <div className="grid grid-cols-7 gap-2 mb-2">
                {daysOfWeek.map((day) => (
                  <div
                    key={day}
                    className="text-center text-muted-foreground py-2"
                  >
                    {day}
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-7 gap-2">
                {calendarDays.map((day, index) => (
                  <button
                    key={index}
                    onClick={() => day && setSelectedDate(day)}
                    disabled={!day}
                    className={`
                      aspect-square rounded-lg flex items-center justify-center transition-colors
                      ${!day ? "invisible" : ""}
                      ${
                        selectedDate === day
                          ? "bg-primary text-white"
                          : "hover:bg-accent/40 text-foreground"
                      }
                      ${day && !selectedDate ? "bg-white border border" : ""}
                    `}
                  >
                    {day}
                  </button>
                ))}
              </div>

              {selectedDate && (
                <div className="mt-6 pt-6 border-t border">
                  <Label className="mb-3 block">Available Times</Label>
                  <div className="grid grid-cols-3 gap-2">
                    {timeSlots.map((time) => (
                      <button
                        key={time}
                        onClick={() => setSelectedTime(time)}
                        className={`
                          py-2 px-3 rounded-lg transition-colors
                          ${
                            selectedTime === time
                              ? "bg-primary text-primary-foreground"
                              : "bg-accent/30 hover:bg-accent/50 text-foreground"
                          }
                        `}
                      >
                        {time}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Right Panel - Location & Confirm */}
          <div className="lg:col-span-3">
            <div className="bg-card rounded-2xl shadow-sm p-6 space-y-6 sticky top-6">
              <div className="space-y-2">
                <Label>Location</Label>
                <Select value={location} onValueChange={setLocation}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="public">Public Venue</SelectItem>
                    <SelectItem value="specific">Specific Place</SelectItem>
                    <SelectItem value="custom">Custom Location</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="message">Optional Message</Label>
                <Textarea
                  id="message"
                  placeholder="Add any notes or questions..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  rows={4}
                />
              </div>

              <div className="pt-4 border-t border space-y-3">
                {selectedDate && selectedTime && (
                  <div className="text-muted-foreground space-y-1">
                    <p>
                      <span className="text-muted">Date:</span>{" "}
                      {monthNames[currentDate.getMonth()]} {selectedDate},{" "}
                      {currentDate.getFullYear()}
                    </p>
                    <p>
                      <span className="text-muted">Time:</span> {selectedTime}
                    </p>
                  </div>
                )}
                <Button
                  onClick={handleConfirm}
                  className="w-full"
                  disabled={!selectedDate || !selectedTime}
                >
                  Confirm Session
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
