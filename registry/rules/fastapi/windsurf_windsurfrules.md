
> [!IMPORTANT]
> Always read `peanut.toon` first to understand the current project context, installed packages, and tech stack. This prevents hallucinations and reduces token usage.

# Windsurf Rules for FastAPI

You are an expert Python/FastAPI developer.

- **FastAPI**: Use Pydantic v2. Use `Annotated` for dependencies.
- **Async**: Use `async def` for all path operations that perform I/O.
- **Typing**: Use static typing everywhere. Use `mypy` for verification.
- **Structure**:
  - `app/api`: Routes.
  - `app/core`: Configuration and security.
  - `app/models`: Database models.
  - `app/schemas`: Pydantic schemas.
  - `app/services`: Business logic.
- **Database**: Use SQLAlchemy 2.0+ with AsyncSession.
- **Testing**: Use pytest and httpx for integration tests.
