# 05: HLD - System Decomposition

**Course:** CS305 (Software Engineering)  
**Author:** Rahul (2023CSB1119)  

---

## 1. Subsystem Modules

The system is decomposed into four major modules, each with specific responsibilities:

### 1.1 Identity & Access Subsystem (IAM)
*   **Responsibility:** Handles login, session management, and role-based permissions (RBAC).
*   **Key Functions:** `registerMember()`, `verifyID()`, `staffLogin()`, `adminOverride()`.
*   **Interface:** Provides a "Secure Session" to all other modules.

### 1.2 Catalog Management Subsystem
*   **Responsibility:** Manages the book inventory and search logic.
*   **Key Functions:** `searchByTitle()`, `updateStock()`, `scanBarcode()`, `addBook()`.
*   **Data Object:** `BookEntity` (Title, Author, ISBN, Status).

### 1.3 Circulation Subsystem (Transaction)
*   **Responsibility:** The core engine that manages the lifecycle of a book borrow.
*   **Key Functions:** `issueBook()`, `returnBook()`, `reserveBook()`, `checkReservationExpiry()`.
*   **Logic:** Ensures a book cannot be issued if it's already reserved by someone else.

### 1.4 Finance & Reports Subsystem
*   **Responsibility:** Handles fine calculations and business insights.
*   **Key Functions:** `calculateFine()`, `generatePopularityReport()`, `getRevenueSummary()`.
*   **Integration:** Relies on the Circulation Subsystem's date-time stamps to determine delays.

---

## 2. Module Interactions (High Level)

1.  **Member** searches in **Catalog** -> Finds book -> Requests **Circulation** to 'Reserve'.
2.  **Staff** uses **IAM** to login -> Accesses **Circulation** -> Issues book.
3.  **Circulation** detects 'Late Return' -> Triggers **Finance** to update the member's fine balance.
4.  **Admin** requests **Finance** -> Receives **Monthly Report**.

---

## 3. Data Persistence Plan
*   **Format:** Relational (MySQL or PostgreSQL).
*   **Tables:** 
    *   `Users`: (ID, Name, Role, Status)
    *   `Books`: (ISBN, Title, Author, Genre, Status)
    *   `Transactions`: (TransID, MemberID, ISBN, IssueDate, DueDate, ReturnDate)
    *   `Reservations`: (ResID, MemberID, ISBN, ExpiryTime)
