# Completing the non-3D Blue Lock Nexus website

The 3D intro and all 3D animation are out of this plan. No 3D libraries, scenes, intro, football or silhouettes will be added, the top banner's animated background is left exactly as it is, and no 3D folder or file delivered later will be touched.

## What is already complete

- Homepage with top banner, featured characters, quick search, footer with About, Privacy and Disclaimer.
- Character database page: 33 characters, A–Z by default, search, team / position / category filters, sorting, favourites-only view, empty states, filters kept in the page address.
- Profile pages for every character: picture or emblem, basic information, football profile, personality, relationships, career, related characters, previous / next, favourite button, "Unknown" for missing facts, canon vs fan-made labels.
- Favourites saved on the device.
- Phone menu with search shortcut.

## What is incomplete or only a preview

| Area | State today |
| --- | --- |
| Teams | Homepage cards only; not clickable, no team page, no player list |
| Rankings | Top 6 only, labelled "arrives in a later phase" |
| Flashcards | A few sample cards, no decks, no progress |
| Story | Short arc summaries only, "arrives in a later phase" |
| PWC | Three explanation cards, no information page |
| Quiz | Teaser only, button just jumps to flashcards |
| Comparison, random character, global search, favourites page | Do not exist |
| Contact | Says "form will be added later" |
| Search engines | No sitemap, no canonical addresses, plain "404" page without the site menu |
| Last session's phone-menu, emblem and 14-new-character changes | Built but never confirmed in a browser |

## What will be built

### 1. Characters
- A–Z letter bar on the database page to jump to a letter, with a count per letter.
- **Random character** button in the database and the menu.
- **Compare** two characters side by side (height, position, team, weapon, abilities, fan-made rating clearly labelled), chosen from the cards or a profile, shareable by link.
- **Favourites page** listing saved characters, with a clear-all option and a count in the menu.
- Profile polish: jump links between sections on phone, a compare button, consistent picture frames, tidier spacing.

### 2. Teams
- Team list page and a page per team: description, stage of the story, its players from the existing database linking to their profiles. Homepage team cards become clickable.

### 3. Rankings
- Full rankings page with every rated character, filter by team and position, links to profiles. The fan-made label stays prominent. A separate small table shows only the official in-story ranks already recorded in profiles, labelled as canon; nothing new is invented.

### 4. Flashcards
- Flashcards page with decks by category, shuffle, "known / still learning" marking saved on the device, and progress per deck. Extra cards are generated only from facts already in the database (for example team, position, voice actor), so no new unverified facts enter.

### 5. Story explorer
- Story page with the arcs as a timeline, spoiler-light summaries, and the characters and teams involved in each arc linking to their pages. Chapter-by-chapter detail is not added, because it is not verified.

### 6. PWC information
- PWC page: what the game is, a clear not-affiliated notice, and a list of characters whose profile already records a PWC appearance. No game stats or artwork.

### 7. Quiz
- Knowledge quiz: multiple-choice questions built from verified database facts, score at the end, best score saved on the device, retry.
- "Which striker are you?" quiz: a short fan-made personality quiz ending on a character profile, clearly labelled as fan-made fun.

### 8. Global search and navigation
- A search box opened from the top bar on every page (also with the keyboard), finding characters, teams, story arcs and pages in one list.
- Menu items for Teams, Rankings, Flashcards, Story, PWC and Quiz switch from homepage jumps to their new pages; homepage sections stay as previews with a "See all" link. "Arrives in a later phase" labels are removed where the page now exists.
- Current page highlighted in the menu; breadcrumbs on inner pages.

### 9. Phone, accessibility, search engines, speed
- Phone pass on every new and existing page: no sideways scrolling, comfortable tap sizes, readable tables.
- Accessibility pass: skip-to-content link, heading order, labels, keyboard use of tabs, cards, quiz and search, visible focus, colour contrast, reduced-motion respected.
- Each page gets its own title, description and canonical address; a sitemap listing every page, character and team; structured data for the site and profiles; a branded "page not found" screen with the menu.
- Pictures below the first screen load lazily with reserved space; new pages are loaded only when visited.

### 10. Contact
- The footer note stays honest. A working contact form needs somewhere to store or send messages, so it is left out unless you ask for it.

## What stays untouched

- Top banner and its animated background.
- All existing pages, addresses, pictures, character data and favourites already saved on visitors' devices.
- Anything 3D, now or later.

## Order of work

1. Browser check of last session's unconfirmed changes; fix what it finds.
2. Shared pieces: page frame with breadcrumbs, global search, menu update.
3. Teams and Rankings pages.
4. Compare, random character, favourites page, A–Z bar, profile polish.
5. Flashcards and Quiz pages.
6. Story and PWC pages.
7. Accessibility, phone, sitemap and page-title pass.
8. Full browser check on phone and desktop sizes.

## Risks

- New flashcard and quiz questions are limited to facts already in the database, so decks will be modest until more verified facts are added.
- Several earlier facts (weapons, teams and positions of the 14 newer characters, some story details) were written from memory; they will be re-checked against sources during this work and anything unconfirmed set to "Unknown".
- 16 characters still have emblems instead of pictures until you send pictures.
- The work is large; it will be delivered in the order above so each stage is usable on its own.

## How it will be checked

- Automatic tests for each new rule: comparison, random pick, rankings filters, quiz scoring, flashcard progress, global search matching, team player lists.
- Browser run at phone and desktop sizes: every menu item, every new page, search, filters, compare, random, favourites, quiz from start to score, flashcard marking, team to profile links, keyboard-only pass, no sideways scrolling.
- Sitemap and page titles read from the running site.

## Technical details

- New routes under `src/routes/`: `teams.index.tsx`, `teams.$teamId.tsx`, `rankings.tsx`, `flashcards.tsx`, `story.tsx`, `pwc.tsx`, `quiz.tsx`, `compare.tsx`, `favorites.tsx`, `sitemap[.]xml.ts`; filters, compare ids and quiz mode in URL search params (zod).
- Pure logic in `src/lib/`: `compare.ts`, `quiz.ts`, `flashcard-decks.ts`, `global-search.ts`, `team-directory.ts`; content stays in `nexus-data.ts` and `character-profiles.ts`.
- New components in `src/components/nexus/` (page shell, breadcrumbs, command search using the installed `cmdk`, compare table, letter bar, quiz and deck parts); existing components extended, none deleted.
- Device-saved state (flashcard progress, best quiz score) follows the existing `use-favorites` pattern so pages stay hydration-safe.
- `NavItem` type widened to the new routes; `__root.tsx` gets the branded not-found and canonical handling per route `head()`.
- No new dependencies, no backend.
