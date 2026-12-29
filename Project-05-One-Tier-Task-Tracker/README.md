# Project 05 — DevOps TaskBoard | One-Tier Architecture

A task management web application built using **Python, Flask, SQLite, HTML, CSS, and Docker**.

DevOps TaskBoard allows users to create tasks, mark them as completed, and delete them through a web-based dashboard.

The application follows a **one-tier architecture**, where the frontend, backend, and database run together inside a single Docker container.

## Application Preview

![DevOps TaskBoard Screenshot](screenshots/taskboard.png)

![DevOps TaskBoard Screenshot 2](screenshots/taskboard-2.png)

## Architecture

The application uses a single-container architecture.

```text
              User / Browser
                    |
                    v
             AWS EC2 Instance
                    |
                    v
             Docker Container
             (Port 5000)
                    |
          +---------+---------+
          |         |         |
          v         v         v
       Frontend  Backend   Database
        HTML      Flask     SQLite
        CSS
                    |
                    v
             tasks.db (EC2 Host)
              Bind Mounted
```

The SQLite database is stored on the EC2 host and mounted into the container using a Docker bind mount. This allows task data to persist even if the container is removed or recreated.

## Features

- Add new tasks through the dashboard.
- Mark tasks as completed.
- Delete existing tasks.
- View total, pending, and completed task counts.
- Store task data using SQLite.
- Persist database data using Docker bind mounts.
- Responsive dashboard interface.

## Tech Stack

| Technology | Purpose |
|---|---|
| Python 3.11 | Application programming language |
| Flask | Backend web framework |
| SQLite | Database |
| HTML5 | Frontend structure |
| CSS3 | Dashboard styling |
| Docker | Containerization |
| AWS EC2 | Application hosting |

## Project Structure

```text
Project-05-One-Tier-Task-Tracker/
│
├── app.py
├── requirements.txt
├── Dockerfile
├── README.md
├── tasks.db
│
├── templates/
│   └── index.html
│
├── static/
│   └── style.css
│
└── screenshots/
    ├── taskboard.png
    └── taskboard-2.png
```

## Run the Application

### 1. Clone the Repository

```bash
git clone <YOUR_REPOSITORY_URL>
cd Project-05-One-Tier-Task-Tracker
```

### 2. Build the Docker Image

```bash
docker build -t one-tier-task-tracker:v2 .
```

### 3. Run the Container

```bash
docker run -d \
  -p 5000:5000 \
  -v "$PWD/tasks.db:/app/tasks.db" \
  --name task-tracker \
  one-tier-task-tracker:v2
```

### 4. Access the Application

Open the following URL in your browser:

```text
http://<EC2-PUBLIC-IP>:5000
```

Ensure that TCP port `5000` is allowed in the EC2 Security Group.

## Database Persistence

The application uses a Docker bind mount:

```bash
-v "$PWD/tasks.db:/app/tasks.db"
```

This maps the database file from the EC2 host into the Docker container.

**Why is this important?**

- Task data is stored outside the container.
- Removing the container does not remove the host database.
- A newly created container can reuse the existing database file.

## Useful Docker Commands

Check running containers:

```bash
docker ps
```

View application logs:

```bash
docker logs task-tracker
```

Stop the container:

```bash
docker stop task-tracker
```

Remove the container:

```bash
docker rm task-tracker
```

Remove the Docker image:

```bash
docker rmi one-tier-task-tracker:v2
```

## Learning Outcomes

Through this project, I explored:

- Understanding one-tier architecture.
- Building a Flask web application.
- Writing a Dockerfile and building a custom image.
- Running and managing Docker containers.
- Mapping container ports to host ports.
- Persisting application data using bind mounts.
- Deploying a containerized application on AWS EC2.

## Architecture Note

This project intentionally keeps the frontend, backend, and database together in one container to demonstrate one-tier architecture.

Future projects will explore separating these components into multiple containers to understand two-tier and three-tier architectures.

---

**Project:** 05 — One-Tier Task Tracker

**Built with:** Python, Flask, SQLite, Docker & AWS EC2
