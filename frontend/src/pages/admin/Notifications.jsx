import React from 'react';

const Notifications = () => {
  return (
    <div className="p-5">
      <h2 className="text-2xl font-bold mb-5">Notifications</h2>
      <ul className="list-disc ml-5">
        <li>Product A is low on stock!</li>
        <li>Order #1023 pending delivery.</li>
      </ul>
    </div>
  );
};

export default Notifications;
