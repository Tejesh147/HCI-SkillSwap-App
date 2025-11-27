import { useState } from 'react';
import { NavBar } from './NavBar';
import { Input } from './ui/input';
import { Button } from './ui/button';
import { Calendar, Paperclip, Send } from 'lucide-react';

const contacts = [
  { id: 1, name: 'Alex Kim', avatar: 'AK', lastMessage: 'See you tomorrow!', time: '10m' },
  { id: 2, name: 'Jordan Lee', avatar: 'JL', lastMessage: 'Thanks for the session', time: '2h' },
  { id: 3, name: 'Sam Patel', avatar: 'SP', lastMessage: 'Can we reschedule?', time: '1d' }
];

const messages = [
  { id: 1, sender: 'Alex Kim', content: 'Hey! Looking forward to our session tomorrow', sent: false, time: '2:30 PM' },
  { id: 2, sender: 'You', content: 'Me too! Should we meet at the library?', sent: true, time: '2:35 PM' },
  { id: 3, sender: 'Alex Kim', content: 'Perfect! The one on Main Street?', sent: false, time: '2:37 PM' },
  { id: 4, sender: 'You', content: 'Yes, exactly. See you at 3 PM!', sent: true, time: '2:40 PM' },
  { id: 5, sender: 'Alex Kim', content: 'See you tomorrow!', sent: false, time: '2:42 PM' }
];

export function MessagingPage() {
  const [selectedContact, setSelectedContact] = useState(contacts[0]);
  const [newMessage, setNewMessage] = useState('');

  const handleSendMessage = () => {
    if (newMessage.trim()) {
      setNewMessage('');
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <NavBar />
      
      <div className="max-w-7xl mx-auto p-6">
        <div className="bg-white rounded-2xl shadow-sm overflow-hidden" style={{ height: 'calc(100vh - 180px)' }}>
          <div className="grid grid-cols-12 h-full">
            {/* Left Panel - Contacts */}
            <div className="col-span-12 md:col-span-4 border-r border-slate-100">
              <div className="p-4 border-b border-slate-100">
                <h2 className="text-slate-900">Messages</h2>
              </div>
              <div className="overflow-y-auto" style={{ height: 'calc(100% - 73px)' }}>
                {contacts.map((contact) => (
                  <button
                    key={contact.id}
                    onClick={() => setSelectedContact(contact)}
                    className={`
                      w-full p-4 flex items-center gap-3 border-b border-slate-50 hover:bg-slate-50 transition-colors
                      ${selectedContact.id === contact.id ? 'bg-slate-50' : ''}
                    `}
                  >
                    <div className="w-12 h-12 rounded-full bg-slate-200 flex items-center justify-center text-slate-600">
                      {contact.avatar}
                    </div>
                    <div className="flex-1 text-left">
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-slate-900">{contact.name}</span>
                        <span className="text-slate-400">{contact.time}</span>
                      </div>
                      <p className="text-slate-500 truncate">{contact.lastMessage}</p>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Right Panel - Chat */}
            <div className="col-span-12 md:col-span-8 flex flex-col">
              {/* Chat Header */}
              <div className="p-4 border-b border-slate-100 flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-slate-200 flex items-center justify-center text-slate-600">
                  {selectedContact.avatar}
                </div>
                <div>
                  <h3 className="text-slate-900">{selectedContact.name}</h3>
                  <p className="text-slate-500">Active now</p>
                </div>
              </div>

              {/* Messages */}
              <div className="flex-1 overflow-y-auto p-6 space-y-4">
                {messages.map((message) => (
                  <div
                    key={message.id}
                    className={`flex ${message.sent ? 'justify-end' : 'justify-start'}`}
                  >
                    <div className={`max-w-[70%] ${message.sent ? 'order-2' : 'order-1'}`}>
                      <div
                        className={`
                          rounded-2xl p-4
                          ${message.sent ? 'bg-slate-900 text-white' : 'bg-slate-100 text-slate-900'}
                        `}
                      >
                        <p>{message.content}</p>
                      </div>
                      <p className={`text-slate-400 mt-1 ${message.sent ? 'text-right' : 'text-left'}`}>
                        {message.time}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Message Input */}
              <div className="p-4 border-t border-slate-100">
                <div className="flex gap-2">
                  <Button variant="outline" size="icon" className="shrink-0">
                    <Calendar className="h-4 w-4" />
                  </Button>
                  <Button variant="outline" size="icon" className="shrink-0">
                    <Paperclip className="h-4 w-4" />
                  </Button>
                  <Input
                    placeholder="Type a message..."
                    value={newMessage}
                    onChange={(e) => setNewMessage(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                    className="flex-1"
                  />
                  <Button onClick={handleSendMessage} className="shrink-0">
                    <Send className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}