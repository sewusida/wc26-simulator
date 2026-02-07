# World Cup 2026 Simulator

## Team Members
- Samuel Ewusi Dadzie

## Purpose of the Project
This project is an interactive World Cup 2026 tournament simulator that lets users enter or randomize match scores to generate group standings and automatically populate the knockout bracket through to a champion.

## Tools Utilized
- React (Vite template)
- Vite
- Tailwind CSS
- lucide-react (icons)
- FlagCDN (country flags)
- Wikipedia API (for official third-place mapping table data)

## Challenges and How We Overcame Them
- **Styling setup issues:** We encountered Tailwind installation/version changes that required using the correct Tailwind v4 workflow. We resolved this by aligning the project configuration with the supported Tailwind CLI behavior and verifying styles in the Vite dev server.
- **Bracket dependency resolution:** Knockout rounds require winners/losers from earlier matches. We addressed this by building a consistent token-resolution system (e.g., `W73`, `RU101`) so teams propagate correctly through the bracket.
- **Tie-breaking logic:** Standings and third-place qualification require multiple tie-break rules. We implemented tie resolution using points, goal difference, goals scored, head-to-head subsets, fair play, and a deterministic fallback.

## Credits / Frameworks / APIs
- React: https://react.dev/
- Vite: https://vitejs.dev/
- Tailwind CSS: https://tailwindcss.com/
- lucide-react: https://lucide.dev/
- FlagCDN: https://flagcdn.com/
- Wikipedia API (MediaWiki): https://www.mediawiki.org/wiki/API:Main_page