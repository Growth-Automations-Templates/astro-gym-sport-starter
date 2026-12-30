# Gym & Strength Launch Pack

> **Open Playbook Blueprint** (v1) · [Interactive Web View](https://growthautomations.com/strategies/gym-launch-pack) · [Install in 1 Click on a Free Growth Hub Slot](https://growthautomations.com/start?pack=gym-launch-pack)

Built for independent strength gyms and training studios to replace intimidating forms with a welcoming Free Intro session, support nervous beginners during trial week, and grow sticky 12-month memberships.

## The 4-Lane Playbook Map

### Customer Lane

- **Local prospect requests a Free Intro or 7-Day Pass**
  - Why: Replaces intimidating checkout pages with a welcoming personal starting point.
  - Uses: Free intro session and 7-day pass request, Ask a coach about beginner foundations
- **Prospect books a 20-minute no-sweat intro session**
  - Why: Eliminates first-day gym nerves before they ever pick up a weight.
  - Uses: Free 20-minute no-sweat intro and gym tour

### Automatic Lane

- **Every new request opens under New**
  - Why: Nothing sits buried in missed calls, texts, or a messy inbox.
  - Uses: Gym Intros and Members
- **Day 1 welcome and Day 4 trial check-in send automatically**
  - Why: Keeps beginners showing up and stops the instant they reply to a coach.
  - Uses: Trial week welcome and check-in

### Owner & Team Lane

- **Kick off trial week and move prospect to Trial Active**
  - Why: Starts encouraging welcome notes before Monday-morning nerves talk them out of showing up.
  - Uses: Moving a prospect to Trial Active starts trial check-in
- **Complete 7-day welcome, 30-day milestone, and Bring-a-Friend tasks**
  - Why: Builds real community retention, reviews, and friend referrals.
  - Uses: Moving a prospect to Active Member starts retention checklist, First-week welcome, 30-day milestone, and Bring-a-Friend loop
- **Share beginner form cues and everyday member wins weekly**
  - Why: Shows neighbors your coaches are approachable before they ever visit.
  - Uses: Weekly posting times

## Forms

### Free intro session and 7-day pass request

Captures goals and preferred training window so a coach welcomes them personally.

| Field | Key | Type | Required |
|---|---|---|---|
| Your name | `name` | text | Yes |
| Phone number | `phone` | tel | Yes |
| Email address | `email` | email | Yes |
| What brings you in? | `primary_goal` | select | Yes |
| Best time of day to train | `preferred_window` | select | Yes |
| Anything helpful for a coach to know? | `notes` | textarea | No |

### Ask a coach about beginner foundations

Low-pressure callback form for curious locals with schedule or beginner questions.

| Field | Key | Type | Required |
|---|---|---|---|
| Your name | `name` | text | Yes |
| Phone number | `phone` | tel | Yes |
| What would you like to ask about? | `interest` | select | No |

## Booking Types

- **Free 20-minute no-sweat intro and gym tour** (20 min) — Meet a coach, tour the floor, talk through your goals and schedule, and pick the best starting path with zero pushy sales pitch.

## Pipelines & Stages

### Gym Intros and Members

| Order | Stage | Probability |
|---|---|---|
| 1 | New Inquiry | 15% |
| 2 | Intro Booked | 40% |
| 3 | Trial Active | 65% |
| 4 | Active Member | 100% |

## Automated Follow-Up Emails

### Trial week welcome and check-in

Encouraging Day 1 logistics note and Day 4 halfway check-in, stopping on reply.

#### Email 1 — Day 1
**Subject:** Welcome in — quick tips for your first visit at {{businessName}}

```text
Hi {{firstName|there}},

Pumped to have you check out {{businessName}}! So Day 1 feels easy: wear comfortable shoes, bring a water bottle, and plan to arrive 5 minutes early so a coach can say hello and show you around.

Reply here or call {{businessPhone}} if anything comes up.

See you soon,
{{businessName}}
```

#### Email 2 — Day 4
**Subject:** How did your first sessions feel?

```text
Hi {{firstName|there}},

Checking in halfway through your trial week at {{businessName}} — how is your energy feeling so far? Happy to tweak a class time, scale any movement, or walk through simple membership options whenever you are ready.

Just reply here or call {{businessPhone}}.

{{businessName}}
```

## Stage Automations

- **Moving a prospect to Trial Active starts trial check-in:** At stage **Trial Active**, start **Trial week welcome and check-in**.
- **Moving a prospect to Active Member starts retention checklist:** At stage **Active Member**, start **First-week welcome, 30-day milestone, and Bring-a-Friend loop**.

## Team Checklists

### First-week welcome, 30-day milestone, and Bring-a-Friend loop

| Day | Task | Details |
|---|---|---|
| Day 7 | Coach first-week check-in: introduce new member to 2 floor regulars | Knowing two friendly faces on the floor doubles long-term gym retention. |
| Day 30 | Celebrate 30-day milestone and send direct Google review link | Members feel proud at Day 30 and write authentic beginner-friendly reviews. |
| Day 60 | Invite member to Bring-a-Friend Saturday at 60 days | Turns happy regulars into natural local word-of-mouth referrals. |

## Weekly Social Posting Schedule

### Weekly posting times

| Day | Time | Networks |
|---|---|---|
| Monday | 07:00 | instagram, facebook |
| Wednesday | 12:00 | instagram, facebook |
| Friday | 09:00 | instagram, facebook, linkedin |

## Setup Details Needed Before Launch

- **What is your gym or training studio called?** — Shown as the sender on your follow-up emails.
- **Best phone number for intro sessions and member questions** — Printed in your emails so customers can call instead of replying.
- **Gym street address for directions and email footer** — Emails to customers must show a postal address.
- **City or neighborhood**
- **Open gym and coached class hours** — For example: Mon to Fri, 5:30 to 8; Sat, 7 to 1.

## Launch Checklist

- [ ] **Check your business name, phone, and mailing address** — These appear on every customer follow-up email the pack sends.
- [ ] **Set up the email address your messages come from** — Automatic follow-up emails stay paused until a sending address is verified.
- [ ] **Submit your own main request form once** — Confirm the submission lands cleanly in Contacts and opens a new tracked job.
- [ ] **Read the follow-up emails and tune them to sound like you** — Follow-ups arrive turned off so nothing goes out before you review them.
- [ ] **Turn the automatic follow-up on** — Once on, moving a job to the quoted stage starts the follow-up automatically.

---

[Install **Gym & Strength Launch Pack** in 1 click on a free Growth Hub Slot](https://growthautomations.com/start?pack=gym-launch-pack).
