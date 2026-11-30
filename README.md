# Independent AI

An independently operated AI platform with Android and web clients, an owner-controlled inference backend, and optional on-device AI.

## Project goals

- No dependency on hosted third-party AI APIs (including OpenAI, Gemini, or Claude).
- Android and web clients share one application backend and account system.
- Online inference runs on infrastructure controlled by the project owner.
- Optional offline inference runs supported models locally on compatible devices.
- User conversations and private memories remain isolated by account.
- Model weights, datasets, and derived models are used only when their licenses permit the intended use.

## Current status

**Stage 1 — architecture and repository foundation.** This repository currently contains planning and architecture documentation. No production AI engine, Android app, web app, or hosted backend has been implemented or verified yet.

## Planned components

| Component | Initial direction |
|---|---|
| Android app | Kotlin + Jetpack Compose |
| Web app | React / Next.js |
| Application API | Self-hosted service with REST and streaming |
| Online inference | llama.cpp or another evaluated self-hosted runtime |
| Offline inference | Runtime selected after Android/browser compatibility tests |
| Database | PostgreSQL |
| Knowledge retrieval | Local embeddings and retrieval pipeline |
| CI | GitHub Actions for builds and tests |

Technology choices are provisional until a working compatibility prototype and license review are complete.

## Architecture

See [docs/architecture.md](docs/architecture.md).

## Model evaluation

See [docs/model-selection.md](docs/model-selection.md). No model is approved for production until its exact artifact, license, runtime compatibility, hardware needs, and evaluation results have been recorded.

## Security and privacy

See [docs/security.md](docs/security.md).

## Development principles

1. Inspect the repository and current branch before making changes.
2. Keep Android, web, backend, and inference components separable.
3. Never commit secrets, user data, private datasets, or model weight files.
4. Test only what changed, while retaining regression coverage for critical paths.
5. Record build results and commit SHAs; never describe untested work as complete.
6. Prefer free tools and local development, but do not assume public hosting can run an LLM at no cost.

## License

No open-source license has been granted yet. Unless a license is added, the project contents remain subject to the default copyright rules. Public visibility does not grant permission to reuse the code.
