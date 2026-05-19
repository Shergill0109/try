# 🏥 MEDIX - Enterprise Healthcare Platform

A modern, AI-powered healthcare platform built with Next.js 14, TypeScript, and Tailwind CSS.

## 🌟 Features

### Core Features
- ✅ **User Authentication** - Firebase/Clerk with OTP verification
- ✅ **AI Medical Chatbot** - Google Gemini AI integration
- ✅ **Prescription Upload & OCR** - Tesseract.js document scanning
- ✅ **Appointment Booking** - Full booking system with doctor profiles
- ✅ **Video Consultations** - Jitsi Meet integration
- ✅ **Pharmacy Module** - Medicine search and ordering
- ✅ **Payment Gateway** - Razorpay integration
- ✅ **Ambulance Tracking** - Real-time location tracking
- ✅ **Health Analytics** - Dashboard with charts and statistics
- ✅ **Medicine Reminders** - SMS and email notifications
- ✅ **User Profiles** - Medical history and preferences

### Premium Features
- ✅ **Dark/Light Mode** - Full theme support
- ✅ **Admin Panel** - Complete management system
- ✅ **Analytics Dashboard** - Real-time metrics
- ✅ **Map Integration** - Hospital and pharmacy locations
- ✅ **PWA Support** - Offline capabilities
- ✅ **Mobile Responsive** - Works on all devices
- ✅ **SEO Optimized** - Production-ready

## 🛠 Tech Stack

### Frontend
- **Framework:** Next.js 14 with TypeScript
- **Styling:** Tailwind CSS + Framer Motion
- **State Management:** Zustand
- **Forms:** React Hook Form + Zod
- **Charts:** Recharts
- **Icons:** Lucide React
- **Notifications:** React Hot Toast

### Backend
- **Runtime:** Node.js
- **Framework:** Express.js
- **Database:** PostgreSQL (Supabase)
- **Authentication:** JWT + Firebase
- **Email:** Nodemailer + EmailJS
- **SMS:** Twilio
- **Payments:** Razorpay
- **Storage:** Cloudinary

### APIs & Services
- **AI Chatbot:** Google Gemini API
- **Video Calls:** Jitsi Meet
- **Maps:** OpenStreetMap + Leaflet
- **OCR:** Tesseract.js
- **Geolocation:** Web Geolocation API

## 📁 Project Structure

```
medix-platform/
├── src/
│   ├── app/                    # Next.js app directory
│   │   ├── layout.tsx          # Root layout
│   │   ├── page.tsx            # Home page
│   │   ├── (auth)/             # Authentication routes
│   │   │   ├── login/
│   │   │   ├── signup/
│   │   │   └── forgot-password/
│   │   ├── (dashboard)/        # Protected routes
│   │   │   ├── dashboard/
│   │   │   ├── appointments/
│   │   │   ├── pharmacy/
│   │   │   ├── doctors/
│   │   │   ├── hospitals/
│   │   │   ├── records/
│   │   │   ├── reminders/
│   │   │   ├── emergency/
│   │   │   ├── profile/
│   │   │   ├── video-consultation/
│   │   │   └── analytics/
│   │   └── (admin)/            # Admin routes
│   │       ├── admin/
│   │       ├── doctors-management/
│   │       ├── appointments-management/
│   │       ├── medicines-management/
│   │       └── analytics/
│   ├── components/             # Reusable components
│   │   ├── common/
│   │   │   ├── Header.tsx
│   │   │   ├── Sidebar.tsx
│   │   │   ├── Footer.tsx
│   │   │   └── ThemeToggle.tsx
│   │   ├── auth/
│   │   │   ├── LoginForm.tsx
│   │   │   ├── SignupForm.tsx
│   │   │   └── OTPVerification.tsx
│   │   ├── dashboard/
│   │   │   ├── StatsCard.tsx
│   │   │   ├── AppointmentCard.tsx
│   │   │   ├── HealthChart.tsx
│   │   │   └── QuickActions.tsx
│   │   ├── chatbot/
│   │   │   ├── ChatInterface.tsx
│   │   │   ├── ChatMessage.tsx
│   │   │   └── ChatInput.tsx
│   │   ├── appointments/
│   │   │   ├── DoctorCard.tsx
│   │   │   ├── AppointmentForm.tsx
│   │   │   └── BookingConfirmation.tsx
│   │   ├── video/
│   │   │   ├── VideoConsultation.tsx
│   │   │   └── JitsiMeet.tsx
│   │   ├── pharmacy/
│   │   │   ├── MedicineCard.tsx
│   │   │   ├── Cart.tsx
│   │   │   └── Checkout.tsx
│   │   ├── map/
│   │   │   ├── Map.tsx
│   │   │   ├── HospitalMap.tsx
│   │   │   └── AmbulanceTracker.tsx
│   │   └── admin/
│   │       ├── DataTable.tsx
│   │       ├── DoctorManagement.tsx
│   │       └── Analytics.tsx
│   ├── hooks/                  # Custom React hooks
│   │   ├── useAuth.ts
│   │   ├── useApi.ts
│   │   ├── useForm.ts
│   │   └── useTheme.ts
│   ├── lib/                    # Utilities
│   │   ├── api.ts              # API client
│   │   ├── firebase.ts         # Firebase config
│   │   ├── gemini.ts           # Gemini API
│   │   ├── storage.ts          # Cloudinary
│   │   ├── payment.ts          # Razorpay
│   │   ├── twilio.ts           # SMS service
│   │   ├── email.ts            # Email service
│   │   ├── geocoding.ts        # Maps
│   │   └── validators.ts       # Validation
│   ├── styles/                 # Global styles
│   │   └── globals.css
│   ├── types/                  # TypeScript types
│   │   ├── index.ts
│   │   ├── user.ts
│   │   ├── appointment.ts
│   │   └── medicine.ts
│   └── store/                  # Zustand stores
│       ├── authStore.ts
│       ├── chatStore.ts
│       └── cartStore.ts
├── server/                     # Backend (Express)
│   ├── index.ts                # Entry point
│   ├── middleware/             # Middleware
│   │   ├── auth.ts
│   │   ├── errorHandler.ts
│   │   └── validation.ts
│   ├── routes/                 # API routes
│   │   ├── auth.ts
│   │   ├── users.ts
│   │   ├── appointments.ts
│   │   ├── doctors.ts
│   │   ├── medicines.ts
│   │   ├── payments.ts
│   │   ├── chat.ts
│   │   └── admin.ts
│   ├── controllers/            # Route handlers
│   │   ├── authController.ts
│   │   ├── appointmentController.ts
│   │   ├── paymentController.ts
│   │   └── chatController.ts
│   ├── models/                 # Database models
│   │   ├── User.ts
│   │   ├── Appointment.ts
│   │   ├── Medicine.ts
│   │   ├── Doctor.ts
│   │   └── Payment.ts
│   ├── db/                     # Database
│   │   ├── connection.ts       # DB connection
│   │   ├── queries.ts          # SQL queries
│   │   └── schema.sql          # Database schema
│   ├── services/               # Business logic
│   │   ├── authService.ts
│   │   ├── appointmentService.ts
│   │   ├── paymentService.ts
│   │   ├── emailService.ts
│   │   └── smsService.ts
│   └── utils/                  # Utilities
│       ├── jwt.ts
│       ├── encryption.ts
│       └── logger.ts
├── public/                     # Static assets
│   ├── images/
│   ├── icons/
│   └── fonts/
├── docs/                       # Documentation
│   ├── API.md                  # API documentation
│   ├── SETUP.md                # Setup guide
│   ├── DEPLOYMENT.md           # Deployment guide
│   └── DATABASE.md             # Database schema
├── .env.example                # Environment variables template
├── .eslintrc.json              # ESLint config
├── tsconfig.json               # TypeScript config
├── tailwind.config.js          # Tailwind config
├── package.json                # Dependencies
├── next.config.js              # Next.js config
└── README.md                   # This file
```

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- PostgreSQL database
- Firebase account (or Clerk)
- Google Gemini API key
- Razorpay account

