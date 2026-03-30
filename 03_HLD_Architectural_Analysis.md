# 03: HLD - Architectural Analysis

**Course:** CS305 (Software Engineering)  
**Author:** Rahul (2023CSB1119)  

---

## 1. Requirement Extraction
From the SRS (v1.1), the following core requirements are identified as "drivers" for the system's architecture:

### 1.1 Functional Requirements (FRs)
*   **Book Cataloging:** Searchable database of 5,000+ books.
*   **Member Management:** Profile creation and status tracking (Active/Flagged).
*   **Transaction Logic:** Issuing, returning, and reserving books.
*   **Fine Calculation:** Automatic daily increments (10 INR/day).

### 1.2 Non-Functional Requirements (NFRs)
*   **Simplicity:** Highly intuitive UI for non-technical staff.
*   **Responsiveness:** Must perform well on mobile browsers (barcode scanning).
*   **Data Integrity:** Financial records (fines) must be error-free.
*   **Maintainability:** Codebase should be easy to update as the library grows.

---

## 2. Architectural Drivers
These are the specific needs that "drive" the choice of architecture:

1.  **Low Latency Search:** Members should not wait more than 1.5 seconds for a book search result. This requires optimized database queries and an efficient data access layer.
2.  **Concurrency:** Multiple members checking availability and one staff member issuing books simultaneously.
3.  **UI/UX Flexibility:** The client is obsessed with a "fancy" look, meaning the UI layer must be easy to modify without breaking the core logic.
4.  **Operational Cost:** Minimal budget means we cannot use heavy enterprise infrastructures (like multiple microservices or expensive clouds).

---

## 3. Design Challenges
*   **Barcode Scanning via Browser:** This requires reliable JavaScript integration with the device camera.
*   **Expiry Logic:** The 24-hour reservation window needs a background job or a check-on-access mechanism to ensure availability status is always correct.
*   **Input Validation:** Preventing Mr. Sharma's assistant from accidentally deleting records during high-traffic hours.
