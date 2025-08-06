import React, { useState, useEffect } from 'react';
import './App.css';
import PointsDisplay from './components/PointsDisplay';
import RewardsList from './components/RewardsList';
import RedemptionHistory from './components/RedemptionHistory';
import ErrorPage from './components/ErrorPage';
import { CURRENT_USER_ID } from './constants';
import { fetchUserApi, redeemRewardApi, addPointsApi } from './api';

function App() {
  const [pointsBalance, setPointsBalance] = useState(0);
  const [userData, setUserData] = useState(null);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [hasFatalError, setHasFatalError] = useState(false);
  const [historyRefreshTrigger, setHistoryRefreshTrigger] = useState(false);

  // A function to fetch all initial data
  const fetchUserData = async () => {
    const response = await fetchUserApi(CURRENT_USER_ID);
    if (response.status === 200) {
      setPointsBalance(response.data.points_balance);
      setUserData(response.data);
      setHasFatalError(false); // Reset error state on success
    } else {
      console.error('Fatal error during initial data fetch:', response.data.error);
      setHasFatalError(true);
    }
  };

  const resetMessages = () => {
    setMessage('');
    setError('');
  };

  // A function that wraps the API call and updates state
  const handleRedeemReward = async (rewardId) => {
    resetMessages();
    const response = await redeemRewardApi(CURRENT_USER_ID, rewardId);

    if (response.status === 201) {
      setMessage(response.data.message);
      setPointsBalance(response.data.new_balance);
      setHistoryRefreshTrigger(prev => !prev); // Toggle state to trigger history refresh
      return true
    } else {
      setError(response.data.error);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
    return false;
  };

  const handleAddPoints = async () => {
    resetMessages();
    const pointsToAdd = 500; // Fixed amount to add for testing
    const response = await addPointsApi(CURRENT_USER_ID, pointsToAdd);

    if (response.status === 200) {
      setMessage(response.data.message);
      setPointsBalance(response.data.points_balance);
    } else {
      setError(response.data.error);
    }
  };


  useEffect(() => {
    fetchUserData();
  }, []);

  if (hasFatalError) {
    return <ErrorPage onRetry={fetchUserData} />;
  }

  return (
    <div className="container">
      <h1>Thanx Rewards App</h1>
      <button
        onClick={handleAddPoints}
        className="add-points-button"
      >
        Add 500 Points
      </button>
      <PointsDisplay userData={userData} pointsBalance={pointsBalance} />

      {message && <div className="success-message">{message}</div>}
      {error && <div className="error-message">{error}</div>}

      <div className="main-content-grid">
        <div className="user-info-column">

          <RedemptionHistory userId={CURRENT_USER_ID} refreshTrigger={historyRefreshTrigger} />
        </div>
        <div className="rewards-column">
          <RewardsList userId={CURRENT_USER_ID} onRedeem={handleRedeemReward} />
        </div>
      </div>
    </div>
  );
}

export default App;
