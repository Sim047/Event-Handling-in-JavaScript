# Interactive Web Page Project

## Overview
This project demonstrates a basic interactive web page that includes:

- A custom validated sign-up form with username, email, and password fields.
- A dark mode toggle feature.
- A dynamic to-do list where users can add and remove tasks interactively.
- Custom form validation using JavaScript (no HTML5 built-in validation).
- Basic styling for readability and user experience.

## Files

1. **index.html**  
   The main HTML file containing the structure of the web page:
   - Header with title
   - Sign-up form section
   - Interactive features section (dark mode toggle and to-do list)

2. **script.js**  
   JavaScript file handling:
   - Custom form validation and submission
   - Dark mode toggling
   - Dynamic to-do list management (adding/removing tasks)

3. **style.css**  
   Optional CSS for styling:
   - Layout and typography
   - Dark mode styles
   - Form error messages and success message
   - To-do list styling

## How to Use

1. Place all three files (`index.html`, `script.js`, and `style.css`) in the same directory.
2. Open `index.html` in any modern browser.
3. Try submitting the sign-up form with invalid inputs to see custom validation errors.
4. Use the "Toggle Dark Mode" button to switch themes.
5. Add and remove tasks using the to-do list input and buttons.

## Notes

- The form uses JavaScript to validate inputs:
  - Username must be at least 3 characters.
  - Email must match a basic pattern.
  - Password must be at least 6 characters.
- The to-do list allows adding tasks and removing them individually.
- The dark mode toggles between light and dark themes by adding/removing a class on the body.
