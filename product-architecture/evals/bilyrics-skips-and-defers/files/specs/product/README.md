# Product Spec — bilyrics (sing & play along to Korean, Mandarin, Cantonese songs)

*Lives in `specs/product/`. What the product does for its users and why. No internal implementation detail; that belongs in `specs/engineering/`.*

**Status**: Final

## Open Questions

*None.*

## Users & Goals

- **Who**:
  - **Primary: you.** A non-native speaker who plays **ukulele** and wants to sing K-pop / C-pop / Canto-pop songs in the original language.
  - **Secondary: the public.** Anyone in the same spot: learners, heritage speakers, ukulele and guitar players at singalongs. They find the app by link or search, often by opening a song someone else shared, and can look around before signing in.
- **Moments**:
  - **First visit (public users)**: you land from a link, usually on a phone, with under a minute to decide whether the app is worth trying.
  - **First session (backfill)**: usually on a laptop, gathering the songs you already want to play from wherever the charts live today, and getting them into the app.
  - **Learning a new song (steady state)**: you hear a song, find a chord chart, and want to be strumming and singing within minutes. Phone in hand, 5–10 minutes.
  - **Playing (steady state, the core moment)**: phone on a music stand, propped on a couch, or held by a friend at a singalong; sometimes a laptop on a desk. Portrait or landscape, at arm's length. Both hands on the ukulele. 15–60 minutes, several songs. Songs are often added on one device and played on another.
- **Realistic volume**: first session 10–20 songs; after that 1–3 new songs a week; playing sessions of 3–10 songs, several times a week. A song is ~30–60 lyric lines, ~150–400 syllables, and 4–30 distinct chords. K-pop lyrics often mix in English lines.
- **Effort budget**:
  - **Adding a song**: under 2 minutes, including fixing a few wrong readings. Fixes happen per word, never by retyping the romanization line by line.
  - **Playing**: zero taps during a song and one tap to pick the next song. Text is readable at arm's length without zooming or sideways scrolling.
  - **First visit**: see a working song within 10 seconds, before being asked to paste anything.
- **What they do today**: a chord chart in one tab or app (written for native readers, so no romanization), romanized lyrics in a second tab or a YouTube lyric video, and switching between them or memorizing. The chord sits over the original characters, so you have to map it onto the romanization in your head. That mapping is what this product removes.
- **Goals**: sing the original lyrics with the right sounds and land chord changes on the right syllable, on the first or second playthrough; build a personal songbook you keep coming back to.

### The journeys, walked as the user

