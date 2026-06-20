# Inventory & Order Management System

A production-ready full-stack Inventory & Order Management System built using:

- React
- FastAPI
- PostgreSQL
- Docker
- Docker Compose

---

## Features

### Product Management

- Add Product
- Update Product
- Delete Product
- Search Products

### Customer Management

- Add Customer
- Delete Customer
- Search Customers

### Order Management

- Create Orders
- Inventory Validation
- Automatic Stock Reduction
- Automatic Total Calculation

### Dashboard

- Total Products
- Total Customers
- Total Orders
- Low Stock Products

---

## Tech Stack

### Frontend

- React
- Bootstrap
- Axios

### Backend

- FastAPI
- SQLAlchemy

### Database

- PostgreSQL

### Containerization

- Docker
- Docker Compose

---

## Run Locally

### Backend

```bash
uvicorn app.main:app --reload
```

### Frontend

```bash
npm run dev
```

---

## Docker

```bash
docker compose up --build
```

---

## API Documentation

Swagger:

```
http://localhost:8000/docs
```

---

## Project Structure

```text
backend/
frontend/
docker-compose.yml
```
