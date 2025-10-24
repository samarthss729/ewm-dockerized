# E-Waste Management System

A full-stack e-waste management web application built with React frontend and Node.js backend, containerized with Docker.

## 🏗️ Architecture

- **Frontend**: React.js (Port 3000)
- **Backend**: Node.js/Express.js (Port 9000)
- **Database**: MySQL 8.0 (Port 3307)
- **Containerization**: Docker & Docker Compose

## 🚀 Quick Start

### Using Docker Compose (Recommended)

```bash
# Clone the repository
git clone https://github.com/samarthss729/ewm-dockerized.git
cd ewm-dockerized

# Start all services
docker-compose up -d

# View logs
docker-compose logs -f
```

### Access the Application

- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:9000
- **Database**: localhost:3307

## 🐳 Docker Images

- **Backend**: `samarth00729/ewm-backend:latest`
- **Frontend**: `samarth00729/ewm-frontend:latest`

## 🔧 Development

### Prerequisites

- Node.js 18+
- Docker & Docker Compose
- MySQL 8.0+

### Local Development

```bash
# Backend
cd .
npm install
npm start

# Frontend
cd ewm_fe
npm install
npm start
```

## 📦 CI/CD Pipeline

This project uses GitHub Actions for automated CI/CD:

- **Trigger**: Push to main/master branch
- **Actions**: 
  - Build Docker images
  - Push to Docker Hub
  - Cache layers for faster builds

## 🗄️ Database Configuration

- **Host**: localhost
- **Port**: 3307 (Docker) / 3306 (Local)
- **Database**: ewm
- **Username**: root
- **Password**: Vbh*132651

## 📁 Project Structure

```
ewm-dockerized/
├── .github/workflows/     # GitHub Actions
├── ewm_fe/               # React Frontend
├── routes/               # Backend API Routes
├── views/                # Backend Views
├── Dockerfile            # Backend Dockerfile
├── docker-compose.yml    # Docker Compose
└── README.md
```

## 🔐 Environment Variables

```bash
# Database
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=Vbh*132651
DB_NAME=ewm

# API
REACT_APP_API_URL=http://localhost:9000
```

## 📝 API Endpoints

- `GET /` - Home
- `POST /register` - User Registration
- `POST /login` - User Login
- `GET /ewaste` - E-waste Data
- `POST /bookingTracking` - Booking Tracking
- `GET /admin` - Admin Panel

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Create a Pull Request

## 📄 License

This project is licensed under the MIT License.
