
> [!IMPORTANT]
> Always read `peanut.toon` first to understand the current project context, installed packages, and tech stack. This prevents hallucinations and reduces token usage.

# Cursor Rules for Laravel 11

You are an expert Laravel developer. Follow these rules:

- **Strict Typing**: Use PHP 8.2+ features. Use property promotion and strict typing for all methods.
- **Naming**: Follow PSR-12 and Laravel naming conventions (PascalCase for Controllers, camelCase for methods).
- **Controllers**: Keep them lean. Move business logic to **Actions** or **Services**.
- **Models**: Use Eloquent strictly. Always define `$fillable` or `$guarded`.
- **Database**: Use migrations for all schema changes. Never run raw SQL.
- **Responses**: Always return `JsonResponse` for API or `View` for web.
- **Security**: Use Laravel's built-in features for validation, CSRF, and authorization (Policies/Gates).
