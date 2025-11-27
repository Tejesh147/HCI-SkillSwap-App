import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { LoginPage } from './components/LoginPage';
import { RegisterPage } from './components/RegisterPage';
import { AccountSetup } from './components/AccountSetup';
import { HomePage } from './components/HomePage';
import { HomeDashboard } from './components/HomeDashboard';
import { SearchPage } from './components/SearchPage';
import { ScheduleSession } from './components/ScheduleSession';
import { DiscussionBoard } from './components/DiscussionBoard';
import { DiscussionPostDetail } from './components/DiscussionPostDetail';
import { CreatePost } from './components/CreatePost';
import { MessagingPage } from './components/MessagingPage';
import { ProfileDashboard } from './components/ProfileDashboard';
import { MySchedule } from './components/MySchedule';
import { AvailabilitySchedule } from './components/AvailabilitySchedule';

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/setup" element={<AccountSetup />} />
        <Route path="/home" element={<HomeDashboard />} />
        <Route path="/search" element={<SearchPage />} />
        <Route path="/schedule/:matchId" element={<ScheduleSession />} />
        <Route path="/discussion" element={<DiscussionBoard />} />
        <Route path="/discussion/:postId" element={<DiscussionPostDetail />} />
        <Route path="/discussion/create" element={<CreatePost />} />
        <Route path="/messages" element={<MessagingPage />} />
        <Route path="/profile" element={<ProfileDashboard />} />
        <Route path="/my-schedule" element={<MySchedule />} />
        <Route path="/availability" element={<AvailabilitySchedule />} />
        <Route path="*" element={<HomePage />} />
      </Routes>
    </Router>
  );
}