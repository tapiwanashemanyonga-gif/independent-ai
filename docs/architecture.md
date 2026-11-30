# System Architecture

## Product shape

Independent AI consists of two client applications and independently deployable services:

- **Android client:** native Kotlin/Jetpack Compose application.
- **Web client:** responsive React/Next.js application.
- **Application backend:** authentication, authorization, conversations, memory metadata, file coordination, quotas, and audit events.
- **Inference service:** model runtime operated on infrastructure controlled by the project owner.
- **Offline runtimes:** optional model execution on compatible Android devices and browsers.

The application backend and inference runtime are separate so the model can be replaced without rewriting clients or account services.

## Request flow

1. A client authenticates with the application backend.
2. The backend checks the user's permissions and usage allowance.
3. The backend assembles the permitted conversation context and retrieves only that user's authorized memories or documents.
4. The backend sends an inference request to the owner-operated inference service.
5. The response is streamed to the client and stored according to the user's retention settings.
6. If online inference is unavailable, the client may offer a local model when one is installed and supported.

## Offline mode

Offline mode is not assumed to be available on every device. Model size, RAM, processor/GPU support, browser capabilities, battery use, and quantization all affect feasibility. The client must clearly identify whether a response came from the local model or the online server.

Local inference must not silently upload prompts to a third-party AI service. Optional sync of conversations or memories requires clear user controls.

## Proposed technology direction

- Android: Kotlin and Jetpack Compose.
- Web: React / Next.js.
- API: owner-operated service with authenticated REST endpoints and streaming responses.
- Online runtime: evaluate llama.cpp and alternatives against target hardware and model format.
- Offline runtime: benchmark LiteRT-LM and browser-compatible WebGPU/WASM options; select only after device tests.
- Database: PostgreSQL with per-user authorization enforced in the backend.
- Retrieval: document parsing, chunking, embeddings, and vector similarity search, with access checks applied before retrieval.

These are candidate technologies, not claims that the components have already been integrated.

## Deployment boundaries

GitHub stores source code and runs CI. It is not the permanent inference host. GitHub Actions runners are build/test environments, not a free always-on AI server. Static web hosting may serve client assets, while the API, database, and model runtime require separately operated infrastructure.

## Initial milestones

1. Repository and architecture baseline.
2. Runtime/model compatibility spike on available hardware.
3. Minimal inference API with health checks and streaming.
4. Shared conversation API and persistence.
5. Android and web chat clients.
6. Offline runtime proof of concept.
7. Security, performance, and multi-user testing.
