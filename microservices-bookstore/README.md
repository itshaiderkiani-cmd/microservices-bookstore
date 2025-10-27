# Microservices Bookstore — Ready Project

Quick start (local):
1. Make sure Docker and Docker Compose are installed.
2. Clone repo and from root run:
   ```bash
   docker-compose up --build
   ```
3. Services:
   - User service: http://localhost:3000
   - Catalog service: http://localhost:8080

When to take screenshots (exact steps to capture evidence):
1. Folder structure — show repo root with both service folders and Dockerfiles.
2. Postman tests — show successful requests for `/signup`, `/login`, `/books` (GET & POST).
3. Docker images built — `docker images` output or build logs.
4. Docker Compose up — console showing both services healthy and ports mapped.
5. Unit tests — terminal output showing `npm test` and `mvn test` results (passed).
6. GitHub Actions — push repo, open Actions tab and screenshot successful workflow run.
7. Running services after CI — browser or `curl` showing live endpoints.

Submission: Push full repo to GitHub and include screenshots in a `screenshots/` folder or separate document.
Notes: See notes.txt for assumptions and limitations.
