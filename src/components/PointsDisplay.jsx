import React from 'react';
import PropTypes from 'prop-types';


const PointsDisplay = ({ userData, pointsBalance }) => (
  <div className="section">
    <h2>Welcome {userData?.name}, Your points balance: {pointsBalance}</h2>
  </div>
);

PointsDisplay.propTypes = {
  pointsBalance: PropTypes.number.isRequired,
  userData: PropTypes.shape({
    name: PropTypes.string,
    email: PropTypes.string,
  }),
};

export default PointsDisplay;