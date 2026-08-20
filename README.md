# Pooja Path

Pooja Path is a full-stack platform for booking authenticated Vedic pujas, temple rituals, and verified pandit services. The project includes a backend API, a Next.js web app, and an Expo mobile app for devotees, pandits, and admins.

## Overview

This application is designed to help devotees:

- discover pujas and temple offerings
- book rituals online or with temple/home services
- make secure payments through Razorpay
- receive OTP-based authentication
- track bookings and pandit assignments
- manage KYC and booking updates for pandits

The system is organized into three main parts:

- Backend: Express + TypeScript + Prisma + PostgreSQL
- Frontend: Next.js + React + Tailwind CSS
- Mobile: React Native + Expo

## Tech Stack

### Backend
- Node.js
- TypeScript
- Express
- Prisma ORM
- PostgreSQL
- Redis (via Docker)
- Twilio for SMS/OTP
- Razorpay for payments
- JWT-based authentication

### Frontend
- Next.js 14
- React 18
- Tailwind CSS
- Lucide icons

### Mobile
- React Native
- Expo
- Axios

## Features

- OTP-based login and verification
- Role-based access for devotees, pandits, support, admin, and super admin
- Puja catalog with temple and ritual details
- Booking creation and payment verification
- Pandit KYC submission and status tracking
- Booking assignment and status updates
- Review support for completed services
- Dockerized PostgreSQL and Redis setup

## Project Structure

```text
pooja-path/
├── backend/
│   ├── prisma/
│   │   ├── schema.prisma
│   │   └── seed.ts
│   ├── src/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── middleware/
│   │   ├── routes/
│   │   ├── services/
│   │   └── server.ts
│   ├── package.json
│   ├── tsconfig.json
│   └── prisma.config.ts
├── frontend/
│   ├── src/
│   ├── package.json
│   ├── next.config.js
│   ├── postcss.config.js
│   ├── tailwind.config.js
│   └── tsconfig.json
├── mobile/
│   ├── App.tsx
│   ├── app.json
│   └── package.json
├── docker-compose.yml
├── README.md
└── .gitignore
```

## Prerequisites

Before running the project, make sure you have:

- Node.js 18+
- npm or yarn
- PostgreSQL running locally or via Docker
- Redis running locally or via Docker
- Expo CLI for mobile app development
- A Razorpay account for payment integration
- A Twilio account for SMS/OTP features

## Environment Setup

Create a `.env` file in the backend folder with the required configuration. Example:

```env
PORT=5000
DATABASE_URL="postgresql://puja_admin:secure_puja_password@localhost:5432/puja_platform_db"
JWT_SECRET="your_jwt_secret"
TWILIO_ACCOUNT_SID="your_twilio_account_sid"
TWILIO_AUTH_TOKEN="your_twilio_auth_token"
TWILIO_PHONE_NUMBER="your_twilio_number"
RAZORPAY_KEY_ID="your_razorpay_key_id"
RAZORPAY_KEY_SECRET="your_razorpay_key_secret"
```

If you are using Docker Compose, the database credentials are already defined in [docker-compose.yml](docker-compose.yml).

## Database Setup

Start the database services:

```bash
docker-compose up -d
```

Then initialize Prisma:

```bash
cd backend
npm install
npx prisma generate
npx prisma db push
```

If you want to seed initial data, use:

```bash
npx prisma db seed
```

## Running the Project

### 1) Backend

```bash
cd backend
npm install
npm run dev
```

The backend runs on:

- http://localhost:5000
- health check: http://localhost:5000/health

### 2) Frontend

```bash
cd frontend
npm install
npm run dev
```

The web app runs on:

- http://localhost:3000

### 3) Mobile App

```bash
cd mobile
npm install
npm start
```

Then launch the app in an emulator or physical device using Expo.

## API Overview

The backend exposes the API under the `/api/v1` prefix.

### Authentication
- `POST /api/v1/auth/otp/request`
- `POST /api/v1/auth/otp/verify`

### Puja Catalog
- `GET /api/v1/pujas`
- `GET /api/v1/pujas/:id`

### Booking and Payment
- `POST /api/v1/bookings/create`
- `GET /api/v1/bookings/my`
- `POST /api/v1/payments/verify`

### Pandit Operations
- `POST /api/v1/pandits/kyc`
- `GET /api/v1/pandits/bookings`
- `PATCH /api/v1/pandits/bookings/:bookingId`

## Database Model Summary

The Prisma schema includes these core entities:

- `User`
- `PanditProfile`
- `Temple`
- `Puja`
- `Booking`
- `Payment`
- `Review`
- `OTPLog`

This supports a booking flow from user signup and OTP verification to puja search, booking creation, payment verification, and final completion.

## Development Notes

- The backend uses a root `/api/v1` router that mounts all feature routes.
- The frontend landing page is built to showcase puja categories and booking actions.
- The app currently includes starter flows for authentication, puja catalog, and booking lifecycle management.
- For production, you may want to add:
  - validation and rate limiting
  - secure env management
  - admin dashboards and analytics
  - image upload handling for temple/pandit assets
  - payment and SMS production configuration

## License

This project is currently unlicensed unless you add a license file or update this section for your organization.

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Run lint/build checks
5. Open a pull request

## Contact

If this project is intended for internal or team use, add the relevant team name, contact email, and deployment details here.
