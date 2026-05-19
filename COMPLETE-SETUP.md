# 🚀 MEDIX Platform - Complete Setup Guide

## Phase 1: Initial Setup

### 1.1 Create Project Structure

```bash
# Frontend structure
mkdir -p src/{app,components,hooks,lib,styles,types,store}
mkdir -p src/app/{auth,dashboard,admin}
mkdir -p src/components/{common,auth,dashboard,chatbot,appointments,video,pharmacy,map,admin}

# Backend structure
mkdir -p server/{routes,controllers,models,middleware,services,db,utils}

# Documentation
mkdir -p docs
mkdir -p public/{images,icons,fonts}
```

### 1.2 Install Dependencies

```bash
npm install

# Development server
npm run dev:all
```

---

## Phase 2: Frontend Setup

### 2.1 Create Root Layout

**File: `src/app/layout.tsx`**
```typescript
import type { Metadata } from 'next'
import { ThemeProvider } from '@/components/providers/ThemeProvider'
import Header from '@/components/common/Header'
import Footer from '@/components/common/Footer'
import '@/styles/globals.css'

export const metadata: Metadata = {
  title: 'Medix - Healthcare Platform',
  description: 'Professional healthcare platform for modern care',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>
        <ThemeProvider>
          <Header />
          <main>{children}</main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  )
}
```

### 2.2 Landing Page

**File: `src/app/page.tsx`**
```typescript
import Hero from '@/components/landing/Hero'
import Features from '@/components/landing/Features'
import Testimonials from '@/components/landing/Testimonials'
import CTA from '@/components/landing/CTA'

export default function Home() {
  return (
    <>
      <Hero />
      <Features />
      <Testimonials />
      <CTA />
    </>
  )
}
```

### 2.3 Authentication Pages

**File: `src/app/(auth)/login/page.tsx`**
```typescript
import LoginForm from '@/components/auth/LoginForm'

export default function LoginPage() {
  return (
    <div className="min-h-screen flex items-center justify-center">
      <LoginForm />
    </div>
  )
}
```

---

## Phase 3: Core Components

### 3.1 Authentication Store

**File: `src/store/authStore.ts`**
```typescript
import { create } from 'zustand'

interface User {
  id: string
  name: string
  email: string
  role: 'patient' | 'doctor' | 'admin'
}

interface AuthState {
  user: User | null
  token: string | null
  login: (email: string, password: string) => Promise<void>
  logout: () => void
  signup: (userData: any) => Promise<void>
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  token: typeof window !== 'undefined' ? localStorage.getItem('token') : null,
  
  login: async (email: string, password: string) => {
    const response = await fetch('/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password }),
    })
    const data = await response.json()
    localStorage.setItem('token', data.token)
    set({ user: data.user, token: data.token })
  },

  logout: () => {
    localStorage.removeItem('token')
    set({ user: null, token: null })
  },

  signup: async (userData: any) => {
    const response = await fetch('/api/auth/signup', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(userData),
    })
    const data = await response.json()
    localStorage.setItem('token', data.token)
    set({ user: data.user, token: data.token })
  },
}))
```

### 3.2 API Client

**File: `src/lib/api.ts`**
```typescript
import axios from 'axios'

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001'

const apiClient = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
})

// Add token to requests
apiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem('token')
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

export const API = {
  // Auth endpoints
  auth: {
    login: (email: string, password: string) =>
      apiClient.post('/auth/login', { email, password }),
    signup: (data: any) => apiClient.post('/auth/signup', data),
    logout: () => apiClient.post('/auth/logout'),
  },

  // Appointment endpoints
  appointments: {
    list: () => apiClient.get('/appointments'),
    get: (id: string) => apiClient.get(`/appointments/${id}`),
    book: (data: any) => apiClient.post('/appointments', data),
    cancel: (id: string) => apiClient.delete(`/appointments/${id}`),
  },

  // Doctor endpoints
  doctors: {
    list: () => apiClient.get('/doctors'),
    get: (id: string) => apiClient.get(`/doctors/${id}`),
    search: (query: string) => apiClient.get(`/doctors?search=${query}`),
  },

  // Chat endpoints
  chat: {
    send: (message: string) => apiClient.post('/chat', { message }),
    history: () => apiClient.get('/chat/history'),
  },

  // Payment endpoints
  payments: {
    create: (data: any) => apiClient.post('/payments', data),
    verify: (data: any) => apiClient.post('/payments/verify', data),
    history: () => apiClient.get('/payments/history'),
  },
}

export default apiClient
```

### 3.3 Chat Component with Gemini AI

