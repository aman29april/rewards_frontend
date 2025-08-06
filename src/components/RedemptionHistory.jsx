import React, { useState, useEffect } from 'react';
import PropTypes from 'prop-types';
import { formatDate } from '../utils/formatDate';
import { fetchRedemptionHistoryApi } from '../api';

const RedemptionHistory = ({ userId, refreshTrigger }) => {
  const [history, setHistory] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchHistory = async () => {
    setIsLoading(true);
    setError(null);
    const response = await fetchRedemptionHistoryApi(userId);

    if (response.status === 200) {
      setHistory(response.data);
    } else {
      setError(response.data.error);
    }
    setIsLoading(false);
  };

  useEffect(() => {
    if (userId) {
      fetchHistory();
    }
  }, [userId, refreshTrigger]);

  if (isLoading) {
    return <div className="section"><p>Loading redemption history...</p></div>;
  }

  if (error) {
    return <div className="section"><p className="error-message">{error}</p></div>;
  }

  return (
    <div className="section">
      <h2>Redemption History</h2>
      <div className="redemption-history-grid"> {/* Apply grid for history cards */}
        {history.length > 0 ? (
          history.map((redemption) => (
            <div key={redemption.id} className="reward-card">
              <h3>{redemption.reward.name}</h3>
              <p>Redeemed on {formatDate(redemption.redeemed_at)}</p>
              <p>Spent: {redemption.points_spent} points</p>
            </div>
          ))
        ) : (
          <p>No redemption history yet.</p>
        )}
      </div>
    </div>
  );
};

RedemptionHistory.propTypes = {
  userId: PropTypes.number.isRequired,
  refreshTrigger: PropTypes.bool.isRequired,
};

export default RedemptionHistory;
