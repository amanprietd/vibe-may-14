# Toto Random Number Generator

## Overview

A simple web application to generate random numbers for a lottery game, commonly known as "Toto". The application uses a Web Component to encapsulate the functionality.

## Features

*   **Random Number Generation:** Generates a set of 6 unique random numbers from 1 to 49.
*   **Display:** Displays the generated numbers in a clear and readable format.
*   **Web Component:** The entire application is a self-contained `<toto-generator>` element.

## Project Structure

*   `index.html`: The main entry point, which loads the web component.
*   `main.js`: Contains the definition of the `<toto-generator>` custom element.
*   `style.css`: Provides global styles for the application.
*   `blueprint.md`: This file.

## Design and Features

### Version 1.0 (Initial)
*   Basic HTML structure with a button and a container for numbers.
*   CSS for basic styling of the button and number display.
*   JavaScript to generate 6 random numbers between 1 and 49 on button click.

### Version 1.2 (Current)
*   **Day and Night Themes:** Implemented a toggleable theme system using CSS Variables.
*   **Theme Toggle UI:** Added a modern slider switch at the top right of the page to switch between themes.
*   **Persistence:** The user's theme preference is saved in `localStorage` and restored on subsequent visits.
*   **Dynamic Styling:** The Web Component seamlessly adapts to the global theme by leveraging inherited CSS variables.
*   **Smooth Transitions:** Added CSS transitions for background and color changes to provide a polished feel.

## Current Plan

*This section outlines the plan for the *current* requested change.*

**Goal:** Implement a day and night version of the UI.

**Steps:**

1.  **[Done]** **Define Theme Variables (`style.css`):** Set up `:root` and `.dark-theme` variables for all UI colors.
2.  **[Done]** **Style Theme Toggle (`style.css`):** Create a modern slider UI for the theme switch.
3.  **[Done]** **Update HTML (`index.html`):** Add the toggle switch element to the top right of the page.
4.  **[Done]** **Refactor Component Styles (`main.js`):** Update `TotoGenerator` internal styles to use CSS variables.
5.  **[Done]** **Implement Theme Logic (`main.js`):** Add logic to toggle the theme class and persist preference in `localStorage`.
6.  **[Done]** **Update Blueprint:** Document the changes in this file.
