"""Pytest fixtures and configuration."""
import pytest
import subprocess
import time
import socket


@pytest.fixture
def mock_product():
    """Single product fixture."""
    return {
        "id": "1",
        "name": "Wireless Headphones",
        "price": 79.99,
        "category": "electronics",
        "image": "/headphones.jpg",
        "rating": 4.5,
        "in_stock": True,
        "description": "High-quality wireless headphones"
    }


@pytest.fixture
def mock_products():
    """Multiple products fixture."""
    return [
        {
            "id": "1",
            "name": "Wireless Headphones",
            "price": 79.99,
            "category": "electronics",
            "rating": 4.5,
            "in_stock": True
        },
        {
            "id": "2",
            "name": "Cotton T-Shirt",
            "price": 24.99,
            "category": "clothing",
            "rating": 4.2,
            "in_stock": True
        },
        {
            "id": "3",
            "name": "Plant Pot",
            "price": 34.99,
            "category": "home",
            "rating": 4.0,
            "in_stock": True
        },
        {
            "id": "4",
            "name": "Out of Stock Item",
            "price": 49.99,
            "category": "electronics",
            "rating": 3.8,
            "in_stock": False
        }
    ]


@pytest.fixture
def mock_cart_item():
    """Single cart item fixture."""
    return {
        "id": "1",
        "name": "Wireless Headphones",
        "price": 79.99,
        "quantity": 1
    }


@pytest.fixture
def mock_empty_cart():
    """Empty cart fixture."""
    return {
        "items": [],
        "subtotal": 0,
        "tax": 0,
        "shipping": 0,
        "total": 0
    }


@pytest.fixture
def mock_cart(mock_cart_item):
    """Cart with single item fixture."""
    return {
        "items": [mock_cart_item],
        "subtotal": 79.99,
        "tax": 6.40,
        "shipping": 0,
        "total": 86.39
    }


@pytest.fixture
def mock_cart_multiple():
    """Cart with multiple items fixture."""
    return {
        "items": [
            {"id": "1", "name": "Headphones", "price": 79.99, "quantity": 2},
            {"id": "2", "name": "T-Shirt", "price": 24.99, "quantity": 1},
            {"id": "3", "name": "Plant Pot", "price": 34.99, "quantity": 1}
        ],
        "subtotal": 219.96,
        "tax": 17.60,
        "shipping": 0,
        "total": 237.56
    }


@pytest.fixture
def checkout_form_valid():
    """Valid checkout form fixture."""
    return {
        "email": "customer@example.com",
        "phone": "(555) 123-4567",
        "address": "123 Main St",
        "city": "New York",
        "zip": "10001",
        "card_number": "4532015112830366",
        "card_expiry": "12/25",
        "card_cvc": "123"
    }


@pytest.fixture
def checkout_form_invalid():
    """Invalid checkout form fixture."""
    return {
        "email": "invalid-email",
        "phone": "123",
        "address": "",
        "city": "New York",
        "zip": "100",
        "card_number": "1234567890123456",
        "card_expiry": "01/20",
        "card_cvc": "12"
    }


@pytest.fixture(scope="session", autouse=True)
def dev_server():
    """Starts the local Vite dev server dynamically for E2E tests if it's not already running."""
    # Check if port 3000 is already in use
    is_port_in_use = False
    try:
        with socket.create_connection(("localhost", 3000), timeout=0.5):
            is_port_in_use = True
    except OSError:
        pass

    if is_port_in_use:
        # Port is already in use, assume dev server is already running
        yield
        return

    # Start the Vite dev server
    process = subprocess.Popen(
        ["npm", "run", "dev"],
        stdout=subprocess.PIPE,
        stderr=subprocess.PIPE,
        shell=True
    )
    
    # Wait for the server port (3000) to become active
    port_open = False
    for _ in range(30):
        try:
            with socket.create_connection(("localhost", 3000), timeout=0.5):
                port_open = True
                break
        except OSError:
            time.sleep(0.5)
            
    if not port_open:
        process.terminate()
        raise RuntimeError("Vite dev server failed to start on port 3000")
        
    yield
    
    # Terminate the server after testing
    process.terminate()
    try:
        process.wait(timeout=2)
    except subprocess.TimeoutExpired:
        process.kill()

