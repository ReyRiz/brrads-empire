# BRRADS EMPIRE

## Project Overview
BRRADS EMPIRE is a community website for YouTuber Reza Auditore, built with a React frontend and a Node.js backend. The application features user authentication, game request submissions, fan art submissions, and an admin panel for managing content.

## Key Features
- **Authentication System**: Supports both admin and user roles.
- **Game Request System**: Users can submit game requests with automatic duplicate detection.
- **Admin Panel**: Admins can review and manage game requests and fan art submissions.
- **Fan Art System**: Users can submit and review fan art.
- **Responsive Design**: Mobile-first approach ensures usability across devices.

## Technology Stack
- **Frontend**: React with Vite, React Router, Axios
- **Backend**: Node.js with Express
- **Database**: SQLite for local development, easily migrable to production databases like PlanetScale or Supabase.
- **Authentication**: JWT tokens with bcrypt
- **File Upload**: Multer for image/GIF uploads
- **Security**: Helmet, rate limiting

## Getting Started

### Prerequisites
- Node.js and npm installed on your machine.
- A cloud database service (e.g., PlanetScale or Supabase) for production.

### Setup Instructions
1. **Clone the Repository**:
   ```bash
   git clone <repository-url>
   cd brrads-empire
   ```

2. **Install Dependencies**:
   ```bash
   npm install
   ```

3. **Set Up the Database**:
   - Create a database on your chosen cloud service.
   - Update the `prisma/schema.prisma` file with the new database connection string.

4. **Migrate the Database**:
   ```bash
   npx prisma migrate dev --name init
   ```

5. **Configure Environment Variables**:
   - Copy `.env.example` to `.env.local` and fill in the necessary variables, including your database connection string.

6. **Run the Application Locally**:
   ```bash
   npm run dev
   ```

### Deployment to Vercel
1. **Push to Git Repository**: Ensure your code is pushed to a Git repository (e.g., GitHub).
2. **Connect to Vercel**: Go to Vercel and connect your repository.
3. **Set Environment Variables**: In the Vercel dashboard, add the necessary environment variables from your `.env.local` file.
4. **Deploy**: Vercel will automatically deploy your application.

### Testing
After deployment, test the login and registration functionality to ensure everything works with the cloud database.

## License
This project is licensed under the MIT License. See the LICENSE file for details.