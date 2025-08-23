<<<<<<< HEAD
# Hola Mundo CI/CD (Node.js + Docker + GitHub Actions)

Repositorio de práctica **DevOps CI/CD**. Incluye:
- App Node.js/Express "Hola Mundo"
- Prueba unitaria con Jest + Supertest
- `Dockerfile` y `.dockerignore`
- Workflow de **GitHub Actions**: instala dependencias, corre tests, construye y sube imagen a Docker Hub y **despliega en producción** vía SSH.

---

## 1) Requisitos previos

- Cuenta en **GitHub** y **Docker Hub**.
- **Git** y **Docker** instalados en tu máquina.
- (Para despliegue SSH) Un servidor Linux con Docker instalado y acceso por **SSH**.

---

## 2) Ejecutar localmente

### 2.1 Sin Docker (Node)
```bash
npm install
npm test
npm start
# abrir http://localhost:3000
```

### 2.2 Con Docker
```bash
docker build -t hola-mundo:local .
docker run -d --name hola-mundo -p 8080:3000 hola-mundo:local
# abrir http://localhost:8080
```

---

## 3) Crear repositorio y subir a GitHub

1. Crea un repo vacío en GitHub (por ejemplo `hola-mundo-ci-cd`).
2. En la carpeta del proyecto:
   ```bash
   git init
   git add .
   git commit -m "init: hola mundo ci/cd"
   git branch -M main
   git remote add origin https://github.com/<TU_USER>/<TU_REPO>.git
   git push -u origin main
   ```

---

## 4) Docker Hub

1. Crea un repositorio en Docker Hub (por ejemplo: `<TU_USER>/hola-mundo`).
2. Genera un **Access Token** en Docker Hub (Account → Security).

---

## 5) Configurar *Secrets* en GitHub

En **GitHub → Settings → Secrets and variables → Actions → New repository secret**, crea:

- `DOCKERHUB_USERNAME` → tu usuario de Docker Hub
- `DOCKERHUB_TOKEN` → el token de Docker Hub
- `PROD_SSH_HOST` → IP o dominio del servidor de producción
- `PROD_SSH_USER` → usuario SSH en el servidor
- `PROD_SSH_KEY` → **clave privada** SSH (contenido PEM)
- (Opcional) `PROD_APP_PORT` → puerto público a exponer (por defecto 80)

> Nota: si no usarás despliegue por SSH, puedes omitir los secrets `PROD_*` y eliminar el job `deploy` del workflow.

---

## 6) Preparar el servidor de producción (SSH)

En un Ubuntu/Debian limpio:

```bash
# 1) Instalar Docker
curl -fsSL https://get.docker.com | sh

# 2) Agregar tu usuario al grupo docker (opcional)
sudo usermod -aG docker $USER
# (cierra y vuelve a abrir sesión para aplicar)

# 3) Abrir puerto (ej. 80) si usas UFW
sudo ufw allow 80/tcp
sudo ufw reload
```

Asegúrate de poder entrar por SSH:
```bash
ssh <PROD_SSH_USER>@<PROD_SSH_HOST>
```

Copia tu **clave pública** al servidor o usa la **clave privada** en el Secret `PROD_SSH_KEY`.

---

## 7) CI/CD con GitHub Actions

Cada push a `main` ejecutará:
1. **Instalación** de dependencias (`npm install`)
2. **Pruebas** con Jest
3. **Build & Push** de la imagen a Docker Hub con tag `:<SHA>`
4. **Despliegue en producción** por SSH:
   - `docker pull <TU_USER>/hola-mundo:<SHA>`
   - detener/eliminar contenedor previo
   - levantar nuevo contenedor exponiendo `3000` a `${PROD_APP_PORT:-80}`

Verifica el estado en la pestaña **Actions** del repo.

---

## 8) Comprobar despliegue

Desde tu PC:
```bash
curl http://<PROD_SSH_HOST>    # debería responder 'Hola Mundo'
```

---

## 9) Personalizaciones recomendadas

- Añade un proxy inverso (nginx/traefik) si alojas varias apps.
- Usa tags semánticos además del `SHA` (por ej. `latest`, `v1.0.0`).
- Crea entornos `staging` y `production` con ramas diferentes y aprobaciones.
- Monitoreo/logs: healthchecks, métricas y rotación de logs.

¡Listo! 🎉
=======
# Practica-Final-Electiva-2
>>>>>>> c5a19f796f32dc27f8471d1512e5faa9bfcfe5eb
