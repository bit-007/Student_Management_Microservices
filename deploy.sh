#!/bin/bash

echo "========================================="
echo "Student Management System - K8s Deployment"
echo "========================================="

# Check if minikube is running
if ! minikube status | grep -q "Running"; then
    echo "Starting Minikube..."
    minikube start --memory=4096 --cpus=2
fi

# Use minikube's Docker daemon
echo "Configuring Docker environment..."
eval $(minikube docker-env)

# Build all services
echo ""
echo "Building JAR files..."
cd student-service && mvn clean package -DskipTests && cd ..
cd course-service && mvn clean package -DskipTests && cd ..
cd enrollment-service && mvn clean package -DskipTests && cd ..
cd grade-service && mvn clean package -DskipTests && cd ..
cd eureka-server && mvn clean package -DskipTests && cd ..
cd api-gateway && mvn clean package -DskipTests && cd ..

# Build Docker images
echo ""
echo "Building Docker images..."
docker build -t student-service:latest ./student-service
docker build -t course-service:latest ./course-service
docker build -t enrollment-service:latest ./enrollment-service
docker build -t grade-service:latest ./grade-service
docker build -t eureka-service:latest ./eureka-server
docker build -t api-gateway:latest ./api-gateway
docker build -t frontend:latest ./frontend

# Deploy to Kubernetes
echo ""
echo "Deploying to Kubernetes..."

# Create k8s directory if not exists
mkdir -p k8s

# Deploy in order
kubectl apply -f k8s/mysql-deployment.yaml
echo "Waiting for MySQL to be ready..."
kubectl wait --for=condition=ready pod -l app=mysql --timeout=120s

kubectl apply -f k8s/eureka-deployment.yaml
echo "Waiting for Eureka to be ready..."
kubectl wait --for=condition=ready pod -l app=eureka-server --timeout=120s

kubectl apply -f k8s/student-deployment.yaml
kubectl apply -f k8s/course-deployment.yaml
kubectl apply -f k8s/enrollment-deployment.yaml
kubectl apply -f k8s/grade-deployment.yaml
kubectl apply -f k8s/gateway-deployment.yaml
kubectl apply -f k8s/frontend-deployment.yaml

# Deploy monitoring
kubectl apply -f k8s/prometheus-deployment.yaml
kubectl apply -f k8s/grafana-deployment.yaml

echo ""
echo "========================================="
echo "Deployment Complete!"
echo "========================================="
echo ""
echo "Waiting for all pods to be ready..."
kubectl wait --for=condition=ready pod --all --timeout=300s

echo ""
echo "Access URLs:"
echo "----------------------------------------"
MINIKUBE_IP=$(minikube ip)
echo "Frontend:        http://$MINIKUBE_IP:30000"
echo "API Gateway:     http://$MINIKUBE_IP:30080"
echo "Eureka:          http://$MINIKUBE_IP:30761"
echo "Prometheus:      http://$MINIKUBE_IP:30090"
echo "Grafana:         http://$MINIKUBE_IP:30300 (admin/admin)"
echo "----------------------------------------"
echo ""
echo "Useful commands:"
echo "  kubectl get pods              # View all pods"
echo "  kubectl get services          # View all services"
echo "  kubectl logs <pod-name>       # View logs"
echo "  minikube dashboard            # Open K8s dashboard"
echo "  kubectl delete -f k8s/        # Delete all resources"
echo ""
