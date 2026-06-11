# Contributing Guidelines

## How to Contribute

1. **Fork the Repository**
   ```bash
   git clone https://github.com/yourusername/TravelPlanner.git
   cd TravelPlanner
   ```

2. **Create a Feature Branch**
   ```bash
   git checkout -b feature/your-feature-name
   ```

3. **Make Changes**
   - Follow coding standards
   - Write clear commit messages
   - Add tests for new features

4. **Commit Changes**
   ```bash
   git commit -m "feat: add new feature description"
   ```

5. **Push to Branch**
   ```bash
   git push origin feature/your-feature-name
   ```

6. **Create Pull Request**
   - Describe changes clearly
   - Reference related issues
   - Ensure CI/CD passes

## Code Standards

### TypeScript
- Strict type checking enabled
- Use interfaces for object shapes
- Avoid `any` types
- Document complex types

### React
- Use functional components
- Follow React hooks best practices
- Use custom hooks for logic reuse
- Keep components small and focused

### Express
- Use async/await
- Handle errors properly
- Use middleware appropriately
- Write clear route handlers

## Commit Messages

Format: `<type>: <subject>`

Types:
- `feat`: New feature
- `fix`: Bug fix
- `docs`: Documentation
- `style`: Code style changes
- `refactor`: Code refactoring
- `test`: Adding tests
- `chore`: Build/dependency changes

Example:
```
feat: add AI-powered itinerary generation
fix: resolve database connection timeout
docs: update deployment guide
```

## Testing

```bash
# Backend tests
cd backend
npm test

# Frontend tests
cd frontend
npm test

# E2E tests
npm run test:e2e
```

## Code Review Process

1. **Automated Checks**
   - Linting
   - Type checking
   - Unit tests

2. **Manual Review**
   - Code quality
   - Architecture
   - Security
   - Performance

3. **Approval**
   - At least 2 approvals required
   - CI/CD must pass
   - No conflicts

## Reporting Issues

### Bug Report
- **Title**: Clear and descriptive
- **Environment**: OS, Node version, etc.
- **Steps to reproduce**: Clear steps
- **Expected behavior**: What should happen
- **Actual behavior**: What actually happens
- **Screenshots**: If applicable
- **Logs**: Error messages and stack traces

### Feature Request
- **Title**: Brief description
- **Use case**: Why is this needed
- **Proposed solution**: How it should work
- **Alternatives**: Other solutions considered
- **Examples**: Reference examples

## Pull Request Process

1. **Title Format**: `[TYPE] Brief description`
   - `[FEATURE]` for new features
   - `[FIX]` for bug fixes
   - `[DOCS]` for documentation
   - `[REFACTOR]` for code refactoring

2. **Description Checklist**
   - [ ] Changes description
   - [ ] Related issues
   - [ ] Breaking changes
   - [ ] Testing performed
   - [ ] Documentation updated

3. **Code Quality**
   - [ ] Passes linting
   - [ ] All tests pass
   - [ ] No console errors
   - [ ] Follows code standards
   - [ ] No hardcoded values

4. **Documentation**
   - [ ] Updated README if needed
   - [ ] Added comments for complex logic
   - [ ] Updated API docs if applicable

## Code Style

### Formatting
```bash
# Format all files
npm run format

# Format specific file
prettier --write path/to/file
```

### Linting
```bash
# Lint all files
npm run lint

# Fix linting issues
npm run lint:fix
```

## Development Workflow

1. **Feature Development**
   ```bash
   npm run dev  # Start development server
   npm run lint # Check code quality
   npm test     # Run tests
   ```

2. **Before Commit**
   ```bash
   npm run lint:fix    # Auto-fix issues
   npm run type-check  # Type checking
   npm test            # Run tests
   ```

3. **Push Changes**
   ```bash
   git push origin feature/name
   # Create PR on GitHub
   ```

## Communication

- **GitHub Issues**: Bug reports and feature requests
- **GitHub Discussions**: Questions and ideas
- **Discord**: Real-time communication (if applicable)
- **Email**: Contact maintainers

## License

By contributing, you agree that your contributions will be licensed under the MIT License.

## Code of Conduct

Be respectful, inclusive, and professional. No harassment, discrimination, or offensive behavior will be tolerated.

## Questions?

Feel free to reach out:
- Open an issue with [QUESTION] tag
- Check existing documentation
- Ask in GitHub Discussions

---

Thank you for contributing to Travel Planner!
