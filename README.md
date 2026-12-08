**Live demo:**  
https://megaviz-product-dashboard.vercel.app 

# MegaViz Product Management Dashboard

A responsive Product Management Dashboard developed as a frontend technical assessment using React, TypeScript, Material UI, and Redux Toolkit.

## Technologies Used

- React.js
- TypeScript
- Material UI (MUI)
- Redux Toolkit
- React Router
- Recharts
- Vite
- DummyJSON API

## Features

- Dashboard with product summary cards and charts.
- Product listing and management.
- Add, edit, view, and delete products.
- Activate and deactivate products.
- Search products by name or ID.
- Filter products by category and status.
- Sort products.
- Pagination.
- Product form validation.
- Product and stock status indicators.
- Category-wise product management.
- Snackbar notifications.
- Responsive desktop and mobile layouts.
- Redux Toolkit state management.
- Local storage persistence.

## API Integration

Initial product data is fetched from:

https://dummyjson.com/products

Product changes made in the dashboard are stored in browser local storage. They are not saved to the DummyJSON server.

## Installation and Setup

Clone the repository:

git clone https://github.com/sashipriyarangabatla-18/megaviz-product-dashboard.git

Navigate to the project folder:

cd megaviz-product-dashboard

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

## Production Build

```bash
npm run build
```

Preview the production build:

```bash
npm run preview
```

## Project Structure

```text
src/
├── app/
├── components/
├── features/
│   └── products/
├── pages/
├── services/
├── types/
├── App.tsx
└── main.tsx
```

## Deployment

The application can be deployed using Vercel.

## Note

The profile information displayed in Settings is demonstration data.