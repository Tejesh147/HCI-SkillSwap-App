import { useNavigate, useSearchParams } from 'react-router-dom';
import { NavBar } from './NavBar';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { useState, useEffect } from 'react';
import { X, Check, CheckCircle2 } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from './ui/dialog';
import { Star, MapPin, Clock } from 'lucide-react';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from './ui/carousel';
import { Alert, AlertDescription, AlertTitle } from './ui/alert';

const initialPendingRequests = [
  {
    id: 1,
    name: 'Alex Kim',
    skill: 'Web Development',
    forSkill: 'Photography',
    date: '2 hours ago',
    avatar: 'AK'
  },
  {
    id: 2,
    name: 'Mike Johnson',
    skill: 'Guitar',
    forSkill: 'Piano',
    date: '5 hours ago',
    avatar: 'MJ'
  },
  {
    id: 3,
    name: 'Emily Rodriguez',
    skill: 'Spanish',
    forSkill: 'French',
    date: '1 day ago',
    avatar: 'ER'
  }
];

const initialAcceptedMatches = [
  {
    id: 4,
    name: 'Sarah Chen',
    skill: 'Photography',
    sessions: 3,
    avatar: 'SC'
  },
  {
    id: 5,
    name: 'Jordan Lee',
    skill: 'Cooking',
    sessions: 1,
    avatar: 'JL'
  },
  {
    id: 6,
    name: 'Sam Patel',
    skill: 'Yoga',
    sessions: 5,
    avatar: 'SP'
  }
];