- **Opening a shared song**: a friend sends a link; it opens straight into the play view on your phone, no sign-in needed; "Save to my songs" asks you to sign in once.
- **First visit**: open the link, see an example folk song already laid out (chords, characters, romanization), and tap "Add your own song". You can paste and see the preview before signing in; signing in is one tap when you save.
- **First session (15 songs)**: on the laptop, tap "Add song", paste a chord chart copied from a chord site, and the app guesses the language from the characters. Check the preview: each character with its romanization under it and the chord above the right syllable. Two or three readings look wrong; tap those words and pick or type the right reading. Save. Repeat 15 times at about 1–2 minutes each, roughly 25 minutes total. You can stop at any point and every saved song stays saved. Sign in on your phone once, and all 15 songs are there too. *(With link import in P1, you paste the chart page's address instead of copying its text.)*
- **Learning a new song**: same as above on the phone, one song, about 2 minutes, then straight into playing it.
- **Playing**: open the app on the phone and tap a song in your library. The screen stays on. Lines wrap to the screen width without ever separating a chord or romanization from its character. You play, with one swipe between verses, or the page scrolls itself (P1). Back to the list, next song.

### What success looks like

You stop opening the second tab. The songs you add, you play again on later days, and new songs go into this app first instead of a chord site plus a lyric video. Public users who add their own songs come back to play them too.

## Potential Risk Profiles

- **Copyrighted content (lyrics and chord charts) on a public server — the largest risk in this product**: lyrics and charts come from other people's work — pasted by users, fetched from a page (F11), or found by searching (F12). Publishing a song (P1) puts that copy on a public server where anyone with the link can read it, and the public library (P2) makes published songs searchable. The product's stance: lyrics and chords are sourced and credited, and the app's contribution is romanization and alignment. Every song carries its source and link, a public content & attribution policy explains this, and publishing launches only together with reporting and takedown (F15). Private libraries are also stored on the server (readable only by the signed-in owner), so the server holds copies of lyrics even for songs never published; the app ships no lyrics of its own (the example songs are traditional folk songs). **Attribution alone is not a licence**: crediting a source doesn't by itself give permission to copy or republish lyrics, and lyric sites and large chord sites typically license lyrics from music publishers. **Legal review is deferred by product decision** ("figure out copyright later"); it stays required before publishing (F14) and the public library (F17) are opened to strangers. Material unknowns for that review: whether credit plus takedown is enough in the countries the app serves; whether published songs should be link-only vs. searchable; whether a published song could hold only the app's own layer (romanization and chord positions) and pull lyrics from the credited source at view time; what automatic page fetching (F11, F12) means under each source site's terms; and when licensing becomes necessary.
- **User-posted content open to the public**: published songs can carry spam or offensive text in place of lyrics. Reporting (F15) covers it in P1; no proactive moderation.
- **Generative AI (P2, not decided)**: an AI model could pick the right reading for characters with more than one pronunciation, or turn a messy page into clean chords and lyrics. Unknowns: accuracy on lyrics, cost per song for a free public app, and sending lyrics to a third party.
- **Accounts (personal data)**: email addresses (and Google profile basics) for sign-in. Users can delete their account and library.
- **Usage data from the public**: counts only (songs added, played, fixed, published, opened from a share), tied to an account ID rather than an email, never lyric text.
- No health or payment data identified.

## Core Hypothesis

- **Hypothesis**: Showing each original character with its romanization under it and the chord above the exact syllable lets you sing and play a foreign-language song on the first or second playthrough, enough that it replaces the two-tab routine for songs you return to.
- **What they do today**: a chord chart in one place and a romanization somewhere else, mapped onto each other in your head mid-song. It's cheap to start and it works, slowly and badly, for the first many playthroughs.
- **What the product adds**: lyrics and chords already exist on the web and are sourced and credited; the product's own value is the romanization and the alignment of chord, character, and romanization on each syllable.
- **Riskiest piece**: **getting a correctly aligned song in under 2 minutes.** Two parts can break it:
  1. *Romanization accuracy*: Mandarin and Cantonese characters with several readings (行, 乐/樂, 长/長, 了), and Korean sound changes between letters (같이 → *gachi*, 국물 → *gungmul*). A dictionary pass alone gets most of this right but not all; if fixing takes too long, the 2-minute budget breaks.
  2. *Chord placement from a paste*: "chords above lyrics" charts line chords up with spaces, and Chinese and Korean characters are about twice as wide as Latin letters, so chords often land a syllable or two off. Mobile line-wrapping must keep each chord tied to its syllable.

### How to validate

- **Who and how long**: you first, for 4 weeks of normal playing; then the first public users over the same 4-week window from their first song.
- **Commitment signal**: adding your own repertoire. For you, 10 songs added in the first week, each fixed until it's right. For a public user, adding 3 songs of their own, not just viewing the example.
- **Proof**: coming back to play songs already in the library on separate days, in weeks 2–4 after the commitment signal.
- **Pass / fail**: pass = you play from the app on 2+ days a week in at least 3 of 4 weeks, and a meaningful share of committed public users come back to replay. Fail = songs get added but not replayed, or users drift back to the chord site. On a fail, check first whether adding a song took too long or the readings needed too many fixes (riskiest piece), before questioning the layout itself.
- **Hypothesis Metric**: share of committed users (3+ songs added) who open a saved song on 2+ separate days during weeks 2–4 — continue if **≥ 40%** (and you personally pass); rethink if below.

### Why this P0 is enough

- **Paste import**: starts the commitment signal; without songs there's no test.
- **Automatic romanization**: is the bet itself.
- **Tap to fix a reading**: keeps adding a song within the 2-minute budget when the automatic reading is wrong. Without it, a failing test would only tell us the dictionary was imperfect, not that the layout doesn't help.
- **Nudge a chord**: same reason, for chord placement.
- **Aligned phone play view with the screen kept on**: is the proof behavior. Without the screen kept on, the phone sleeps mid-song and the test fails for an unrelated reason.
- **Song library**: replaying a saved song on a later day is the proof; without saving there's nothing to come back to.
- **Sign in, with the library on the server**: songs are often added on the laptop and played on the phone. Without this, songs added on one device never get replayed on the other, and the test fails for an unrelated reason.
- **P0 Journeys**: F1, F2, F3, F4, F5.

## Metrics & Observability

*What to measure, not which tools or event names; `product-architecture` proposes the analytics approach for approval, and `product-engineering` defines and implements the events. Counts only; never lyric text or email addresses.*

### 1. Acquisition & Discovery
- **Traffic Channels & Campaigns**: where first visits come from: shared song links, ukulele and language-learning communities, search, direct.
- **Share loop**: shared songs opened per published song; share of people opening a shared song who save a copy and later add a song of their own.
- **Landing Conversion**: share of first visits that add at least one song of their own (P1, once the example songs exist; until then, share that add a song).

### 2. In-App Usage & Adoption
- **Onboarding & Activation**: activated = 3 songs of your own added. Time to first value = from first visit to the first saved song, open in play view (target: under 3 minutes).
- **Feature Usage**:
  - *Paste import (F1)*: adds started and finished; split of chart styles detected; languages detected vs. changed by hand.
  - *Fix a reading / nudge a chord (F2)*: fixes per song, per language; songs saved with zero fixes.
  - *Play view (F3)*: song opens per session; time a song stays open; portrait vs. landscape.
  - *Library (F4)*: library size per user; deletes; songs played on a different device from the one they were added on.
  - *Sign in (F5)*: share of visitors who preview a song and then sign in to save it (the sign-in drop-off); Google vs. email link; accounts used on 2+ devices.
  - *P1–P2*: for each of example songs, auto-scroll, transpose/capo, chord diagrams, display toggles, link import, find by name, export/import, publish & share, reporting, AI reading choice, public library, and screenshot import: how often it's seen and how often its main action is used.
- **Watching Real Sessions**: the add-song preview (where people stall on wrong readings or misplaced chords), the first visit (whether they ever tap "Add your own song"), and the sign-in step at first save.
- **Engagement & Retention**: weekly active players (opened a saved song); W1 and W4 retention of activated users.

### 3. Feature Success Metrics
- **F1**: share of started adds that end in a saved song; median time from paste to save (target: under 2 minutes).
- **F2**: median fixes per song (target: 3 or fewer); share of fixes that use a suggested reading vs. free typing.
- **F3**: share of opened songs that stay open long enough to play through (~3+ minutes).
- **F4**: share of activated users who reopen a saved song on a later day.
- **F12**: share of name searches that end in a saved song; share saved from the first result vs. "Try another version"; fixes per song for found songs vs. pasted ones.
- **F14**: share of published songs opened by at least one other person; share of opened shared songs saved as a copy.
- **F15**: reports per 100 published songs; median time from a valid takedown request to removal.

### 4. Production Quality & Reliability Metrics
- **Output Quality**: reading fix rate per 100 syllables, per language (the implicit accuracy of romanization); chord nudges per song; pastes where no chords or lyrics could be found.
- **System Reliability**: time from paste to preview (target: under 1 second for a 60-line song); play view render time; errors per add; link-import success rate, broken down by the sites people actually paste (P1); shared-song open time and availability.

### 5. Pre-Release QA & Offline Eval Metrics
- **Offline Eval**: a golden set of songs per language with checked romanization: **≥ 97%** of syllables correct before shipping, with special cases covered (Mandarin/Cantonese characters with several readings; Korean sound changes across letters; mixed English lines left untouched). A golden set of pasted charts in both styles: **≥ 90%** of chords land on the right syllable with no nudging.
- **Deterministic Gates**: 100% pass on chart parsing, transpose/capo, and line-wrap tests (a chord, its character, and its romanization never split, at phone widths from 320px up).

## Scope & Priorities

*Ranked by hypothesis risk and unlock, not setup order. `product-engineering` builds P0 → P1 → P2.*

### P0 — Hypothesis Journeys

- **Add a song by pasting text** (F1): the biggest unlock; nothing else works without songs in the app. Accepts "chords above lyrics" and inline `[C]` (ChordPro) charts, plus lyrics-only pastes (chords added later). *(Downgraded: paste text now; import from a link in P1; finding charts by song name deferred.)*
- **Automatic romanization per syllable** (F1): the core of the bet. Korean = Revised Romanization as pronounced; Mandarin = pinyin with tone marks; Cantonese = Jyutping with tone numbers. Language guessed from the characters and changeable by hand; English words left as they are. *(Downgraded: built-in pronunciation dictionary plus sound-change rules now; AI-assisted reading choice in P2.)*
- **Fix a reading by tapping a word** (F2): keeps adding a song within budget. Shows the other known readings first, with free typing as a fallback.
- **Nudge a chord onto the right syllable** (F2): pasted charts misalign Chinese and Korean text.
- **Aligned play view for phones** (F3): chord above, character in the middle, romanization below, as one unit that never splits when a line wraps; readable at arm's length; screen stays on while the song is open. Shows chord names only.
- **Song library** (F4): list, open, rename, delete. Stored in your account on the server, so it's the same on every device you sign in on.
- **Sign in** (F5): sign in with Google or an email link; no passwords. Needed to save, because songs are added on the laptop and played on the phone. Trying the add-song preview and opening a shared song need no sign-in.

### P1 — Worth a Second Use

- **Example songs on first visit** (F6): public users see the product work before pasting anything. Traditional folk songs only (e.g. 아리랑, 茉莉花, 月光光), so the app ships no copyrighted lyrics.
- **Hands-free auto-scroll** (F7): adjustable speed, start/pause with one tap before you pick up the ukulele. *(Downgraded: steady speed you set per song now; following the actual recording is deferred.)*
- **Transpose and capo** (F8): change key; chord names update. Singers almost always need a different key than the recording, and some keys are awkward on ukulele.
- **Ukulele chord diagrams** (F9): tap a chord name for its fingering (standard GCEA tuning); optionally show small diagrams for every chord in the song at the top. Other instruments later.
- **Display toggles** (F10): hide/show romanization, tone marks, characters, or chords; text size. Lets you drop the romanization once you've learned a song.
- **Import from a link** (F11): paste a chart page's address and the app pulls the chart from that one page, then continues as F1. There's no single main source site, so it works on any page by finding the chords-and-lyrics block in the page text; pages it can't read fall back to paste. Success rate by site shows which sites deserve dedicated support later. The source is credited on the song.
- **Find a song by name** (F12): type a title and artist; the app finds a chart (published songs first, then the web), runs it through link import, and shows a preview to save. Lyrics and chords are sourced and credited; what the app adds is the romanization and alignment. Not P0, because it feeds the same parser that P0 has to get right first.
- **Export / import songbook file** (F13): a backup you hold yourself, and a way to move songs to another library or app.
- **Publish & share a song** (F14): one tap publishes a song to the public server and gives a link; anyone opening it sees the play view, and can save a copy after signing in. Only the publisher's account can update or unpublish it. Not P0, because the bet is tested by your own replays, not by sharing. *(Downgraded: link-only sharing now; a searchable public library in P2.)*
- **Report a song & take it down** (F15): ships with F14, never after it. Anyone can report a published song; the owner can unpublish; a rights-holder request removes it.
- **Content & attribution policy** (with F12, F14, F15): a public page saying where lyrics and chords come from, that every song credits its source, that the app's own contribution is romanization and alignment, and how rights holders get a song removed.

### P2 — Planned, Built Last

- **AI-assisted reading choice** (F16): an AI picks among several readings using the whole line as context; you still confirm. Only worth building if P0 fixing proves too slow.
- **Public library** (F17): search songs others have published by title or artist and save a copy. A crowd-sourced partial answer to "just figure it out": once someone has added and fixed a song, nobody else has to. Built last because it multiplies the copyright exposure of F14.
- **Import from a photo or screenshot of a chart** (F18): read the text out of a picture, then continue as F1.

### Deferred (Next Milestone)

- **10-Star Experience**: you type a song name and it appears in your songbook with perfectly placed chords, correct romanization, and a line-by-line meaning in English. It scrolls in time with the recording, highlights the syllable you should be singing, shows the next chord change before it arrives, and lets friends at a singalong follow along on their own phones.
- **Crawling chord sites ahead of time** (a pre-built catalogue instead of searching per request): fragile, often against site terms, and a much larger copyright step. F12 searches only when a user asks.
- **Licensed lyrics and chords** (a paid lyrics provider, chord-site partnerships): the route if attribution-only sourcing proves unworkable.
- **Scroll in sync with a recording or YouTube video**: needs timing per line, entered by hand or from a lyric-timing source. Large build for a moment that steady auto-scroll mostly covers.
- **Detecting chords from audio**: hard research problem; unreliable without a lot of work.
- **Offline playback / install to home screen**: open your songbook with no signal. Needs a copy of the library on each device and syncing changes back; revisit if people ask for it at singalongs with bad reception.
- **Public profiles, and friends following along live**: following along needs real-time sync between phones; profiles add a public identity on top of sign-in.
- **Editing someone else's published song** (suggest fixes, merge corrections): needs ownership and review rules.
- **Diagrams for other instruments** (guitar, piano): after ukulele proves out.

### Non-Goals

- **Translation and language lessons**: this is a play-along tool, not a language course. *(Line-by-line meaning stays in the 10-star direction only.)*
- **Hosting audio or video**: the app never plays or stores recordings.
- **Japanese and other languages**: not in this milestone.

## Key User Flows ($F_1..F_m$)

*Priority order: P0 flows first, starting at F1. Every header carries its tier. `product-engineering` derives automated ($T_1..T_n$) and manual E2E ($M_1..M_k$) tests from these.*

### F1 — Add a song by pasting a chart [P0]
- **Actor & Precondition**: any user; signed in to save (F5), not to preview. Has a chord chart copied from somewhere (in the first session, the 1st of ~15 songs; usually ~40 lines with chords on the line above the lyrics).
- **Steps**:
  1. User taps "Add song" $\to$ an empty paste box with a one-line hint showing both accepted chart styles.
  2. User pastes a 40-line Korean chart $\to$ within a second, a preview shows every line as chord / character / romanization stacks, with the language marked "Korean (detected)", the title taken from the first line if it looks like one, and any syllables with several possible readings softly highlighted.
  3. User checks the preview and, if needed, changes the language or title $\to$ the romanization redraws.
  4. User taps "Save" $\to$ the song opens in the play view (F3) and appears in the library (F4).
- **Expected End State**: the song is saved in the user's account with its original text, chords, romanization, any fixes, and its source credit; it opens the same way next time, on any device the user signs in on.
- **Edge & Failure Cases**:
  - *Empty / Cold Start*: empty paste, or text with no Korean/Chinese characters $\to$ a short message saying what the app needs; nothing saved.
  - *Chords only, or lyrics only*: lyrics only $\to$ saved with romanization and no chords (chords can be added in F2). Chords with no lyrics $\to$ rejected with a message.
  - *Mixed languages*: English lines and words stay as typed with no romanization; a song mixing Mandarin and Cantonese is not detected automatically, so the user picks the language.
  - *Simplified vs. Traditional*: characters shown exactly as pasted; readings work for both.
  - *Messy pastes*: section labels ([Verse], 후렴, 副歌) kept as headings; tab notation, repeats, and site menus or ads copied by accident are dropped or shown as plain text lines the user can delete.
  - *Chord placement*: chords lined up with spaces are placed by display width, so a chord over a Chinese or Korean character lands on that character; anything ambiguous goes to the nearest syllable, and F2 fixes it.
  - *Realistic volume*: a 60-line song with 400 syllables still previews in about a second. Fifteen songs in a row: each add returns to an empty paste box, and nothing is lost if the user leaves mid-way (an unsaved paste is kept as a draft until saved or discarded).

### F2 — Fix a reading or a chord position [P0]
- **Actor & Precondition**: a user in the F1 preview or the play view, looking at a song with 2–3 wrong readings or a chord one syllable off.
- **Steps**:
  1. User taps a word whose romanization is wrong $\to$ a small sheet lists the other known readings for that word (e.g. 行: *xíng* / *háng*), plus "type your own".
  2. User picks a reading $\to$ it updates in place; the user can choose "apply to every 行 in this song".
  3. User taps a chord $\to$ arrows appear to move it one syllable left or right, plus edit and delete; tapping an empty spot above a syllable adds a chord.
  4. User taps "Done" $\to$ the song is saved with the fixes.
- **Expected End State**: fixes are saved with the song and never overwritten by the automatic romanization when the song is reopened.
- **Edge & Failure Cases**:
  - *Cold start*: a word with only one known reading shows just "type your own".
  - *Invalid / Boundary Input*: free-typed readings accept any Latin text; an empty reading falls back to the automatic one.
  - *Korean sound changes*: fixing one syllable's reading in a word that sound-changes across letters (같이) fixes the whole word, not one letter.
  - *Mistakes*: one-step undo for the last fix.
  - *Realistic volume*: 3 fixes take under 30 seconds; a badly placed chart with 20 misplaced chords is still fixable, but that song shows up as an output-quality signal.

### F3 — Play a song on the phone (or laptop) [P0]
- **Actor & Precondition**: a user with at least one saved song, phone on a music stand at arm's length, ukulele in hand.
- **Steps**:
  1. User taps a song in the library $\to$ the play view opens: title, key, and the lyrics as chord / character / romanization stacks, sized to read at arm's length.
  2. User sets the phone down and plays $\to$ the screen stays on for as long as the song is open; nothing needs a tap.
  3. User swipes between verses (or auto-scroll in F7) $\to$ lines stay aligned; a chord sits over the exact syllable it changes on.
  4. User rotates the phone $\to$ lines re-wrap to the new width without splitting any stack.
  5. User taps back $\to$ the library, ready for the next song.
- **Expected End State**: song displayed correctly in portrait and landscape; the screen stays on until the song is closed.
- **Edge & Failure Cases**:
  - *Narrow screens*: at 320px wide, long lines wrap at syllable boundaries, never in the middle of a stack; no sideways scrolling.
  - *Long chord names over short syllables* (e.g. Cmaj7 over one character): the stack widens so chords never overlap.
  - *Lines with only chords* (intros, instrumental breaks) shown as chord-only rows.
  - *Screen can't be kept on* (browser doesn't allow it): a one-time hint to change the phone's sleep setting.
  - *Wide screens* (laptop, tablet landscape): lyrics flow into two or more columns so a whole song fits with little or no scrolling.
  - *Connection drops mid-song*: the open song stays on screen and playable; only opening another song needs the connection back.
  - *Realistic volume*: a 60-line song fits in a few screens in portrait; opening a song is instant.

