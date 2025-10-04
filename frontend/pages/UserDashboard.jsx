import { useAuth } from "../contexts/AuthContext";
import { useItems } from "../contexts/ItemsContext";
import { useNotifications } from "../contexts/NotificationsContext";
import ItemRow from "../components/ItemRow";

export default function UserDashboard() {
  const { user } = useAuth();
  const { allLostItems, foundItems } = useItems();
  const { notifications } = useNotifications();

  if (!user)
    return (
      <div className="text-center mt-10 text-lg">
        Please log in to view your dashboard.
      </div>
    );

  // Filter items posted by the user (including retrieved items)
  const myLost = allLostItems.filter((item) => item.userId === user.id);
  const myFound = foundItems.filter((item) => item.userId === user.id);

  return (
    <div className="max-w-4xl mx-auto py-10 px-4">
      <h1 className="text-3xl font-bold mb-6 text-gray-800">
        Welcome, {user.username}!
      </h1>
      <div className="grid md:grid-cols-2 gap-8">
        <div>
          <h2 className="text-xl font-semibold mb-2 text-blue-700">
            My Lost Items
          </h2>
          {myLost.length === 0 ? (
            <div className="text-gray-500">No lost items posted yet.</div>
          ) : (
            <ul className="space-y-3">
              {myLost.map((item) => (
                <ItemRow key={item.id} item={item} />
              ))}
            </ul>
          )}
        </div>
        <div>
          <h2 className="text-xl font-semibold mb-2 text-green-700">
            My Found Items
          </h2>
          {myFound.length === 0 ? (
            <div className="text-gray-500">No found items posted yet.</div>
          ) : (
            <ul className="space-y-3">
              {myFound.map((item) => (
                <ItemRow key={item.id} item={item} />
              ))}
            </ul>
          )}
        </div>
      </div>
      <div className="mt-10">
        <h2 className="text-xl font-semibold mb-2 text-purple-700">
          My Notifications
        </h2>
        {notifications.length === 0 ? (
          <div className="text-gray-500">No notifications yet.</div>
        ) : (
          <ul className="space-y-2">
            {notifications.map((n) => (
              <li
                key={n.id}
                className="bg-purple-50 border-l-4 border-purple-400 px-4 py-2 rounded text-gray-700"
              >
                {n.message}
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
