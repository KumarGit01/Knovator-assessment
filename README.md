# E-Commerce Full-Stack Application

A simple e-commerce website built with React.js (Next.js) frontend and Node.js (Express) backend using Bun for faster compilation.

## Features

### Frontend (Next.js + React + Tailwind CSS)
- **Product Listing Page**: Grid layout displaying products with images, names, descriptions, prices, and "Add to Cart" buttons
- **Shopping Cart**: Persistent cart with item management (add, remove, update quantities)
- **Cart Page**: Displays cart items, total calculation, and user details form
- **Order Placement**: Form validation and order submission with success feedback
- **Responsive Design**: Mobile-friendly UI with modern styling using Tailwind CSS
- **Advanced React Features**: 
  - Context API for state management
  - Custom hooks for API calls
  - Reusable components
  - TypeScript integration
  - Error boundaries and loading states

### Backend (Express + Bun + TypeScript)
- **Products API**: RESTful endpoint to fetch product data
- **Orders API**: Endpoint for order placement with validation
- **Data Storage**: In-memory product data with structured types
- **Validation**: Comprehensive input validation for order details
- **Error Handling**: Proper HTTP status codes and error messages
- **CORS Configuration**: Configured for frontend integration

## Tech Stack

### Frontend
- **Framework**: Next.js 15.5.4
- **React**: 19.1.0  
- **Styling**: Tailwind CSS v4
- **Icons**: Heroicons
- **Language**: TypeScript
- **State Management**: React Context API

### Backend
- **Runtime**: Bun (fast JavaScript runtime)
- **Framework**: Express.js 5.1.0
- **Language**: TypeScript
- **Middleware**: CORS, Express JSON parser
- **Port**: 3001

## Project Structure

```
fullstack/
├── e-com/                          # Frontend (Next.js)
│   ├── src/
│   │   ├── app/
│   │   │   ├── cart/
│   │   │   │   └── page.tsx        # Cart page
│   │   │   ├── layout.tsx          # Root layout
│   │   │   └── page.tsx            # Products listing page
│   │   ├── components/
│   │   │   ├── Header.tsx          # Navigation header
│   │   │   ├── ProductCard.tsx     # Product display component
│   │   │   ├── LoadingSpinner.tsx  # Loading indicator
│   │   │   └── ErrorMessage.tsx    # Error display component
│   │   ├── context/
│   │   │   └── CartContext.tsx     # Global cart state management
│   │   ├── hooks/
│   │   │   └── useApi.ts           # API integration hook
│   │   └── types/
│   │       └── index.ts            # TypeScript interfaces
│   └── package.json
│
└── backend/                        # Backend (Express + Bun)
    ├── src/
    │   ├── data/
    │   │   └── products.ts         # Product mock data
    │   ├── routes/
    │   │   ├── products.ts         # Products API routes
    │   │   └── orders.ts           # Orders API routes
    │   └── types.ts                # Shared TypeScript types
    ├── index.ts                    # Express server entry point
    └── package.json
```

## Installation & Setup

### Prerequisites
- Node.js 18+
- Bun (install from https://bun.sh)

### Backend Setup
```bash
cd backend
bun install
bun run dev        # Starts server on http://localhost:3001
```

### Frontend Setup
```bash
cd e-com
npm install
npm run dev        # Starts Next.js on http://localhost:3000
```

## API Endpoints

### Products API
- **GET** `/api/products` - Fetch all products
- **GET** `/api/products/:id` - Fetch single product

### Orders API  
- **POST** `/api/orders` - Place an order
  - Required fields: `firstName`, `lastName`, `address`, `items`, `total`

### Health Check
- **GET** `/health` - Server health status

## Features Implementation

### Advanced React Concepts Used
1. **Context API**: Global cart state management
2. **Custom Hooks**: `useApi` for data fetching and error handling
3. **useReducer**: Complex cart state management with actions
4. **Conditional Rendering**: Loading states and error boundaries
5. **Component Composition**: Reusable UI components
6. **TypeScript Integration**: Full type safety across the application

### Cart Functionality
- Add products to cart with automatic quantity management
- Update item quantities with + / - buttons
- Remove individual items from cart
- Calculate and display total price in real-time
- Persist cart state across page navigation

### Form Validation & Order Processing
- Client-side validation for required fields
- Server-side validation with detailed error messages
- Loading states during order submission
- Success feedback with order confirmation
- Form reset after successful order placement

### Error Handling
- Network error handling with user-friendly messages
- API error responses with proper HTTP status codes
- Form validation errors with specific field feedback
- Loading states to prevent duplicate submissions

## Usage

1. **Browse Products**: View the product grid on the homepage
2. **Add to Cart**: Click the "Add to Cart" button on any product
3. **View Cart**: Click the "Cart" button in the header (shows item count)
4. **Manage Cart**: Update quantities or remove items on the cart page
5. **Place Order**: Fill out the customer details form and click "Place Order"
6. **Order Confirmation**: Receive success message after order placement

## Development Notes

- **Clean Code**: Well-structured, readable code with proper naming conventions
- **Reusable Components**: Modular design for maintainability
- **Error Handling**: Comprehensive error management throughout the application
- **TypeScript**: Full type safety for better development experience
- **Responsive Design**: Mobile-first approach with Tailwind CSS
- **Performance**: Optimized with Next.js features like Image optimization

## Scripts

### Frontend (e-com/)
```bash
npm run dev      # Development server
npm run build    # Production build
npm run start    # Production server
npm run lint     # ESLint checking
```

### Backend (backend/)
```bash
bun run dev      # Development with auto-reload
bun run start    # Production server
```

---

Built with ❤️ using modern web technologies for optimal performance and developer experience.
