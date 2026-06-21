// import { Elements } from '@stripe/react-stripe-js';
// import { loadStripe } from '@stripe/stripe-js';

// const stripePromise = loadStripe(process.env.REACT_APP_STRIPE_PUBLISHABLE_KEY);

// const StripeWrapper = ({ children }) => {
//   return <Elements stripe={stripePromise}>{children}</Elements>;
// };

// export default StripeWrapper;


import { Elements } from '@stripe/react-stripe-js';
import { loadStripe } from '@stripe/stripe-js';

// Use VITE_ prefix for Vite projects
const stripePromise = loadStripe(import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY);

const StripeWrapper = ({ children }) => {
  // Don't render if no stripe key
  if (!import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY) {
    console.error('Missing VITE_STRIPE_PUBLISHABLE_KEY in .env.local');
    return <div>Payment system configuration error</div>;
  }
  
  return <Elements stripe={stripePromise}>{children}</Elements>;
};

export default StripeWrapper;