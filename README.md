# React Counter Demo

A simple React application demonstrating **state management**, **asynchronous state updates**, and **state as a snapshot** using the `useState` hook.

## Features

- **Increment**: Increases the count by 1.
- **Increment After Delay**: Increases the count by 1 after a 2-second delay.
- **Increment Twice**: Demonstrates batching; attempts to increment count by 2 immediately.
- **Correct Increment Twice**: Correctly increments count by 2 using a state updater function.

## Setup

1. Clone the repository:

```bash
git clone <your-repo-url>
cd react-counter-demo
```
2. Install dependencies:
    npm install

3. Run the app:
    npm start

Open http://localhost:3000 to view it in the browser.

Run the tests:
    npm test


Tests cover:
    Normal cases (increment, delayed increment, correct increment twice)

    Edge cases (no clicks, delayed increment before timeout, multiple correct increments)

* Notes

    The Increment Twice button demonstrates how React batches multiple state updates and why using the updater function is sometimes necessary.

    The Increment After Delay button shows how asynchronous state updates require care to use the latest state snapshot.