# 🐳 CSWS Decision Support Tool - Docker Setup

Esta guía explica cómo ejecutar la aplicación completa con Docker.

## 📋 Requisitos

- **Docker**: 20.10+
- **Docker Compose**: 2.0+

Instalar: https://docs.docker.com/get-docker/

## 🚀 Quick Start

### 1. Clonar y Configurar

```bash
cd /home/arkantu/workspace/csws-decision-tool
cp .env.docker .env  # Copiar configuración Docker
```

### 2. Iniciar Todos los Servicios

```bash
docker-compose up -d
```

Esto inicia:
- **Backend API** (puerto 5000)
- **Frontend Web** (puerto 3000)
- **MongoDB** (puerto 27017)

### 3. Acceder a la Aplicación

- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:5000/api
- **MongoDB**: mongo://localhost:27017

### 4. Ver Logs

```bash
# Ver logs de todos los servicios
docker-compose logs -f

# Ver logs de un servicio específico
docker-compose logs -f backend
docker-compose logs -f frontend
docker-compose logs -f mongo
```

### 5. Detener los Servicios

```bash
# Detener (sin eliminar)
docker-compose stop

# Detener y eliminar contenedores
docker-compose down

# Detener y eliminar TODO (incluyendo datos)
docker-compose down -v
```

---

## 📊 Servicios

### Backend Container

**Imagen**: `csws-backend`  
**Puerto**: 5000  
**Tecnología**: Node.js 18 Alpine + Express  

Rutas:
- `GET /api/health` - Health check
- `POST /api/predictions` - Calcular predicciones
- `GET /api/literature` - Obtener literatura
- `POST /api/patients` - Crear paciente

### Frontend Container

**Imagen**: `csws-frontend`  
**Puerto**: 3000  
**Tecnología**: React 18 Alpine + Serve  

Características:
- 7 gráficos interactivos
- Página de metodología
- Análisis estadístico

### MongoDB Container

**Imagen**: `mongo:7.0-alpine`  
**Puerto**: 27017  
**Usuario**: admin / password (configurable en .env)

---

## 🔧 Configuración Avanzada

### Cambiar Puertos

Editar `docker-compose.yml`:

```yaml
services:
  backend:
    ports:
      - "8000:5000"  # Cambiar 5000 a 8000
  frontend:
    ports:
      - "8080:3000"  # Cambiar 3000 a 8080
```

### Cambiar Credenciales MongoDB

Editar `.env`:

```env
MONGO_ROOT_USER=myuser
MONGO_ROOT_PASSWORD=mypassword
```

### Variables de Entorno

```bash
# Copiar .env.docker y personalizar
cp .env.docker .env

# Luego editarEditar según necesidad
NODE_ENV=production
MONGODB_URI=mongodb://user:pass@host:port/db
REACT_APP_API_URL=http://api-url
```

---

## 📦 Build Personalizado

### Buildear Backend

```bash
docker build -f Dockerfile.backend -t csws-backend:latest .
```

### Buildear Frontend

```bash
docker build -f Dockerfile.frontend -t csws-frontend:latest .
```

### Buildear Ambos

```bash
docker-compose build
```

---

## 🔍 Debugging

### Ver Imágenes

```bash
docker images | grep csws
```

### Ver Contenedores

```bash
docker-compose ps
```

### Ejecutar Shell en Contenedor

```bash
# Backend
docker-compose exec backend /bin/sh

# Frontend
docker-compose exec frontend /bin/sh

# MongoDB
docker-compose exec mongo /bin/mongosh
```

### Ver Volúmenes

```bash
docker volume ls | grep csws
docker volume inspect csws-decision-tool_mongo_data
```

---

## 🆘 Troubleshooting

### Port Already in Use

```bash
# Encontrar proceso en puerto
lsof -i :5000
lsof -i :3000

# Cambiar puerto en docker-compose.yml
```

### MongoDB Connection Failed

```bash
# Verificar que mongo está running
docker-compose ps

# Ver logs mongo
docker-compose logs mongo

# Resetear datos
docker-compose down -v
docker-compose up -d
```

### Frontend Cannot Connect to Backend

1. Verificar que backend está running: `docker-compose ps`
2. Verificar logs: `docker-compose logs backend`
3. Verificar `REACT_APP_API_URL` en `.env`
4. Rebuildear: `docker-compose build --no-cache && docker-compose up -d`

### Limpiar Todo

```bash
# Eliminar todos los contenedores, redes, volúmenes
docker-compose down -v

# Limpiar imágenes sin usar
docker image prune -a

# Limpiar todo (⚠️  cuidado!)
docker system prune -a
```

---

## 📈 Production Deployment

Para producción:

1. **Cambiar credenciales MongoDB**:
   ```bash
   MONGO_ROOT_USER=prod_user
   MONGO_ROOT_PASSWORD=$(openssl rand -base64 32)
   ```

2. **Usar reverse proxy (nginx)**:
   ```yaml
   nginx:
     image: nginx:alpine
     ports:
       - "80:80"
       - "443:443"
   ```

3. **Habilitar HTTPS**:
   - Usar Let's Encrypt + Certbot
   - Configurar nginx como reverse proxy

4. **Monitoreo**:
   ```bash
   docker-compose logs -f --tail=100
   ```

---

## 📚 Referencias

- [Docker Documentation](https://docs.docker.com/)
- [Docker Compose Reference](https://docs.docker.com/compose/compose-file/)
- [Node.js Best Practices](https://nodejs.org/en/docs/guides/nodejs-docker-webapp/)
- [MongoDB Docker](https://hub.docker.com/_/mongo)

---

## ✅ Checklist

- [ ] Docker instalado y running
- [ ] Docker Compose instalado
- [ ] `.env` configurado
- [ ] `docker-compose up -d` ejecutado
- [ ] Frontend accesible en http://localhost:3000
- [ ] Backend respondiendo en http://localhost:5000/api
- [ ] MongoDB conectado

¡Listo! 🎉