**File: `src/components/chatbot/ChatInterface.tsx`**
```typescript
'use client'

import { useState, useRef, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Send, MessageCircle, Loader } from 'lucide-react'

interface Message {
  id: string
  text: string
  sender: 'user' | 'bot'
  timestamp: Date
}

export default function ChatInterface() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      text: 'Hello! I\'m your medical assistant. How can I help you today?',
      sender: 'bot',
      timestamp: new Date(),
    },
  ])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  const handleSend = async () => {
    if (!input.trim()) return

    const userMessage: Message = {
      id: Date.now().toString(),
      text: input,
      sender: 'user',
      timestamp: new Date(),
    }

    setMessages((prev) => [...prev, userMessage])
    setInput('')
    setLoading(true)

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: input }),
      })
      const data = await response.json()

      const botMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: data.response,
        sender: 'bot',
        timestamp: new Date(),
      }

      setMessages((prev) => [...prev, botMessage])
    } catch (error) {
      console.error('Chat error:', error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="flex flex-col h-screen bg-gradient-to-b from-primary-50 to-white dark:from-primary-900 dark:to-primary-800">
      {/* Header */}
      <div className="bg-primary-500 text-white p-4 flex items-center gap-3">
        <MessageCircle className="w-6 h-6" />
        <h1 className="text-xl font-semibold">Medical Assistant</h1>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((msg, idx) => (
          <motion.div
            key={msg.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div
              className={`max-w-xs lg:max-w-md px-4 py-2 rounded-lg ${
                msg.sender === 'user'
                  ? 'bg-primary-500 text-white'
                  : 'bg-neutral-100 dark:bg-neutral-800 text-neutral-900 dark:text-white'
              }`}
            >
              <p className="text-sm">{msg.text}</p>
            </div>
          </motion.div>
        ))}
        {loading && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex items-center gap-2 text-primary-500"
          >
            <Loader className="w-4 h-4 animate-spin" />
            <span className="text-sm">Thinking...</span>
          </motion.div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <div className="border-t bg-white dark:bg-neutral-800 p-4">
        <div className="flex gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSend()}
            placeholder="Ask me about your health..."
            className="flex-1 px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
          />
          <button
            onClick={handleSend}
            disabled={loading || !input.trim()}
            className="bg-primary-500 text-white px-6 py-2 rounded-lg hover:bg-primary-600 disabled:opacity-50"
          >
            <Send className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  )
}
```

---

## Phase 4: Backend Setup

### 4.1 Express Server

**File: `server/index.ts`**
```typescript
import express, { Express, Request, Response } from 'express'
import cors from 'cors'
import helmet from 'helmet'
import morgan from 'morgan'
import dotenv from 'dotenv'
import { connectDB } from './db/connection'
import { errorHandler } from './middleware/errorHandler'
import { authMiddleware } from './middleware/auth'

// Import routes
import authRoutes from './routes/auth'
import appointmentRoutes from './routes/appointments'
import doctorRoutes from './routes/doctors'
import chatRoutes from './routes/chat'
import paymentRoutes from './routes/payments'

dotenv.config()

const app: Express = express()
const PORT = process.env.PORT || 3001

// Middleware
app.use(helmet())
app.use(cors({
  origin: process.env.ALLOWED_ORIGINS?.split(',') || '*',
  credentials: true,
}))
app.use(morgan('dev'))
app.use(express.json({ limit: '50mb' }))
app.use(express.urlencoded({ limit: '50mb', extended: true }))

// Database connection
connectDB().catch(err => {
  console.error('Database connection failed:', err)
  process.exit(1)
})

// Health check
app.get('/health', (req: Request, res: Response) => {
  res.json({ status: 'OK', timestamp: new Date() })
})

// Routes
app.use('/api/auth', authRoutes)
app.use('/api/appointments', authMiddleware, appointmentRoutes)
app.use('/api/doctors', doctorRoutes)
app.use('/api/chat', authMiddleware, chatRoutes)
app.use('/api/payments', authMiddleware, paymentRoutes)

// Error handling
app.use(errorHandler)

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`)
  console.log(`📡 API URL: http://localhost:${PORT}`)
})
```

### 4.2 Database Schema

**File: `server/db/schema.sql`**
```sql
-- Users table
CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email VARCHAR(255) UNIQUE NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  name VARCHAR(255) NOT NULL,
  phone VARCHAR(20),
  date_of_birth DATE,
  gender VARCHAR(10),
  address TEXT,
  profile_image_url TEXT,
  role VARCHAR(50) DEFAULT 'patient',
  is_verified BOOLEAN DEFAULT false,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Doctors table
