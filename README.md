# React Point of Sale (POS) System

A comprehensive Point of Sale system built with React, featuring product management, customer management, and sales processing.

## 🚀 Features

### Point of Sale
- Interactive product grid with search
- Cart management with quantity selection
- Receipt printing with React-to-Print
- Responsive design

### Product Management
- Full CRUD operations (Create, Read, Update, Delete)
- Pagination and search functionality
- Image support and form validation

### Customer Management
- Customer database with CRUD operations
- Contact information management
- Pagination and search

### Settings
- System configuration options
- Store info, tax rates, payment methods
- Permissions and notifications

## 📦 Quick Start

```bash
# Install dependencies
npm install

# Start development server
npm start

# Start JSON server (API)
npx json-server db.json --port 5000

# Build for production
npm run build
```

## 📁 Project Structure

```
src/
├── components/ComponentToPrint.jsx
├── layouts/MainLayout.jsx
├── pages/
│   ├── POSPage.jsx
│   ├── ProductsPage.jsx
│   ├── CustomersPage.jsx
│   └── SettingsPage.jsx
├── App.js
└── index.css
```

## 🔧 API Endpoints

- `GET/POST/PUT/DELETE /products`
- `GET/POST/PUT/DELETE /customers`











