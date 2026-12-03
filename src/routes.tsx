import { createBrowserRouter } from 'react-router';

import { MainLayout } from './layouts/MainLayout/MainLayout';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <MainLayout />,
    children: [
      {
        index: true,
        lazy: () => import('./pages/Home/Home'),
      },
      {
        path: 'favorites',
        lazy: () => import('./pages/Favorites/Favorites'),
      },
      {
        path: 'about',
        lazy: () => import('./pages/About/About'),
      },
      {
        path: 'pokemon/:id',
        lazy: () => import('./pages/Details/Details'),
      },
      {
        path: 'generation',
        lazy: () => import('./pages/Generation/Generation'),
      },
      {
        path: 'about',
        lazy: () => import('./pages/About/About'),
      },
    ],
  },
]);