CREATE TABLE doctors (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  specialty VARCHAR(255) NOT NULL,
  qualification TEXT,
  experience_years INT,
  bio TEXT,
  clinic_address TEXT,
  consultation_fee DECIMAL(10,2),
  rating DECIMAL(3,2),
  is_available BOOLEAN DEFAULT true,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Appointments table
CREATE TABLE appointments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  patient_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  doctor_id UUID NOT NULL REFERENCES doctors(id) ON DELETE CASCADE,
  appointment_date TIMESTAMP NOT NULL,
  duration_minutes INT DEFAULT 30,
  status VARCHAR(50) DEFAULT 'scheduled',
  reason_for_visit TEXT,
  notes TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Medicines table
CREATE TABLE medicines (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name VARCHAR(255) NOT NULL,
  description TEXT,
  manufacturer VARCHAR(255),
  dosage VARCHAR(100),
  price DECIMAL(10,2),
  stock_quantity INT,
  category VARCHAR(100),
  side_effects TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Prescriptions table
CREATE TABLE prescriptions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  patient_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  doctor_id UUID NOT NULL REFERENCES doctors(id) ON DELETE CASCADE,
  prescription_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  notes TEXT,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Prescription items
CREATE TABLE prescription_items (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  prescription_id UUID NOT NULL REFERENCES prescriptions(id) ON DELETE CASCADE,
  medicine_id UUID NOT NULL REFERENCES medicines(id),
  dosage VARCHAR(100),
  frequency VARCHAR(100),
  duration_days INT,
  instructions TEXT
);

-- Payments table
CREATE TABLE payments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  appointment_id UUID REFERENCES appointments(id),
  amount DECIMAL(10,2) NOT NULL,
  payment_method VARCHAR(50),
  status VARCHAR(50) DEFAULT 'pending',
  razorpay_order_id VARCHAR(255),
  razorpay_payment_id VARCHAR(255),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Medicine reminders
CREATE TABLE medicine_reminders (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  patient_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  medicine_id UUID NOT NULL REFERENCES medicines(id),
  reminder_time TIME NOT NULL,
  frequency VARCHAR(50),
  is_active BOOLEAN DEFAULT true,
  last_reminded_at TIMESTAMP,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Chat history
CREATE TABLE chat_messages (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  message TEXT NOT NULL,
  response TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create indexes for performance
CREATE INDEX idx_appointments_patient ON appointments(patient_id);
CREATE INDEX idx_appointments_doctor ON appointments(doctor_id);
CREATE INDEX idx_doctors_specialty ON doctors(specialty);
CREATE INDEX idx_prescriptions_patient ON prescriptions(patient_id);
CREATE INDEX idx_payments_user ON payments(user_id);
CREATE INDEX idx_reminders_patient ON medicine_reminders(patient_id);
CREATE INDEX idx_chat_user ON chat_messages(user_id);
```

---

## Phase 5: Key Features Implementation

### 5.1 Payment Integration (Razorpay)

**File: `server/services/paymentService.ts`**
```typescript
import Razorpay from 'razorpay'

const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID!,
  key_secret: process.env.RAZORPAY_KEY_SECRET!,
})

export const createPaymentOrder = async (amount: number, receipt: string) => {
  const options = {
    amount: Math.round(amount * 100), // Amount in paise
    currency: 'INR',
    receipt,
  }
  return await razorpay.orders.create(options)
}

export const verifyPayment = async (
  orderId: string,
  paymentId: string,
  signature: string
) => {
  const body = `${orderId}|${paymentId}`
  const crypto = require('crypto')
  const expectedSignature = crypto
    .createHmac('sha256', process.env.RAZORPAY_KEY_SECRET!)
    .update(body)
    .digest('hex')
  
  return signature === expectedSignature
}
```

### 5.2 Email Service

**File: `server/services/emailService.ts`**
```typescript
import nodemailer from 'nodemailer'

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: parseInt(process.env.SMTP_PORT || '587'),
  secure: false,
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
})

export const sendAppointmentConfirmation = async (
  email: string,
  appointmentDetails: any
) => {
  const mailOptions = {
    from: process.env.SMTP_FROM,
    to: email,
    subject: 'Appointment Confirmation - Medix',
    html: `
      <h2>Appointment Confirmed</h2>
      <p>Doctor: ${appointmentDetails.doctorName}</p>
      <p>Date & Time: ${new Date(appointmentDetails.appointmentDate).toLocaleString()}</p>
      <p>Duration: ${appointmentDetails.duration} minutes</p>
    `,
  }

  return await transporter.sendMail(mailOptions)
}

export const sendMedicineReminder = async (
  email: string,
  medicineName: string
) => {
  const mailOptions = {
    from: process.env.SMTP_FROM,
    to: email,
    subject: `Medicine Reminder - ${medicineName}`,
    html: `<p>It's time to take your medicine: ${medicineName}</p>`,
  }

  return await transporter.sendMail(mailOptions)
}
```

---

## Phase 6: Deployment

### 6.1 Vercel Deployment (Frontend)

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel

# Set environment variables in Vercel dashboard
```

### 6.2 Railway/Heroku Deployment (Backend)

```bash
# Railway
railway login
railway link
railway up

# Or Heroku
heroku login
heroku create medix-api
git push heroku main
```

### 6.3 Database Migration

```bash
npm run db:migrate
```

---

## Phase 7: Testing

### Unit Tests
```bash
npm test
```

### E2E Tests
```bash
npm run test:e2e
```

---

## 📚 Additional Resources

- [API Documentation](./docs/API.md)
- [Deployment Guide](./docs/DEPLOYMENT.md)
- [Database Schema](./docs/DATABASE.md)

---

**Everything is ready to build! Start with Phase 1 and follow sequentially.** ✨
