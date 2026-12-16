# Connecting the forms to Brevo

The site has two forms. Both post straight to a **Brevo hosted form**, so no
secret API key lives in the (public) site code.

| Form on the site | Section | Sends to Brevo |
|---|---|---|
| Waitlist ("Na seznam čakajočih") | `#waitlist` | `FIRSTNAME`, `EMAIL`, `INTERESTS`, `OPT_IN` |
| Contact message ("Pišite nam") | `#contacts` | `FIRSTNAME`, `EMAIL`, `MESSAGE` |

Until a form URL is filled in, that form validates normally but shows
"Obrazec še ni povezan" / "This form isn't connected yet" instead of sending.

## 1. Contact attributes (once)
Brevo → **Contacts → Settings → Contact attributes** → add two **Text** attributes:

- `INTERESTS` — what the person ticked, e.g. `vadba, pilates`
- `MESSAGE` — the contact-form message

(`FIRSTNAME` and `EMAIL` already exist.)

## 2. Two lists
Brevo → **Contacts → Lists**: create `Seznam čakajočih` and `Sporočila s spletne strani`.

## 3. Waitlist form
Brevo → **Contacts → Forms → Create a subscription form**:

1. Fields: **Email**, **FIRSTNAME**, **INTERESTS** (text field). Add the
   **GDPR opt-in** block (this is the `OPT_IN` checkbox).
2. Turn **captcha off** — the site uses a hidden honeypot field instead.
3. List: `Seznam čakajočih`. Double opt-in is recommended for GDPR (Brevo sends
   the confirmation email itself).
4. Save → **Share** → copy the form URL. It looks like
   `https://xxxxxxxx.sibforms.com/serve/MUIFA…`.

## 4. Contact form
Create a second form the same way: fields **Email**, **FIRSTNAME**, **MESSAGE**,
no GDPR block, captcha off, list `Sporočila s spletne strani`, single opt-in.
Copy its URL too.

To get an email for every new message, add an automation in Brevo
(**Automations** → trigger "contact added to list" `Sporočila s spletne strani`)
that notifies your team, or check that list regularly.

## 5. Paste the URLs and deploy
In `src/content.mjs`:

```js
brevo: {
  waitlistFormUrl: 'https://xxxxxxxx.sibforms.com/serve/MUIFA…',
  contactFormUrl:  'https://xxxxxxxx.sibforms.com/serve/MUIFA…',
},
```

Then `node build.mjs`, commit and push. Send one test entry through each form
and check it appears in the right Brevo list.
