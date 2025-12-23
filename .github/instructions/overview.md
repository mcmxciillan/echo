# Echo: Application Overview & Technical Specification

## 1. Executive Summary

Echo is a niche social networking and case consultation platform for mental health professionals. It uses the NPPES NPI Registry to verify the professional status of every user, creating a high-trust environment for peer-to-peer support, venting, and HIPAA-compliant case collaboration.

## 2. Core Architecture (The Stack)

- **Frontend:** Next.js (App Router)
- **Styling:** Tailwind CSS (utilizing the Echo Brand Guide colors)
- **Backend:** Next.js Server Actions / API Routes
- **Database:** MongoDB via Mongoose
- **Authentication:** NextAuth.js (Customized for NPI Verification)

## 3. Key Feature Modules

### A. NPI-Verified Onboarding

- **Verification Engine:** Integration with the HHS NPPES API.
- **Process:** User submits NPI -> System fetches Taxonomy & Status -> User confirms identity via email/license upload -> Profile created.
- **Database Schema (Provider):** Stores NPI, Primary Taxonomy (LCSW, LMFT, etc.), and State of Licensure.

### B. The Dual-Feed System (70/30 Split)

- **The Hearth (70%):** A Reddit-style social feed.
  - _Features:_ Threaded comments, "Vibe" reactions (e.g., "Empathy," "Validation," "Me too"), and community-created groups.
- **The Consult Wing (30%):** A specialized sidebar for clinical rigor.
  - _Features:_ Urgent case requests, "Seeking Specialist" referrals, and peer-supervision signups.

### C. HIPAA-Compliant Case Consults

- **Structured Posting:** A multi-step form for posting cases that forces de-identification.
- **Fields:** Age Range (not DOB), General Location (not address), Presenting Problem, Clinical Hurdle.
- **Auto-Scrub:** A client-side regex/AI layer that flags potential PHI (names/phone numbers) before submission.

### D. Group Sovereignty

- Users can create sub-communities (e.g., "Private Practice Owners," "Trauma-Informed Yoga," "LGBQT+ Affirming Providers").
- Group admins can set their own "Tone" and "Rules."

## 4. Data Models (Mongoose)

### User Schema

- `npi`: String (Unique, Indexed)
- `role`: Enum ['Admin', 'Provider', 'Student']
- `taxonomy`: String (from NPI registry)
- `verified`: Boolean
- `groups`: [ObjectId]

### Post Schema

- `type`: Enum ['Social', 'Clinical']
- `author`: ObjectId (Ref User)
- `content`: Text
- `isAnonymous`: Boolean
- `tags`: [String]
- `deidentifiedConfirmed`: Boolean (Required for Clinical posts)

## 5. Security & Privacy

- **Encryption at Rest:** All clinical posts encrypted in MongoDB.
- **Access Control:** Only verified NPI holders can view "Clinical" type posts.
- **Reporting:** Peer-moderation tools to flag potential HIPAA violations or unprofessional conduct.

---

## 6. Development Roadmap

- **Phase 1:** MVP - NPI Auth + Basic Social Feed (The Hearth).
- **Phase 2:** Case Consultation Framework + De-identification tool.
- **Phase 3:** Group creation and discovery.
- **Phase 4:** Resource Library and Referrals database.