### F4 — Manage the song library [P0]
- **Actor & Precondition**: a signed-in user who has added songs on any device.
- **Steps**:
  1. User opens the app $\to$ the library lists songs by most recently played, each with title, language, and key, including songs added on other devices.
  2. User types in the search box $\to$ the list filters by title (in characters or romanization).
  3. User long-presses or taps "⋯" on a song $\to$ rename, edit, or delete; delete asks for confirmation.
- **Expected End State**: the library reflects every change, on every device the user signs in on.
- **Edge & Failure Cases**:
  - *Empty / Cold Start*: no songs yet $\to$ the library shows "Add song" (and example songs once F6 exists).
  - *No connection*: the library can't load $\to$ "You're offline" with a retry; a save that fails keeps the user's edits on screen and offers to retry, never losing them.
  - *Same song open on two devices*: saving on one, then saving older edits on the other $\to$ "This song changed on another device" with the choice to keep either version.
  - *Realistic volume*: 20 songs after the first session, 100+ after a year; the list stays fast and searchable.

### F5 — Sign in [P0]
- **Actor & Precondition**: a visitor who has pasted a song and tapped "Save", or tapped "Sign in"; later, the same person on a second device.
- **Steps**:
  1. Visitor taps "Save" on a previewed song while signed out $\to$ "Sign in to keep your songs": "Continue with Google" or "Email me a sign-in link".
  2. Visitor signs in $\to$ returns to the same preview, and the song saves without re-pasting.
  3. On the phone, the user opens the app and signs in the same way $\to$ the full library is there.
