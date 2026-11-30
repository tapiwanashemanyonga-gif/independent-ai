# Model Selection and Evaluation

## Selection policy

Do not select a model by popularity alone. Evaluate the exact model artifact and version intended for use.

Required checks:

- License text and any additional acceptable-use terms.
- Whether commercial use, redistribution, fine-tuning, and derivative distribution are permitted.
- Model architecture and supported inference runtimes.
- Parameter count, quantization options, download size, RAM/VRAM requirements, and context length.
- Language coverage, including languages relevant to the intended audience.
- Quality on a repeatable evaluation set for instruction following, reasoning, mathematics, coding, factuality, and refusal behavior.
- Performance on the actual server and representative Android/browser devices.

## Candidate families

Candidate families may include Qwen, Gemma, Llama, Mistral, and other genuinely open-weight releases. A family name is not a license approval: terms can differ between model sizes, versions, and artifacts.

The project must record a source URL and retain a copy or hash of the exact license and model artifact metadata before adoption.

## Evaluation record template

| Field | Result |
|---|---|
| Model name and exact version | Pending |
| Artifact/source URL | Pending |
| License and commercial-use review | Pending |
| Model format and quantization | Pending |
| Download size | Pending |
| Peak RAM/VRAM | Pending |
| Runtime compatibility | Pending |
| Android offline benchmark | Pending |
| Browser offline benchmark | Pending |
| Server throughput and latency | Pending |
| Evaluation-set score | Pending |
| Decision and reviewer | Pending |

## Initial test set

Create a small, version-controlled evaluation set containing original or appropriately licensed prompts for:

- General question answering.
- Multi-step reasoning.
- Arithmetic and word problems.
- Coding and debugging.
- Summarization.
- Zimbabwean and broader multilingual language coverage.
- Safe handling of harmful or privacy-invasive requests.
- Clear uncertainty when the model does not know.

Avoid placing private user conversations or personal data in the evaluation set.

## Approval rule

No candidate is approved for production until license, runtime, hardware, and quality checks have been completed and documented. A model's open weights do not automatically mean unrestricted use.
