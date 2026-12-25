# Civil Simplicity

Most of us find out what our rights are only when we suddenly need them. Civil Simplicity is my attempt at fixing that with a game instead of a textbook.

You pick a topic, answer five questions, and get a plain explanation after each one. There's also a quick card game where you sort rights from duties before the clock runs out.

It started as my Smart India Hackathon 2024 idea. I found the old flowcharts and turned them into a working demo, so this is a fresh rebuild and not the hackathon code.

## What's in it

- 25 questions on Fundamental Rights, Fundamental Duties, the Constitution, and everyday things like FIRs and RTI
- **Right or Duty?**, a 45-second sorting game that pays extra for streaks
- XP, ranks, badges and a leaderboard
- A report page that shows your weak topic and tells you what to revise
- An admin page for adding your own questions

## Try it

Download the repo and open `index.html`. That's it, there's nothing to install.

It's plain HTML, CSS and JavaScript, and your progress is saved in the browser. The questions are all in `data.js`, so that's the file to edit if you want to add more. Everything else happens in `app.js`.

## How it fits together

### User flow

```mermaid
flowchart TD
    A([Registration / Login]) --> B[Quiz and game menu]
    B --> C[/Right or Duty? game/]
    B --> D[/Quiz/]
    C --> E[Score and XP]
    D --> E
    E --> F[Leaderboard]
    E --> G[Badges and ranks]
    E --> H[Reports and feedback]
    F --> I[(Data store)]
    G --> I
    H --> I
    J[Admin] --> B
```

### Level 1 DFD

```mermaid
flowchart LR
    U[User] -->|name| P1((1.1 Registration / Login))
    U -->|answers| P2((1.2 Quiz))
    U -->|card choices| P3((1.3 Game))
    AD[Admin] -->|new questions| P5((1.5 Content))
    P1 --> D1[(User data)]
    P5 --> D2[(Content data)]
    D2 --> P2
    D2 --> P3
    P2 -->|score| P4((1.4 Progress tracking))
    P3 -->|score| P4
    P4 --> D1
    D1 --> P6((1.6 Reports and feedback))
    P6 -->|report| U
    P6 -->|usage totals| AD
```

## Data dictionary

**User**

| Field | Type | Description |
|---|---|---|
| `id` | string | Unique ID |
| `name` | string | Display name, up to 24 characters |
| `xp` | number | Total points |
| `badges` | string[] | IDs of earned badges |
| `attempts` | Attempt[] | Every finished round |

**Attempt**

| Field | Type | Description |
|---|---|---|
| `type` | string | `quiz` or `game` |
| `topic` | string or null | Topic ID, or null for a game |
| `correct` | number | Correct answers |
| `total` | number | Questions or cards answered |
| `xp` | number | Points earned |
| `date` | string | ISO 8601 date and time |

**Question**

| Field | Type | Description |
|---|---|---|
| `id` | string | Only on questions added in the admin panel |
| `topic` | string | `rights`, `duties`, `structure` or `everyday` |
| `q` | string | Question text |
| `options` | string[] | Four answers, with the correct one first |
| `why` | string | Explanation shown after answering |

## What it doesn't do yet

It's a demo, so login is just a name, scores stay on your own device, and anyone can open the admin page. The leaderboard has three made-up players so it doesn't look empty.

Next on my list:

- a real backend with proper accounts and a shared leaderboard
- Hindi, then other Indian languages
- case-based games, like "your landlord won't return the deposit, what now?"
- getting someone with a legal background to check the questions

Spotted a wrong answer? Please open an issue.

## Please note

This is for learning and isn't legal advice. Laws change, so check [India Code](https://www.indiacode.nic.in/) before relying on anything here.

MIT licensed. See [LICENSE](LICENSE).
