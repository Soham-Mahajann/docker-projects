# Project 04 – Devboard UI | Docker & Multistage Builds

## Overview

This project focuses on containerizing a React-based Devboard UI application using Docker.

The objective is to understand Docker image creation, containerization, and image optimization using multistage builds.

Two Docker implementations are created and compared:

- **Single-stage Docker build**
- **Multistage Docker build**

The project demonstrates how multistage builds can significantly reduce Docker image size by separating the application build environment from the runtime environment.

## Application Preview

![Devboard UI](devboard-output.png)

## Tech Stack

- React 18
- Vite
- JavaScript
- Tailwind CSS
- Docker

## Project Structure

```text
Project-04-Devboard-UI/
│
├── public/
├── src/
├── Dockerfile
├── Dockerfile.multistage
├── .dockerignore
├── package.json
├── package-lock.json
├── vite.config.js
└── README.md
```

## Docker Implementation

### 1. Single-Stage Build

The application is containerized using a single Docker build stage.

**Build image:**

```bash
docker build -t devboard:latest .
```

**Run container:**

```bash
docker run -d -p 5173:5173 --name devboard devboard:latest
```

### 2. Multistage Build

A separate multistage Dockerfile is implemented to optimize the image size by separating the build environment from the final runtime image.

**Build image:**

```bash
docker build -f Dockerfile.multistage -t devboard_multistage:latest .
```

**Run container:**

```bash
docker run -d -p 5173:5173 --name devboard-multistage devboard_multistage:latest
```

## Image Size Comparison

| Metric | Single-Stage | Multistage |
|---|---:|---:|
| Docker Image | devboard:latest | devboard_multistage:latest |
| Image Size | 755 MB | 103 MB |
| Disk Usage | 166 MB | 28.9 MB |

### Optimization Results

- Original image size: 755 MB
- Optimized image size: 103 MB
- Size reduction: **86.36%**

The multistage implementation significantly reduces the final Docker image size.

## Key Learnings

- Containerizing a React application using Docker.
- Understanding Docker build stages.
- Implementing multistage Docker builds.
- Separating build-time and runtime dependencies.
- Optimizing Docker image size.
- Running and managing Docker containers.

---

**Project:** 04 – Devboard UI  
**Focus:** Docker | Multistage Builds | Image Optimization
