# Skill Creator

Skill Creator is a local web app for creating, editing, browsing, and using Agent Skills. It includes a FastAPI backend, a React/Vite frontend, and a local `skills/` directory that stores generated skill bundles.

## Project Structure

```text
.
├── backend/          # FastAPI API, OpenAI integration, skill validation
├── frontend/         # React + Vite UI
└── skills/           # Local skill directories
```

## Requirements

- Python 3.10+
- Node.js 18+
- An OpenAI API key for chat-based skill creation and usage

## Setup

Create a root `.env` file:

```bash
OPENAI_API_KEY=your_api_key_here
```

Install backend dependencies:

```bash
cd backend
python -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
```

Install frontend dependencies:

```bash
cd frontend
npm install
```

## Run Locally

Start the backend:

```bash
cd backend
source .venv/bin/activate
uvicorn main:app --reload --port 8000
```

Start the frontend in another terminal:

```bash
cd frontend
npm run dev
```

Open the app at `http://localhost:5173`. The Vite dev server proxies `/api` requests to `http://localhost:8000`.

## API Endpoints

- `GET /api/health` - health check
- `GET /api/skills` - list local skills
- `GET /api/skills/{name}` - get a skill file tree and metadata
- `DELETE /api/skills/{name}` - delete a local skill
- `POST /api/chat` - stream chat responses for create, edit, or use mode

## Validate A Skill

Run the quick validator against a skill directory:

```bash
cd backend
python scripts/quick_validate.py ../skills/python-runner
```

## Skill Format

Each skill should include at least:

```text
skill-name/
├── SKILL.md
└── agents/
    └── openai.yaml
```

Skills that produce deterministic outputs such as charts, reports, CSV files, PDFs, or calculations should also include runnable scripts under `scripts/`.
