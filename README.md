# Simple Quote Request System

A basic full-stack web application for collecting quote requests with separate user and admin interfaces.

## Features

- **User Interface:**
  - Simple form to submit quote requests
  - Basic fields: name, email, phone, company, project description

- **Admin Interface:**
  - Login with static credentials (username: admin, password: password123)
  - View all submitted quote requests
  - Delete quote requests

## Tech Stack

- **Frontend:** React.js (2 components: UserComponent, AdminComponent)
- **Backend:** Node.js with Express (simple API)
- **Database:** Firebase Firestore

## Project Structure

```
terraform_web_page/
├── frontend/
│   ├── src/
│   │   ├── App.js              # Main app with navigation
│   │   ├── UserComponent.js    # User quote form
│   │   ├── AdminComponent.js   # Admin panel with login
│   │   ├── index.js
│   │   └── index.css
│   └── package.json
├── backend/
│   ├── server.js               # Simple Express server
│   └── package.json
└── README.md
```

## API Endpoints

- `GET /api/health` - Health check
- `POST /api/quotes` - Submit a new quote request
- `GET /api/quotes` - Get all quote requests
- `DELETE /api/quotes/:id` - Delete a quote request

## Usage

1. **Submit Quote (User):**
   - Fill out the simple form
   - Submit the request

2. **Manage Quotes (Admin):**
   - Click "Admin Panel"
   - Login with: username: `admin`, password: `password123`
   - View and delete quote requests

## Firebase Configuration

The app uses Firebase Firestore with provided credentials. Quote data structure:

```javascript
{
  name: string,
  email: string,
  phone: string,
  company: string,
  message: string,
  timestamp: timestamp
}
```

## Quick Start

1. **Backend Setup:**
   ```powershell
   cd backend
   npm install
   # Copy .env.example to .env and update with your Firebase credentials
   copy .env.example .env
   npm start
   ```

2. **Frontend:**
   ```powershell
   cd frontend
   npm install
   npm start
   ```

Visit http://localhost:3000 to use the app.

## Environment Variables

The backend uses environment variables for Firebase configuration. Copy `.env.example` to `.env` in the backend folder and update with your Firebase credentials:

- `FIREBASE_PROJECT_ID` - Your Firebase project ID
- `FIREBASE_PRIVATE_KEY` - Your Firebase private key
- `FIREBASE_CLIENT_EMAIL` - Your Firebase client email
- Other Firebase configuration variables

**Important:** Never commit the `.env` file to version control. It's included in `.gitignore`.

## License

This project is open source and available under the MIT License.
