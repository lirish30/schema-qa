# Schema QA and Monitoring API

An API-first platform for validating, generating, and monitoring structured data on ecommerce and publishing websites. 

## Tech Stack
- FastAPI, PostgreSQL, Redis, Celery, Playwright

## Running Locally

1. Create a virtual environment and install requirements, or just use docker-compose.
2. Run `docker-compose up --build`
3. The API will be available at `http://localhost:8000`
4. Access the Swagger UI at `http://localhost:8000/docs`

## Features
- **Deterministic Extraction**: Extracts Schema.org markup directly from the page using heuristics without AI hallucinations.
- **Validation Engine**: Validates Google Rich Snippet compliance layers natively in python.
- **Async Execution**: Fetches and renders JS-heavy websites safely utilizing Playwright.
- **Baseline Monitoring**: Diff scheduled checks against baselines to trigger Drift alerts natively.
