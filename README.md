# BirdBerry – Frontend

A Vue-based monitoring dashboard for a Raspberry Pi-powered smart birdhouse. The application provides an overview of environmental conditions, camera activity and Raspberry Pi system health.

## Features

- **Dashboard:** Overview of the birdhouse, sensors, camera and system status.
- **Sensor Monitoring:** Display temperature, humidity and atmospheric pressure from two BME280 sensors.
- **Sensor History:** Visualize historical sensor measurements.
- **Live Camera Stream:** Watch the camera feed from the birdhouse in real time.
- **Camera:** Monitor camera status and stream availability.
- **Gallery:** Browse images captured when motion is detected.
- **System Monitoring:** Display Raspberry Pi hardware and system information, including CPU, GPU, memory, storage, network and power status.

## Tech Stack

- [Vue 3](https://vuejs.org/) – Frontend framework
- [TypeScript](https://www.typescriptlang.org/) – Static typing
- [Vite](https://vite.dev/) – Development server and build tool
- [Bun](https://bun.sh/) – JavaScript runtime and package manager
- [Pinia](https://pinia.vuejs.org/) – State management
- [Pinia Colada](https://pinia-colada.esm.dev/) – Data fetching and server-state management
- [JSON Server](https://github.com/typicode/json-server) – Mock REST API

## Project Structure

```text
src/
├── api/                # API requests
├── assets/             # Static assets
├── components/         # Reusable Vue components
├── composables/        # Reusable composition functions
├── pages/              # Application pages
├── router/             # Vue Router configuration
├── shared/             # Shared types, interfaces and constants
├── App.vue
└── main.ts

mock.json               # Mock API data
```

## Getting Started

### Prerequisites

- [Bun](https://bun.sh/)

### Installation

```bash
bun install
```

### Development

Start the frontend development server and mock API simultaneously:

```bash
bun run start
```

The startup script runs both development processes in parallel.

**Frontend:** `http://localhost:5173`

**Mock REST API:** `http://localhost:3000`

## Mock API Endpoints

| Endpoint   | Description                              |
| ---------- | ---------------------------------------- |
| `/camera`  | Camera status and configuration          |
| `/system`  | Raspberry Pi hardware and system metrics |
| `/sensors` | BME280 sensor measurements and history   |
| `/images`  | Motion-triggered images and metadata     |

The mock API is provided by JSON Server and uses `mock.json` as its data source.

## Data Sources

The application currently uses mock data for frontend development.

The planned Raspberry Pi integration will provide information from:

- Two BME280 sensors
- Raspberry Pi system monitoring
- Camera livestream and motion detection services
- Image storage and retrieval

## Future Improvements

- Integrate the Raspberry Pi REST API.
- Add historical sensor charts.
- Implement automatic data refreshing.
- Add real-time camera and motion event updates.
- Integrate AWS for image storage and data synchronization.
- Add application and system log monitoring.
