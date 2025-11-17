# Budget Tracker Frontend

A React-based expense tracking application with user authentication, category management, and budget monitoring.

This project was bootstrapped with [Create React App](https://github.com/facebook/create-react-app).

## Installation

1. Clone the repository and navigate to the project directory.

2. Install dependencies:

   ```bash
   npm install
   ```

3. Set up environment variables as described in the Environment Configuration section below.

## Running Locally

To run the application locally, you need both the frontend and backend running.

1. Start the backend server:

   ```bash
   cd ../../expenseTracker-backend
   npm install
   npm run dev
   ```

2. In a separate terminal, start the frontend:

   ```bash
   npm start
   ```

The frontend will be available at [http://localhost:3000](http://localhost:3000) and the backend at [http://localhost:5000](http://localhost:5000).

## Environment Configuration

### Setup Environment Variables

1. Copy the example environment file:

   ```bash
   cp .env.example .env
   ```

2. Update the `.env` file with your configuration:

   ```env
   # API Configuration
   REACT_APP_API_URL=http://localhost:5000/api

   # Application Configuration
   REACT_APP_APP_NAME=Budget Tracker
   REACT_APP_VERSION=1.0.0

   # Development Settings
   REACT_APP_DEBUG=true
   ```

### Required Environment Variables

- `REACT_APP_API_URL`: Backend API URL (required)
- `REACT_APP_APP_NAME`: Application name (optional, defaults to "Budget Tracker")
- `REACT_APP_VERSION`: Application version (optional)
- `REACT_APP_DEBUG`: Enable debug logging (optional, defaults to false)

### Security Notes

- The `.env` file is included in `.gitignore` to prevent committing sensitive credentials
- Never commit actual API keys, secrets, or production credentials to version control
- Use `.env.example` as a template for required environment variables

## Available Scripts

In the project directory, you can run:

### `npm start`

Runs the app in the development mode.\
Open [http://localhost:3000](http://localhost:3000) to view it in your browser.

The page will reload when you make changes.\
You may also see any lint errors in the console.

### `npm test`

Launches the test runner in the interactive watch mode.\
See the section about [running tests](https://facebook.github.io/create-react-app/docs/running-tests) for more information.

### `npm run build`

Builds the app for production to the `build` folder.\
It correctly bundles React in production mode and optimizes the build for the best performance.

The build is minified and the filenames include the hashes.\
Your app is ready to be deployed!

See the section about [deployment](https://facebook.github.io/create-react-app/docs/deployment) for more information.

### `npm run eject`

**Note: this is a one-way operation. Once you `eject`, you can't go back!**

If you aren't satisfied with the build tool and configuration choices, you can `eject` at any time. This command will remove the single build dependency from your project.

Instead, it will copy all the configuration files and the transitive dependencies (webpack, Babel, ESLint, etc) right into your project so you have full control over them. All of the commands except `eject` will still work, but they will point to the copied scripts so you can tweak them. At this point you're on your own.

You don't have to ever use `eject`. The curated feature set is suitable for small and middle deployments, and you shouldn't feel obligated to use this feature. However we understand that this tool wouldn't be useful if you couldn't customize it when you are ready for it.

## Learn More

You can learn more in the [Create React App documentation](https://facebook.github.io/create-react-app/docs/getting-started).

To learn React, check out the [React documentation](https://reactjs.org/).

### Code Splitting

This section has moved here: [https://facebook.github.io/create-react-app/docs/code-splitting](https://facebook.github.io/create-react-app/docs/code-splitting)

### Analyzing the Bundle Size

This section has moved here: [https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size](https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size)

### Making a Progressive Web App

This section has moved here: [https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app](https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app)

### Advanced Configuration

This section has moved here: [https://facebook.github.io/create-react-app/docs/advanced-configuration](https://facebook.github.io/create-react-app/docs/advanced-configuration)

### Deployment

This section has moved here: [https://facebook.github.io/create-react-app/docs/deployment](https://facebook.github.io/create-react-app/docs/deployment)

### `npm run build` fails to minify

This section has moved here: [https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify](https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify)
"# ExpenseTracker-Frontend" 