- **Expected End State**: the user is signed in on each device, stays signed in for weeks, and sees one library everywhere.
- **Edge & Failure Cases**:
  - *Email link opened on a different device or browser than requested*: it still signs in on the device where it's opened.
  - *Email link expired or already used* $\to$ "This link has expired" with a button to send a new one.
  - *Google and email with the same address*: the same account.
  - *Sign out*: the library disappears from that device until the user signs in again.
  - *Delete account*: deletes the library and unpublishes the user's shared songs, after confirmation.
  - *Realistic volume*: you, 2–3 devices; a public user, usually 1–2.

### F6 — See example songs on first visit [P1]
- **Actor & Precondition**: a new public visitor, not signed in.
- **Steps**: user opens the app $\to$ three traditional folk songs (one per language) are in the library, labeled "Example"; tapping one opens the play view; "Add your own song" sits at the top.
- **Expected End State**: the visitor has seen a working song; examples can be hidden.
- **Edge & Failure Cases**: deleted examples don't come back; examples never count toward "3 songs of your own".

### F7 — Hands-free auto-scroll [P1]
- **Actor & Precondition**: a user in the play view (F3).
- **Steps**: user taps "Auto-scroll" $\to$ a short countdown, then a steady scroll; tapping anywhere pauses; speed is adjusted with +/- and remembered for that song.
- **Expected End State**: the song scrolls at the user's speed; the next open starts at that speed.
- **Edge & Failure Cases**: scroll stops at the end of the song; rotating the phone mid-scroll keeps the position; the screen stays on during the scroll.

