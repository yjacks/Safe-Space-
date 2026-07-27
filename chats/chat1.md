# Virtual dating platform prototype

_Started 2026-07-27 18:49 UTC_

---

## User

Here's a ready-to-paste prompt for Claude Design. It walks through the core flow using the staged-disclosure mechanism from your concept doc, with reasonable defaults where you hadn't locked in specifics yet — swap those out once you finalize them.

---

**Prompt to paste into Claude Design:**

> Design an interactive prototype for a mobile app called [App Name] — a virtual dating platform where users build trust through staged interaction before revealing their real identity. Show the following screens as a connected flow, in a warm, safe, trustworthy visual style using navy, gold, and burnt orange as the palette:
>
> 1. **Onboarding / Avatar Creation** — user builds a customizable avatar and short personality-first bio (interests, values, what they're looking for), no photo required yet.
> 2. **Shared Space / Discovery** — a browsable set of potential matches shown as avatars with personality highlights, not photos. Include a simple compatibility or shared-interest indicator.
> 3. **Match & Stage 1 Conversation** — once two users match, they land in a private conversation space as avatars. Show a visible "Trust Level 1" indicator and a few guided conversation-starter prompts.
> 4. **Stage Progression Screen** — a clear visual showing the disclosure stages (e.g., Stage 1: Avatar & Interests → Stage 2: Voice → Stage 3: Unedited Photo → Stage 4: Contact Info), with both users needing to mutually agree before advancing. Show what an "advance stage" request/consent moment looks like.
> 5. **Safety Check-In** — a lightweight moderation/report touchpoint that appears at each stage transition, with a clear "report" or "pause" option.
> 6. **Faith & Community Module (toggle)** — an optional profile setting where a user can opt into a values-aligned or community-vetted matching filter, shown as a separate screen or toggle, not a default.
> 7. **Final Reveal Screen** — the moment both users mutually choose to exchange real contact information, shown as a deliberate, celebratory step rather than an automatic one.
>
> Keep the tone warm and safe rather than clinical or corporate. Make the staged-progression concept visually obvious — it's the core differentiator of the app.

---

A few notes before you use it:
- Feel free to swap in your actual app name and finalize the exact stage names/order once you and your team lock those down in the confidential concept doc.
- If you want, generate 2–3 style directions first (Claude Design can do that) before committing to one visual language.
- Once you have a prototype you like, that's your natural jumping-off point to hand to Claude Code if you move toward a real build.

## Assistant

_[tool: list_files]_

_[tool: questions_v2]_

## User

Questions answered:
- app_name: Safe Space 
- scope: Decide for me
- interactivity: Clickable prototype — tap through the real flow, buttons work, state persists (e.g. trust level advances)
- frame: Phone frame (iOS-style bezel)
- avatar_style: Decide for me
- faith_module: Decide for me

## Assistant

_[tool: copy_starter_component]_

_[tool: read_file]_

_[tool: dc_write]_

_[tool: ready_for_verification]_

Built the "Safe Space" clickable prototype: onboarding avatar builder → discovery → match → stage-1 conversation → trust progression (with safety check-in/report/pause overlays and simulated mutual-consent waiting) → optional faith/values matching toggle → celebratory final reveal. Phone-framed, navy/gold/burnt-orange palette, state persists across the flow. Tweaks expose consent requirement, wait delay, and starting screen. Awaiting verifier feedback.

