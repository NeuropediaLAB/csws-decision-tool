.PHONY: help build up down logs clean reset ps shell-backend shell-frontend shell-mongo

help:
	@echo "CSWS Decision Support Tool - Docker Commands"
	@echo "=============================================="
	@echo ""
	@echo "Startup Commands:"
	@echo "  make up              - Start all services"
	@echo "  make build           - Build Docker images"
	@echo "  make down            - Stop all services"
	@echo "  make clean           - Stop and remove containers"
	@echo "  make reset           - Stop and remove everything (including data)"
	@echo ""
	@echo "Management Commands:"
	@echo "  make ps              - Show running containers"
	@echo "  make logs            - Show logs from all services"
	@echo "  make logs-backend    - Show backend logs"
	@echo "  make logs-frontend   - Show frontend logs"
	@echo "  make logs-mongo      - Show MongoDB logs"
	@echo ""
	@echo "Development Commands:"
	@echo "  make shell-backend   - Open backend container shell"
	@echo "  make shell-frontend  - Open frontend container shell"
	@echo "  make shell-mongo     - Open MongoDB shell"
	@echo ""
	@echo "URL Access:"
	@echo "  Frontend:  http://localhost:3000"
	@echo "  Backend:   http://localhost:5000/api"
	@echo "  MongoDB:   mongodb://localhost:27017"

up:
	@echo "Starting CSWS services..."
	docker-compose up -d
	@echo "✓ Services started!"
	@echo "  Frontend: http://localhost:3000"
	@echo "  Backend:  http://localhost:5000"

build:
	@echo "Building Docker images..."
	docker-compose build

down:
	@echo "Stopping services..."
	docker-compose stop

clean:
	@echo "Removing containers..."
	docker-compose down

reset:
	@echo "⚠️  Removing everything including data..."
	docker-compose down -v
	@echo "✓ Reset complete"

ps:
	@echo "Running containers:"
	@docker-compose ps

logs:
	docker-compose logs -f --tail=50

logs-backend:
	docker-compose logs -f backend --tail=100

logs-frontend:
	docker-compose logs -f frontend --tail=100

logs-mongo:
	docker-compose logs -f mongo --tail=100

shell-backend:
	@echo "Opening backend shell..."
	docker-compose exec backend /bin/sh

shell-frontend:
	@echo "Opening frontend shell..."
	docker-compose exec frontend /bin/sh

shell-mongo:
	@echo "Opening MongoDB shell..."
	docker-compose exec mongo mongosh -u admin -p password --authenticationDatabase admin

health:
	@echo "Checking service health..."
	@docker-compose exec backend curl -s http://localhost:5000/api/health || echo "Backend: ✗"
	@docker-compose exec frontend curl -s http://localhost:3000 > /dev/null && echo "Frontend: ✓" || echo "Frontend: ✗"
	@docker-compose exec mongo echo 'db.runCommand("ping").ok' | mongosh > /dev/null 2>&1 && echo "MongoDB: ✓" || echo "MongoDB: ✗"

restart:
	@echo "Restarting services..."
	docker-compose restart
	@echo "✓ Services restarted"

test-api:
	@echo "Testing API endpoint..."
	curl -X GET http://localhost:5000/api/health

test-frontend:
	@echo "Testing frontend..."
	curl -s http://localhost:3000 | head -20

prune:
	@echo "Cleaning unused Docker resources..."
	docker system prune -f

inspect:
	@echo "Docker system info:"
	@docker version --format='Docker version: {{.Server.Version}}'
	@docker-compose --version
	@echo ""
	@echo "Disk usage:"
	@docker system df
