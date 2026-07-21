# Barter Bay E-Commerce Testing Project

A professional e-commerce testing project built with Python pytest.

## About

Comprehensive testing project for e-commerce platform including:
- **Unit Tests** (50+ cases) - Utilities, services, validation
- **Integration Tests** (11 cases) - Cart flows, checkout flows
- **Test Coverage** - >80% target

## Quick Start

### Install Dependencies
```bash
pip install pytest pytest-cov pytest-playwright
playwright install chromium
```

### Run Tests
```bash
# Run all tests (unit, integration, and E2E)
pytest

# Run excluding E2E (only unit and integration)
pytest -m "not e2e"
```

### Run with Coverage
```bash
pytest --cov=src --cov-report=html -m "not e2e"
```


## Project Structure

```
src/
├── utils/              # Utility functions
│   ├── calculations.py
│   ├── validation.py
│   ├── formatters.py
│   └── constants.py
├── services/           # Business logic
│   ├── product_service.py
│   ├── cart_service.py
│   └── checkout_service.py
└── models/             # Data models

tests/
├── unit/               # Unit tests (50+ cases)
│   ├── test_calculations.py
│   ├── test_validation.py
│   ├── test_formatters.py
│   ├── test_cart_service.py
│   └── test_product_service.py
├── integration/        # Integration tests (11 cases)
│   ├── test_cart_flow.py
│   └── test_checkout_flow.py
├── e2e/                # Playwright Python E2E tests (4 cases)
│   └── test_portfolio_ui.py
└── conftest.py         # Fixtures & dev server
```

## Features Tested

✅ **Pricing & Calculations**
- Tax (8%), Shipping ($9.99), Totals, Discounts

✅ **Validation**
- Email, Phone, ZIP, Card (Luhn), CVC, Form validation

✅ **Formatting**
- Currency, Dates, Phone, Card numbers, Text utilities

✅ **Cart Operations**
- Add, Remove, Update quantities, Calculate totals

✅ **Product Management**
- List, Search, Filter, Sort

✅ **Checkout**
- Form validation, Order creation, Payment processing

## Test Statistics

| Metric | Value |
|--------|-------|
| Unit Tests | 50+ |
| Integration Tests | 11 |
| E2E Tests | 4 |
| Total Tests | 96+ |
| Coverage Target | >80% |

## Testing Guide

See [TESTING.md](./docs/TESTING.md) for complete testing documentation.

## Available Commands

```bash
pytest                          # Run all tests (including E2E)
pytest -m "not e2e"             # Run all tests except E2E
pytest tests/e2e/               # Run E2E tests only
pytest --cov=src -m "not e2e"   # Run unit/integration with coverage
pytest tests/unit/              # Run unit tests only
pytest tests/integration/       # Run integration tests only
pytest tests/unit/test_calculations.py  # Run specific test file
pytest -v                       # Verbose output
pytest -s                       # Show print statements
```

## Fixtures

Common test fixtures in `tests/conftest.py`:
- `mock_product` - Single product
- `mock_products` - Product list
- `mock_cart` - Cart with items
- `mock_empty_cart` - Empty cart

## Best Practices

1. Test behavior, not implementation
2. Keep tests isolated and independent
3. Use descriptive test names
4. Mock external dependencies
5. Maintain >80% code coverage
6. Test edge cases and error conditions

## Contributing

1. Write tests first (TDD)
2. Implement feature
3. Ensure all tests pass
4. Maintain coverage
5. Update documentation

## License

Part of Barter Bay e-commerce learning project.
