import React from 'react';
import { render, screen, act } from '@testing-library/react';
import '@testing-library/jest-dom';
import App from '../App';
import { fetchUserApi, fetchRewardsApi, redeemRewardApi } from '../api';

// Mock the API calls
jest.mock('../api', () => ({
  fetchUserApi: jest.fn(),
  fetchRewardsApi: jest.fn(),
  redeemRewardApi: jest.fn(),
  fetchRedemptionHistoryApi: jest.fn(),
}));

describe('App', () => {
  // Mock successful API responses
  const mockPointsResponse = { status: 200, data: { points_balance: 500 } };
  const mockRewardsResponse = { status: 200, data: [{ id: 1, name: 'Test Reward', cost: 100 }] };
  const mockRedemptionHistoryResponse = { status: 200, data: [] };

  beforeEach(() => {
    // Reset mocks before each test
    fetchUserApi.mockResolvedValue(mockPointsResponse);
    fetchRewardsApi.mockResolvedValue(mockRewardsResponse);
    fetchRedemptionHistoryApi.mockResolvedValue(mockRedemptionHistoryResponse);
  });

  it('should render main components and fetch data on mount', async () => {
    await act(async () => {
      render(<App />);
    });

    // Check if loading text is initially displayed
    expect(screen.getByText('Your Points Balance: 500')).toBeInTheDocument();
    expect(screen.getByText('Available Rewards')).toBeInTheDocument();
    expect(screen.getByText('Redemption History')).toBeInTheDocument();

    // Verify that API functions were called
    expect(fetchUserApi).toHaveBeenCalledTimes(1);
    expect(fetchRewardsApi).toHaveBeenCalledTimes(1);
  });

  it('should display an error page if initial data fetching fails', async () => {
    fetchUserApi.mockRejectedValue(new Error('Network error'));

    await act(async () => {
      render(<App />);
    });

    // Expect to see the error page content
    expect(screen.getByText('Oops! Something went wrong.')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Retry/i })).toBeInTheDocument();
  });
});