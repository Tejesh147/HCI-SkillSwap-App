import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { NavBar } from './NavBar';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Plus, Filter, MessageCircle, Bookmark } from 'lucide-react';

const initialPosts = [
  {
    id: 1,
    title: 'Tips for teaching photography to beginners?',
    author: 'Sarah Chen',
    timestamp: '2 hours ago',
    tags: ['Photography', 'Teaching'],
    replies: 12
  },
  {
    id: 2,
    title: 'Looking for language exchange partners',
    author: 'Mike Johnson',
    timestamp: '5 hours ago',
    tags: ['Language', 'Spanish', 'English'],
    replies: 8
  },
  {
    id: 3,
    title: 'Best practices for virtual cooking classes',
    author: 'Emily Rodriguez',
    timestamp: '1 day ago',
    tags: ['Cooking', 'Virtual'],
    replies: 15
  },
  {
    id: 4,
    title: 'How do you structure a web development session?',
    author: 'Alex Kim',
    timestamp: '2 days ago',
    tags: ['Web Development', 'Programming'],
    replies: 24
  }
];

export function DiscussionBoard() {
  const navigate = useNavigate();
  const [posts, setPosts] = useState(initialPosts);
  const [savedPosts, setSavedPosts] = useState<number[]>([]);

  const toggleSaved = (postId: number) => {
    if (savedPosts.includes(postId)) {
      setSavedPosts(savedPosts.filter(id => id !== postId));
    } else {
      setSavedPosts([...savedPosts, postId]);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <NavBar />
      
      <div className="max-w-5xl mx-auto p-6">
        <div className="mb-6">
          <h1 className="text-foreground mb-2">Discussion Board</h1>
          <p className="text-muted-foreground">Share tips, ask questions, and connect with the community</p>
        </div>

        <div className="flex gap-3 mb-6">
          <Button 
            className="gap-2"
            onClick={() => navigate('/discussion/create')}
          >
            <Plus className="h-4 w-4" />
            Create a Post
          </Button>

          <Button variant="outline" className="gap-2">
            <Filter className="h-4 w-4" />
            Filter by Tag
          </Button>
        </div>

        <div className="space-y-4">
          {posts.map((post) => {
            const isSaved = savedPosts.includes(post.id);
            return (
              <div 
                key={post.id} 
                className="bg-card rounded-2xl shadow-sm p-6 hover:shadow-md transition-all relative"
              >
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    toggleSaved(post.id);
                  }}
                  className="absolute top-6 right-6 p-2 hover:bg-accent/20 rounded-lg transition-colors"
                >
                  <Bookmark
                    className={`h-5 w-5 transition-colors ${
                      isSaved ? 'fill-primary text-primary' : 'text-muted'
                    }`}
                  />
                </button>
                
                <div 
                  onClick={() => navigate(`/discussion/${post.id}`)}
                  className="cursor-pointer pr-12"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1 space-y-3">
                      <div>
                        <h3 className="text-foreground mb-2">{post.title}</h3>
                        <div className="flex items-center gap-3 text-muted-foreground">
                          <span>{post.author}</span>
                          <span>•</span>
                          <span>{post.timestamp}</span>
                        </div>
                      </div>
                      
                      <div className="flex gap-2 flex-wrap">
                        {post.tags.map((tag) => (
                          <Badge key={tag} variant="secondary">
                            {tag}
                          </Badge>
                        ))}
                      </div>
                    </div>

                    <div className="flex items-center gap-2 text-muted-foreground">
                      <MessageCircle className="h-4 w-4" />
                      <span>{post.replies}</span>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}