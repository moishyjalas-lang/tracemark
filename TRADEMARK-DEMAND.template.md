# Trademark demand letter — template

Fill this in and send it when someone is using the **TraceMark** name or badge
in a way that makes people think your project made, reviewed or endorsed their
thing. It is written for an **unregistered** mark, because that is what this
project has.

**This is a template, not legal advice.** Read "Before you send anything" and
the warnings at the bottom. The warnings are the important part.

---

## What you actually own, stated honestly

Nobody has registered TraceMark. That does not mean you have nothing — it
means you have less than a registration, and the letter has to be written
truthfully about which.

In the United States an unregistered mark is protected under **Lanham Act
§ 43(a), 15 U.S.C. § 1125(a)**, which covers false designation of origin: using
a name in a way likely to confuse people about who a product comes from.
Elsewhere the same idea goes by other names — passing off in the UK and
Ireland, unfair competition in much of Europe.

Three limits follow, and all three belong in your own head before you write to
anyone:

1. **Rights come from use, not from wanting them.** They cover the goods and
   services you actually offer under the name, in the places you actually
   offer them.
2. **The test is confusion, not annoyance.** Somebody using the word in a way
   that no reasonable person would read as coming from you is not infringing,
   however irritating it is.
3. **Use `TM`, never `®`.** `TM` makes a claim and costs nothing.
   `®` asserts a federal registration, and asserting one you do not have is
   false — in the US it can amount to fraud on the public, and in several
   countries it is a criminal offence. There is no upside and the downside
   lands on you.

---

## Before you send anything

### 1. Check this is not use you have already allowed

[TRADEMARK-POLICY.md](TRADEMARK-POLICY.md) **permits** somebody to use the
name to say truthfully that their site runs an unmodified or compatible
TraceMark policy, and to say their fork is "based on TraceMark". The code is
MIT-licensed, so forks are expected and welcome.

A letter sent over permitted use is worse than no letter: it is wrong on the
facts, it makes the project look hostile to the people building on it, and it
is the kind of thing that gets screenshotted.

Read the policy first and decide which clause, if any, they have actually
broken.

### 2. Check that it is confusion and not a coincidence

"TraceMark" is two ordinary English words. Somebody else may have reached the
same name honestly, in a field nothing to do with this one — a surveying
instrument, a laundry label, a band. That is not infringement of anything, and
whoever used it first in a given field is usually the one with the better
claim.

What is worth acting on is narrower: a policy badge, a compliance kit or an
AI-policy product that borrows the name or badge and leaves people thinking you
built it or vouched for it.

### 3. Save the evidence, and your own dates

Screenshots with the URL and date visible, plus an archived copy. Then your own
side: when you first published under the name, your commit history, and archive
snapshots of your own pages. With an unregistered mark, **the date you started
using it in public is the foundation of the whole claim** — not the date you
decided you minded.

### 4. Send a short, friendly note first

Most of this is accidental. Somebody liked the badge, copied the markup, and
never thought about the name. A two-line message asking them to rename usually
ends it the same day, costs nothing, and leaves you on good terms with a person
who was trying to do the right thing.

The letter below is for when that has been ignored.

---

## The letter

> **Subject:** Use of the TraceMark name — [THEIR SITE OR PRODUCT NAME]
>
> To [NAME OR "the owner of" THEIR SITE],
>
> I am the author of TraceMark, an open-source policy kit published at
> [YOUR REPOSITORY URL] since [FIRST PUBLIC DATE]. I use the name **TraceMark**
> in connection with that kit and the badge that comes with it.
>
> **What I am writing about**
>
> At [EXACT URL] you are using [THE NAME "TRACEMARK" / THE TRACEMARK BADGE /
> BOTH] for [DESCRIBE THEIR PRODUCT OR PAGE IN ONE SENTENCE]. I saw it on
> [DATE] and have kept a copy.
>
> **Why it is a problem**
>
> Used this way, the name suggests that [MY PROJECT MADE IT / I HAVE REVIEWED
> OR CERTIFIED IT / IT IS AN OFFICIAL VERSION], and none of that is the case.
> People who come across it are likely to think your [PRODUCT OR PAGE] comes
> from me or has my approval.
>
> I want to be clear about what I am *not* objecting to. The code is MIT
> licensed and forks are welcome. You are free to say that your work is based
> on TraceMark, and free to say truthfully that a site runs a TraceMark
> policy. The published policy at [POLICY URL] sets out exactly that. What it
> does not allow is [THE SPECIFIC THING THEY ARE DOING].
>
> **What I am asking for**
>
> Please, within [14 / 30] days:
>
> 1. [RENAME THE PRODUCT / REMOVE THE BADGE / REMOVE THE WORD "TRACEMARK" FROM
>    THE TITLE AND HEADINGS];
> 2. [REMOVE ANY WORDING THAT SUGGESTS REVIEW, CERTIFICATION, SPONSORSHIP OR
>    ENDORSEMENT BY ME]; and
> 3. reply to confirm what you have changed.
>
> If you would like to keep using the name in a way the policy does permit, say
> so and I will tell you plainly what that looks like. I would rather sort this
> out between us than take it any further.
>
> Regards,
> [YOUR NAME]
> [YOUR EMAIL]
> [DATE]

---

## If it is ignored

In order of cost, lowest first:

1. **The platform's own brand form.** GitHub, npm, the app stores, Google Play,
   the major hosts and most marketplaces all have a trademark complaint route
   that does not need a lawyer. It is usually faster than anything else here,
   and it is the right next step for a package name or a repository name.
2. **The registrar or host**, if the whole site exists to impersonate the
   project. Impersonation is normally against their terms whatever the
   trademark position.
3. **A lawyer.** Before paying for anything beyond a letter, a clearance search
   is worth more than an opinion: it tells you whether anyone else was using
   the name first, which is the question that decides the case.
4. **Register the mark** if the project is worth defending. In the US that is a
   USPTO application for the relevant class, and it is what turns `TM` into `®`
   and makes every future letter shorter.

---

## Warnings worth reading twice

- **Do not threaten a court case you are not prepared to bring.** An empty
  threat is worth nothing and, in the UK and some other countries,
  groundless-threat rules let the other side come after *you* for making it.
- **Do not claim registration you do not have**, and do not put `®` in the
  letter, the badge or the README.
- **Do not send this over nominative use.** Somebody naming your project to
  refer to your project is how open source works, and you published a policy
  saying so.
- **One honest letter beats three angry ones.** Keep it short, factual, dated,
  and specific about the URL and the words complained of.
- **This is a template, not legal advice.** Unregistered-mark claims turn on
  who used what, where, and first. Get advice before escalating beyond the
  letter.
