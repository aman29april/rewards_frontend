import axios from 'axios';
import { API_BASE_URL } from './constants';

export const fetchUserApi = async (userId) => {
  try {
    const response = await axios.get(`${API_BASE_URL}/users/${userId}`);
    return { status: response.status, data: response.data };
  } catch (error) {
    return { status: error.response?.status || 500, data: error.response?.data || { error: 'An unexpected error occurred.' } };
  }
};

export const fetchPointsBalanceApi = async (userId) => {
  try {
    const response = await axios.get(`${API_BASE_URL}/users/${userId}/points`);
    return { status: response.status, data: response.data };
  } catch (error) {
    return { status: error.response?.status || 500, data: error.response?.data || { error: 'An unexpected error occurred.' } };
  }
};

export const addPointsApi = async (userId, points) => {
  try {
    const response = await axios.post(`${API_BASE_URL}/users/${userId}/add_points`, { points });
    return { status: response.status, data: response.data };
  } catch (error) {
    return { status: error.response?.status || 500, data: error.response?.data || { error: 'An unexpected error occurred.' } };
  }
};

export const fetchRewardsApi = async (userId) => {
  try {
    const response = await axios.get(`${API_BASE_URL}/rewards?user_id=${userId}`);
    return { status: response.status, data: response.data };
  } catch (error) {
    return { status: error.response?.status || 500, data: error.response?.data || { error: 'An unexpected error occurred.' } };
  }
};

export const fetchRedemptionHistoryApi = async (userId) => {
  try {
    const response = await axios.get(`${API_BASE_URL}/users/${userId}/redemptions`);
    return { status: response.status, data: response.data };
  } catch (error) {
    return { status: error.response?.status || 500, data: error.response?.data || { error: 'An unexpected error occurred.' } };
  }
};

export const redeemRewardApi = async (userId, rewardId) => {
  try {
    const response = await axios.post(`${API_BASE_URL}/redemptions`, {
      redemption: {
        user_id: userId,
        reward_id: rewardId,
      },
    });
    return { status: response.status, data: response.data };
  } catch (error) {
    return { status: error.response?.status || 500, data: error.response?.data || { error: 'An unexpected error occurred.' } };
  }
};