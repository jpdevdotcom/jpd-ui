# Writing

Words are part of the design. Each one does a single job.

## Voice

- **Plain and specific:** use sentence case everywhere: titles, buttons, labels, toasts.
- **Active verbs:** a button says exactly what happens: "Book a call", "Copy email", "Open in email app", "Save as PDF". Avoid "Submit", "Learn more" and "Click here".
- **One name per action:** an action keeps its name through the whole flow. The "Copy link" button leads to a "Link copied" toast.
- **Section names:** name sections for what's in them: "Experience", "Projects", "Certifications", "Events and workshops". Avoid umbrellas like "Journey" or "My world".
- **Meta notes:** state facts ("16 earned", "6 attended", "Since 2023"), never slogans.

## Feedback

| Kind | Example |
| --- | --- |
| Done | "Link copied", with a faint "example.com/#projects" |
| Done, needs a next step | "Opening your email app", with a faint "Review it there, then send" |
| Error | "Couldn't copy the link.", followed by the link itself so it can be copied by hand |
| Loading | "Loading available times" |
| Empty | Say what will appear, and how to make it appear |

Errors say what happened and what to do next. They don't apologize and are never vague.

## Banned patterns

These read as generated filler and break the JPD UI look:

- **ALL-CAPS labels:** for example a tracked-out eyebrow above every heading ("ABOUT ME").
- **Arrows on text:** `→` appended to button or link text. An external-link icon is fine.
- **Middle dots:** meta strings joined with them ("Remote · Full-time · 2024"). Use separate quiet chips, or a comma.
- **Spaced em dashes in labels:** "Design — the fun part".
- **Monospace labels:** a monospace face for small data labels.
- **Fake sequences:** numbered markers (`01`, `02`) on things that aren't a sequence.
- **Emphasis on one word:** one highlighted word in a headline (a single italic or colored word).
- **Invented content:** metrics, testimonials, client logos or "trusted by" rows that aren't real.

## Accessibility text

- **Icon-only buttons:** each one has an `aria-label` and a matching `title` ("GitHub", "Copy link to Projects").
- **Images:** decorative images have `alt=""`. Portraits and screenshots get a short, specific description ("Portrait of …", "PawMed AI home page").
- **New tabs:** links that open a new tab add "(opens in a new tab)" for screen readers.
