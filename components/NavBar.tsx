import { useNavigate, useLocation } from 'react-router-dom';
import { Search, Users, MessageSquare, Mail, User, LogOut, ArrowLeft, ArrowRight } from 'lucide-react';
import { Button } from './ui/button';

export function NavBar() {
  const navigate = useNavigate();
  const location = useLocation();

  const navItems = [
    { id: 'search', icon: Search, label: 'Search', path: '/search' },
    { id: 'matches', icon: Users, label: 'Matches', path: '/home' },
    { id: 'discussion', icon: MessageSquare, label: 'Discussion', path: '/discussion' },
    { id: 'messages', icon: Mail, label: 'Messages', path: '/messages' },
    { id: 'profile', icon: User, label: 'Profile', path: '/profile' },
  ];

  return (
    <nav className="bg-card border-b border shadow-soft">
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <button 
            onClick={() => navigate('/')}
            className="flex items-center gap-2 hover:opacity-80 transition-opacity"
          >
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center relative">
              <div className="flex flex-col items-center gap-0.5">
                <ArrowLeft className="h-3 w-3 text-primary-foreground" />
                <ArrowRight className="h-3 w-3 text-primary-foreground" />
              </div>
            </div>
            <span className="text-foreground">SkillSwap</span>
          </button>

          <div className="flex items-center gap-2">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = location.pathname === item.path;
              return (
                <Button
                  key={item.id}
                  variant={isActive ? 'default' : 'ghost'}
                  size="sm"
                  onClick={() => navigate(item.path)}
                  className="gap-2"
                >
                  <Icon className="h-4 w-4" />
                  <span className="hidden sm:inline">{item.label}</span>
                </Button>
              );
            })}
            
            <div className="w-px h-6 bg-border mx-2" />
            
            <Button
              variant="ghost"
              size="sm"
              onClick={() => navigate('/login')}
              className="gap-2"
            >
              <LogOut className="h-4 w-4" />
              <span className="hidden sm:inline">Logout</span>
            </Button>
          </div>
        </div>
      </div>
    </nav>
  );
}