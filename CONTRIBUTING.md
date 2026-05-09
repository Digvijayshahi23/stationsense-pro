# Contributing to StationSense Pro

We welcome contributions! To maintain our high production standards, please follow these guidelines.

## 🌿 Branching Strategy
- `main`: Production-ready code only.
- `develop`: Integration branch for features.
- `feature/*`: New features.
- `fix/*`: Bug fixes.

## 🧪 Quality Standards
Before submitting a Pull Request, ensure your code passes:
1. `npm run lint`: ESLint checks.
2. `npm run type-check`: TypeScript validation.
3. `npm run build`: Production build test.

## 🔄 Pull Request Process
1. Fork the repo.
2. Create a feature branch.
3. Commit changes with clear, descriptive messages.
4. Push to your fork and submit a PR to `develop`.
5. Ensure all CI/CD checks pass.

## 🛡️ Security
- **Never** commit `.env.local` or any secrets.
- Use `.env.example` as a template for new environment variables.
