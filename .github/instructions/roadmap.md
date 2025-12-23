This roadmap is designed to move **Echo** from a technical concept to a living community. It prioritizes the **NPI Verification** (Trust) and **HIPAA-compliance** (Safety) as the primary differentiators from existing social networks.

---

# Echo: Feature & Capability Roadmap

## Phase 1: The Foundation (Trust & Identity)

**Goal:** Establish a secure, verified portal where only licensed clinicians can enter.

- **NPI Authentication Engine:** Integration with NPPES API to validate credentials.
- **Professional Profiles:** Profiles that display licensure, taxonomy, and verified status.
- **The Hearth (V1):** Basic global feed for general discussion.

### User Story: Professional Verification

> **Feature:** NPI-Based Onboarding
> **Scenario:** A licensed therapist joins the platform
>
> - **Given** I am a Licensed Clinical Social Worker with a valid NPI number
> - **When** I enter my NPI and state of licensure into the registration form
> - **Then** the system should query the NPPES Registry to confirm my "Active" status
> - **And** I should be prompted to verify my identity via a professional email or document upload
> - **And** once verified, my profile should display a "Verified Provider" badge.

---

## Phase 2: The Pressure Valve (Social Connection)

**Goal:** Create the "Breakroom" environment where peer support happens.

- **Group Creation:** Users can create and moderate their own sub-communities.
- **Vibe Reactions:** Empathy-based reactions (e.g., "Validation," "Me Too") instead of just "Likes."
- **Anonymity Toggle:** Ability to post sensitive personal vents without revealing identity.

### User Story: Anonymous Venting

> **Feature:** Professional "Venting" for Burnout
> **Scenario:** A clinician needs to share a personal struggle without professional repercussion
>
> - **Given** I am a verified user logged into the "Self-Care" group
> - **When** I toggle the "Post Anonymously" switch and share my experience with burnout
> - **Then** my name and profile picture should be hidden from the post
> - **But** my professional credentials (e.g., "LMFT") should still be visible to maintain peer context
> - **And** other users should be able to respond with "Validation" reactions.

---

## Phase 3: The Consult Wing (Clinical Utility)

**Goal:** Launch the 30% sidebar focused on HIPAA-compliant case collaboration.

- **The Consult Template:** A mandatory structured form for case discussions.
- **Specialty Matchmaker:** A search tool to find providers with specific NPI taxonomies for referrals.
- **PHI Guardrails:** Client-side scripts to flag and block potential PHI before posting.

### User Story: Case Consultation

> **Feature:** De-identified Case Consultation
> **Scenario:** A clinician seeks help with a complex trauma case
>
> - **Given** I have a challenging clinical case that requires peer input
> - **When** I navigate to the "Consult Wing" and select "New Case Post"
> - **Then** I should be presented with a template that forbids names, exact dates, and specific locations
> - **And** if I attempt to type a string that looks like a phone number or SSN, the system should block the submission
> - **When** I submit the post, it should be tagged with #Trauma and #Consult to alert relevant specialists.

---

## Phase 4: Expansion & Ecosystem

**Goal:** Become the primary resource for clinical life.

- **Resource Vault:** A crowdsourced repository of worksheets, intake forms, and research.
- **CEU Tracker:** A tool to track and share Continuing Education opportunities.
- **Secure Referral Network:** Direct messaging (HIPAA-compliant) for transferring clients between verified NPI holders.

### User Story: Referral Management

> **Feature:** Verified Referral Search
> **Scenario:** A therapist needs to refer a client to a specific specialist
>
> - **Given** I am working with a client who needs an EMDR specialist in Oregon
> - **When** I use the "Specialty Matchmaker" to filter by NPI Taxonomy and State
> - **Then** I should see a list of Echo members who meet those criteria and are "Accepting Referrals"
> - **And** I should be able to initiate a secure, encrypted chat to discuss the referral.

---

## Technical Considerations for Next.js & MongoDB

| Module           | Implementation Strategy                                                                       |
| ---------------- | --------------------------------------------------------------------------------------------- |
| **Auth**         | NextAuth.js with a custom provider for NPI lookup during the `signIn` callback.               |
| **Data Privacy** | Mongoose middleware to encrypt the `content` field for any post marked as `type: 'Clinical'`. |
| **Real-time**    | Use Pusher or Socket.io for the "70% Hearth Feed" to ensure the community feels "alive."      |
| **Scaling**      | MongoDB Atlas Search for the "Specialty Matchmaker" to handle complex taxonomy queries.       |
