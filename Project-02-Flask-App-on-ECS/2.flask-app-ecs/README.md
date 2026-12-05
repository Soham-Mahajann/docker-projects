# Project 02 – Flask Application with Docker

## Project Overview

This project focuses on containerizing a Python Flask web application using Docker.

The main objective was to understand how to write Dockerfiles independently, build Docker images, run containers, and explore multi-stage Docker builds.

## Tech Stack

- Python 3.13
- Flask
- Gunicorn
- Docker
- Docker Multi-stage Builds
- Distroless Runtime Image

## Project Structure

```text
2.flask-app-ecs/
├── Dockerfile
├── Dockerfile.multistage
├── app.py
├── run.py
├── requirements.txt
├── templates/
│   └── index.html
└── screenshots/
```

## Docker Implementation

### 1. Standard Dockerfile

Created a Dockerfile using `python:3.13-alpine`.

Key concepts learned:

- Selecting a base image
- Setting the working directory
- Copying dependency files
- Installing Python dependencies
- Copying application source code
- Exposing the application port
- Running Flask through Gunicorn

### 2. Multi-stage Dockerfile

Created a multi-stage Dockerfile with separate build and runtime stages.

**Build Stage**
- Installs Python dependencies.
- Copies application files.
- Stores dependencies in `/app/deps`.

**Runtime Stage**
- Uses a Distroless Python image.
- Copies application files and dependencies from the builder stage.
- Configures `PYTHONPATH`.
- Starts Gunicorn.

## Docker Commands Practiced

### Build Image

```bash
docker build -t flask-app .
```

### Run Container

```bash
docker run -d -p 80:80 --name flask-container flask-app
```

### Check Running Containers

```bash
docker ps
```

### View Container Logs

```bash
docker logs flask-container
```

### Stop Container

```bash
docker stop flask-container
```

### Remove Container

```bash
docker rm flask-container
```

### Remove Image

```bash
docker rmi flask-app
```

## Application Endpoints

| Endpoint | Description |
|---|---|
| `/` | Flask application home page |
| `/health` | Health check endpoint |

## Screenshots

## Screenshots

### Flask Application Running in Docker

![Flask Application Output](screenshots/flask-app-output.png)

## What I Learned

- Writing Dockerfiles from scratch.
- Understanding Docker build context.
- Managing dependencies using requirements.txt.
- Running Flask applications using Gunicorn.
- Understanding multi-stage Docker builds.
- Exploring Distroless container images.
- Building, running, inspecting and removing Docker containers.

The Dockerfiles and this documentation were created and maintained as part of my personal Docker learning journey.
