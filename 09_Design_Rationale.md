# 09: Design Rationale

**Course:** CS305 (Software Engineering)  
**Author:** Rahul (2023CSB1119)  

---

## 1. Architectural Decisions

During the design phase of the SPB Library System, several critical decisions were made to balance the client's "fancy" requirements with my technical and budgetary constraints as a student.

### 1.1 Why Layered MVC?
I chose **Layered MVC** because it is a proven pattern for small-to-medium business applications. By separating the database (Model) from the user interface (View), I ensure that if Mr. Sharma wants to change the "Theme" of his library app next month, I only have to modify the CSS/View files. The "Fine Engine" logic remains intact.

### 1.2 Handling Non-Functional Requirements (NFRs)
*   **Usability:** I used a "Card-based" design for the catalog to cater to the client's request for a "fancy" look. Large buttons and clear status indicators (On Shelf / Reserved) help the staff (Rohan) perform tasks quickly.
*   **Performance:** To meet the < 1.5s search requirement, I plan to use **Database Indexing** on the `Title`, `Author`, and `ISBN` columns.
*   **Security:** Even though it's a small system, I'm using **Salted Password Hashing** and Role-Based Access Control to prevent unauthorized deletions.

---

## 2. Trade-offs and Justifications

1.  **Static QR vs. Payment Gateway:** 
    *   *Decision:* Display a static UPI QR code.
    *   *Reason:* Integrating a full payment gateway (like Razorpay) requires business registrations and KYC, which is too much for a small local library. A static QR is "Cash-like" but digital, satisfying Mr. Sharma's "Cash is king" philosophy.
2.  **Web App vs. Native App:** 
    *   *Decision:* Responsive Web Application.
    *   *Reason:* Native apps (Android/iOS) take twice as long to develop and require app store approvals. A web app is instant, cross-platform, and supports barcode scanning via modern browser APIs.

---

## 3. Risk Assessment

*   **Barcode Compatibility:** Not all mobile browsers support camera access. I've added a **"Manual Entry" fallback** in the UI to mitigate this.
*   **Data Loss:** Since we are using a single database, I will set up a **Daily Cron Job** to export the DB to a backup folder.
*   **Scaling:** If the library grows to 10,000+ members, the monolithic MVC might slow down. However, for a single branch, this is not a concern for the next 2-3 years.
