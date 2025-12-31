# Inspectrum – Detailed System Design & Architecture

## 1. Overview

Inspectrum is an AI-powered system that allows users to **define qualitative or quantitative dimensions**, generate **synthetic examples**, embed them into a **vector database**, and later **classify real-world text** (e.g., reviews) against those dimensions.

The core idea is:

- Users _define what a dimension means_ (not hard‑coded labels)
- AI helps refine the definition
- The system creates reference vectors
- Future inputs are scored or classified against those references

---

## 2. Core Concepts

### 2.1 Dimension

A **Dimension** represents a conceptual scale or category system.

Examples:

- _Customer Satisfaction_ → Very Bad → Neutral → Excellent
- _Tone of Review_ → Angry → Calm → Excited
- _Severity_ → Low → Medium → High

Each dimension contains:

- A title
- A description
- Multiple scales
- A Pinecone namespace

---

### 2.2 Scale

A **Scale** is one level within a dimension.

Each scale has:

- `label` – Human‑readable name
- `scale_value` – Numeric or ordinal value
- `examples` – AI‑generated reference texts

---

### 2.3 Synthetic Examples

Synthetic examples are **LLM‑generated texts** that strongly represent each scale. They act as _anchors_ in vector space.

Purpose:

- Teach the vector DB what each scale “means”
- Remove dependency on predefined datasets

---

## 3. High-Level Architecture

### 3.1 Components

**Frontend (React + Vite)**

- Dimension creation UI
- Chat-based definition flow (Inspectrum Assistant)
- Job status polling or realtime updates

**Backend (Node.js + Express, MVC)**

- Auth middleware (Supabase JWT)
- Dimension APIs
- Job orchestration
- Worker triggers

**Worker (Python)**

- Synthetic data generation
- Embedding creation
- Pinecone upserts

**Databases & Services**

- Supabase (Postgres + Auth + Realtime)
- Pinecone (Vector DB)
- OpenAI (LLM + Embeddings)

---

## 4. Data Model

### 4.1 `dimensions` table

```sql
id (uuid)
user_id (uuid)
title (text)
slug (text)
description (text)
scales (jsonb)
pinecone_namespace (text)
status (text) -- Processing | Active | Failed
created_at (timestamp)
```

---

### 4.2 `jobs` table

```sql
id (uuid)
user_id (uuid)
dimension_id (uuid)
type (text) -- create | edit | classify
status (text) -- Waiting | Processing | Done | Failed
error (text)
created_at (timestamp)
```

---

## 5. Dimension Creation Flow

### Step 1: Chat-Based Definition

- User chats with Inspectrum Assistant
- Assistant helps:
  - Define title
  - Propose scales
  - Generate example values
- Output is **strict structured JSON**

---

### Step 2: Create Dimension API

`POST /api/dimensions/create`

Backend actions:

1. Validate auth
2. Generate:
   - `dimensionId`
   - `slug`
   - unique `pinecone_namespace`
3. Save dimension with `status = Processing`
4. Create a `job` with `status = Waiting`
5. Return `202 Accepted`

---

### Step 3: Worker Processing

Worker picks up job:

1. Generate synthetic examples per scale
2. Generate embeddings
3. Store embeddings in Pinecone namespace
4. Update dimension status → `Active`
5. Update job → `Done`

---

## 6. Dimension Update Flow

Updating a dimension **does not mutate old embeddings**.

Instead:

- A **new Pinecone namespace** is created
- Dimension status returns to `Processing`
- A new `edit` job is queued

Benefits:

- Safe rollback
- No partial state corruption

---

## 7. Classification Flow

### Step 1: User Input

User submits real text (e.g., a review)

---

### Step 2: Classification Job

`POST /api/classify`

Backend:

- Creates a `classify` job
- Sends text to worker

---

### Step 3: Vector Matching

Worker:

1. Embed input text
2. Query Pinecone namespace
3. Compute similarity per scale
4. Aggregate results

Output example:

```json
{
  "dimension": "Customer Satisfaction",
  "scores": {
    "Very Bad": 0.12,
    "Neutral": 0.48,
    "Excellent": 0.91
  },
  "final_label": "Excellent"
}
```

---

## 8. Why Jobs Are Used

Jobs provide:

- Async processing
- Fault tolerance
- Retry capability
- UI progress tracking

They decouple:

> User experience ⟂ AI processing cost

---

## 9. Realtime & UI Updates

Options:

- Supabase Realtime (preferred)
- WebSockets
- Polling (fallback)

Frontend listens for:

- Job status changes
- Dimension status updates

---

## 10. Security Model

- Supabase JWT verified in backend
- All dimension queries scoped by `user_id`
- Pinecone namespaces are per-dimension

---

## 11. Design Principles

- **User-defined semantics** (not hard-coded labels)
- **AI-assisted structure, not free text**
- **Async-first architecture**
- **Immutable embeddings**
- **Composable dimensions**

---

## 12. Future Extensions

- Multi-dimension classification
- Cross-dimension reasoning
- Active learning (user feedback improves examples)
- Versioned dimensions
- Public dimension marketplace

---

## 13. Mental Model (TL;DR)

> “Inspectrum lets users teach the system _how to think_, then uses vectors to think the same way later.”
