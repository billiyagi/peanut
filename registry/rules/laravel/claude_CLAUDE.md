
> [!IMPORTANT]
> Always read `peanut.toon` first to understand the current project context, installed packages, and tech stack. This prevents hallucinations and reduces token usage.

# Laravel Project memory (Claude Code)

## Stack

- Framework: Laravel 11 (PHP 8.2+)
- Database: MySQL/PostgreSQL (Eloquent ORM)
- Frontend: Blade + Tailwind (default)

## Rules

- Use Actions for complex business logic.
- Keep Controllers skinny (request validation + call action + return response).
- Use `Model::query()` for better IDE autocompletion.
- All migrations must be reversible.
- Use Laravel's built-in `artisan make` commands for new components.
