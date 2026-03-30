# 10: Traceability Table

**Course:** CS305 (Software Engineering)  
**Author:** Rahul (2023CSB1119)  

---

| SRS Requirement ID | Requirement Description | HLD Component | Justification |
|:---:|:---|:---|:---|
| **FR-3.1** | Online Catalog Search | Catalog Controller | Direct mapping for database querying and filtering. |
| **FR-3.2** | 24h Book Reservation | Reservation Manager | Handles the timer logic and status updates for 'holds'. |
| **FR-3.3** | Automated Fine (10 INR) | Fine Engine | Dedicated service for calculating time-based financial penalties. |
| **FR-3.4** | Staff can't delete data | Identity Manager | Implements Role-Based Access Control (RBAC) to restrict access. |
| **NFR-5.1** | Search Results < 1.5s | Database (Data Layer) | Achieved via indexing of Title/Author columns. |
| **NFR-5.2** | Mobile Barcode Scanning | Barcode Scanner Service | Logic to interface with browser's Camera/Media API. |
| **EXT-4.2** | Monthly Popularity Report | Finance & Reports | Aggregates transaction data to provide business insights. |

---

### Summary Note
This table ensures that every requirement identified during the client interview with Mr. Sharma has a corresponding implementation target in the high-level design. No requirement is "orphaned," and no design component is "unjustified."
