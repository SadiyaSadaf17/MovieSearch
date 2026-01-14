# Contributing to MovieSearch

Thank you for your interest in contributing to MovieSearch! This document provides guidelines and instructions for contributing.

## 🤝 How to Contribute

### Reporting Bugs

If you find a bug, please create an issue with:
- Clear title and description
- Steps to reproduce
- Expected vs actual behavior
- Screenshots if applicable
- Environment details (OS, browser, Node version)

### Suggesting Features

Feature requests are welcome! Please include:
- Clear description of the feature
- Use case and benefits
- Possible implementation approach
- Any relevant examples

### Code Contributions

1. **Fork the repository**
2. **Create a feature branch**
   ```bash
   git checkout -b feature/amazing-feature
   ```
3. **Make your changes**
4. **Test thoroughly**
5. **Commit with clear messages**
   ```bash
   git commit -m "Add amazing feature"
   ```
6. **Push to your fork**
   ```bash
   git push origin feature/amazing-feature
   ```
7. **Open a Pull Request**

## 📝 Coding Standards

### JavaScript
- Use ES6+ features
- Follow functional programming where possible
- Use meaningful variable names
- Add JSDoc comments for functions
- Handle errors appropriately

### CSS
- Use CSS custom properties
- Follow BEM-like naming
- Mobile-first responsive design
- Keep specificity low

### Commit Messages
- Use present tense ("Add feature" not "Added feature")
- Keep first line under 50 characters
- Add detailed description if needed

Example:
```
Add voice search feature

- Implement Web Speech API integration
- Add visual feedback during recording
- Include browser compatibility check
```

## 🧪 Testing

Before submitting a PR:
- [ ] Test on Chrome, Firefox, Safari
- [ ] Test responsive design (mobile, tablet, desktop)
- [ ] Test all new features
- [ ] Check for console errors
- [ ] Verify no breaking changes

## 📚 Documentation

Update documentation when:
- Adding new features
- Changing API endpoints
- Modifying environment variables
- Updating dependencies

## 🐛 Bug Fix Process

1. Identify the bug
2. Create a failing test (if applicable)
3. Fix the bug
4. Verify fix with test
5. Update documentation
6. Submit PR

## ✨ Feature Development

1. Discuss feature in issue first
2. Get approval before significant work
3. Follow existing code patterns
4. Add documentation
5. Update README if needed

## 🚫 What Not to Do

- Don't commit API keys or secrets
- Don't include `node_modules/`
- Don't commit database files
- Don't make unrelated changes in same PR
- Don't break existing functionality

## 📋 Pull Request Checklist

- [ ] Code follows project style
- [ ] Tests pass
- [ ] Documentation updated
- [ ] No console errors
- [ ] Responsive design works
- [ ] Accessible (ARIA, keyboard nav)
- [ ] No security vulnerabilities
- [ ] Performance not degraded

## 🎯 Priority Areas

Current focus areas:
- Performance optimization
- Accessibility improvements
- Unit/E2E tests
- Mobile experience
- Offline support

## 📞 Questions?

- Open an issue for discussion
- Check existing issues first
- Be respectful and constructive

## 🙏 Recognition

Contributors will be:
- Listed in CONTRIBUTORS.md
- Mentioned in release notes
- Credited in commit history

Thank you for helping make MovieSearch better! 🎬
