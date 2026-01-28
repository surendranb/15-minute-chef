# Product Requirements Document (PRD): 15-Minute Chef

## 1. Executive Summary
**Concept:** A zero-retention AI utility that turns a fridge photo into 3 healthy, 15-minute dinner options.
**USP:** Speed, Privacy, and Decision-Reduction.
**Design Philosophy:** "Lightweight is the Design." No persistence of user content. Data is ephemeral.

## 2. The "Magic" Loop
1.  **Auth:** Magic Link (Email) via Supabase.
2.  **Credits:** Users have a limited balance (e.g., 5 credits) to manage API costs.
3.  **Input:** Single photo upload.
4.  **Output:** 3 distinct recipe options returned in a carousel.
5.  **Retention:** User downloads what they like. App stores nothing but the credit deduction and optional feedback.

## 3. Technical Stack
*   **Frontend:** Next.js 15 (App Router).
*   **Intelligence:** Gemini 2.0 Flash.
*   **Backend:** Supabase Auth + Postgres (Credits & Feedback only).
*   **Styling:** Tailwind CSS (Minimalist, high-contrast).

## 4. Data Privacy & Retention
*   **Images:** Never stored. Processed in-memory via Server Actions/API.
*   **Recipes:** Never stored. Exist only in frontend state. Lost on refresh.
*   **User Data:** Only Email (Auth), Credit Balance, and Feedback ratings.

## 5. Success Metrics
*   **Latency:** < 8 seconds from upload to 3 recipes.
*   **Utility:** High download rate for "Save to Photos."
*   **Zero-Drift:** No unnecessary features or data accumulation.