<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `get_connector_setup_url` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Project rules
- Site content (characters, teams, arcs, flashcards, nav) lives in `src/lib/nexus-data.ts`; sections read from it. Why: one source for later module pages.
- Homepage sections are separate components in `src/components/nexus/`, composed in `src/routes/index.tsx`. Why: reusable across future module routes.
- The theme is dark-only; tokens and custom utilities (gradients, glows, crest placeholders) are defined in `src/styles.css`. Why: no hard-coded colors in components.
- Nav items point at homepage section anchors until a module gets its own route; then switch that item to a `<Link>`. Why: modules are built in later phases.
- Encyclopedia facts per character live in `src/lib/character-profiles.ts`, keyed by character id; a field is filled only when checked against an official source, otherwise omitted so it renders "Unknown". Why: never invent canon.
- Module pages are routes under `src/routes/` (e.g. `characters.index.tsx`, `characters.$characterId.tsx`) with filters in URL search params; filter/sort rules live in `src/lib/character-directory.ts`. Why: shareable, testable.
- Profile page building blocks (sections, info cards, hero, related characters) live in `src/components/nexus/profile/`; the route file only composes them. Why: reuse on future module pages.
