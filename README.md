# Lab: Building a Front-to-Back Event Catalog

A small full-stack demo: a Flask JSON API on the back end and a vanilla
JS/HTML page on the front end. Visitors see a list of events and can add
new ones via a form — submissions appear immediately without a page reload.

## Learning Goals

- Serve a homepage using Flask
- Create API routes that return and accept JSON
- Handle GET and POST requests on the back end
- Connect a Flask back end to a static front end
- Pass all provided back end tests

---

## Setup Instructions

### 1. Clone the Repository

```bash
git clone <repo-url>
cd course-8-module-6-connect-client-server-lab
```

### 2. Create Your Environment

**Using Pipenv:**
```bash
pipenv install
pipenv shell
```

This installs Flask, Flask-CORS, and pytest from the `Pipfile`.

---

## Running the App

Start the Flask server:

```bash
python app.py
```

The API will be available on `http://localhost:5000`.

Then open `client/index.html` in your browser to view the front end. The page
fetches `/events` on load and POSTs to `/events` when the form is submitted.
CORS is enabled on the server so the browser can call the API from a
`file://` page or a different origin.

---

## API Reference

| Method | Path      | Body                  | Response                                                | Status |
|--------|-----------|-----------------------|---------------------------------------------------------|--------|
| GET    | `/`       | —                     | `{"message": "Welcome!"}`                               | 200    |
| GET    | `/events` | —                     | `[{"id": 1, "title": "..."}, ...]`                      | 200    |
| POST   | `/events` | `{"title": "..."}`    | `{"id": <n>, "title": "..."}`                           | 201    |
| POST   | `/events` | `{}` or missing title | `{"error": "Missing title."}`                           | 400    |

Events live in an in-memory Python list, so they reset every time the
server restarts.

---

## Running the Tests

To check your work, run:

```bash
pytest
```

All tests must pass to complete the lab.

---

## Your Tasks

- [x] Implement the `/` route to return a welcome message in JSON
- [x] Implement a `GET /events` route that returns all event data
- [x] Implement a `POST /events` route that accepts a new event and returns it with status 201
- [x] Return a `400 Bad Request` if required data is missing in a POST

---

## File Structure

```
.
├── client/
│   ├── index.html      # Form + event list markup
│   ├── styles.css
│   └── script.js       # Fetches /events and handles form submit
├── app.py              # Flask app with the three routes
├── tests/
│   └── test_app.py
├── Pipfile
├── Pipfile.lock
├── README.md
```

---

Good luck!
