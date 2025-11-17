// Environment configuration
const config = {
    // API Configuration
    API_URL: process.env.REACT_APP_API_URL || 'http://localhost:5000/api',

    // Application Configuration
    APP_NAME: process.env.REACT_APP_APP_NAME || 'Budget Tracker',
    VERSION: process.env.REACT_APP_VERSION || '1.0.0',

    // Development Settings
    DEBUG: process.env.REACT_APP_DEBUG === 'true',

    // Optional credentials (add as needed)
    // API_KEY: process.env.REACT_APP_API_KEY,
    // SECRET_KEY: process.env.REACT_APP_SECRET_KEY,
    // STRIPE_PUBLISHABLE_KEY: process.env.REACT_APP_STRIPE_PUBLISHABLE_KEY,
    // GOOGLE_ANALYTICS_ID: process.env.REACT_APP_GOOGLE_ANALYTICS_ID,
};

// Validation function to check required environment variables
export const validateEnvironment = () => {
    const requiredVars = ['REACT_APP_API_URL'];
    const missingVars = requiredVars.filter(varName => !process.env[varName]);

    if (missingVars.length > 0) {
        console.warn('Missing required environment variables:', missingVars);
        console.warn('Please check your .env file and ensure all required variables are set.');
    }

    return missingVars.length === 0;
};

// Function to get environment info for debugging
export const getEnvironmentInfo = () => {
    return {
        nodeEnv: process.env.NODE_ENV,
        apiUrl: config.API_URL,
        appName: config.APP_NAME,
        version: config.VERSION,
        debug: config.DEBUG,
    };
};

export default config;