export function HomeDashboard() {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const [pendingRequests, setPendingRequests] = useState(initialPendingRequests);
  const [acceptedMatches, setAcceptedMatches] = useState(initialAcceptedMatches);
  const [rejectedIds, setRejectedIds] = useState<number[]>([]);
  const [profileDetailOpen, setProfileDetailOpen] = useState(false);
  const [showSessionBookedAlert, setShowSessionBookedAlert] = useState(false);

  // Check for sessionBooked parameter on mount
  useEffect(() => {
    if (searchParams.get('sessionBooked') === 'true') {
      setShowSessionBookedAlert(true);
      // Remove the parameter from URL
      setSearchParams({}, { replace: true });
      // Auto-hide alert after 5 seconds
      setTimeout(() => {
        setShowSessionBookedAlert(false);
      }, 5000);
    }
  }, [searchParams, setSearchParams]);

  const handleAccept = (request: typeof initialPendingRequests[0]) => {
    // Remove from pending
    setPendingRequests(prev => prev.filter(r => r.id !== request.id));
    // Add to accepted matches
    setAcceptedMatches(prev => [...prev, {
      id: request.id,
      name: request.name,
      skill: request.skill,
      sessions: 0,
      avatar: request.avatar
    }]);
  };

  const handleReject = (id: number) => {
    setRejectedIds(prev => [...prev, id]);
    // Remove after animation
    setTimeout(() => {
      setPendingRequests(prev => prev.filter(r => r.id !== id));
      setRejectedIds(prev => prev.filter(rejId => rejId !== id));
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-background">
      <NavBar />

      {/* Session Booked Alert */}
      {showSessionBookedAlert && (
        <div className="fixed bottom-0 left-0 right-0 z-50 px-6 pb-6 animate-in slide-in-from-bottom-2">
          <div className="max-w-md mx-auto">
            <Alert className="bg-[var(--tropical-teal)] border-2 border-[var(--tropical-teal)] shadow-soft-lg flex items-center gap-4 py-4 px-6">
              <div className="flex flex-col gap-1 flex-1">
                <div className="flex items-center gap-2">
                  <AlertTitle className="text-white font-semibold text-lg">
                    Session Booked!
                  </AlertTitle>
                  <CheckCircle2 className="h-6 w-6 text-white shrink-0" />
                </div>
                <AlertDescription className="text-white/90">
                  Your session has been successfully booked.
                </AlertDescription>
              </div>
            </Alert>
          </div>
        </div>
      )}
      
      <div className="max-w-7xl mx-auto p-6 space-y-6">
        <div>
          <h1 className="text-foreground mb-2">Welcome back!</h1>
          <p className="text-muted-foreground">Manage your skill swaps and connections</p>
        </div>

        {/* Pending Requests */}
        <div className="bg-card rounded-2xl shadow-soft p-6 border border-border/50">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-foreground">Pending Requests</h2>
            <Badge variant="secondary">{pendingRequests.length}</Badge>
          </div>
          
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border">
                  <th className="text-left py-3 px-4 text-muted-foreground">Name</th>
                  <th className="text-left py-3 px-4 text-muted-foreground">Wants to Learn</th>
                  <th className="text-left py-3 px-4 text-muted-foreground">Can Teach</th>
                  <th className="text-left py-3 px-4 text-muted-foreground">Requested</th>
                  <th className="text-right py-3 px-4 text-muted-foreground">Actions</th>
                </tr>
              </thead>
              <tbody>
                {pendingRequests.map((request) => {
                  const isRejected = rejectedIds.includes(request.id);
                  return (
                    <tr 
                      key={request.id} 
                      className={`border-b border transition-all duration-300 ${
                        isRejected ? 'opacity-50 bg-destructive-light/20' : ''
                      }`}
                    >
                      <td className="py-4 px-4">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-full bg-muted flex items-center justify-center text-foreground">
                            {request.avatar}
                          </div>
                          {request.name === 'Alex Kim' ? (
                            <button
                              onClick={() => setProfileDetailOpen(true)}
                              className="text-foreground hover:underline cursor-pointer"
                            >
                              {request.name}
                            </button>
                          ) : (
                            <button
                              onClick={() => {
                                // Only open profile for specific users if needed
                                // For now, just make it clickable with hover effect
                              }}
                              className="text-foreground hover:underline cursor-pointer"
                            >
                              {request.name}
                            </button>
                          )}
                        </div>
                      </td>
                      <td className="py-4 px-4 text-muted-foreground">{request.forSkill}</td>
                      <td className="py-4 px-4 text-muted-foreground">{request.skill}</td>
                      <td className="py-4 px-4 text-muted-foreground">{request.date}</td>
                      <td className="py-4 px-4">
                        {isRejected ? (
                          <div className="text-right text-muted-foreground">Request declined</div>
                        ) : (
                          <div className="flex gap-2 justify-end">
                            <Button 
                              size="sm" 
                              variant="default"
                              onClick={() => handleAccept(request)}
                              className="hover:opacity-90 transition-opacity gap-1"
                            >
                              <Check className="h-4 w-4" />
                              Accept
                            </Button>
                            <Button 
                              size="sm" 
                              variant="outline"
                              onClick={() => handleReject(request.id)}
                              className="hover:bg-destructive/10 hover:text-destructive hover:border-destructive/30 transition-colors gap-1"
                            >
                              <X className="h-4 w-4" />
                              Reject
                            </Button>
                          </div>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
            {pendingRequests.length === 0 && (
              <div className="text-center py-8 text-muted-foreground">
                No pending requests at the moment
              </div>
            )}
          </div>
        </div>

        {/* Accepted Matches */}
        <div className="bg-card rounded-2xl shadow-soft p-6 border border-border/50">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-foreground">Accepted Matches</h2>
            <Badge variant="secondary">{acceptedMatches.length}</Badge>
          </div>
          
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border">
                  <th className="text-left py-3 px-4 text-muted-foreground">Partner</th>
                  <th className="text-left py-3 px-4 text-muted-foreground">Skill</th>
                  <th className="text-left py-3 px-4 text-muted-foreground">Sessions</th>
                  <th className="text-right py-3 px-4 text-muted-foreground">Actions</th>
                </tr>
              </thead>
              <tbody>
                {acceptedMatches.map((match) => (
                  <tr key={match.id} className="border-b border transition-colors">
                    <td className="py-4 px-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-muted flex items-center justify-center text-foreground">
                          {match.avatar}
                        </div>
                        <span className="text-foreground">{match.name}</span>
                      </div>
                    </td>
                    <td className="py-4 px-4 text-muted-foreground">{match.skill}</td>
                    <td className="py-4 px-4 text-muted-foreground">{match.sessions} completed</td>
                    <td className="py-4 px-4">
                      <div className="flex justify-end">
                        <Button 
                          size="sm" 
                          variant="default"
                          onClick={() => navigate(`/schedule/${match.id}`)}
                          className="hover:scale-105 transition-transform"
                        >
                          Schedule Session
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Alex Kim Profile Detail Dialog */}
      <Dialog open={profileDetailOpen} onOpenChange={setProfileDetailOpen}>
        <DialogContent className="max-w-6xl max-h-[90vh] overflow-y-auto overflow-x-hidden">
          <DialogHeader>
            <DialogTitle className="text-2xl">Profile Details</DialogTitle>
          </DialogHeader>

          <div className="space-y-6 w-full">
            {/* Profile Header */}
            <div className="flex items-start gap-6 w-full">
              <div className="w-24 h-24 rounded-full bg-muted flex items-center justify-center text-2xl font-semibold shrink-0">
                AK
              </div>
              <div className="flex-1">
                <h2 className="text-2xl font-bold mb-2">Alex Kim</h2>
                <div className="flex items-center gap-4 mb-2">
                  <div className="flex items-center gap-1">
                    <Star className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                    <span className="font-semibold">4.9</span>
                    <span className="text-muted-foreground">(127 reviews)</span>
                  </div>
                  <Badge variant="outline">Technology</Badge>
                </div>
                <div className="flex items-center gap-4 text-muted-foreground">
                  <div className="flex items-center gap-1">
                    <MapPin className="h-4 w-4" />
                    <span>Waterloo, ON</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Clock className="h-4 w-4" />
                    <span>Flexible Schedule</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="border-t border-border pt-8 w-full">
              {/* About Section */}
              <div className="w-full">
                <h3 className="text-lg font-semibold mb-2">About</h3>
                <p className="text-muted-foreground">
                  Experienced web developer with over 8 years of expertise in
                  building modern, responsive web applications. Specialized in
                  HTML, CSS, JavaScript, React, and Node.js. Passionate about
                  teaching and helping others learn web development fundamentals
                  through hands-on projects and real-world examples.
                </p>
              </div>
            </div>

            <div className="border-t border-border pt-8 w-full">
              {/* Skills Section */}
              <div className="w-full">
                <h3 className="text-lg font-semibold mb-2">
                  Skills & Expertise
                </h3>
                <div className="flex flex-wrap gap-2">
                  <Badge>HTML</Badge>
                  <Badge>CSS</Badge>
                  <Badge>JavaScript</Badge>
                  <Badge>React</Badge>
                  <Badge>Node.js</Badge>
                  <Badge>TypeScript</Badge>
                  <Badge>Web Design</Badge>
                  <Badge>Responsive Design</Badge>
                </div>
              </div>
            </div>

            <div className="border-t border-border pt-8">
              {/* Image Carousel */}
              <div className="w-full overflow-hidden">
                <h3 className="text-lg font-semibold mb-4">
                  Portfolio & Work Samples
                </h3>
                <Carousel className="w-full max-w-full">
                  <CarouselContent>
                    <CarouselItem>
                      <div className="aspect-video bg-muted rounded-lg flex items-center justify-center">
                        <span className="text-muted-foreground">
                          Web Development Project 1
                        </span>
                      </div>
                    </CarouselItem>
                    <CarouselItem>
                      <div className="aspect-video bg-muted rounded-lg flex items-center justify-center">
                        <span className="text-muted-foreground">
                          Web Development Project 2
                        </span>
                      </div>
                    </CarouselItem>
                    <CarouselItem>
                      <div className="aspect-video bg-muted rounded-lg flex items-center justify-center">
                        <span className="text-muted-foreground">
                          Web Development Project 3
                        </span>
                      </div>
                    </CarouselItem>
                  </CarouselContent>
                  <CarouselPrevious />
                  <CarouselNext />
                </Carousel>
              </div>
            </div>

            <div className="border-t border-border pt-8 w-full">
              {/* Session Details */}
              <div className="w-full">
                <h3 className="text-lg font-semibold mb-2">Session Details</h3>
                <div className="bg-muted/50 rounded-lg p-4 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground">Format:</span>
                    <Badge variant="secondary">Online</Badge>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground">Schedule:</span>
                    <span>Flexible</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground">
                      Experience Level:
                    </span>
                    <span>Beginner to Advanced</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}