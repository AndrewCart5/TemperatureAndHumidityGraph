# Demo project
This project is a simple demo with an Angular frontend and a Spring Boot backend, coordinated via Docker Compose.

## Docker
To run the application using Docker, you can use the provided `docker-compose.yml` file. This will start both the frontend and backend services.

You will need to have Docker and Docker Compose installed on your machine.
For installation instructions, follow [Docker](https://docs.docker.com/get-docker/) and [Docker Compose's official documentation](https://docs.docker.com/compose/install/). Once you have them installed, you can run the following command in the root directory of the project:

```bash
docker-compose up --watch
```

Note, you may need to pass `--build` to the `docker-compose up` command if you have made changes to the Dockerfiles or the application code and live reloading is not working.

## Frontend
The frontend is built with Angular and can be run using the following commands (if only working on the frontend):
```bash
cd frontend
npm install
ng serve
```

The frontend is configured to run on port 4200. You can see it by navigating to `http://localhost:4200` in your web browser.

For further documentation, refer to the [Angular documentation](https://angular.dev/overview).

## Backend
The backend is built with Spring Boot and can be run using the following commands (if only working on the backend):
```bash
cd backend
./gradlew bootRun
```

The backend is configured to run on port 8080. You can see it by navigating to `http://localhost:8080` in your web browser.

The backend has spring-boot-devtools enabled for hot reloading during development. This means that whenver the backend is recompiled, Spring will automatically re-serve the latest changes. For further documentation on this feature, refer to the [Spring Boot dev tools](https://docs.spring.io/spring-boot/reference/using/devtools.html).

### Debugging
If you want to debug the backend, you can either launch it from your IDE with debug mode, or, if running from docker, you can use remote port debugging on port 5005. To do this in IntelliJ, for example, you create a new "Remove JVM Debug" configuration with the following settings:
- Transport: `Socket`
- Host: `localhost`
- Port: `5005`