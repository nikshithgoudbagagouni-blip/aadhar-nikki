# Contributing Guidelines

## Code Standards

### TypeScript/JavaScript
- Use TypeScript for type safety
- Follow ESLint configuration
- Format with Prettier
- No `any` types unless absolutely necessary

### Commit Messages
```
type(scope): description

Types: feat, fix, docs, style, refactor, test, chore
```

### Pull Request Process
1. Create feature branch: `git checkout -b feature/your-feature`
2. Make changes following code standards
3. Add tests for new functionality
4. Run tests: `npm test`
5. Update documentation
6. Submit PR with description

## Security Contributions

For security vulnerabilities:
- **DO NOT** create public issues
- Email: security@aadhaar-intelligence.gov.in
- Include: Description, impact, and proof of concept
- Avoid: Large diffs in sensitive files

## Testing Requirements

- Unit tests: `npm test`
- Integration tests: `npm run test:integration`
- Coverage minimum: 80%
- Security scan: `npm run security:audit`

## Documentation

- Update README.md for feature changes
- Document API changes in API.md
- Add comments for complex logic
- Update CHANGELOG.md

## Code Review Checklist

- [ ] Code follows standards
- [ ] Tests included and passing
- [ ] No security vulnerabilities
- [ ] Documentation updated
- [ ] No commented-out code
- [ ] Performance impact considered

## Performance Guidelines

- API response time < 200ms
- Database queries < 50ms
- Bundle size < 500KB (gzipped)
- Lighthouse score > 90

## Questions?

Contact: dev@aadhaar-intelligence.gov.in
