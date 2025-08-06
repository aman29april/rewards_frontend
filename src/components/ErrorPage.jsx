import React from 'react';

const ErrorPage = ({ onRetry }) => (
  <div className="error-page">
    <h1 className="text-3xl font-bold mb-4">Oops! Something went wrong.</h1>
    <p className="text-lg mb-6">We're having trouble loading the rewards data. Please try again.</p>
    <button
      onClick={onRetry}
      className="bg-red-500 hover:bg-red-700 text-white font-bold py-2 px-4 rounded-lg transition-colors duration-200"
    >
      Retry
    </button>
  </div>
);

export default ErrorPage;