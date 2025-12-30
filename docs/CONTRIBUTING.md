# Contributing to Weather Dashboard

Thank you for your interest in contributing! This document provides guidelines and instructions for contributing to the project.

## Code of Conduct

- Be respectful and inclusive
- Welcome different perspectives
- Report issues professionally
- Help others learn and grow

## How to Contribute

### 1. Reporting Bugs

Found a bug? Please create an issue with:
- **Title**: Clear, concise description
- **Description**: What happened and what you expected
- **Steps to Reproduce**: How to reproduce the issue
- **Environment**: Browser, OS, device type
- **Screenshots**: If applicable

Example:
```
Title: Historical data download produces invalid CSV

Description: When downloading historical data with solar parameters, 
the CSV file contains duplicate headers.

Steps:
1. Go to Historical tab
2. Select Solar Analysis profile
3. Click Visualize History
4. Click Download CSV

Environment:
- Chrome 120 on macOS
```

### 2. Suggesting Features

Have an idea? Submit a feature request:
- **Title**: What feature you want
- **Description**: Why it would be useful
- **Use Case**: How you would use it
- **Alternative Solutions**: What you tried instead

### 3. Code Contributions

#### Prerequisites
- Fork the repository
- Clone your fork locally
- Create a feature branch

#### Development Setup
```bash
git clone https://github.com/YOUR-USERNAME/weather-dashboard.git
cd weather-dashboard
npm install
npm start
```

#### Making Changes

1. **Follow Code Style**
   - Use 2-space indentation
   - Use meaningful variable names
   - Add comments for complex logic
   - Write clean, readable code

2. **Test Your Changes**
   - Test in multiple browsers
   - Test on mobile devices
   - Run existing tests
   - Add new tests for new features

3. **Keep Changes Focused**
   - One feature or fix per PR
   - Keep commits atomic and logical
   - Write clear commit messages

#### Commit Messages

```
[type] Brief description (50 chars or less)

Detailed explanation of what changed and why.
- Use bullet points for lists
- Reference issues: Fixes #123
- Keep lines under 72 characters

[type] can be:
- feat: new feature
- fix: bug fix
- docs: documentation only
- style: formatting/whitespace
- refactor: restructuring code
- perf: performance improvement
- test: adding/updating tests
```

#### Pull Request Process

1. **Update your fork**
   ```bash
   git fetch upstream
   git rebase upstream/main
   ```

2. **Push your branch**
   ```bash
   git push origin feature-name
   ```

3. **Create Pull Request**
   - Title: Short, descriptive
   - Description: What and why
   - Screenshots: For UI changes
   - Checklist: Testing, documentation

4. **Respond to Reviews**
   - Make requested changes
   - Push additional commits
   - Re-request review when done

### 4. Documentation Contributions

Help improve documentation:
- Fix typos and grammatical errors
- Clarify confusing sections
- Add examples
- Update outdated information
- Add translated versions (if you know another language)

**Documentation files:**
- `README.md` - Project overview
- `docs/USAGE.md` - User guide
- `docs/API.md` - API documentation
- `docs/DEVELOPMENT.md` - Developer guide

### 5. Translation Contributions

Help translate the application:
1. Create translations for UI strings
2. Add language selector
3. Document language additions
4. Submit as feature PR

## Project Goals & Direction

### Current Priorities
1. Improve accuracy of solar calculations
2. Add more meteorological parameters
3. Enhance historical data analysis
4. Improve mobile experience
5. Add offline capability

### Future Roadmap
- [ ] Multi-language support
- [ ] User accounts and saved preferences
- [ ] Custom parameter combinations
- [ ] Advanced analytics and reports
- [ ] API for external integrations
- [ ] Real-time data monitoring
- [ ] Subscription service for extended data

### Long-term Vision
A comprehensive, user-friendly weather analysis platform that serves:
- Scientists and researchers
- Energy professionals (solar/wind)
- Environmental consultants
- Weather enthusiasts
- Educational institutions

## Testing Guidelines

### What to Test
- Forecast functionality
- Historical data retrieval
- Chart generation and display
- CSV export format
- Geolocation functionality
- Error handling
- UI responsiveness
- Cross-browser compatibility

### Testing Checklist
- [ ] Feature works as intended
- [ ] No console errors
- [ ] No memory leaks (checked with DevTools)
- [ ] Charts display correctly
- [ ] Data exports properly
- [ ] Mobile responsive
- [ ] Accessible to keyboard navigation
- [ ] Error messages are helpful

## Code Review Process

### What Reviewers Look For
1. **Functionality**: Does it work correctly?
2. **Quality**: Is the code clean and maintainable?
3. **Tests**: Are there appropriate tests?
4. **Documentation**: Is it well documented?
5. **Performance**: Does it impact performance?
6. **Security**: Are there security concerns?

### Reviewer Responsibilities
- Provide constructive feedback
- Ask clarifying questions
- Suggest improvements
- Approve when satisfied
- Be respectful and helpful

### Author Responsibilities
- Respond to feedback professionally
- Make requested changes
- Ask for clarification if needed
- Thank reviewers for their time

## Issues We Need Help With

### Good for Beginners
- [ ] Improve error messages
- [ ] Add new weather code descriptions
- [ ] Add comments to code
- [ ] Update documentation
- [ ] Fix typos
- [ ] Improve UI styling

### Intermediate
- [ ] Refactor functions
- [ ] Optimize performance
- [ ] Add more parameters
- [ ] Improve accessibility
- [ ] Add unit tests

### Advanced
- [ ] Build tools integration
- [ ] State management
- [ ] Service workers
- [ ] PWA features
- [ ] Backend service

## Getting Help

### Resources
- [Project Wiki](https://github.com/yourusername/weather-dashboard/wiki)
- [API Docs](docs/API.md)
- [Development Guide](docs/DEVELOPMENT.md)
- [Issues](https://github.com/yourusername/weather-dashboard/issues)
- [Discussions](https://github.com/yourusername/weather-dashboard/discussions)

### Communication Channels
- **Issues**: Bug reports and feature requests
- **Discussions**: Questions and ideas
- **Email**: For security issues only

## Recognition

We recognize all contributions:
- Code contributions
- Bug reports
- Feature suggestions
- Documentation improvements
- Design help
- Testing and feedback

Contributors are added to:
- `README.md` contributors section
- GitHub contributors page
- Release notes (for significant contributions)

## Questions?

Don't hesitate to ask:
- Open a discussion issue
- Ask in existing issue
- Email maintainers
- Check documentation first

## License

By contributing, you agree that your contributions will be licensed under the project's MIT License.

---

Thank you for helping make Weather Dashboard better! 🙌
