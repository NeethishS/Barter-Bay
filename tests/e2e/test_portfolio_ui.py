import pytest
from playwright.sync_api import Page, expect

@pytest.mark.e2e
def test_landing_page_load(page: Page):
    """Verify that the landing page loads successfully, displays the name 'Neethish', and contains student details."""
    page.goto("http://localhost:3000")
    
    # Assert main heading has text 'Neethish'
    heading = page.locator("h1")
    expect(heading).to_contain_text("Neethish")
    
    # Assert subtitle contains student details
    subtitle = page.locator("text=CSE Student")
    expect(subtitle).to_be_visible()
    
    # Check navigation cards exist
    expect(page.locator("h3:has-text('Projects')")).to_be_visible()
    expect(page.locator("h3:has-text('About Me')")).to_be_visible()


@pytest.mark.e2e
def test_navigation_to_projects(page: Page):
    """Verify clicking the 'View Projects' button correctly navigates to the Projects page."""
    page.goto("http://localhost:3000")
    
    # Click View Projects button on landing page
    page.click("button:has-text('View Projects')")
    
    # Check that we are on the Featured Projects page
    expect(page.locator("h1:has-text('Featured Projects')")).to_be_visible()


@pytest.mark.e2e
def test_theme_toggle(page: Page):
    """Verify clicking the theme toggle switches between dark and light modes."""
    page.goto("http://localhost:3000")
    
    # Find the toggle button
    toggle_button = page.locator("button[aria-label='Toggle theme']")
    expect(toggle_button).to_be_visible()
    
    # Check initial dark class state on html element
    initial_dark = page.eval_on_selector("html", "html => html.classList.contains('dark')")
    
    # Click theme toggle
    toggle_button.click()
    
    # Verify theme has switched
    after_first_click_dark = page.eval_on_selector("html", "html => html.classList.contains('dark')")
    assert after_first_click_dark != initial_dark
    
    # Click theme toggle again
    toggle_button.click()
    
    # Verify theme is back to initial state
    after_second_click_dark = page.eval_on_selector("html", "html => html.classList.contains('dark')")
    assert after_second_click_dark == initial_dark


@pytest.mark.e2e
def test_navigation_bar(page: Page):
    """Verify navigation between landing, about, projects, and contact pages."""
    page.goto("http://localhost:3000")
    
    # 1. Navigate from Landing to About Me
    page.click("h3:has-text('About Me')")
    expect(page.locator("h1:has-text('About Me')")).to_be_visible()
    
    # 2. Navigate from About Me to Projects
    page.click("button:has-text('Projects')")
    expect(page.locator("h1:has-text('Featured Projects')")).to_be_visible()
    
    # 3. Navigate from Projects to Contact
    page.click("button:has-text('Contact')")
    expect(page.locator("h2:has-text('Send a Message')")).to_be_visible()
    
    # 4. Navigate from Contact back to Landing
    page.click("button:has-text('Back to Home')")
    expect(page.locator("h1:has-text('Neethish')")).to_be_visible()
