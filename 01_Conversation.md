# 01: Client-Vendor Requirement Gathering Conversation

**Student:** Rahul (2023CSB1119)  
**Client:** Mr. Sharma (Proprietor, Sharma Pustak Bhandar)  
**Date:** March 28, 2026  

---

1. **Rahul:** Good morning, Mr. Sharma. Thanks for meeting me. I wanted to discuss the requirements for the library system we talked about last week.
2. **Mr. Sharma:** Yeah, yeah, sit down. Look, I’m in a hurry, I have a shipment coming in 20 minutes. Just tell me you can make it like Amazon.
3. **Rahul:** Well, Amazon is a big platform. What specifically from Amazon do you need?
4. **Mr. Sharma:** I don’t know, the part where people just click and get things. My members are complaining they have to come here just to check if a book is available. It’s 2026!
5. **Rahul:** Right, so you want an online catalog where they can search for books from home?
6. **Mr. Sharma:** Obviously. And they should be able to "lock" a book so no one else takes it before they arrive.
7. **Rahul:** You mean a reservation system. How long should the reservation last?
8. **Mr. Sharma:** I don’t know, maybe a day? If they don’t show up, give it to someone else. Don't waste my shelf space.
9. **Rahul:** Got it. What about the people who don't return books on time? Do you want automated fines?
10. **Mr. Sharma:** Yes! Fines are a headache. Right now my assistant forgets to note down the dates half the time. It should just tell them "You owe 50 rupees" when they walk in.
11. **Rahul:** Okay, so the system needs to track the due date and calculate fines daily. Is there a limit to the fine?
12. **Mr. Sharma:** Limit? No. If they keep my book for a year, they should pay for the whole book. Actually, just make it 10 rupees a day. Simple.
13. **Rahul:** 10 rupees a day, noted. Now, about the members—how do you want them to register? Should they do it online or in person?
14. **Mr. Sharma:** Both. But I need to verify their ID. I don’t want random people from the internet "reserving" my rare collections and never showing up.
15. **Rahul:** So online registration, but the account stays inactive until you approve it in person with an ID?
16. **Mr. Sharma:** Exactly. You're quick. Now, what about the books? I have thousands. I'm not typing all that in.
17. **Rahul:** We can probably use a barcode scanner. Does your current stock have barcodes?
18. **Mr. Sharma:** Most of the new ones do. The old ones... well, we'll figure it out. Can your app just scan the barcode with a phone camera?
19. **Rahul:** Yes, we can implement a mobile-friendly view for that. By the way, do you want a mobile app or just a website?
20. **Mr. Sharma:** Whatever is cheaper and faster. Everyone has a phone, so it should look good on that. But I need a big screen for my desk to see who hasn't paid.
21. **Rahul:** Okay, a responsive web app then. It works on both. What about payments? Online payment or cash at the counter?
22. **Mr. Sharma:** Cash is king, but these college kids always ask for UPI. Can we show a QR code?
23. **Rahul:** We can integrate a UPI QR generator or just display your static QR. Let's start with displaying a QR.
24. **Mr. Sharma:** Fine. Also, I need reports. Monthly reports of which books are popular. I want to know what to buy next.
25. **Rahul:** That’s a good idea. Popularity based on number of borrows?
26. **Mr. Sharma:** Yes, and also which authors are trending. My wife says we should stock more self-help books. I want to see if they actually sell.
27. **Rahul:** Noted. One more thing—what happens if a book is lost?
28. **Mr. Sharma:** They pay the MRP plus a 50 rupee processing fee. Don't forget that fee! It’s a lot of work to re-order.
29. **Rahul:** Okay, "Mark as Lost" feature with MRP + 50 INR. Will you be the only admin?
30. **Mr. Sharma:** Me and my assistant, Rohan. But Rohan shouldn't be able to delete records. He makes mistakes.
31. **Rahul:** So two levels of access: Admin for you, Staff for Rohan. Staff can't delete books or members. 
32. **Mr. Sharma:** Perfect. Listen, the shipment is here. Can you show me a demo by next Monday?
33. **Rahul:** Monday is a bit tight, but I can show you the basic layout and how the search will work.
34. **Mr. Sharma:** Okay, whatever. Just make sure the "Popular Books" section looks fancy. It should catch people's eye.
35. **Rahul:** I’ll work on the UI. One last question—do you want e-books too?
36. **Mr. Sharma:** E-books? No, no. Physical books only. People come here for the smell of paper. Don't overcomplicate it.
37. **Rahul:** Understood. Just physical books for now. I'll get started on the requirement document.
38. **Mr. Sharma:** Good. And don't make it too expensive. I'm running a library, not a tech giant!
39. **Rahul:** Don't worry, I'll keep the tech stack cost-effective. See you next week!
40. **Mr. Sharma:** Yeah, yeah. Bye. Rohan! Get the boxes!
