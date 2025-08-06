import React from 'react';
import { render, screen, act } from '@testing-library/react';
import '@testing-library/jest-dom';
import RedemptionHistory from '../components/RedemptionHistory';
import { fetchRedemptionHistoryApi } from '../api';

// Mock the API call
jest.mock('../api');

describe('RedemptionHistory', () => {
  const mockHistory = [
    { id: 1, reward: { name: 'Coffee Mug' }, redeemed_at: '2024-01-01T12:00:00Z', points_cost: 100 },
    { id: 2, reward: { name: 'T-Shirt' }, redeemed_at: '2024-01-02T10:00:00Z', points_cost: 250 },
  ];

  it('should display a loading message initially', async () => {
    fetchRedemptionHistoryApi.mockResolvedValueOnce(new Promise(() => {})); // Mock a pending promise
    render(<RedemptionHistory userId={1} refreshTrigger={false} />);

    expect(screen.getByText('Loading redemption history...')).toBeInTheDocument();
  });

  it('should render redemption history on successful fetch', async () => {
    fetchRedemptionHistoryApi.mockResolvedValue({ status: 200, data: mockHistory });

    await act(async () => {
      render(<RedemptionHistory userId={1} refreshTrigger={false} />);
    });

    expect(screen.getByText('Redemption History')).toBeInTheDocument();
    expect(screen.getByText(/Coffee Mug/i)).toBeInTheDocument();
    expect(screen.getByText(/T-Shirt/i)).toBeInTheDocument();
  });

  it('should display an error message on failed fetch', async () => {
    fetchRedemptionHistoryApi.mockResolvedValue({ status: 500, data: { error: 'Failed to fetch.' } });

    await act(async () => {
      render(<RedemptionHistory userId={1} refreshTrigger={false} />);
    });

    expect(screen.getByText('Failed to fetch redemption history.')).toBeInTheDocument();
  });

  it('should display a message when there is no history', async () => {
    fetchRedemptionHistoryApi.mockResolvedValue({ status: 200, data: [] });

    await act(async () => {
      render(<RedemptionHistory userId={1} refreshTrigger={false} />);
    });

    expect(screen.getByText('No redemption history yet.')).toBeInTheDocument();
  });
});
