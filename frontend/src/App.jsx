// client/src/App.jsx
import React from 'react';
import AppRouter from './routes';
import { useAuth } from './context/AuthContext'; 
import { BrowserRouter } from 'react-router-dom';
// NOTE: AppLayout import is moved to PrivateRoute, so it's not needed here.

function App() {
  // We no longer need the explicit isAuthenticated check here, 
  // as the AppRouter handles the redirect logic via PrivateRoute/Navigate.
  
  return (
    // The AppRouter component contains all Routes, including the public /login route
    <BrowserRouter>// and the private, role-based routes wrapped in the AppLayout.
    <AppRouter />
    </BrowserRouter>
  );
}

export default App;