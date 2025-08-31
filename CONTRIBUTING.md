# Contributing to SPADO

Thank you for your interest in contributing to the Sustainable Peace and Development Organization (SPADO) project! This guide will help you get started with contributing to our codebase.

## 📋 Table of Contents

- [Code of Conduct](#code-of-conduct)
- [Getting Started](#getting-started)
- [Development Workflow](#development-workflow)
- [Coding Standards](#coding-standards)
- [Testing Guidelines](#testing-guidelines)
- [Pull Request Process](#pull-request-process)
- [Issue Reporting](#issue-reporting)
- [Documentation](#documentation)
- [Community](#community)

## 🤝 Code of Conduct

We are committed to providing a welcoming and inclusive environment for all contributors. Please read and follow our Code of Conduct:

### Our Pledge
- Use welcoming and inclusive language
- Be respectful of differing viewpoints and experiences
- Gracefully accept constructive criticism
- Focus on what is best for the community
- Show empathy towards other community members

### Unacceptable Behavior
- Harassment, discrimination, or offensive comments
- Personal attacks or trolling
- Publishing private information without permission
- Any conduct that could reasonably be considered inappropriate

## 🚀 Getting Started

### Prerequisites
Before contributing, ensure you have:
- Read the [README.md](README.md) and [INSTALLATION.md](INSTALLATION.md)
- Set up your local development environment
- Familiarized yourself with the project structure

### First-Time Setup
1. **Fork the repository** on GitHub
2. **Clone your fork** locally:
   ```bash
   git clone https://github.com/your-username/spado.git
   cd spado
   ```
3. **Add upstream remote**:
   ```bash
   git remote add upstream https://github.com/original-org/spado.git
   ```
4. **Follow installation guide** to set up development environment

### Areas for Contribution
- **Backend Development**: Django models, views, APIs
- **Frontend Development**: React components, UI/UX improvements
- **Page Builder**: Widget development, editor enhancements
- **Documentation**: Guides, API docs, code comments
- **Testing**: Unit tests, integration tests, end-to-end tests
- **Bug Fixes**: Issue resolution and debugging
- **Performance**: Optimization and scalability improvements

## 🔄 Development Workflow

### Branch Strategy
We use **Git Flow** with the following branches:
- `main`: Production-ready code
- `develop`: Integration branch for features
- `feature/*`: New features
- `bugfix/*`: Bug fixes
- `hotfix/*`: Critical production fixes

### Workflow Steps
1. **Sync with upstream**:
   ```bash
   git checkout develop
   git pull upstream develop
   ```

2. **Create feature branch**:
   ```bash
   git checkout -b feature/your-feature-name
   ```

3. **Make changes and commit**:
   ```bash
   git add .
   git commit -m "feat: add new feature description"
   ```

4. **Push to your fork**:
   ```bash
   git push origin feature/your-feature-name
   ```

5. **Create Pull Request** on GitHub

### Commit Message Convention
We follow **Conventional Commits** specification:

```
<type>[optional scope]: <description>

[optional body]

[optional footer(s)]
```

#### Types
- `feat`: New feature
- `fix`: Bug fix
- `docs`: Documentation changes
- `style`: Code style changes (formatting, etc.)
- `refactor`: Code refactoring
- `test`: Adding or updating tests
- `chore`: Maintenance tasks

#### Examples
```bash
feat(api): add testimonial approval endpoint
fix(frontend): resolve navigation dropdown issue
docs(readme): update installation instructions
test(core): add unit tests for blog models
```

## 📏 Coding Standards

### Python/Django Standards

#### Code Style
- Follow **PEP 8** style guide
- Use **Black** for code formatting
- Use **isort** for import sorting
- Maximum line length: 88 characters

#### Setup Pre-commit Hooks
```bash
pip install pre-commit black isort flake8
pre-commit install
```

#### Django Best Practices
- Use class-based views where appropriate
- Follow Django naming conventions
- Write docstrings for all functions and classes
- Use Django's built-in security features
- Implement proper error handling

#### Example Code Style
```python
from django.db import models
from django.contrib.auth.models import User


class BlogPost(models.Model):
    """Model representing a blog post."""
    
    title = models.CharField(
        max_length=200,
        help_text="The title of the blog post"
    )
    author = models.ForeignKey(
        User,
        on_delete=models.CASCADE,
        related_name='blog_posts'
    )
    created_at = models.DateTimeField(auto_now_add=True)
    
    class Meta:
        ordering = ['-created_at']
        verbose_name = "Blog Post"
        verbose_name_plural = "Blog Posts"
    
    def __str__(self):
        return self.title
    
    def get_absolute_url(self):
        """Return the absolute URL for this blog post."""
        return f"/blog/{self.slug}/"
```

### TypeScript/React Standards

#### Code Style
- Use **Prettier** for formatting
- Use **ESLint** for linting
- Follow **React Hooks** patterns
- Use **TypeScript** for type safety

#### Setup ESLint and Prettier
```bash
cd frontend
npm install --save-dev eslint prettier @typescript-eslint/parser @typescript-eslint/eslint-plugin
```

#### React Best Practices
- Use functional components with hooks
- Implement proper prop types with TypeScript
- Follow component composition patterns
- Use meaningful component and variable names
- Implement error boundaries

#### Example Component
```tsx
import React, { useState, useEffect } from 'react';
import { BlogPost } from '../types/api';
import { blogAPI } from '../services/api';

interface BlogListProps {
  category?: string;
  limit?: number;
}

export const BlogList: React.FC<BlogListProps> = ({ 
  category, 
  limit = 10 
}) => {
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        setLoading(true);
        const data = await blogAPI.getPosts({ category, limit });
        setPosts(data);
      } catch (err) {
        setError('Failed to load blog posts');
      } finally {
        setLoading(false);
      }
    };

    fetchPosts();
  }, [category, limit]);

  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error}</div>;

  return (
    <div className="blog-list">
      {posts.map(post => (
        <article key={post.id} className="blog-post">
          <h2>{post.title}</h2>
          <p>{post.excerpt}</p>
        </article>
      ))}
    </div>
  );
};
```

### CSS/Styling Standards
- Use **Tailwind CSS** utility classes
- Follow **BEM methodology** for custom CSS
- Use **CSS modules** for component-specific styles
- Ensure responsive design (mobile-first)
- Maintain consistent spacing and typography

## 🧪 Testing Guidelines

### Backend Testing

#### Test Structure
```python
from django.test import TestCase
from django.contrib.auth.models import User
from core.models import BlogPost


class BlogPostModelTest(TestCase):
    """Test cases for BlogPost model."""
    
    def setUp(self):
        """Set up test data."""
        self.user = User.objects.create_user(
            username='testuser',
            email='test@example.com',
            password='testpass123'
        )
    
    def test_blog_post_creation(self):
        """Test creating a blog post."""
        post = BlogPost.objects.create(
            title='Test Post',
            content='Test content',
            author=self.user
        )
        self.assertEqual(post.title, 'Test Post')
        self.assertEqual(post.author, self.user)
    
    def test_blog_post_str_method(self):
        """Test string representation of blog post."""
        post = BlogPost.objects.create(
            title='Test Post',
            author=self.user
        )
        self.assertEqual(str(post), 'Test Post')
```

#### Running Tests
```bash
# Run all tests
python manage.py test

# Run specific app tests
python manage.py test core

# Run with coverage
coverage run --source='.' manage.py test
coverage report
```

### Frontend Testing

#### Test Structure
```tsx
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { BlogList } from '../BlogList';
import { blogAPI } from '../../services/api';

// Mock API
jest.mock('../../services/api');
const mockBlogAPI = blogAPI as jest.Mocked<typeof blogAPI>;

describe('BlogList Component', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('renders loading state initially', () => {
    mockBlogAPI.getPosts.mockImplementation(() => new Promise(() => {}));
    
    render(<BlogList />);
    
    expect(screen.getByText('Loading...')).toBeInTheDocument();
  });

  it('renders blog posts after loading', async () => {
    const mockPosts = [
      { id: 1, title: 'Test Post', excerpt: 'Test excerpt' }
    ];
    mockBlogAPI.getPosts.mockResolvedValue(mockPosts);

    render(<BlogList />);

    await waitFor(() => {
      expect(screen.getByText('Test Post')).toBeInTheDocument();
    });
  });
});
```

#### Running Frontend Tests
```bash
cd frontend
npm test
npm run test:coverage
```

### Testing Requirements
- **Unit Tests**: All models, views, and components
- **Integration Tests**: API endpoints and user workflows
- **E2E Tests**: Critical user journeys
- **Minimum Coverage**: 80% for new code

## 📝 Pull Request Process

### Before Submitting
1. **Ensure tests pass**:
   ```bash
   # Backend
   python manage.py test
   
   # Frontend
   cd frontend && npm test
   ```

2. **Run linting**:
   ```bash
   # Backend
   flake8 .
   black --check .
   
   # Frontend
   cd frontend && npm run lint
   ```

3. **Update documentation** if needed

### PR Template
When creating a PR, use this template:

```markdown
## Description
Brief description of changes made.

## Type of Change
- [ ] Bug fix
- [ ] New feature
- [ ] Breaking change
- [ ] Documentation update

## Testing
- [ ] Tests pass locally
- [ ] New tests added for new functionality
- [ ] Manual testing completed

## Screenshots (if applicable)
Add screenshots for UI changes.

## Checklist
- [ ] Code follows style guidelines
- [ ] Self-review completed
- [ ] Documentation updated
- [ ] No merge conflicts
```

### Review Process
1. **Automated checks** must pass
2. **Code review** by maintainers
3. **Testing** in staging environment
4. **Approval** by project maintainers
5. **Merge** to develop branch

### Review Criteria
- Code quality and style compliance
- Test coverage and functionality
- Documentation completeness
- Performance impact
- Security considerations

## 🐛 Issue Reporting

### Bug Reports
When reporting bugs, include:

#### Bug Report Template
```markdown
**Bug Description**
Clear description of the bug.

**Steps to Reproduce**
1. Go to '...'
2. Click on '...'
3. See error

**Expected Behavior**
What should happen.

**Actual Behavior**
What actually happens.

**Environment**
- OS: [e.g., Windows 10]
- Browser: [e.g., Chrome 91]
- Version: [e.g., v1.2.3]

**Screenshots**
Add screenshots if applicable.

**Additional Context**
Any other relevant information.
```

### Feature Requests
For new features, include:

#### Feature Request Template
```markdown
**Feature Description**
Clear description of the proposed feature.

**Problem Statement**
What problem does this solve?

**Proposed Solution**
How should this feature work?

**Alternatives Considered**
Other solutions you've considered.

**Additional Context**
Mockups, examples, or references.
```

### Issue Labels
- `bug`: Something isn't working
- `enhancement`: New feature or improvement
- `documentation`: Documentation related
- `good first issue`: Good for newcomers
- `help wanted`: Extra attention needed
- `priority-high`: High priority issue

## 📚 Documentation

### Documentation Standards
- Use **Markdown** for all documentation
- Include code examples where applicable
- Keep documentation up-to-date with code changes
- Use clear, concise language
- Include screenshots for UI features

### Documentation Types
- **API Documentation**: Endpoint descriptions and examples
- **User Guides**: How to use features
- **Developer Guides**: Technical implementation details
- **Deployment Guides**: Production setup instructions

### Updating Documentation
- Update relevant docs with code changes
- Add new documentation for new features
- Review and improve existing documentation
- Ensure examples are working and current

## 👥 Community

### Communication Channels
- **GitHub Issues**: Bug reports and feature requests
- **GitHub Discussions**: General questions and ideas
- **Email**: [contact@spado.org](mailto:contact@spado.org)

### Getting Help
- Check existing documentation first
- Search GitHub issues for similar problems
- Ask questions in GitHub Discussions
- Contact maintainers for urgent issues

### Recognition
Contributors will be recognized in:
- **README.md** contributors section
- **CHANGELOG.md** for significant contributions
- **GitHub releases** acknowledgments

## 🏆 Contributor Levels

### New Contributors
- Start with `good first issue` labeled issues
- Focus on documentation improvements
- Small bug fixes and enhancements

### Regular Contributors
- Feature development
- Code reviews
- Testing and quality assurance
- Documentation maintenance

### Core Contributors
- Architecture decisions
- Release management
- Mentoring new contributors
- Project roadmap planning

## 📋 Development Checklist

Before submitting any contribution:

### Code Quality
- [ ] Code follows project style guidelines
- [ ] All tests pass
- [ ] Code is properly documented
- [ ] No console errors or warnings
- [ ] Performance impact considered

### Testing
- [ ] Unit tests added/updated
- [ ] Integration tests pass
- [ ] Manual testing completed
- [ ] Edge cases considered
- [ ] Error handling implemented

### Documentation
- [ ] Code comments added where needed
- [ ] API documentation updated
- [ ] User documentation updated
- [ ] CHANGELOG.md updated
- [ ] README.md updated if needed

### Security
- [ ] No sensitive data exposed
- [ ] Input validation implemented
- [ ] Authentication/authorization checked
- [ ] OWASP guidelines followed
- [ ] Dependencies are secure

---

Thank you for contributing to SPADO! Your efforts help us build better tools for sustainable peace and development. 🌍✌️
