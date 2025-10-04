import { useNotifications } from "../contexts/NotificationsContext";
import { useEffect } from "react";

export default function Toast() {
  const { notifications, removeNotification } = useNotifications();

  useEffect(() => {
    if (notifications.length > 0) {
      const timer = setTimeout(() => {
        removeNotification(notifications[0].id);
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [notifications, removeNotification]);

  return (
    <div className="fixed top-4 right-4 z-50 flex flex-col gap-2">
      {notifications.map((n) => (
        <div
          key={n.id}
          className="bg-green-500 text-white px-4 py-2 rounded shadow flex items-center gap-2 animate-fade-in"
        >
          <span>{n.message}</span>
          <button
            className="ml-2 text-xs rounded-full p-1 bg-transparent hover:bg-white/20 transition-colors"
            onClick={() => removeNotification(n.id)}
            aria-label="Close"
          >
            <span className="text-lg leading-none">&times;</span>
          </button>
        </div>
      ))}
    </div>
  );
}
