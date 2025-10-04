import { lazy } from 'react';

const Home = lazy(() => import('../pages/Home'));
const LostItems = lazy(() => import('../pages/LostItems'));
const FoundItems = lazy(() => import('../pages/FoundItems'));
const PostLost = lazy(() => import('../pages/PostLost'));
const PostFound = lazy(() => import('../pages/PostFound'));
const Notifications = lazy(() => import('../pages/Notifications'));
const Profile = lazy(() => import('../pages/Profile'));
const AdminDashboard = lazy(() => import('../pages/AdminDashboard'));
const Login = lazy(() => import('../pages/Login'));
const Signup = lazy(() => import('../pages/Signup'));
const MessagesPage = lazy(() => import('../pages/MessagesPage'));

export const routes = [
  { path: '/', element: <Home /> },
  { path: '/lost', element: <LostItems /> },
  { path: '/found', element: <FoundItems /> },
  { path: '/post-lost', element: <PostLost /> },
  { path: '/post-found', element: <PostFound /> },
  { path: '/notifications', element: <Notifications /> },
  { path: '/messages', element: <MessagesPage /> },
  { path: '/profile', element: <Profile /> },
  {
    path: '/admin/*',
    element: <AdminDashboard />,
  },
  { path: '/login', element: <Login /> },
  { path: '/signup', element: <Signup /> },
];
