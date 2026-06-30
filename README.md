# DevOps Zero to Hero

An end-to-end DevOps learning project that walks through building, containerizing,
deploying, automating, and monitoring a full-stack application. Each folder represents
one layer of a modern DevOps workflow — from application code all the way to
infrastructure provisioning and observability.

---

## 📁 Project Structure

| Folder | Purpose |
|--------|---------|
| **`frontend/`** | The client-side application (UI). Holds the web app source code, assets, and its build configuration. This is what users interact with in the browser. |
| **`backend/`** | The server-side application (API). Contains business logic, REST/GraphQL endpoints, database access, and authentication. Serves data to the frontend. |
| **`docker/`** | Dockerfiles and `docker-compose` definitions used to containerize the frontend, backend, and supporting services so they run consistently across environments. |
| **`kubernetes/`** | Kubernetes manifests (Deployments, Services, Ingress, ConfigMaps, Secrets, HPA). Defines how the containers are orchestrated, scaled, and exposed in a cluster. |
| **`terraform/`** | Infrastructure as Code (IaC). Provisions cloud resources — networking, compute, the Kubernetes cluster, databases, and IAM — in a repeatable, version-controlled way. |
| **`jenkins/`** | Jenkins pipeline definitions (`Jenkinsfile`) for CI/CD: building images, running tests, security scanning, and deploying to the cluster. |
| **`github-actions/`** | GitHub Actions workflows (`.yml`) — an alternative/complementary CI/CD path triggered on push and pull requests for linting, testing, and automated deployments. |
| **`monitoring/`** | Observability stack configuration — Prometheus scrape configs, alerting rules, and Grafana dashboards to track metrics, health, and performance. |

---

## 🏗️ High-Level Architecture

```
                            ┌──────────────────────────┐
                            │        Developers         │
                            │   push code to Git repo   │
                            └─────────────┬────────────┘
                                          │
                         ┌────────────────┴─────────────────┐
                         │            CI / CD                │
                         │  Jenkins  │  GitHub Actions       │
                         │  (build → test → scan → deploy)   │
                         └────────────────┬─────────────────┘
                                          │ build & push images
                                          ▼
                              ┌───────────────────────┐
                              │   Container Registry   │
                              │   (Docker images)      │
                              └───────────┬───────────┘
                                          │ pull images
                                          ▼
   ┌──────────────────────────────────────────────────────────────────────┐
   │                      Kubernetes Cluster (orchestration)                │
   │                                                                        │
   │   ┌───────────────┐        ┌───────────────┐       ┌──────────────┐   │
   │   │   Frontend    │  ───▶  │    Backend    │ ───▶  │   Database   │   │
   │   │   (UI Pods)   │        │  (API Pods)   │       │  (stateful)  │   │
   │   └───────┬───────┘        └───────┬───────┘       └──────────────┘   │
   │           │  Ingress / Service             │                          │
   └───────────┼────────────────────────────────┼──────────────────────────┘
               │                                 │
               ▼                                 ▼
        ┌─────────────┐                  ┌──────────────────┐
        │   End Users │                  │   Monitoring     │
        │  (browser)  │                  │ Prometheus +     │
        └─────────────┘                  │ Grafana          │
                                         │ (metrics/alerts) │
                                         └──────────────────┘

        ┌────────────────────────────────────────────────────────────┐
        │   Terraform (Infrastructure as Code)                         │
        │   Provisions: VPC/Network · K8s Cluster · Nodes · DB · IAM   │
        └────────────────────────────────────────────────────────────┘
```

### Flow Summary

1. **Develop** — Code for the `frontend` and `backend` lives in their respective folders.
2. **Containerize** — `docker/` packages each service into portable images.
3. **Automate (CI/CD)** — `jenkins/` and `github-actions/` build, test, scan, and deploy on every change.
4. **Provision** — `terraform/` stands up the underlying cloud infrastructure and Kubernetes cluster.
5. **Orchestrate** — `kubernetes/` deploys and scales the containers, and routes traffic to users.
6. **Observe** — `monitoring/` collects metrics and surfaces dashboards and alerts.

---

## 🚀 Getting Started

This repository currently contains the initial scaffolding. Suggested next steps:

1. Add the application code under `frontend/` and `backend/`.
2. Write Dockerfiles in `docker/` and verify local builds with `docker-compose`.
3. Define Kubernetes manifests in `kubernetes/`.
4. Author infrastructure modules in `terraform/`.
5. Set up CI/CD pipelines in `jenkins/` and/or `github-actions/`.
6. Configure Prometheus and Grafana in `monitoring/`.

---

## 🧰 Tech Stack

`Docker` · `Kubernetes` · `Terraform` · `Jenkins` · `GitHub Actions` · `Prometheus` · `Grafana`
