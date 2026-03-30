# UML Diagram Previews (Mermaid - Dark Mode Optimized)

This file contains **Mermaid** versions of all UML diagrams. VS Code has native support for these in Markdown preview.

**How to view:** Just click the **"Open Preview"** button (top right corner) while this file is open.

---

### 1. Use Case Diagram
```mermaid
graph LR
    subgraph SPB_System
        UC1(Register Account)
        UC2(Search Catalog)
        UC3(Reserve Book - 24h)
        UC4(View Fine Balance)
        UC5(Issue/Return Book)
        UC6(Calculate Fines)
        UC7(Mark Book as Lost)
        UC8(Delete Member/Book)
        UC9(Generate Reports)
    end

    Member((Member)) --> UC1
    Member --> UC2
    Member --> UC3
    Member --> UC4

    Staff((Rohan Staff)) --> UC5
    Staff --> UC6
    Staff --> UC7

    Admin((Mr Sharma Admin)) --> UC8
    Admin --> UC9

    UC5 -.->|include| UC6
    
    %% Colors for Dark Background
    style Member fill:#f9f,stroke:#333
    style Staff fill:#bbf,stroke:#333
    style Admin fill:#bfb,stroke:#333
    style UC1 fill:#1a1a1a,stroke:#FFD700,color:#fff
    style UC2 fill:#1a1a1a,stroke:#FFD700,color:#fff
    style UC3 fill:#1a1a1a,stroke:#FFD700,color:#fff
    style UC4 fill:#1a1a1a,stroke:#FFD700,color:#fff
    style UC5 fill:#1a1a1a,stroke:#FFD700,color:#fff
    style UC6 fill:#1a1a1a,stroke:#FFD700,color:#fff
    style UC7 fill:#1a1a1a,stroke:#FFD700,color:#fff
    style UC8 fill:#1a1a1a,stroke:#FFD700,color:#fff
    style UC9 fill:#1a1a1a,stroke:#FFD700,color:#fff
```

---

### 2. Class Diagram
```mermaid
classDiagram
    direction TB
    class User {
        +int userID
        +String name
        +login()
    }
    class Member {
        +Date regDate
        +float fine
        +browseCatalog()
    }
    class Book {
        +String isbn
        +String title
        +float mrp
        +updateStatus()
    }
    class Transaction {
        +int transID
        +Date dueDate
        +calculateFine()
    }
    class Reservation {
        +int resID
        +Timestamp expiry
        +isExpired()
    }

    User <|-- Member
    Member "1" -- "*" Transaction
    Member "1" -- "0..2" Reservation
    Book "1" -- "0..1" Transaction
    Book "1" -- "0..1" Reservation
    
    %% Dark Mode Styles
    style User fill:#1a1a1a,stroke:#00FF7F,color:#fff
    style Member fill:#1a1a1a,stroke:#00FF7F,color:#fff
    style Book fill:#1a1a1a,stroke:#00FF7F,color:#fff
    style Transaction fill:#1a1a1a,stroke:#00FF7F,color:#fff
    style Reservation fill:#1a1a1a,stroke:#00FF7F,color:#fff
```

---

### 3. Package Diagram
```mermaid
graph TB
    subgraph UI[Presentation Layer]
        Web[Web Frontend]
        Mobile[Mobile Scan UI]
    end
    subgraph Logic[Business Logic Layer]
        subgraph Core[Core Operations]
            Catalog[Catalog Service]
            Circ[Circulation]
        end
        subgraph AdminTools[Admin Tools]
            Dash[Admin Dashboard]
            Repos[Reports]
        end
        Fine[Fine Calculator]
    end
    subgraph Data[Data Access Layer]
        DBConn[Database Connector]
    end

    Web --> Core
    Dash --> AdminTools
    Core --> Fine
    Core --> Data
    
    %% Dark Mode Styles
    style UI fill:#01579b,color:#fff
    style Logic fill:#4a148c,color:#fff
    style Data fill:#1b5e20,color:#fff
```

---

### 4. Activity Diagram (Returning Book)
```mermaid
stateDiagram-v2
    [*] --> ScanBook
    ScanBook --> FetchData
    FetchData --> IsLate: Date > DueDate
    state IsLate <<choice>>
    IsLate --> CalcFine: Yes
    IsLate --> NoFine: No
    CalcFine --> CollectPayment
    CollectPayment --> UpdateBook
    NoFine --> UpdateBook
    UpdateBook --> NotifyWaitlist
    NotifyWaitlist --> [*]
    
    style ScanBook fill:#1a1a1a,stroke:#FF4500,color:#fff
    style UpdateBook fill:#1a1a1a,stroke:#FF4500,color:#fff
```

---

### 5. State Transition Diagram (Book)
```mermaid
stateDiagram-v2
    [*] --> Available
    Available --> Reserved: Member Action
    Reserved --> Available: 24h Expire
    Reserved --> Borrowed: Pickup
    Available --> Borrowed: Staff Issue
    Borrowed --> Available: Returned
    Borrowed --> Overdue: Late
    Overdue --> Available: Paid & Returned
    Borrowed --> Lost: Reported
    Lost --> [*]: Delete
    
    style Available fill:#1a1a1a,stroke:#DA70D6,color:#fff
    style Borrowed fill:#1a1a1a,stroke:#DA70D6,color:#fff
```

---

### 6. Deployment Diagram
```mermaid
graph TB
    subgraph Device[User Device]
        Browser[Web Browser]
    end
    subgraph Cloud[DigitalOcean VPS]
        App[Spring Boot App]
        DB[(MySQL Database)]
    end
    subgraph External[External API]
        QR[UPI QR Provider]
    end

    Browser -- HTTPS --> App
    App -- SQL --> DB
    App -- Fetch --> QR
    
    %% Dark Mode Styles
    style Device fill:#333,color:#fff
    style Cloud fill:#333,color:#fff
    style External fill:#333,color:#fff
```

---

### Extra: System Context Diagram (Original)
```mermaid
graph TD
    Member((Member)) -->|Search| System[SPB Library System]
    Staff((Staff)) -->|Issue| System
    Admin((Admin)) -->|Manage| System
    
    style System fill:#1a1a1a,stroke:#f9f,stroke-width:4px,color:#fff
```
