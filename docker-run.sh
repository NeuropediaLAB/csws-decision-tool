#!/bin/bash

# CSWS Decision Support Tool - Docker Management Script
# Usage: ./docker-run.sh [command] [options]

set -e

PROJECT_NAME="csws-decision-tool"
COMPOSE_FILE="${1:-docker-compose.yml}"
DOCKER_CMD="docker compose -f $COMPOSE_FILE"

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

print_header() {
    echo -e "${BLUE}════════════════════════════════════════${NC}"
    echo -e "${BLUE}$1${NC}"
    echo -e "${BLUE}════════════════════════════════════════${NC}"
}

print_success() {
    echo -e "${GREEN}✓ $1${NC}"
}

print_error() {
    echo -e "${RED}✗ $1${NC}"
}

print_warning() {
    echo -e "${YELLOW}⚠ $1${NC}"
}

print_info() {
    echo -e "${BLUE}ℹ $1${NC}"
}

show_help() {
    cat << EOF
${BLUE}CSWS Decision Support Tool - Docker Management${NC}

Usage: ./docker-run.sh [command] [options]

Commands:
  up              Start all services
  down            Stop all services
  build           Build Docker images
  rebuild         Rebuild without cache
  logs            Show logs from all services
  logs-backend    Show backend logs
  logs-frontend   Show frontend logs
  ps              Show running containers
  shell-backend   Open shell in backend container
  shell-frontend  Open shell in frontend container
  restart         Restart all services
  clean           Remove containers (keep volumes)
  clean-all       Remove everything including volumes
  health          Check service health
  test            Run API tests
  version         Show version info

Options:
  prod            Use production compose file
  dev             Use development compose file (default)

Examples:
  ./docker-run.sh up
  ./docker-run.sh logs prod
  ./docker-run.sh shell-backend
  ./docker-run.sh test

EOF
}

# Check if docker is installed
check_docker() {
    if ! command -v docker &> /dev/null; then
        print_error "Docker is not installed"
        exit 1
    fi
    print_success "Docker detected: $(docker --version)"
}

# Start services
start_services() {
    print_header "Starting CSWS Services (${COMPOSE_FILE})"
    $DOCKER_CMD up -d
    sleep 5
    print_success "Services started!"
    print_info "Frontend: http://localhost:8888"
    print_info "Backend:  http://localhost:5000"
    show_status
}

# Stop services
stop_services() {
    print_header "Stopping CSWS Services"
    $DOCKER_CMD stop
    print_success "Services stopped"
}

# Build images
build_images() {
    print_header "Building Docker Images (${COMPOSE_FILE})"
    $DOCKER_CMD build
    print_success "Build completed"
}

# Rebuild without cache
rebuild_images() {
    print_header "Rebuilding Docker Images (${COMPOSE_FILE})"
    $DOCKER_CMD build --no-cache
    print_success "Rebuild completed"
}

# Show logs
show_logs() {
    print_header "Logs (${COMPOSE_FILE})"
    $DOCKER_CMD logs -f --tail=100
}

# Show specific service logs
show_service_logs() {
    local service=$1
    print_header "Logs for $service"
    $DOCKER_CMD logs -f --tail=100 $service
}

# Show status
show_status() {
    print_header "Container Status"
    $DOCKER_CMD ps
}

# Open shell
open_shell() {
    local service=$1
    print_info "Opening shell in $service container..."
    $DOCKER_CMD exec $service /bin/sh
}

# Restart services
restart_services() {
    print_header "Restarting Services"
    $DOCKER_CMD restart
    print_success "Services restarted"
    show_status
}

# Clean containers
clean_containers() {
    print_header "Cleaning Containers"
    print_warning "This will remove containers but keep volumes"
    $DOCKER_CMD down
    print_success "Containers removed"
}

# Clean everything
clean_all() {
    print_header "Cleaning Everything"
    print_warning "This will remove containers, volumes, and networks"
    read -p "Are you sure? (y/N) " -n 1 -r
    echo
    if [[ $REPLY =~ ^[Yy]$ ]]; then
        $DOCKER_CMD down -v
        print_success "Everything removed"
    else
        print_error "Cancelled"
    fi
}

# Health check
health_check() {
    print_header "Health Check"
    
    echo -n "Backend API: "
    if curl -s http://localhost:5000/api/health > /dev/null; then
        print_success "✓"
    else
        print_error "✗"
    fi
    
    echo -n "Frontend:    "
    if curl -s http://localhost:8888 > /dev/null; then
        print_success "✓"
    else
        print_error "✗"
    fi
}

# Run tests
run_tests() {
    print_header "Running API Tests"
    
    echo "Testing /api/health endpoint..."
    curl -s http://localhost:5000/api/health | jq .
    
    echo ""
    print_success "Test completed"
}

# Show version
show_version() {
    print_header "Version Information"
    print_info "Project: CSWS Decision Support Tool"
    print_info "Version: 1.0.0"
    print_info "Docker: $(docker --version)"
    print_info "Date: $(date)"
}

# Parse command
COMMAND=$1
shift || true

case "$COMMAND" in
    up)
        check_docker
        start_services
        ;;
    down)
        stop_services
        ;;
    build)
        check_docker
        build_images
        ;;
    rebuild)
        check_docker
        rebuild_images
        ;;
    logs)
        show_logs
        ;;
    logs-backend)
        show_service_logs "backend"
        ;;
    logs-frontend)
        show_service_logs "frontend"
        ;;
    ps)
        show_status
        ;;
    shell-backend)
        open_shell "backend"
        ;;
    shell-frontend)
        open_shell "frontend"
        ;;
    restart)
        restart_services
        ;;
    clean)
        clean_containers
        ;;
    clean-all)
        clean_all
        ;;
    health)
        health_check
        ;;
    test)
        run_tests
        ;;
    version)
        show_version
        ;;
    help|--help|-h)
        show_help
        ;;
    *)
        if [ -z "$COMMAND" ]; then
            show_help
        else
            print_error "Unknown command: $COMMAND"
            echo ""
            show_help
            exit 1
        fi
        ;;
esac
