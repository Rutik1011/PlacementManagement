import React from 'react';
import { Link } from 'react-router-dom';

const Unauthorized = () => (
  <div className="min-h-screen flex items-center justify-center bg-gray-50">
    <div className="text-center">
      <div className="text-6xl mb-4">🚫</div>
      <h1 className="text-2xl font-bold text-gray-900">Access Denied</h1>
      <p className="text-gray-500 mt-2">You don't have permission to view this page.</p>
      <Link to="/" className="btn-primary mt-6 inline-block">Go Home</Link>
    </div>
  </div>
);

export default Unauthorized;
