# Rewards Redemption Frontend Application

## Overview

This is a single-page React application that serves as the user interface for a rewards redemption system. It allows a user to view their points, see available rewards, redeem a reward, and see their redemption history.

## Technology Stack

* **Framework:** React

* **Build Tool:** Vite (for a fast development experience and instant Hot Module Replacement)

* **Styling:** Custom CSS

* **API Client:** Axios

## Assumptions Made

* **Single User:** The application hardcodes a `CURRENT_USER_ID` of `1` for demonstration purposes, bypassing the need for a full authentication system.

* **API Response Format:** The frontend assumes the backend API will return data in a predictable JSON format.

* **Basic User Feedback:** While improved, the user feedback mechanism for success/error messages and loading states is functional but could be enhanced with more sophisticated libraries (e.g., toasts, spinners).

## How to Run the Application

1. **Backend:** Ensure your Rails API is running on `http://localhost:3000`.

2. **Frontend:** Navigate to the `rewards_frontend` directory and run `npm run dev`.

3. Open your browser and navigate to the URL provided by the command (e.g., `http://localhost:5173`).

## Running Frontend Tests

From the `rewards_frontend` directory, run the following command:
```bash
npm test