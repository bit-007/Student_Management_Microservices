# Kubernetes Deployment Guide

## Prerequisites
- Minikube installed and running
- Docker installed
- kubectl installed
- Maven installed

## Quick Start

### 1. Copy all files from this directory to your project root

```bash
# Copy k8s manifests to your project
cp *.yaml <your-project-root>/k8s/
cp deploy.sh <your-project-root>/
cp cleanup.sh <your-project-root>/
```

### 2. Make scripts executable

```bash
chmod +x deploy.sh cleanup.sh
```

### 3. Deploy everything

```bash
./deploy.sh
```

This script will:
- Start Minikube if not running
- Build all JAR files
- Build all Docker images
- Deploy to Kubernetes in the correct order
- Set up monitoring with Prometheus and Grafana

### 4. Access your application

After deployment completes, you'll see URLs like:

```
Frontend:        http://192.168.49.2:30000
API Gateway:     http://192.168.49.2:30080
Eureka:          http://192.168.49.2:30761
Prometheus:      http://192.168.49.2:30090
Grafana:         http://192.168.49.2:30300
```

## Manual Deployment Steps

If you prefer to deploy manually:

### 1. Start Minikube
```bash
minikube start --memory=4096 --cpus=2
```

### 2. Configure Docker to use Minikube's daemon
```bash
eval $(minikube docker-env)
```

### 3. Build JARs
```bash
cd student-service && mvn clean package -DskipTests && cd ..
cd course-service && mvn clean package -DskipTests && cd ..
cd enrollment-service && mvn clean package -DskipTests && cd ..
cd grade-service && mvn clean package -DskipTests && cd ..
cd eureka-server && mvn clean package -DskipTests && cd ..
cd api-gateway && mvn clean package -DskipTests && cd ..
```

### 4. Build Docker Images
```bash
docker build -t student-service:latest ./student-service
docker build -t course-service:latest ./course-service
docker build -t enrollment-service:latest ./enrollment-service
docker build -t grade-service:latest ./grade-service
docker build -t eureka-server:latest ./eureka-server
docker build -t api-gateway:latest ./api-gateway
docker build -t frontend:latest ./frontend
```

### 5. Deploy to Kubernetes
```bash
kubectl apply -f k8s/mysql-deployment.yaml
kubectl wait --for=condition=ready pod -l app=mysql --timeout=120s

kubectl apply -f k8s/eureka-deployment.yaml
kubectl wait --for=condition=ready pod -l app=eureka-server --timeout=120s

kubectl apply -f k8s/student-deployment.yaml
kubectl apply -f k8s/course-deployment.yaml
kubectl apply -f k8s/enrollment-deployment.yaml
kubectl apply -f k8s/grade-deployment.yaml
kubectl apply -f k8s/gateway-deployment.yaml
kubectl apply -f k8s/frontend-deployment.yaml
kubectl apply -f k8s/prometheus-deployment.yaml
kubectl apply -f k8s/grafana-deployment.yaml
```

## Monitoring Setup

### Prometheus
- Access at: `http://<minikube-ip>:30090`
- Monitors all microservices
- Collects metrics every 15 seconds

### Grafana
- Access at: `http://<minikube-ip>:30300`
- Default credentials: admin/admin
- Configure Prometheus datasource:
  1. Go to Configuration → Data Sources
  2. Add Prometheus
  3. URL: `http://prometheus-service:9090`
  4. Save & Test

## Useful Commands

### View Resources
```bash
kubectl get pods                    # All pods
kubectl get services                # All services
kubectl get deployments             # All deployments
kubectl get pvc                     # Persistent volume claims
```

### View Logs
```bash
kubectl logs <pod-name>             # View logs
kubectl logs -f <pod-name>          # Follow logs
kubectl logs <pod-name> --previous  # Previous instance logs
```

### Describe Resources
```bash
kubectl describe pod <pod-name>
kubectl describe service <service-name>
```

### Scale Services
```bash
kubectl scale deployment student-service --replicas=3
kubectl scale deployment course-service --replicas=3
```

### Restart Services
```bash
kubectl rollout restart deployment student-service
kubectl rollout restart deployment course-service
```

### Access Services
```bash
minikube service frontend-service   # Opens frontend in browser
minikube service api-gateway-service
minikube service eureka-service
```

### Minikube Dashboard
```bash
minikube dashboard                  # Opens Kubernetes dashboard
```

## Cleanup

### Delete all resources
```bash
./cleanup.sh
```

### Or manually
```bash
kubectl delete -f k8s/
```

### Stop Minikube
```bash
minikube stop
```

### Delete Minikube cluster
```bash
minikube delete
```

## Troubleshooting

### Pods not starting
```bash
kubectl describe pod <pod-name>
kubectl logs <pod-name>
```

### Service not accessible
```bash
kubectl get svc
minikube service list
```

### MySQL connection issues
```bash
kubectl exec -it <mysql-pod> -- mysql -uroot -proot
```

### Check service discovery
```bash
# Access Eureka dashboard
minikube service eureka-service
```

### Image pull issues
Make sure you're using Minikube's Docker daemon:
```bash
eval $(minikube docker-env)
```

## Architecture

```
                     ┌─────────────┐
                     │   Frontend  │
                     │  (Port 80)  │
                     └──────┬──────┘
                            │
                     ┌──────▼──────┐
                     │ API Gateway │
                     │ (Port 8080) │
                     └──────┬──────┘
                            │
           ┌────────────────┼────────────────┐
           │                │                │
    ┌──────▼──────┐  ┌─────▼──────┐  ┌─────▼──────┐
    │   Student   │  │   Course   │  │ Enrollment │
    │  Service    │  │  Service   │  │  Service   │
    │ (Port 8081) │  │(Port 8082) │  │(Port 8083) │
    └──────┬──────┘  └─────┬──────┘  └─────┬──────┘
           │                │                │
           └────────────────┼────────────────┘
                            │
                     ┌──────▼──────┐
                     │    MySQL    │
                     │ (Port 3306) │
                     └─────────────┘
```

## Service URLs

| Service | Internal | External (NodePort) |
|---------|----------|---------------------|
| Frontend | frontend-service:80 | `<minikube-ip>:30000` |
| API Gateway | api-gateway-service:8080 | `<minikube-ip>:30080` |
| Eureka | eureka-service:8761 | `<minikube-ip>:30761` |
| Student Service | student-service:8081 | - |
| Course Service | course-service:8082 | - |
| Enrollment Service | enrollment-service:8083 | - |
| Grade Service | grade-service:8084 | - |
| MySQL | mysql-service:3306 | - |
| Prometheus | prometheus-service:9090 | `<minikube-ip>:30090` |
| Grafana | grafana-service:3000 | `<minikube-ip>:30300` |

## Notes

- Services scale horizontally (2 replicas each)
- MySQL uses persistent storage
- All services register with Eureka
- Prometheus scrapes metrics from all services
- Images use `imagePullPolicy: Never` (built locally in Minikube)
