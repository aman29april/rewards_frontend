import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import RewardsList from '../components/RewardsList';

describe('RewardsList', () => {
  // Sample mock data for testing
  const mockRewards = [
    { id: 1, name: 'Coffee Mug', description: 'A Thanx branded coffee mug.', cost: 100 },
    { id: 2, name: 'Gift Card', description: 'A $25 gift card.', cost: 500 },
  ];

  const mockOnRedeem = jest.fn(); // Mock function to track button clicks

  it('should render the list of rewards correctly', () => {
    render(<RewardsList rewards={mockRewards} onRedeem={mockOnRedeem} />);

    // Check if the heading is present
    expect(screen.getByRole('heading', { name: /Available Rewards/i })).toBeInTheDocument();

    // Check if all rewards are rendered
    expect(screen.getByText('Coffee Mug')).toBeInTheDocument();
    expect(screen.getByText('Gift Card')).toBeInTheDocument();
    expect(screen.getByText('Cost: 100 points')).toBeInTheDocument();
    expect(screen.getByText('Cost: 500 points')).toBeInTheDocument();
  });

  it('should call the onRedeem function with the correct arguments when a button is clicked', () => {
    render(<RewardsList rewards={mockRewards} onRedeem={mockOnRedeem} />);

    // Find the "Redeem" button for the first reward and click it
    const redeemButtons = screen.getAllByRole('button', { name: /Redeem/i });
    fireEvent.click(redeemButtons[0]);

    // Check if the mock function was called with the correct arguments
    expect(mockOnRedeem).toHaveBeenCalledTimes(1);
    expect(mockOnRedeem).toHaveBeenCalledWith(mockRewards[0].id, mockRewards[0].cost);
  });

  it('should display a message when there are no rewards', () => {
    render(<RewardsList rewards={[]} onRedeem={mockOnRedeem} />);

    // Check for the "No rewards available" message
    expect(screen.getByText('No rewards available.')).toBeInTheDocument();
  });
});
