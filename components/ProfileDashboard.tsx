import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { NavBar } from './NavBar';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { User, Star, Settings, Calendar, Upload, Bookmark } from 'lucide-react';
import { Switch } from './ui/switch';

type TabType = 'profile' | 'reviews' | 'settings' | 'schedule' | 'saved' | 'availability';

export function ProfileDashboard() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<TabType>('profile');
  const [email, setEmail] = useState('alex.kim@example.com');
  const [name, setName] = useState('Alex Kim');
  const [location, setLocation] = useState('San Francisco, CA');
  const [bio, setBio] = useState('Passionate about web development and teaching. 5+ years of experience in React and TypeScript.');
  
  // Settings state
  const [emailNotifications, setEmailNotifications] = useState(true);
  const [messageNotifications, setMessageNotifications] = useState(true);
  const [weeklySummary, setWeeklySummary] = useState(false);

  const reviews = [
    { id: 1, author: 'Sarah Chen', rating: 5, comment: 'Great teacher! Very patient and knowledgeable.', date: '2 weeks ago' },
    { id: 2, author: 'Mike Johnson', rating: 5, comment: 'Alex explains concepts clearly and provides helpful examples.', date: '1 month ago' },
    { id: 3, author: 'Emily Rodriguez', rating: 4, comment: 'Good session, learned a lot about React hooks.', date: '2 months ago' }
  ];

  const savedItems = [
    {
      id: 1,
      type: 'discussion',
      title: 'Tips for teaching photography to beginners?',
      author: 'Sarah Chen',
      tags: ['Photography', 'Teaching']
    },
    {
      id: 2,
      type: 'skill',
      title: 'Web Development Fundamentals',
      author: 'Alex Kim',
      location: 'Online'
    },
    {
      id: 3,
      type: 'discussion',
      title: 'Best practices for virtual cooking classes',
      author: 'Emily Rodriguez',
      tags: ['Cooking', 'Virtual']
    }
  ];

  const sidebarItems = [
    { id: 'profile' as TabType, icon: User, label: 'Profile' },
    { id: 'reviews' as TabType, icon: Star, label: 'Reviews' },
    { id: 'saved' as TabType, icon: Bookmark, label: 'Saved' },
    { id: 'settings' as TabType, icon: Settings, label: 'Settings' },
    { id: 'schedule' as TabType, icon: Calendar, label: 'My Schedule' },
    { id: 'availability' as TabType, icon: Upload, label: 'Availability' }
  ];

  const handleScheduleClick = () => {
    navigate('/my-schedule');
  };

  const handleSaveProfile = () => {
    // In real app, save to backend
    console.log('Profile saved');
  };

  const handleUpdatePassword = () => {
    // In real app, update password
    console.log('Password updated');
  };

  return (
    <div className="min-h-screen bg-background">
      <NavBar />
      
      <div className="max-w-7xl mx-auto p-6">
        <div className="grid grid-cols-12 gap-6">
          {/* Left Sidebar */}
          <div className="col-span-12 md:col-span-3">
            <div className="bg-white rounded-2xl shadow-sm p-4 space-y-2">
              {sidebarItems.map((item) => {
                const Icon = item.icon;
                const isActive = activeTab === item.id;
                
                if (item.id === 'schedule') {
                  return (
                    <button
                      key={item.id}
                      onClick={handleScheduleClick}
                      className={`
                        w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all
                        ${isActive ? 'bg-slate-900 text-white' : 'text-slate-600 hover:bg-slate-50'}
                      `}
                    >
                      <Icon className="h-5 w-5" />
                      <span>{item.label}</span>
                    </button>
                  );
                }

                if (item.id === 'availability') {
                  return (
                    <button
                      key={item.id}
                      onClick={() => navigate('/availability')}
                      className={`
                        w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all
                        ${isActive ? 'bg-slate-900 text-white' : 'text-slate-600 hover:bg-slate-50'}
                      `}
                    >
                      <Icon className="h-5 w-5" />
                      <span>{item.label}</span>
                    </button>
                  );
                }
                
                return (
                  <button
                    key={item.id}
                    onClick={() => setActiveTab(item.id)}
                    className={`
                      w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all
                      ${isActive ? 'bg-slate-900 text-white' : 'text-slate-600 hover:bg-slate-50'}
                    `}
                  >
                    <Icon className="h-5 w-5" />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Main Content */}
          <div className="col-span-12 md:col-span-9">
            {activeTab === 'profile' && (
              <div className="bg-white rounded-2xl shadow-sm p-6 space-y-6">
                <div className="flex items-center justify-between">
                  <h2 className="text-slate-900">Profile Information</h2>
                  <Button onClick={handleSaveProfile} className="hover:scale-105 transition-transform">
                    Save Changes
                  </Button>
                </div>

                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="email">Email</Label>
                    <Input
                      id="email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="name">Name</Label>
                    <Input
                      id="name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="location">Location</Label>
                    <Input
                      id="location"
                      value={location}
                      onChange={(e) => setLocation(e.target.value)}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="bio">Bio</Label>
                    <Textarea
                      id="bio"
                      value={bio}
                      onChange={(e) => setBio(e.target.value)}
                      rows={4}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label>Portfolio</Label>
                    <div className="border-2 border-dashed border-slate-200 rounded-xl p-8 text-center hover:border-slate-300 transition-colors cursor-pointer">
                      <Upload className="h-8 w-8 text-slate-400 mx-auto mb-3" />
                      <p className="text-slate-600 mb-2">Upload portfolio files</p>
                      <p className="text-slate-400">PDF, images, or documents</p>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'reviews' && (
              <div className="bg-white rounded-2xl shadow-sm p-6">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-slate-900">Reviews</h2>
                  <div className="flex items-center gap-2">
                    <Star className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                    <span className="text-slate-900">4.7 average</span>
                  </div>
                </div>

                <div className="space-y-4">
                  {reviews.map((review) => (
                    <div key={review.id} className="p-4 border border-slate-100 rounded-xl hover:border-slate-200 transition-colors">
                      <div className="flex items-start justify-between mb-3">
                        <div>
                          <p className="text-slate-900">{review.author}</p>
                          <p className="text-slate-500">{review.date}</p>
                        </div>
                        <div className="flex gap-1">
                          {Array.from({ length: review.rating }).map((_, i) => (
                            <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                          ))}
                        </div>
                      </div>
                      <p className="text-slate-600">{review.comment}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'settings' && (
              <div className="bg-white rounded-2xl shadow-sm p-6 space-y-6">
                <h2 className="text-slate-900">Settings</h2>

                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="current-password">Current Password</Label>
                    <Input id="current-password" type="password" placeholder="••••••••" />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="new-password">New Password</Label>
                    <Input id="new-password" type="password" placeholder="••••••••" />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="confirm-password">Confirm New Password</Label>
                    <Input id="confirm-password" type="password" placeholder="••••••••" />
                  </div>

                  <Button onClick={handleUpdatePassword} className="hover:scale-105 transition-transform">
                    Update Password
                  </Button>
                </div>

                <div className="pt-6 border-t border-slate-100">
                  <h3 className="text-slate-900 mb-4">Notifications</h3>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between p-3 rounded-lg hover:bg-slate-50 transition-colors">
                      <div className="flex-1">
                        <p className="text-slate-900">Email notifications for new matches</p>
                        <p className="text-slate-500">Get notified when someone accepts your request</p>
                      </div>
                      <Switch 
                        checked={emailNotifications} 
                        onCheckedChange={setEmailNotifications}
                      />
                    </div>
                    
                    <div className="flex items-center justify-between p-3 rounded-lg hover:bg-slate-50 transition-colors">
                      <div className="flex-1">
                        <p className="text-slate-900">Email notifications for messages</p>
                        <p className="text-slate-500">Get notified about new messages</p>
                      </div>
                      <Switch 
                        checked={messageNotifications} 
                        onCheckedChange={setMessageNotifications}
                      />
                    </div>
                    
                    <div className="flex items-center justify-between p-3 rounded-lg hover:bg-slate-50 transition-colors">
                      <div className="flex-1">
                        <p className="text-slate-900">Weekly activity summary</p>
                        <p className="text-slate-500">Receive a weekly email with your activity</p>
                      </div>
                      <Switch 
                        checked={weeklySummary} 
                        onCheckedChange={setWeeklySummary}
                      />
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'saved' && (
              <div className="bg-white rounded-2xl shadow-sm p-6">
                <h2 className="text-slate-900 mb-6">Saved Posts & Skills</h2>

                {savedItems.length > 0 ? (
                  <div className="space-y-4">
                    {savedItems.map((item) => (
                      <div
                        key={item.id}
                        className="p-4 border border-slate-100 rounded-xl hover:border-slate-200 transition-colors"
                      >
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-2">
                              <h3 className="text-slate-900">{item.title}</h3>
                              <Bookmark className="h-4 w-4 fill-slate-900 text-slate-900" />
                            </div>
                            <p className="text-slate-600 mb-3">by {item.author}</p>
                            {item.type === 'discussion' && item.tags && (
                              <div className="flex gap-2 flex-wrap">
                                {item.tags.map((tag: string) => (
                                  <span
                                    key={tag}
                                    className="px-2 py-1 bg-slate-100 text-slate-600 rounded-lg"
                                  >
                                    {tag}
                                  </span>
                                ))}
                              </div>
                            )}
                            {item.type === 'skill' && item.location && (
                              <p className="text-slate-500">{item.location}</p>
                            )}
                          </div>
                          <Button size="sm" variant="outline">
                            View
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-12">
                    <Bookmark className="h-12 w-12 text-slate-300 mx-auto mb-3" />
                    <p className="text-slate-500">No saved items yet</p>
                    <p className="text-slate-400">Bookmark posts and skills to see them here</p>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}