### Installation

1. **Clone & Setup**
```bash
git clone <repo>
cd medix-platform
npm install
```

2. **Environment Setup**
```bash
cp .env.example .env.local
# Fill in your API keys and credentials
```

3. **Database Setup**
```bash
npm run db:migrate
```

4. **Development**
```bash
# Frontend only
npm run dev

# Frontend + Backend
npm run dev:all

# Backend only
npm run server
```

5. **Open Browser**
```
http://localhost:3000
```

## 📚 Key Features Implementation

### 1. Authentication Flow
- Firebase/Clerk signup and login
- JWT token management
- OTP verification
- Password reset
- OAuth integration (Google, GitHub)

### 2. AI Medical Chatbot
- Symptom analysis
- Medicine information
- Doctor recommendations
- Emergency detection
- Chat history

### 3. Prescription Management
- Upload prescriptions
- OCR text extraction
- Medicine extraction
- Dosage tracking
- Reminder scheduling

### 4. Appointment System
- Doctor search and filtering
- Availability checking
- Slot booking
- Email confirmations
- Cancellation & rescheduling

### 5. Payment Integration
- Razorpay payment gateway
- Payment confirmation
- Invoice generation
- Payment history
- Refund processing

### 6. Video Consultations
- Jitsi Meet integration
- Room creation
- Screen sharing
- Chat during call
- Recording capability

### 7. Health Analytics
- Appointment history
- Medicine adherence
- Health metrics
- Expense tracking
- Reports generation

### 8. Admin Panel
- Doctor management
- Appointment management
- Revenue analytics
- User management
- System settings

## 🔐 Security Features

- ✅ JWT authentication
- ✅ Password hashing (bcrypt)
- ✅ Input validation & sanitization
- ✅ SQL injection prevention
- ✅ CORS protection
- ✅ Rate limiting
- ✅ Helmet security headers
- ✅ HTTPS enforcement
- ✅ Data encryption
- ✅ Secure session management

## 📱 Responsive Design

- ✅ Mobile-first approach
- ✅ Tablet optimized
- ✅ Desktop enhanced
- ✅ Touch-friendly UI
- ✅ Accessible components
- ✅ Dark/Light mode

## 🌐 Deployment

### Vercel (Recommended for Frontend)
```bash
vercel deploy
```

### Railway/Heroku (Backend)
```bash
# Push to hosting platform
git push heroku main
```

### Database
- Use Supabase PostgreSQL
- Auto backups enabled
- Connection pooling

## 📖 Documentation

- [API Documentation](./docs/API.md)
- [Setup Guide](./docs/SETUP.md)
- [Deployment Guide](./docs/DEPLOYMENT.md)
- [Database Schema](./docs/DATABASE.md)

## 🤝 Contributing

Contributions welcome! Please follow our code standards and testing requirements.

## 📄 License

MIT License - See LICENSE file

## 📞 Support

- Documentation: `/docs`
- Issues: GitHub Issues
- Email: support@medix.com

## 🎯 Roadmap

- [ ] Mobile app (React Native)
- [ ] ML-based health predictions
- [ ] Telemedicine marketplace
- [ ] Insurance integration
- [ ] Electronic health records (EHR)
- [ ] Blockchain prescriptions
- [ ] AR medical assistant

---

**Made with ❤️ for better healthcare**

Build date: 2024
Version: 1.0.0
