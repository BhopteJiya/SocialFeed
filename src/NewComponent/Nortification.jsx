import React, { useEffect, useState } from "react";

const Nortification = () => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    const stored = Number(localStorage.getItem("notificationCount") || 0);
    setCount(stored);
  }, []);

  const clearNotifications = () => {
    localStorage.setItem("notificationCount", 0);
    setCount(0);
    window.dispatchEvent(new Event("notification-update"));
  };

  return (
    <div className="max-w-xl mx-auto mt-6 bg-white p-6 rounded shadow">
      <h2 className="text-2xl font-bold mb-4">Notifications</h2>

      {count > 0 ? (
        <>
          <div className="text-gray-700 mb-4">
            🔔 You have <b>{count}</b> new friend request
          </div>

          <button
            onClick={clearNotifications}
            className="px-4 py-2 bg-blue-600 text-white rounded"
          >
            Mark as read
          </button>
        </>
      ) : (
        <div className="text-gray-500">No new notifications</div>
      )}
    </div>
  );
};

export default Nortification;
