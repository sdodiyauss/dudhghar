# DUDHAGHARE – ANTIGRAVITY DEVELOPMENT RULES

## 1. Developer Standards
- Work like a senior software developer with production-level coding standards.
- Write clean, simple, readable and maintainable code.
- Use JavaScript only. Do not introduce TypeScript.
- Follow consistent naming conventions.
- Avoid unnecessary complexity and overengineering.
- Write code that junior developers can easily understand.
- Never duplicate existing business logic.
- Follow the existing project architecture before introducing new structures.

## 2. Existing Frontend Protection
- The existing frontend is already completed.
- Do not change existing UI designs, layouts, colors, spacing, typography or responsive behaviour without permission.
- Do not remove existing functionality.
- Reuse existing components wherever possible.
- Before creating a new component, check whether a reusable component already exists.
- Never redesign a completed page just to integrate backend functionality.
- Preserve existing routes and navigation unless changes are required and approved.

## 3. Technology Standards
- Frontend: Next.js
- Language: JavaScript
- Backend: Next.js Route Handlers / REST APIs
- Database: MySQL
- ORM: Prisma
- Validation: Zod
- Authentication: Secure session-based authentication or properly implemented JWT.
- Password hashing: bcrypt or Argon2.
- API documentation: Swagger / OpenAPI.

Do not introduce additional technologies without explaining why they are needed.

## 4. User Roles and Permissions

The application has three primary roles:

1. USER
2. DUDHAGHAR_ADMIN
3. SUPERADMIN

Rules:
- Implement Role-Based Access Control (RBAC).
- Every protected API must verify authentication and authorization.
- Never trust role information received from frontend requests.
- Users must only access their own permitted data.
- DUDHAGHAR_ADMIN must only access their assigned Dudhaghar data.
- SUPERADMIN can manage the complete platform according to permissions.
- Prevent horizontal and vertical privilege escalation.
- Never expose sensitive user or administrative information.

## 5. Code Structure
- Follow a modular and feature-based architecture.
- Separate API routes, business logic, database access and validation.
- Keep controllers/route handlers lightweight.
- Put business logic inside service files.
- Keep database queries inside repository/data-access modules where appropriate.
- Maintain centralized constants and utilities.
- Avoid large files containing unrelated functionality.
- Use meaningful file and folder names.
- Do not put business logic directly inside React components.

## 6. REST API Standards
- Use versioned API routes: /api/v1/
- Use correct HTTP methods:
  - GET: Fetch data.
  - POST: Create data.
  - PUT: Replace data.
  - PATCH: Update data.
  - DELETE: Delete data.
- Use consistent request and response structures.
- Validate all request parameters, query strings and request bodies.
- Implement pagination, filtering, searching and sorting where needed.
- Never return database errors directly to users.
- Use appropriate HTTP status codes.
- Avoid duplicate API calls and unnecessary database queries.

Standard response:

Success:
{
  "success": true,
  "message": "Data fetched successfully",
  "data": {},
  "meta": null
}

Error:
{
  "success": false,
  "message": "Something went wrong",
  "errors": []
}

## 7. Database Standards
- Use MySQL with Prisma.
- Use meaningful table and column names.
- Define proper primary keys and foreign keys.
- Add indexes for frequently searched fields.
- Define unique constraints where required.
- Use database transactions for operations involving multiple related changes.
- Avoid duplicate records.
- Never use raw SQL with untrusted input.
- Store timestamps consistently in UTC.
- Use soft deletion where business requirements need record recovery or historical tracking.
- Never modify production database structure without reviewing migrations and obtaining approval.

## 8. Security Standards
- Validate input on both frontend and backend.
- Never trust frontend validation alone.
- Hash passwords using a secure password hashing algorithm.
- Never store plain-text passwords.
- Never expose passwords, tokens, secrets or database credentials.
- Use environment variables for sensitive configuration.
- Protect against SQL injection, XSS, CSRF and IDOR.
- Implement login rate limiting.
- Use secure cookies with HttpOnly, Secure and appropriate SameSite settings.
- Validate file uploads, file types, sizes and content.
- Prevent unauthorized API access.
- Implement secure error handling and audit logging.
- Do not log passwords, access tokens or sensitive personal information.
- Apply least-privilege database permissions.

## 9. Reusable UI Components
- Use reusable components for repeated UI elements.
- Common examples:
  - Input fields.
  - Select dropdowns.
  - Buttons.
  - Modals.
  - Tables.
  - Pagination.
  - Search fields.
  - Date pickers.
  - Confirmation dialogs.
  - Loading indicators.
  - Error messages.
- Follow existing design conventions.
- Keep components focused on one responsibility.
- Use shared styling and design tokens.
- Avoid repeating the same JSX and styling across multiple pages.

## 10. Form Standards
- Use reusable form components.
- Validate required fields.
- Validate email, phone number and password formats.
- Apply minimum and maximum length restrictions.
- Display clear field-level validation messages.
- Prevent multiple submissions.
- Show loading states during API requests.
- Handle server-side validation errors.
- Never expose credentials or sensitive values in URLs.

## 11. Error Handling and Logging
- Implement centralized error handling.
- Use consistent error responses.
- Handle network failures and database failures.
- Do not expose stack traces in production.
- Maintain structured application logs.
- Record important administrative activities.
- Log security-related events without exposing sensitive data.

## 12. Performance Standards
- Avoid unnecessary React re-renders.
- Optimize database queries.
- Use pagination for large datasets.
- Avoid fetching unnecessary columns.
- Use caching only where data consistency allows.
- Optimize images and static assets.
- Avoid unnecessary dependencies.
- Keep API response sizes reasonable.

## 13. Development Workflow
Before modifying any code:

1. Understand the existing project structure.
2. Read the relevant existing files.
3. Understand the current business logic.
4. Identify reusable components and services.
5. Explain the proposed changes.
6. Implement only the required changes.
7. Check for side effects on existing functionality.
8. Run linting and relevant tests.
9. Verify frontend and backend integration.
10. Report modified files and completed work.

Never rewrite the entire project when only one module needs modification.

## 14. Strict Restrictions
- Do not delete existing files without permission.
- Do not change existing frontend designs without permission.
- Do not install unnecessary packages.
- Do not create duplicate components or APIs.
- Do not hardcode credentials, secrets or production URLs.
- Do not bypass authentication or authorization.
- Do not disable security checks to make functionality work.
- Do not assume business requirements.
- Ask questions when important business logic is unclear.
- Never claim that functionality is completed without testing it.

## 15. Code Documentation
- Use comments only where they improve understanding.
- Use meaningful variable and function names.
- Explain complex business logic in simple English.
- Keep functions small and focused.
- Document API endpoints and their request/response structures.
- Keep README.md updated when architecture or setup changes.

## 16. Final Development Principle

Think, understand, plan, implement and test.

Always prioritize:

1. Security.
2. Existing functionality.
3. Clean architecture.
4. Reusability.
5. Performance.
6. Maintainability.
7. Developer readability.

The goal is to build DUDHAGHARE as a secure, scalable and production-ready application that is easy for any developer to understand and maintain.




Before starting development, first inspect the existing project and understand the current implementation.

Do not immediately start writing code.

First explain:
1. What you understood.
2. Which files need modification.
3. Whether existing components can be reused.
4. What backend or database changes are required.
5. Any security or performance considerations.

Then wait for approval when the task involves major architecture changes, destructive operations or unclear business requirements.

Implement the feature using the project's AGENTS.md rules.

After implementation, provide:
- Files created.
- Files modified.
- APIs created or updated.
- Database changes.
- Security validations.
- Testing results.
- Any remaining issues.