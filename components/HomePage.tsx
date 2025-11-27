import { useNavigate } from 'react-router-dom';
import { NavBar } from './NavBar';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Card } from './ui/card';
import { Bell, ChevronRight, Clock, MapPin, Star } from 'lucide-react';

const recommendedPosts = [
  {
    id: 1,
    title: 'Tips for teaching photography to beginners?',
    author: 'Sarah Chen',
    tags: ['Photography', 'Teaching'],
    replies: 12
  },
  {
    id: 2,
    title: 'Best practices for virtual cooking classes',
    author: 'Emily Rodriguez',
    tags: ['Cooking', 'Virtual'],
    replies: 15
  },
  {
    id: 3,
    title: 'How do you structure a web development session?',
    author: 'Alex Kim',
    tags: ['Web Development'],
    replies: 24
  },
  {
    id: 4,
    title: 'Language exchange tips and tricks',
    author: 'Mike Johnson',
    tags: ['Language', 'Spanish'],
    replies: 8
  }
];

const nearbyUsers = [
  {
    id: 1,
    name: 'Taylor Swift',
    skill: 'Guitar',
    distance: '0.5 mi',
    rating: 4.9,
    avatar: 'TS'
  },
  {
    id: 2,
    name: 'Chris Martin',
    skill: 'Piano',
    distance: '1.2 mi',
    rating: 5.0,
    avatar: 'CM'
  },
  {
    id: 3,
    name: 'Maya Anderson',
    skill: 'Painting',
    distance: '1.8 mi',
    rating: 4.8,
    avatar: 'MA'
  },
  {
    id: 4,
    name: 'David Chen',
    skill: 'Photography',
    distance: '2.1 mi',
    rating: 4.7,
    avatar: 'DC'
  }
];

const upcomingLessons = [
  {
    id: 1,
    partner: 'Alex Kim',
    skill: 'Web Development',
    date: 'Tomorrow',
    time: '3:00 PM',
    avatar: 'AK'
  },
  {
    id: 2,
    partner: 'Jordan Lee',
    skill: 'Cooking',
    date: 'Thu, Nov 21',
    time: '10:00 AM',
    avatar: 'JL'
  },
  {
    id: 3,
    partner: 'Sam Patel',
    skill: 'Yoga',
    date: 'Fri, Nov 22',
    time: '2:00 PM',
    avatar: 'SP'
  }
];

export function HomePage() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-background">
      <NavBar />
      
      <div className="max-w-7xl mx-auto p-6">
        {/* Notification Banner */}
        <div className="bg-blue-50 border border-blue-100 rounded-2xl p-4 mb-6 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Bell className="h-5 w-5 text-blue-600" />
            <div>
              <p className="text-slate-900">You have 3 pending match requests</p>
              <p className="text-slate-500">Review them to start learning new skills</p>
            </div>
          </div>
          <Button onClick={() => navigate('/home')} variant="outline" size="sm">
            View Requests
          </Button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Welcome Header */}
            <div>
              <h1 className="text-4xl font-bold text-slate-900 mb-3">Welcome back!</h1>
              <p className="text-xl text-slate-500">Continue your learning journey</p>
            </div>

            {/* Recommended Posts */}
            <div className="bg-white rounded-2xl shadow-sm p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-slate-900">Recommended Posts</h2>
                <Button 
                  variant="ghost" 
                  size="sm"
                  onClick={() => navigate('/discussion')}
                  className="gap-1"
                >
                  View All
                  <ChevronRight className="h-4 w-4" />
                </Button>
              </div>
              
              <div className="overflow-x-auto -mx-2 px-2">
                <div className="flex gap-4 pb-2">
                  {recommendedPosts.map((post) => (
                    <div
                      key={post.id}
                      onClick={() => navigate(`/discussion/${post.id}`)}
                      className="min-w-[300px] bg-slate-50 rounded-xl p-4 hover:bg-slate-100 transition-colors cursor-pointer"
                    >
                      <h3 className="text-slate-900 mb-2 line-clamp-2">{post.title}</h3>
                      <p className="text-slate-500 mb-3">{post.author}</p>
                      <div className="flex gap-2 flex-wrap">
                        {post.tags.map((tag) => (
                          <Badge key={tag} variant="secondary">
                            {tag}
                          </Badge>
                        ))}
                      </div>
                      <p className="text-slate-400 mt-3">{post.replies} replies</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Near Me */}
            <div className="bg-white rounded-2xl shadow-sm p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-slate-900">Near Me</h2>
                <button 
                  onClick={() => navigate('/search')}
                  className="text-slate-500 hover:text-slate-900 transition-colors"
                >
                  Search more nearby skills
                </button>
              </div>
              
              <div className="overflow-x-auto -mx-2 px-2">
                <div className="flex gap-4 pb-2">
                  {nearbyUsers.map((user) => (
                    <div
                      key={user.id}
                      className="min-w-[200px] bg-slate-50 rounded-xl p-4 hover:bg-slate-100 transition-colors cursor-pointer"
                    >
                      <div className="w-16 h-16 rounded-full bg-slate-200 flex items-center justify-center text-slate-600 mx-auto mb-3">
                        {user.avatar}
                      </div>
                      <h3 className="text-slate-900 text-center mb-1">{user.name}</h3>
                      <p className="text-slate-500 text-center mb-2">{user.skill}</p>
                      <div className="flex items-center justify-center gap-2 text-slate-400 mb-2">
                        <MapPin className="h-3 w-3" />
                        <span>{user.distance}</span>
                      </div>
                      <div className="flex items-center justify-center gap-1">
                        <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                        <span className="text-slate-600">{user.rating}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl shadow-sm p-6 sticky top-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-slate-900">Upcoming Lessons</h3>
                <Button 
                  variant="ghost" 
                  size="sm"
                  onClick={() => navigate('/my-schedule')}
                >
                  <Clock className="h-4 w-4" />
                </Button>
              </div>
              
              <div className="space-y-3">
                {upcomingLessons.map((lesson) => (
                  <div
                    key={lesson.id}
                    className="p-3 border border-slate-100 rounded-xl hover:border-slate-200 transition-colors"
                  >
                    <div className="flex items-center gap-3 mb-2">
                      <div className="w-10 h-10 rounded-full bg-slate-200 flex items-center justify-center text-slate-600">
                        {lesson.avatar}
                      </div>
                      <div className="flex-1">
                        <p className="text-slate-900">{lesson.partner}</p>
                        <p className="text-slate-500">{lesson.skill}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 text-slate-500">
                      <Clock className="h-3 w-3" />
                      <span>{lesson.date} at {lesson.time}</span>
                    </div>
                  </div>
                ))}
              </div>
              
              <Button 
                onClick={() => navigate('/my-schedule')} 
                variant="outline" 
                className="w-full mt-4"
              >
                View Full Schedule
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}