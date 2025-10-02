import React from 'react';

const Reports = () => {
  return (
    <div className="p-5">
      <h2 className="text-2xl font-bold mb-5">Reports</h2>
      <button className="bg-green-500 text-white px-4 py-2 rounded mr-2">Download Sales Report</button>
      <button className="bg-green-500 text-white px-4 py-2 rounded">Download Inventory Report</button>
    </div>
  );
};

export default Reports;
