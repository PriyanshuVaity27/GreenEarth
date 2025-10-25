// client/src/context/NotificationContext.jsx
import React, { createContext, useContext, useState, useCallback } from 'react';

const NotificationContext = createContext();

export const NotificationProvider = ({ children }) => {
  const [notification, setNotification] = useState(null);

  // Function to show a notification
  const showNotification = useCallback((message, type = 'info', duration = 3000) => {
    setNotification({ message, type });

    setTimeout(() => {
      setNotification(null);
    }, duration);
  }, []);

  // Component to display the notification (a toast/pop-up)
  const NotificationComponent = () => {
    if (!notification) return null;

    const baseClass = "fixed bottom-5 right-5 p-4 rounded-lg shadow-lg text-white z-50 transition-transform duration-300";
    let typeClass = "";

    switch (notification.type) {
      case 'success':
        typeClass = "bg-primary-green"; // Green for success
        break;
      case 'error':
        typeClass = "bg-red-600";
        break;
      case 'warning':
        typeClass = "bg-accent-orange"; // Orange for warning/pending
        break;
      default:
        typeClass = "bg-gray-700";
    }

    return (
      <div className={`${baseClass} ${typeClass}`}>
        {notification.message}
      </div>
    );
  };

  return (
    <NotificationContext.Provider value={{ showNotification }}>
      {children}
      <NotificationComponent />
    </NotificationContext.Provider>
  );
};

export const useNotification = () => useContext(NotificationContext);