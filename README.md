# AWS DevOps Project – Flask, Express, Docker, ECR & ECS

## Project Overview

This repository contains three AWS deployment implementations demonstrating application hosting, backend integration, containerization, and cloud deployment using AWS services.

## Technologies Used

- AWS EC2
- Amazon Linux 2023
- Python Flask
- Node.js and Express.js
- Nginx
- Gunicorn
- Docker
- Amazon ECR
- Amazon ECS with AWS Fargate
- Git and GitHub

## Task 1 – Flask and Express on a Single EC2

**Architecture:**

Client → Nginx (Port 80) → Express (Port 3000) → Flask (Port 5000)

**Implementation:**
- Hosted Flask and Express applications on one EC2 instance.
- Configured Nginx as a reverse proxy.
- Used Express to communicate with the Flask backend.
- Configured application services to run using systemd.

**Application files:**
- `task-1-single-ec2/backend/`
- `task-1-single-ec2/frontend/`

## Task 2 – Flask and Express on Separate EC2 Instances

**Architecture:**

Client → Nginx → Express EC2 → Flask EC2

**Implementation:**
- Deployed Flask backend on a separate EC2 instance.
- Deployed Express frontend on another EC2 instance.
- Connected both instances using private IP communication.
- Configured Gunicorn to run Flask.
- Configured systemd services for application persistence.

**Application files:**
- `task-2-separate-ec2/backend/`
- `task-2-separate-ec2/frontend/`

## Task 3 – Docker, ECR and ECS Fargate Deployment

**Architecture:**

Client → ECS Fargate → Express Container → Flask Container

**Implementation:**
- Created separate Docker images for Flask and Express.
- Built and tested containers locally.
- Created Amazon ECR repositories.
- Pushed Docker images to ECR.
- Created an ECS Fargate cluster and task definition.
- Deployed both containers in one ECS task.
- Configured Express to communicate with Flask through localhost.
- Verified the application using the ECS task public IP.

**Application files:**
- `backend/`
- `frontend/`

## Repository Structure

```text
AWS_MADAN/
├── backend/                  # Task 3 Flask Docker application
├── frontend/                 # Task 3 Express Docker application
├── task-1-single-ec2/
│   ├── backend/
│   └── frontend/
├── task-2-separate-ec2/
│   ├── backend/
│   └── frontend/
├── .gitignore
└── README.md
```

## Verification

The following application routes were tested during deployment:

- `/` – Application health/message response.
- `/api/hello` – Express-to-Flask backend communication.

Task 3 was verified through the public IP of the ECS Fargate task on port 3000.

## Important Security Notes

- Do not commit AWS access keys, private SSH keys, passwords, or environment secrets.
- Use IAM roles for AWS service access.
- Restrict security group inbound rules to trusted sources in production.
- Use HTTPS and an Application Load Balancer for production deployments.

## Author

Madhan Mohan Reddy

GitHub: https://github.com/madanmohan258
