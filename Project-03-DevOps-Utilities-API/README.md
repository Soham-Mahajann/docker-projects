# DevOps Utilities API

A containerized REST API built using **Python, FastAPI, and Docker** to provide internal DevOps utilities for system monitoring, AWS resource information, and log analysis.

This project focuses on learning Docker fundamentals, multi-stage builds, containerization, and deploying a Python API in a cloud environment.

## Features

- **System Metrics:** Retrieve system-level metrics through an API endpoint.
- **Log Analysis:** Analyze application log files and return log-level counts.
- **AWS S3:** Retrieve S3 bucket information using AWS utilities.
- **Health Check:** Check whether the API is running.
- **Interactive API Documentation:** Explore and test endpoints using Swagger UI and ReDoc.
- **Docker Support:** Build and run the application using Docker.
- **Multi-Stage Builds:** Experiment with optimized Docker image builds.

## Tech Stack

- Python
- FastAPI
- Uvicorn
- Boto3 / Botocore
- Docker
- AWS

## Project Structure

```text
3.devops-utilities-api/
│
├── app/
│   └── api.py
│
├── routers/
│   ├── aws.py
│   ├── logs.py
│   └── metrics.py
│
├── services/
│   ├── aws_service.py
│   ├── logs_service.py
│   └── metrics_service.py
│
├── Dockerfile
├── Dockerfile.multistage
├── Dockerfile.multistage2
├── main.py
├── requirements.txt
├── app.log
└── README.md
```

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/` | Welcome message |
| GET | `/health` | API health check |
| GET | `/metrics` | Retrieve system metrics |
| GET | `/logs` | Analyze application logs |
| GET | `/aws/s3` | Retrieve AWS S3 bucket information |
| GET | `/aws/ec2` | EC2 utilities (in progress) |

### Interactive API Documentation

Once the application is running, access:

- Swagger UI: `http://localhost:8000/docs`
- ReDoc: `http://localhost:8000/redoc`

## Running Locally

Clone the repository:

```bash
git clone <YOUR-GITHUB-REPOSITORY-URL>
cd 3.devops-utilities-api
```

Install dependencies:

```bash
pip install -r requirements.txt
```

Start the application:

```bash
uvicorn app.api:app --host 0.0.0.0 --port 8000
```

## Docker Implementation

### 1. Build Docker Image

```bash
docker build -t devops-utilities-api:latest .
```

### 2. Run Docker Container

```bash
docker run -d \
  --name devops-utilities-api \
  -p 8000:8000 \
  devops-utilities-api:latest
```

### 3. Verify Container

```bash
docker ps
```

Check application logs:

```bash
docker logs devops-utilities-api
```

Test the health endpoint:

```bash
curl http://localhost:8000/health
```

## Multi-Stage Docker Build

This project includes separate Dockerfiles to experiment with multi-stage Docker builds.

Build using the multi-stage Dockerfile:

```bash
docker build -f Dockerfile.multistage -t devops-utilities-multistage:latest .
```

Run the container:

```bash
docker run -d \
  --name devops-utilities-multistage \
  -p 8000:8000 \
  devops-utilities-multistage:latest
```

Compare image sizes:

```bash
docker images
```

Inspect image size in bytes:

```bash
docker image inspect devops-utilities-api:latest --format='{{.Size}}'
```

```bash
docker image inspect devops-utilities-multistage:latest --format='{{.Size}}'
```

## Useful Docker Commands

```bash
# List running containers
docker ps

# List all containers
docker ps -a

# View container logs
docker logs <container-name>

# Stop a container
docker stop <container-name>

# Remove a container
docker rm <container-name>

# List Docker images
docker images

# Remove an image
docker rmi <image-name>
```

## What I Learned

- Understanding Dockerfiles and Docker build processes.
- Using Docker images and containers.
- Working with Docker layer caching.
- Containerizing a Python FastAPI application.
- Understanding multi-stage Docker builds.
- Separating application routing and business logic using routers and services.
- Running and testing containerized applications on AWS EC2.

## Project Status

This project is part of my hands-on DevOps learning journey. Additional AWS utilities and container optimization experiments are ongoing.

---

**Built as part of my Docker and DevOps hands-on practice.**
