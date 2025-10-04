import { Suspense } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import MainLayout from '../layouts/MainLayout';
import Toast from '../components/Toast';
import { routes } from './routes';
import { AuthProvider } from '../contexts/AuthContext';
import { ItemsProvider } from '../contexts/ItemsContext';
import { NotificationsProvider } from '../contexts/NotificationsContext';

function App() {
  return (
    <AuthProvider>
      <ItemsProvider>
        <NotificationsProvider>
          <BrowserRouter>
            <MainLayout>
              <Suspense fallback={<div>Loading...</div>}>
                <Routes>
                  {routes.map((r) => (
                    <Route key={r.path} path={r.path} element={r.element} />
                  ))}
                </Routes>
              </Suspense>
              <Toast />
            </MainLayout>
          </BrowserRouter>
        </NotificationsProvider>
      </ItemsProvider>
    </AuthProvider>
  );
}

export default App;
