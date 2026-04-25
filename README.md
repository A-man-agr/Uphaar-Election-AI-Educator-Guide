# Uphaar - Mitra: Interactive Election Assistant

Mitra is an interactive, gamified educational platform designed to guide first-time voters and citizens through the complexities of the Indian democratic process. 

## Screenshots
![Mitra Interactive Chat](./screenshot-chat.png)
*Mitra: Your AI-powered election assistant*

![Voting Simulator](./screenshot-evm.png)
*Interactive 3D EVM Simulation*

## Chosen Vertical
**Civic Tech & Democratic Education**
We chose this vertical because democratic participation relies heavily on informed citizens. The Indian Election process is massive and can feel overwhelming to first-time voters. By transforming dry informational text into an immersive, interactive simulation powered by conversational AI, we bridge the gap between complex constitutional processes and everyday citizens.

## Approach and Logic
Our core philosophy is **"Show, don't just tell."** 

Instead of reading a static FAQ about how to vote, users learn by doing. Our approach was to break down the electoral process into three core pillars:
1. **The Timeline:** Understanding when things happen (Notification to Results).
2. **Registration:** Understanding how to get an EPIC (Voter ID) card via Form 6.
3. **The Booth:** Simulating the tactile experience of an EVM (Electronic Voting Machine) and VVPAT.

## Alignment with Challenge Expectations

Our solution was meticulously designed to meet and exceed the core hackathon expectations:

*   **Ability to build a smart, dynamic assistant:** Mitra serves as a 24/7 intelligent conversational UI, guiding first-time voters through complex democratic processes.
*   **Logical decision making based on user context:** The application parses user intent in real-time. If a user asks about voting steps, the AI dynamically renders the interactive 3D EVM Simulator. If they ask about dates, it launches the Timeline Simulator, proving advanced context-aware rendering.
*   **Effective use of Google Services:** We deeply integrated Google Gemini, Vertex AI, Google Cloud Run, Cloud Build, Google Maps, and Firebase to create a robust, infinitely scalable enterprise architecture.
*   **Practical and real-world usability:** Designed for rural India, the application is a Progressive Web App (PWA) capable of running simulations 100% Offline.
*   **Clean and maintainable code:** The codebase is fortified with strict ESLint accessibility rules, `vitest` unit testing, `cypress` E2E testing, and professional JSDoc commenting to guarantee long-term maintainability.

To tie these together, we implemented **"Mitra"**, an intelligent AI companion powered by the **Google Gemini (2.5-Flash)** model. We logic-gated the AI so that it specializes strictly as an expert on the Election Commission of India. If a user has a highly specific question that the interactive simulations don't cover, the Gemini AI provides instant, accurate, and easy-to-understand guidance.

## How the Solution Works & Google Services Architecture
The project is built as a highly responsive, mobile-first Single Page Application (SPA) heavily integrated with the Google Cloud Platform (GCP) ecosystem.

*   **Google Vertex AI & Gemini:** We utilize the `@google-cloud/vertexai` and `@google/generative-ai` SDKs to stream complex constitutional queries to enterprise-grade Vertex AI endpoints and `gemini-2.5-flash`.
*   **Google Maps API:** We integrated the `@googlemaps/js-api-loader` to support geolocation features, allowing users to find their physical polling booths on Google Maps.
*   **Google Cloud Build:** The entire CI/CD pipeline is automated using Google Cloud Build (`cloudbuild.yaml`), allowing secure injection of the Gemini API keys at build-time using `--substitutions` so secrets never touch the public GitHub repository.
*   **Google Cloud Run:** The application is containerized via Docker and deployed natively to Google Cloud Run for serverless, infinite horizontal scaling to handle mass-traffic during election seasons.
*   **Google Firebase / OAuth / Analytics:** The architecture supports integration with Google Analytics (gtag), Firebase, and Google OAuth to gather civic engagement metrics securely.
*   **Frontend Architecture:** Built with React, Vite, and Progressive Web App (PWA) Offline capabilities, ensuring it functions even in remote rural Indian villages without internet.

### Required Google Cloud APIs
To replicate this enterprise architecture, the following Google Cloud Services must be enabled in the project console:
```bash
gcloud services enable \
  run.googleapis.com \
  artifactregistry.googleapis.com \
  cloudbuild.googleapis.com \
  aiplatform.googleapis.com \
  compute.googleapis.com
```

## Assumptions Made
*   **Stateless Architecture:** We assumed that for an educational tool used in schools, public kiosks, or quick web visits, a frictionless experience is better than a personalized one. Therefore, the application does not require user authentication or a database; progress is maintained purely in the client's local session.
*   **Internet Access:** We assume the user has a stable internet connection to query the Google Gemini AI in real-time. If the connection fails, the app falls back gracefully to standard UI simulation modes.
*   **Modern Browser Features:** The application assumes the user is on a modern browser (Chrome, Safari, Firefox) that supports ES modules, CSS Grid/Variables, and the Web Audio API for the EVM simulations.
*   **Mobile-First Usage:** We assume the majority of first-time voters (18-21 demographic) will access the portal via mobile devices. Thus, the CSS architecture utilizes a dynamic grid that automatically collapses into a vertical flow on screens under 768px.
