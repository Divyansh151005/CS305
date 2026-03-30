# 04: HLD - Architecture Selection

**Course:** CS305 (Software Engineering)  
**Author:** Rahul (2023CSB1119)  

---

## 1. Selected Architecture: Layered MVC (Model-View-Controller)

After considering the requirements and constraints, I have selected a **Layered MVC Architecture** for the SPB Library System.

### 1.1 Justification
The MVC pattern is ideal for this scenario for several reasons:

*   **Separation of Concerns:** 
    *   **Model:** Handles the database and business logic (like fine calculations). This ensures that rules like "10 INR per day" are centralized and not scattered in the UI.
    *   **View:** Manages the "fancy" interface Mr. Sharma wants. We can use modern CSS frameworks (like Bootstrap or Tailwind) to keep the UI premium without touching the logic.
    *   **Controller:** Acts as the bridge, processing user inputs (like a barcode scan) and updating the model.
*   **Scalability:** For a single-library system with ~2,000 members, a monolithic MVC app is significantly easier to deploy and maintain than Microservices, which would introduce unnecessary network latency and complexity.
*   **Performance:** A single database connection pool managed by an MVC framework is efficient for the expected load.

---

## 2. Alternate Considered: Microservices
I initially thought about using microservices (e.g., a separate 'Fine Service', 'Catalog Service', and 'User Service').

*   **Why Rejected:** 
    *   **Overkill:** A library with 5,000 books doesn't need the overhead of service discovery or distributed tracing.
    *   **Complexity:** As a single student developer, managing 4-5 separate repositories and inter-service communication would slow down the delivery (the client wants a demo by next Monday!).
    *   **Budget:** Running 5 microservices on a cloud provider would cost more than a single MVC instance.

---

## 3. Trade-offs
*   **Tight Coupling:** The layers are somewhat dependent on each other. If I change the database schema, I might have to update both the Model and the Controller.
*   **Ease of Development:** High. Since I'm familiar with MVC frameworks (like Spring Boot or Django), I can build the features faster.
*   **Deployment:** Very simple—just one "WAR" or "Docker" image to push to the server.
