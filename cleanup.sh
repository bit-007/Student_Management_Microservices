#!/bin/bash

echo "========================================="
echo "Cleaning up Kubernetes resources..."
echo "========================================="

kubectl delete -f k8s/frontend-deployment.yaml
kubectl delete -f k8s/gateway-deployment.yaml
kubectl delete -f k8s/grade-deployment.yaml
kubectl delete -f k8s/enrollment-deployment.yaml
kubectl delete -f k8s/course-deployment.yaml
kubectl delete -f k8s/student-deployment.yaml
kubectl delete -f k8s/eureka-deployment.yaml
kubectl delete -f k8s/mysql-deployment.yaml
kubectl delete -f k8s/prometheus-deployment.yaml
kubectl delete -f k8s/grafana-deployment.yaml

echo ""
echo "All resources deleted!"
echo ""
echo "To stop Minikube:"
echo "  minikube stop"
echo ""
echo "To delete Minikube cluster:"
echo "  minikube delete"
echo ""
