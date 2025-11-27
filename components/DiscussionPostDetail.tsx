import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { NavBar } from './NavBar';
import { Button } from './ui/button';
import { Textarea } from './ui/textarea';
import { Badge } from './ui/badge';
import { ChevronLeft, MessageCircle } from 'lucide-react';

const postsData: Record<string, any> = {
  '1': {
    id: 1,
    title: 'Tips for teaching photography to beginners?',
    author: 'Sarah Chen',
    timestamp: '2 hours ago',
    tags: ['Photography', 'Teaching'],
    content: `I've been teaching photography for a while now, but I'm always looking for new ways to help beginners grasp the fundamentals. What are your best tips for explaining concepts like aperture, shutter speed, and ISO in a way that really clicks?

I find that hands-on exercises work better than theory, but I'd love to hear what's worked for you!`,
    comments: [
      {
        id: 1,
        author: 'Mike Johnson',
        timestamp: '1 hour ago',
        content: 'I always start with the exposure triangle analogy. It really helps people understand how all three elements work together!'
      },
      {
        id: 2,
        author: 'Alex Kim',
        timestamp: '45 minutes ago',
        content: 'Great question! I use real-world examples like "freezing motion" for shutter speed. People relate better to practical use cases.'
      },
      {
        id: 3,
        author: 'Jordan Lee',
        timestamp: '30 minutes ago',
        content: 'Have them take the same photo with different settings and compare. The visual comparison is super helpful for learning.'
      }
    ]
  },
  '2': {
    id: 2,
    title: 'Best practices for virtual cooking classes',
    author: 'Emily Rodriguez',
    timestamp: '1 day ago',
    tags: ['Cooking', 'Virtual'],
    content: `With more people doing virtual sessions, I'm curious about best practices for teaching cooking online. Camera angles, timing, ingredient prep - what works best for you?`,
    comments: []
  }
};

export function DiscussionPostDetail() {
  const navigate = useNavigate();
  const { postId } = useParams();
  const [newComment, setNewComment] = useState('');
  const [comments, setComments] = useState(postsData[postId || '1']?.comments || []);

  const post = postsData[postId || '1'] || postsData['1'];

  const handleAddComment = () => {
    if (newComment.trim()) {
      setComments([...comments, {
        id: comments.length + 1,
        author: 'You',
        timestamp: 'Just now',
        content: newComment
      }]);
      setNewComment('');
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <NavBar />
      
      <div className="max-w-4xl mx-auto p-6">
        <div className="mb-6">
          <Button variant="ghost" onClick={() => navigate('/discussion')} className="gap-2">
            <ChevronLeft className="h-4 w-4" />
            Back to Discussion Board
          </Button>
        </div>

        {/* Post Content */}
        <div className="bg-white rounded-2xl shadow-sm p-8 mb-6">
          <div className="mb-6">
            <h1 className="text-slate-900 mb-4">{post.title}</h1>
            <div className="flex items-center gap-3 text-slate-500 mb-4">
              <span>{post.author}</span>
              <span>•</span>
              <span>{post.timestamp}</span>
            </div>
            <div className="flex gap-2 flex-wrap">
              {post.tags.map((tag: string) => (
                <Badge key={tag} variant="secondary">
                  {tag}
                </Badge>
              ))}
            </div>
          </div>
          
          <div className="prose prose-slate max-w-none">
            <p className="text-slate-700 whitespace-pre-line">{post.content}</p>
          </div>
        </div>

        {/* Comments Section */}
        <div className="bg-white rounded-2xl shadow-sm p-8">
          <div className="flex items-center gap-2 mb-6">
            <MessageCircle className="h-5 w-5 text-slate-600" />
            <h2 className="text-slate-900">{comments.length} Comments</h2>
          </div>

          {/* Existing Comments */}
          <div className="space-y-4 mb-6">
            {comments.map((comment) => (
              <div key={comment.id} className="p-4 bg-slate-50 rounded-xl">
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-slate-900">{comment.author}</span>
                  <span className="text-slate-400">•</span>
                  <span className="text-slate-500">{comment.timestamp}</span>
                </div>
                <p className="text-slate-700">{comment.content}</p>
              </div>
            ))}
          </div>

          {/* Add Comment */}
          <div className="space-y-3">
            <Textarea
              placeholder="Add your comment..."
              value={newComment}
              onChange={(e) => setNewComment(e.target.value)}
              rows={4}
            />
            <div className="flex justify-end">
              <Button onClick={handleAddComment} disabled={!newComment.trim()}>
                Post Comment
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}