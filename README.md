# Node.js CI/CD Pipeline Using GitHub Actions and Docker

## Project Overview

This project demonstrates an automated CI/CD pipeline using GitHub Actions. Whenever code is pushed to the `main` branch, GitHub Actions automatically installs dependencies, runs tests, builds a Docker image, and pushes the image to Docker Hub.

## Technologies Used

- Node.js
- Git and GitHub
- GitHub Actions
- Docker
- Docker Hub
- Ubuntu Linux

## CI/CD Workflow

1. Developer pushes code to GitHub.
2. GitHub Actions automatically triggers.
3. Node.js dependencies are installed.
4. Application tests are executed.
5. Docker image is built.
6. GitHub Actions logs in to Docker Hub.
7. Docker image is pushed to Docker Hub.

## Docker Hub Image

**Repository:** `sxbxrxj/nodejs-demo-app`

**Image:** `sxbxrxj/nodejs-demo-app:latest`

Pull the image:

```bash
docker pull sxbxrxj/nodejs-demo-app:latest
```

Run the container:

```bash
docker run -d -p 3001:1605 --name ci-cd-test sxbxrxj/nodejs-demo-app:latest
```

## Application Testing

Open the following URL in your browser:

`http://localhost:3001`

Expected output:

`Hello! My DevOps CI/CD Pipeline is Working!`

## GitHub Actions Workflow

Workflow file location:

`.github/workflows/main.yml`

The pipeline is triggered whenever code is pushed to the `main` branch.

## Screenshots

Add screenshots of:

1. GitHub Actions successful workflow.
2. Docker Hub repository with the latest image tag.
3. Successful Docker image pull.
4. Running Docker container.
5. Application running in the browser.

## Project Outcome

Successfully implemented an automated CI/CD pipeline using GitHub Actions and Docker. The application is tested, containerized, and automatically published to Docker Hub whenever code is pushed to the main branch.

## Author

**Sibiraj S**

GitHub: https://github.com/sibi1610
