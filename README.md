# VIBE – Vitality, Intake, Body, Exercise

BMI web app with a RESTful web service (Web Engineering WEE, TEKO).

## Structure

- `frontend/` – static web app (HTML, Bootstrap, JavaScript), served by XAMPP under `http://localhost/vibe/`
- `backend/` – RESTful web service (Jakarta EE 11, JAX-RS) on GlassFish 8 with Java 21

## Run

1. Backend: `cd backend && ./mvnw package`, then `asadmin deploy target/vibe-1.0.0.war`
2. Frontend: `ln -s "$(pwd)/frontend" /Applications/XAMPP/xamppfiles/htdocs/vibe`
3. Open http://localhost/vibe/

## API

Base URL: `http://localhost:8080/vibe-1.0.0/rest`

| Resource        | Methods   |
|-----------------|-----------|
| `/categories`   | GET       |
| `/statistics`   | GET       |
| `/measurements` | GET, POST |
