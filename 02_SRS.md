# 02: Software Requirements Specification (SRS)

**Project:** SPB (Sharma Pustak Bhandar) Digital Library System  
**Version:** 1.1 (Elaborated)  
**Author:** Rahul (2023CSB1119)  

---

## 1. Introduction

### 1.1 Purpose
The purpose of this document is to provide a detailed description of the software requirements for the SPB Library System. This document will serve as a baseline for the development and testing phases of the project. It explicitly defines the functional and non-functional requirements as extracted from the client interview.

### 1.2 Scope
The system is a "Phygital" (Physical + Digital) library management tool. It includes:
*   An online public catalog for browsing and reservations.
*   A staff portal for issuing/returning books and fine collection.
*   An admin dashboard for business analytics and user management.
*   **Exclusions:** The system will NOT support digital lending (e-books) or integrated payment gateway processing (only static QR display).

### 1.3 Definitions and Acronyms
*   **LMS:** Library Management System.
*   **MRP:** Maximum Retail Price (used for lost book calculations).
*   **Reservation:** A 24-hour "hold" placed on a book by a member.
*   **SPB:** Sharma Pustak Bhandar.

---

## 2. Overall Description

### 2.1 Product Perspective
Currently, SPB uses a manual ledger. The new system will be a web-based application (Responsive) that will act as the single source of truth for all library operations. It must be compatible with mobile browsers to facilitate barcode scanning via the device's camera.

### 2.2 User Classes and Characteristics
*   **General Visitors:** Unauthenticated users who can only view the catalog and check book availability.
*   **Registered Members:** College students and local residents. Tech-savvy but impatient. They expect 24/7 access to the catalog and reservation features.
*   **Library Staff (Rohan):** High-frequency users who handle daily check-ins/check-outs. Need a streamlined interface with minimal typing.
*   **Admin (Mr. Sharma):** Non-tech background, but business-focused. Needs clear, high-level reports and financial summaries.

### 2.3 User Environment
*   **Backend:** Hosted on a lightweight cloud server (e.g., DigitalOcean or Heroku).
*   **Frontend:** Accessed via Chrome/Safari on Android, iOS, and Windows.
*   **Database:** A relational database to maintain ACID properties for transactions and fine calculations.

### 2.4 Design and Implementation Constraints
*   **Browser Support:** Must work on mobile browsers for barcode functionality.
*   **Regulatory:** Must comply with basic data privacy (not sharing member phone numbers publicly).
*   **Language:** English (primary), with simple terminology.

### 2.5 Assumptions and Dependencies
*   Assumes a stable 4G/5G connection at the library.
*   Dependent on browser-based barcode scanning libraries (e.g., QuaggaJS or Html5-QRCode).

---

## 3. System Features

### 3.1 Online Catalog & Advanced Search
*   **Description:** Users can search for books using keywords, titles, authors, or genres.
*   **Functional Reqs:** 
    *   System shall update availability status in real-time.
    *   System shall support partial-string matching for titles.
    *   Search results must indicate if a book is 'Reserved' or 'On Shelf'.

### 3.2 Automated Reservation System
*   **Description:** Allows members to reserve a book before visiting the library.
*   **Functional Reqs:**
    *   Reservation is valid for exactly 24 hours from the timestamp of creation.
    *   Each member is limited to 2 active reservations at any time.
    *   A 'Reservation Expired' background job should run hourly to release books back to the catalog.

### 3.3 Transaction & Fine Management
*   **Description:** Tracks the lifecycle of a book borrow.
*   **Functional Reqs:**
    *   Calculate fine at 10 INR per day starting 14 days after issue.
    *   Support 'Lost' status: Calculate total = MRP + 50 INR fee.
    *   Fines are cumulative across multiple books.

### 3.4 Role-Based Access Control (RBAC)
*   **Description:** Restricts access based on user type.
*   **Functional Reqs:**
    *   Staff cannot delete transaction logs or book records.
    *   Admin can override fine calculations (discounts) and manage staff accounts.

---

## 4. External Interface Requirements

### 4.1 User Interfaces
*   **Theme:** High-contrast (Dark/Light mode support).
*   **Dashboards:** Card-based layout for 'Trending Books' to catch interest.

### 4.2 Software Interfaces
*   **Scanner API:** Integration with device camera for barcode reading.
*   **QR Generator:** To display static UPI QR codes for payments.

---

## 5. Non-Functional Requirements

### 5.1 Performance
*   **Response Time:** Search queries must return in < 1.5 seconds.
*   **Concurrency:** Support at least 50 simultaneous users.

### 5.2 Security
*   **Authentication:** Passwords must be hashed using BCrypt.
*   **Session Management:** Auto-logout after 30 minutes of inactivity for staff/admin.

### 5.3 Reliability
*   Database backups should occur daily.

---

## 6. Edge Cases
*   **The "No-Show" Member:** If a member fails to collect a reserved book 3 times, their account is flagged for manual review by Mr. Sharma.
*   **Barcode Failure:** If a book's barcode is unreadable, the system allows manual entry of the ISBN or Book ID.
*   **Damaged Book:** Fine calculation based on a percentage of MRP as decided by the Staff at return time.