### F8 — Transpose and capo [P1]
- **Actor & Precondition**: a user in the play view with a song that has chords.
- **Steps**: user taps the key $\to$ up/down by semitone, or set a capo position; every chord name updates; the choice is saved with the song.
- **Expected End State**: chords shown in the new key; the original key can always be restored.
- **Edge & Failure Cases**: slash chords and complex names (C/G, F#m7b5) transpose correctly; chords the app can't read are left as typed and marked.

### F9 — Ukulele chord diagrams [P1]
- **Actor & Precondition**: a user in the play view with a song that has chords.
- **Steps**: user taps a chord name $\to$ a fingering diagram for standard ukulele tuning; optionally a row of diagrams for every chord in the song at the top.
- **Expected End State**: diagrams match the transposed key (F8).
- **Edge & Failure Cases**: a chord with no known fingering shows its name and "no diagram yet".

### F10 — Display toggles [P1]
- **Actor & Precondition**: a user in the play view.
- **Steps**: user opens display settings $\to$ show/hide romanization, tone marks, characters, chords; text size; the choice applies to all songs and is remembered.
- **Expected End State**: the play view reflects the choice; stacks stay aligned with any combination turned off.
- **Edge & Failure Cases**: at least one of characters or romanization must stay on.

### F11 — Import a chart from a link [P1]
- **Actor & Precondition**: a user with the address of a chart page from a supported site.
- **Steps**: user pastes the address in the "Add song" box $\to$ the app fetches that one page, pulls out the title, chords, and lyrics, and continues at F1 step 2.
- **Expected End State**: same as F1.
- **Edge & Failure Cases**: page can't be fetched (blocked, sign-in wall) or no chart found in it $\to$ "Couldn't read this page, copy the chart and paste it instead"; a page with several charts or lots of surrounding text $\to$ the preview shows what was found and the user trims it; the failure rate per site is recorded.
- **Attribution**: the song keeps the source site's name and a link to the page, shown on the song wherever it appears.

### F12 — Find a song by name [P1]
- **Actor & Precondition**: any user who wants a song and doesn't have a chart open; connection available.
- **Steps**:
  1. User types "봄날 BTS" in the "Add song" box $\to$ the app recognises a name, not a chart or a link, and searches.
  2. App checks published songs first (once F17 exists), then searches the web for chord-chart pages $\to$ within a few seconds, a preview of the best match, run through the same steps as F11, with its source credited and "Try another version" listing other results.
  3. User glances at the preview and taps "Save" $\to$ same as F1 step 4; fixes via F2 as usual.
- **Expected End State**: the song is in the library with its source credited, without the user finding or copying anything. Target: about 10 seconds for a popular song.
- **Edge & Failure Cases**:
  - *Ambiguous name* (same title, several artists; covers; live versions) $\to$ the results list shows artist and source so the user picks.
  - *Lyrics found but no chords* $\to$ offered as lyrics-only (chords added in F2), clearly labelled.
  - *No usable result* $\to$ "Couldn't find a chart, paste one or a link instead".
  - *Wrong song or poor chart picked* $\to$ "Try another version" before saving; after saving, delete and search again.
  - *Offline* $\to$ "needs a connection", suggests paste.
  - *Realistic volume*: first session of 15 songs drops from ~25 minutes to ~5 if most are found; each search costs the app a little, so heavy repeated searching is limited per device.

### F13 — Export / import songbook [P1]
- **Actor & Precondition**: a user with songs in their library.
- **Steps**: user taps "Export" $\to$ a single file downloads; on another device, "Import" with that file $\to$ the songs appear, with fixes intact.
- **Expected End State**: the library matches the exported one.
- **Edge & Failure Cases**: songs already present are skipped, not duplicated; a damaged file is rejected without touching the existing library.

### F14 — Publish & share a song [P1]
- **Actor & Precondition**: a user with a saved, fixed song in their library; a friend with any phone browser.
- **Steps**:
  1. User taps "Share" on a song $\to$ a one-line notice that the song becomes readable by anyone with the link; user confirms.
  2. App publishes the song $\to$ a short link, copied and ready to send; the song is marked "Published" in the library.
  3. Friend opens the link $\to$ the play view, with the sharer's fixes, transpose, and chords; a "Save to my songs" button.
  4. Friend taps "Save to my songs" $\to$ a private copy in their own library (F4) that they can change freely.
  5. Publisher edits the song later $\to$ "Update shared version?"; publisher taps "Unpublish" $\to$ the link stops working.
- **Expected End State**: one public copy on the server tied to the publisher's library; any saved copies are independent.
- **Edge & Failure Cases**:
  - *No connection*: "Share" says it needs a connection; the song stays private.
  - *Friend not signed in*: viewing works; "Save to my songs" goes through sign-in (F5) and comes back to save.
  - *Publisher deletes their account*: their published songs are unpublished.
  - *Removed or unpublished song*: the link shows "This song is no longer available"; saved copies stay.
  - *Realistic volume*: most songs are never shared; a shared song is opened by a handful of friends, occasionally hundreds of strangers if posted to a community.

### F15 — Report a song & take it down [P1]
- **Actor & Precondition**: anyone viewing a published song; a rights holder; the app operator (you).
- **Steps**:
  1. Viewer taps "Report" on a shared song $\to$ picks a reason (copyright, spam, offensive) and optionally adds contact details for a rights holder.
  2. App records the report $\to$ "Thanks, we'll review it"; the operator sees it in a simple review list.
  3. Operator removes the song $\to$ the link shows "This song is no longer available".
- **Expected End State**: removed songs are gone from the public link; the publisher's private copy stays in their library.
- **Edge & Failure Cases**: many reports on one song $\to$ it can be hidden automatically until reviewed (threshold set by architecture); repeated reports from one source are rate-limited; a public page explains how rights holders request removal.

### F16 — AI-assisted reading choice [P2]
- **Actor & Precondition**: a user in the F1 preview with syllables that have several possible readings.
- **Steps**: the app suggests the most likely reading for each from the whole line; highlighted suggestions are accepted or changed via F2.
- **Expected End State**: fewer fixes per song than P0 alone.
- **Edge & Failure Cases**: if the AI is slow or unavailable, the dictionary reading is shown and the preview never waits on it.

### F17 — Search the public library [P2]
- **Actor & Precondition**: any user, wanting a song they haven't added.
- **Steps**: user searches by title or artist (characters or romanization) $\to$ matching published songs, each showing language, key, and how often it's been saved; tapping one opens the play view; "Save to my songs" makes a private copy.
- **Expected End State**: the song is in the user's library without pasting anything.
- **Edge & Failure Cases**: no results $\to$ "Add it yourself" (F1, F11); several versions of one song $\to$ the most-saved first; taken-down songs never appear.

### F18 — Import from a photo or screenshot [P2]
- **Actor & Precondition**: a user with a screenshot or photo of a chart.
- **Steps**: user picks the image $\to$ the app reads the text out of it and continues at F1 step 2.
- **Expected End State**: same as F1.
- **Edge & Failure Cases**: blurry or partial image $\to$ the readable text is shown for checking; nothing is saved without the user's confirmation.

## UI Design & Mocks

*TBD (after product-design)*

## Constraints

- Public, mobile-first web app: phones in portrait and landscape are the main target, down to 320px wide; laptops and tablets are fully supported, with wide screens using the space.
- Saving songs needs sign-in (Google or email link, no passwords); previewing a paste and opening a shared song don't.
- During a song, no required interaction; text readable at arm's length.
- A chord, its character, and its romanization never separate when lines wrap.
- Each user's library is private: stored on the server and readable only by its signed-in owner, until they publish a song (F14). Publishing never launches without reporting and takedown (F15). The app ships no copyrighted lyrics.
- Needs a connection; offline use is deferred.

## Known Gaps

*None yet — nothing is built.*
