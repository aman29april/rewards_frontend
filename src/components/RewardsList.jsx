import React, { useState, useEffect } from 'react';
import PropTypes from 'prop-types';
import { fetchRewardsApi } from '../api';

const RewardsList = ({ userId, onRedeem }) => {
  const [rewards, setRewards] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchRewards = async () => {
    setIsLoading(true);
    setError(null);
    const response = await fetchRewardsApi(userId);

    if (response.status === 200) {
      setRewards(response.data);
    } else {
      setError(response.data.error);
    }
    setIsLoading(false);
  };

  useEffect(() => {
    fetchRewards();
  }, []);

  if (isLoading) {
    return <div className="section"><p>Loading rewards...</p></div>;
  }

  if (error) {
    return <div className="section"><p className="error-message">{error}</p></div>;
  }

  const redeemReward = (rewardId) => async () => {
    const success = await onRedeem(rewardId);
    if (success) {
      fetchRewards(); // Refresh rewards after successful redemption
    }
  };

  return (
    <div className="section">
      <h2>Available Rewards</h2>
      <div className="rewards-grid">
        {rewards.length > 0 ? (
          rewards.map((reward) => (
            <div key={reward.id} className="reward-card">
              <h3>{reward.name}</h3>
              <p>{reward.description}</p>
              <p>Cost: {reward.cost} points</p>
              <button onClick={redeemReward(reward.id)} className="redeem-button">
                Redeem
              </button>
            </div>
          ))
        ) : (
          <p>No rewards available.</p>
        )}
      </div>
    </div>
  );
};

RewardsList.propTypes = {
  userId: PropTypes.number.isRequired,
  onRedeem: PropTypes.func.isRequired,
};

export default RewardsList;