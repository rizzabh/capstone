# Capstone Project - E-commerce ERP System

## Final Year Engineering Project

A comprehensive E-commerce Enterprise Resource Planning (ERP) system built with modern web technologies. This project demonstrates a full-stack e-commerce solution with both customer-facing store and administrative management capabilities.

## 🚀 Project Overview

This capstone project consists of two main applications:
- **Admin Dashboard**: Complete ERP system for managing products, users, orders, and generating business reports
- **Client Store**: Customer-facing e-commerce website for browsing and purchasing products

## 🛠️ Technology Stack

### Frontend
- **Next.js 15** - React framework with App Router
- **TypeScript** - Type-safe development
- **Tailwind CSS** - Utility-first CSS framework
- **shadcn/ui** - Modern UI component library
- **Lucide React** - Beautiful icons

### Backend & Data
- **React Hook Form** - Form handling and validation
- **Zod** - Schema validation
- **Zustand** - State management
- **date-fns** - Date manipulation

### Development Tools
- **Turbopack** - Fast bundler for development
- **ESLint** - Code linting
- **pnpm** - Fast package manager

## 📁 Project Structure

```
capstone-project/
├── admin/                  # Admin Dashboard Application
│   ├── src/
│   │   ├── app/           # Next.js App Router pages
│   │   │   ├── reports/   # Report generation system
│   │   │   ├── products/  # Product management
│   │   │   ├── users/     # User management
│   │   │   └── payments/  # Payment tracking
│   │   ├── components/    # Reusable UI components
│   │   │   ├── ui/        # shadcn/ui components
│   │   │   └── ReportGenerator.tsx
│   │   └── lib/           # Utility functions
│   └── public/            # Static assets
├── client/                # Customer Store Application
│   ├── src/
│   │   ├── app/          # Store pages
│   │   ├── components/   # Store components
│   │   └── stores/       # State management
│   └── public/           # Store assets
└── README.md
```

## ✨ Key Features

### Admin Dashboard
- **📊 Dashboard Analytics**: Revenue charts, user metrics, and KPI tracking
- **👥 User Management**: Complete CRUD operations for user accounts
- **📦 Product Management**: Add, edit, delete, and categorize products
- **💳 Order & Payment Tracking**: Monitor transactions and order status
- **📈 Advanced Report Generation**: 
  - Sales reports with revenue breakdown
  - Product performance analytics
  - User engagement metrics
  - Inventory management reports
  - Multiple export formats (JSON, CSV, PDF, Excel)
  - Scheduled report generation
  - Email notifications

### Customer Store
- **🛍️ Product Catalog**: Browse products with filtering and search
- **🛒 Shopping Cart**: Add/remove items with persistent state
- **💰 Checkout Process**: Multi-step checkout with payment integration
- **📱 Responsive Design**: Mobile-first responsive interface

### Report Generation System
- **Multiple Report Types**: Sales, Products, Users, Inventory
- **Custom Date Ranges**: Flexible reporting periods
- **Export Formats**: JSON, CSV, PDF, Excel
- **Advanced Options**: Charts, detailed breakdowns, email delivery
- **Scheduling**: One-time, daily, weekly, monthly reports
- **Progress Tracking**: Real-time generation progress
- **Report History**: Access to previously generated reports

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- pnpm (recommended) or npm

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/rizzabh/capstone.git
   cd capstone
   ```

2. **Install dependencies for Admin Dashboard**
   ```bash
   cd admin
   pnpm install
   ```

3. **Install dependencies for Client Store**
   ```bash
   cd ../client
   pnpm install
   ```

### Running the Applications

1. **Start the Admin Dashboard** (Terminal 1)
   ```bash
   cd admin
   pnpm dev
   ```
   Access at: http://localhost:3000

2. **Start the Client Store** (Terminal 2)
   ```bash
   cd client
   pnpm dev --port 3001
   ```
   Access at: http://localhost:3001

## 📊 Report Generation Features

The admin dashboard includes a comprehensive report generation system:

### Report Types
1. **Sales Reports**
   - Total revenue and order metrics
   - Category-wise breakdown
   - Regional performance analysis
   - Growth trends and seasonality

2. **Product Performance**
   - Top-performing products
   - Inventory status
   - Category analytics
   - Rating and review metrics

3. **User Analytics**
   - User growth and retention
   - Demographic analysis
   - Engagement metrics
   - Geographic distribution

4. **Inventory Reports**
   - Stock levels and alerts
   - Turnover rates
   - Reorder recommendations
   - Category-wise inventory value

### Export Options
- **JSON**: Structured data for API integration
- **CSV**: Spreadsheet-compatible format
- **PDF**: Professional report documents
- **Excel**: Advanced spreadsheet analysis

## 🎯 Project Objectives

This capstone project demonstrates:
- **Full-stack Development**: Complete web application architecture
- **Modern React Patterns**: Hooks, context, and state management
- **TypeScript Integration**: Type-safe development practices
- **UI/UX Design**: Professional interface design with shadcn/ui
- **Data Visualization**: Charts and analytics dashboards
- **Report Generation**: Business intelligence and data export
- **Responsive Design**: Mobile-first development approach
- **Code Organization**: Scalable project structure

## 🔧 Development Scripts

### Admin Dashboard
```bash
pnpm dev      # Start development server
pnpm build    # Build for production
pnpm start    # Start production server
pnpm lint     # Run ESLint
```

### Client Store
```bash
pnpm dev      # Start development server
pnpm build    # Build for production
pnpm start    # Start production server
pnpm lint     # Run ESLint
```

## 📝 API Integration

The project is designed to work with REST APIs and can be easily integrated with:
- **Database**: PostgreSQL, MongoDB, or any SQL/NoSQL database
- **Authentication**: JWT, OAuth, or session-based auth
- **Payment Processing**: Stripe, PayPal, or other payment gateways
- **File Storage**: AWS S3, Cloudinary, or local storage

## 🚀 Deployment

### Vercel (Recommended)
1. Connect your GitHub repository to Vercel
2. Deploy admin dashboard and client store as separate projects
3. Configure environment variables

### Other Platforms
- **Netlify**: Static site deployment
- **Railway**: Full-stack deployment
- **AWS**: EC2 or Elastic Beanstalk
- **DigitalOcean**: App Platform

## 🤝 Contributing

This is a capstone project for educational purposes. However, suggestions and improvements are welcome:

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Open a Pull Request

## 📄 License

This project is created for educational purposes as part of a final year engineering project.

## 👨‍💻 Author

**Rishabh Pandey**
- GitHub: [@rizzabh](https://github.com/rizzabh)
- Project: Final Year Engineering Capstone

## 🙏 Acknowledgments

- **shadcn/ui** for the beautiful component library
- **Vercel** for Next.js and deployment platform
- **Tailwind CSS** for the utility-first CSS framework
- **Lucide** for the icon library

---

**Note**: This is a capstone project developed for educational purposes to demonstrate full-stack web development skills, modern React patterns, and enterprise-level application architecture.
