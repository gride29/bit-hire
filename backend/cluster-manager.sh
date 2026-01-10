#!/bin/bash

CLUSTER_NAME="bit-hire-cluster"
NODE_POOL="default-pool"
ZONE="europe-central2"

GREEN='\033[0;32m'
YELLOW='\033[1;33m'
RED='\033[0;31m'
NC='\033[0m'

run_command() {
    echo -e "${YELLOW}Executing: $1${NC}"
    eval "$1"
    local exit_code=$?
    if [ $exit_code -eq 0 ]; then
        echo -e "${GREEN}✓ Command completed successfully${NC}\n"
    else
        echo -e "${RED}✗ Command failed with exit code $exit_code${NC}\n"
        read -p "Continue anyway? (y/n): " choice
        if [ "$choice" != "y" ]; then
            echo "Aborting..."
            exit 1
        fi
    fi
}

start_cluster() {
    echo -e "\n${GREEN}=== Starting Cluster ===${NC}\n"
    
    echo "Step 1/3: Creating cluster..."
    run_command "gcloud container clusters create $CLUSTER_NAME \
        --region $ZONE \
        --num-nodes 1 \
        --machine-type e2-medium"
    
    echo "Step 2/3: Resizing to 1 node..."
    run_command "gcloud container clusters resize $CLUSTER_NAME \
        --num-nodes 1 \
        --node-pool $NODE_POOL \
        --zone $ZONE \
        --quiet"
    
    echo "Step 3/3: Enabling autoscaling (min 3, max 10 nodes)..."
    run_command "gcloud container clusters update $CLUSTER_NAME \
        --enable-autoscaling \
        --min-nodes 3 \
        --max-nodes 10 \
        --node-pool $NODE_POOL \
        --zone $ZONE"
    
    echo -e "${GREEN}=== Cluster started successfully ===${NC}"
}

stop_cluster() {
    echo -e "\n${RED}=== Stopping Cluster ===${NC}\n"
    
    echo "Step 1/3: Disabling autoscaling..."
    run_command "gcloud container clusters update $CLUSTER_NAME \
        --no-enable-autoscaling \
        --node-pool $NODE_POOL \
        --zone $ZONE"
    
    echo "Step 2/3: Scaling down to 0 nodes..."
    run_command "gcloud container clusters resize $CLUSTER_NAME \
        --num-nodes 0 \
        --node-pool $NODE_POOL \
        --zone $ZONE \
        --quiet"
    
    echo "Step 3/3: Deleting cluster..."
    run_command "gcloud container clusters delete $CLUSTER_NAME \
        --zone $ZONE \
        --quiet"
    
    echo -e "${GREEN}=== Cluster stopped successfully ===${NC}"
}

echo "========================================"
echo "    Bit-Hire Cluster Manager"
echo "========================================"
echo ""
echo "Select an action:"
echo "  1) Start cluster"
echo "  2) Stop cluster"
echo "  3) Exit"
echo ""

read -p "Enter your choice [1-3]: " action

case $action in
    1)
        read -p "Are you sure you want to START the cluster? (y/n): " confirm
        if [ "$confirm" = "y" ]; then
            start_cluster
        else
            echo "Cancelled."
        fi
        ;;
    2)
        read -p "Are you sure you want to STOP the cluster? (y/n): " confirm
        if [ "$confirm" = "y" ]; then
            stop_cluster
        else
            echo "Cancelled."
        fi
        ;;
    3)
        echo "Exiting..."
        exit 0
        ;;
    *)
        echo "Invalid option. Exiting..."
        exit 1
        ;;
esac
