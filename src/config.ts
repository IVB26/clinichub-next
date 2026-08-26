// App configuration
export const appConfig = {
  // Set to 'landing' to go directly to a specific page
  // Set to 'home' for the current homepage + cards system
  mode: 'home' as 'home' | 'landing',

  // If mode is 'landing', which page to show
  landingPage: 'client-area', // e.g., 'client-area', 'policies', 'boarding'

  apiUrl: process.env.NEXT_PUBLIC_API_URL || 'https://clinichub-backend.onrender.com',
};
