BookFlow — Smart Bookshelf

Turn a book title into a full literary analysis: an AI-generated summary, genre tags and three curated recommendations, all saved to your personal reading catalog.

**Overview

BookFlow started from my love of reading. I wanted one organized place for every book on my reading list. I didn't want a static note: I wanted an interactive tool that analyzes each title on its own and gives me useful context right away.
The core of the project is an automated end-to-end pipeline. It takes a minimal input (book title, author and optional personal notes) and turns it into a structured literary analysis, which is then stored in a relational database.

**Key features
-  One-click analysis: enter a title and an author, click Analyze, and you're done.
-  AI-generated summary tailored to the book and enriched with real bibliographic metadata.
- Automatic genre and tag classification.
- Three curated recommendations, each with its own reasoning card.
- Personal notes saved next to every book.
- Persistent catalog in PostgreSQL, so every analysis can be traced.
- Resilient workflow with built-in retry policies in n8n.

**flowchart LR
    A[React 19 + TypeScript client] -- POST JSON --> B[n8n Webhook<br/>self-hosted on Docker]
    B --> C[(PostgreSQL<br/>insert initial record)]
    C --> D[Google Books API<br/>metadata & synopsis]
    D --> E[Google Gemini Flash<br/>structured JSON analysis]
    E --> F[(PostgreSQL<br/>update record)]
    F --> G[Respond to Webhook]
    G -- normalized JSON --> A

**Tech stack
      Layer	Technology
      Frontend	React 19, TypeScript
      Workflow orchestration	n8n (self-hosted via Docker): Webhook and Respond to Webhook nodes, JavaScript expression parsing, built-in retry policies
      Database	PostgreSQL, with a schema I designed myself
      Metadata	Google Books API
      AI	Google Gemini (Flash family)
      UI/UX design	Figma


**End-to-End Workflow
Client trigger The user enters a title, an author and optional notes, then clicks Analyze. The client sends a POST JSON payload to the n8n Webhook.
Initial persistence & metadata enrichment n8n receives the payload, saves an initial record to PostgreSQL and queries the Google Books API for bibliographic metadata and a synopsis.
Structured AI analysis Google Gemini processes the combined data and returns strictly structured JSON with these fields: ai_summary, genre, tags, ai_recommendations.
Database update & response n8n updates the PostgreSQL record. The Respond to Webhook node then returns the normalized JSON to the frontend, which renders the summary card and the three recommended books.


**UI Design & AI-Accelerated Development

I designed the entire user interface by hand in Figma. I built every visual component from scratch and defined the user flow before writing any code.
To speed up frontend development, I used an AI-assisted workflow. Starting from my Figma designs, I used AI code generation to scaffold the React interface. Then I connected it myself to the custom n8n orchestration workflow and the PostgreSQL database.
This let me put most of my effort into the parts that matter most:
    Data modeling: schema design and the structure of the AI output
    End-to-end system integration: client ↔ n8n ↔ external APIs ↔ database
    UI/UX: a clean, readable experience built around the reader

**Project Structure

bookflow/
├── src/                  # React + TypeScript client
├── n8n/                  # Exported n8n workflow (JSON)
├── database/             # PostgreSQL schema
├── docs/screenshots/     # README images
└── README.md
