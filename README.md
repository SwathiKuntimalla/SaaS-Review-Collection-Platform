# SaaS Review Scraper - Local Installation Guide

A full-stack TypeScript application for scraping product reviews from G2, Capterra, and TrustRadius platforms.

## Prerequisites

- **Node.js** (version 18 or higher) - [Download here](https://nodejs.org/)
- **npm** (comes with Node.js)
- **Git** (optional, for cloning)

## Quick Start (5 minutes)

### 1. Download/Clone the Project
```bash
# If you have the project files, navigate to the project directory
cd saas-review-scraper

# OR if cloning from repository
git clone <repository-url>
cd saas-review-scraper
```

### 2. Install Dependencies
Run this command in the **root folder of the project**.
```bash
npm install
```
This will install all required dependencies including:
- React & TypeScript for frontend
- Express.js for backend
- Tailwind CSS for styling
- All UI components and libraries

### 3. Start the Application
```bash
npm run dev
```

### 4. Access the Application
- Open your browser and go to: **http://localhost:5000**
- The application will be running with both frontend and backend

## Project Structure

```
saas-review-scraper/
├── client/                 # React frontend
│   ├── src/
│   │   ├── components/     # UI components
│   │   ├── pages/         # Application pages
│   │   └── lib/           # Utilities
├── server/                 # Express backend
│   ├── services/          # Business logic
│   ├── routes.ts          # API endpoints
│   └── storage.ts         # Data storage
├── shared/                 # Shared types/schemas
└── package.json           # Dependencies
```

## Features

✅ **Professional UI** - Clean, responsive Material Design interface  
✅ **Multi-Platform Scraping** - G2, Capterra, TrustRadius support  
✅ **Real-time Progress** - Live progress tracking during scraping  
✅ **Data Validation** - Comprehensive input validation and error handling  
✅ **Pagination Support** - Collects reviews across multiple pages  
✅ **JSON Export** - Download scraped data in JSON format  
✅ **Rate Limiting** - Built-in delays to respect target sites  

## Usage

1. **Start a Scraping Job**
   - Enter company name (e.g., "Salesforce", "HubSpot")
   - Select platform (G2, Capterra, or TrustRadius)
   - Choose date range for reviews
   - Configure scraping options

2. **Monitor Progress**
   - Watch real-time progress updates
   - View reviews as they're collected
   - Check job status and statistics

3. **Export Data**
   - Download results as JSON
   - Filter by source, rating, or date
   - View comprehensive review analytics

## Available Scripts

- `npm run dev` - Start development server (frontend + backend)
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run check` - TypeScript type checking

## Database

The application uses **in-memory storage** by default, so no database setup is required for testing. Data will reset when you restart the application.

## Troubleshooting

**Port already in use?**
```bash
# Kill process on port 5000
npx kill-port 5000
npm run dev
```

**Dependencies not installing?**
```bash
# Clear npm cache and reinstall
npm cache clean --force
rm -rf node_modules package-lock.json
npm install
```

**TypeScript errors?**
```bash
# Check for type errors
npm run check
```

## Production Notes

- For production deployment, configure a PostgreSQL database
- Set environment variables for database connection
- Use `npm run build` and `npm start` for production

## Support

If you encounter issues:
1. Ensure Node.js 18+ is installed
2. Check that port 5000 is available
3. Try clearing npm cache and reinstalling dependencies
4. Make sure all files are properly extracted/copied

---

**Ready to submit your task!** The application should now be running locally at http://localhost:5000