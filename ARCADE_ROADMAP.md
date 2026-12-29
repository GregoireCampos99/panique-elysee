# République Arcade — Game lineup assessment and roadmap

29 December 2026 · [Reviewed revision](https://github.com/GregoireCampos99/panique-elysee/tree/1f0da0a2df352364dfb4e956760fbf6ee41c085d)

This assessment draws on the source code and Le Poste campaign simulations. It does not include a fresh visual playthrough. The scores reflect subjective potential. The roadmap lists proposals, and the effort estimates are relative.

**Recommendation** — Give players more reasons to return to the four existing games before building a fifth. Start with the decisions in Le Poste, then connect the arcade through shared achievements. Keep every game independently playable.

## 1. Lineup at a glance

| Game | Strength | Main opportunity | Potential |
| --- | --- | --- | --- |
| Panique à l’Élysée ! | Strategic depth | More varied campaigns | 9/10 |
| La Course à l’Élysée ! | Accessible platforming | More varied levels | 8/10 |
| Débat K.-O. ! | Personality and humour | Long-term progression | 9/10 |
| Le Poste | Narrative immersion | Less predictable winning strategies | 9/10 |

## 2. Panique à l’Élysée !

Keep the election simulator as the flagship. Make the same candidate face different strategic problems across successive campaigns.

- **Televised debate.** Expand the pre-election debate so players choose whom to challenge, which topics to raise and when to defend themselves. Give opponents a chance to respond.
- **Political scandals.** Introduce investigations, embarrassing interviews, revelations and internal party disputes. Let the player's handling of a scandal shape its consequences.
- **Campaign finances.** Divide a limited budget between advertising, rallies, investigations and staff.
- **Dynamic alliances.** Negotiate endorsements in exchange for ministries or policy concessions. Carry those commitments into later decisions.
- **Opponent strategy.** Have rivals target their closest competitors, defend their electoral bases and react to the player's decisions.
- **Regional map.** Show voting intentions and strongholds across France. Let players see where their campaign gained or lost ground.
- **Historical scenarios.** Explore alternative outcomes for the elections of 1981, 1995, 2002, 2012 and 2017.

## 3. La Course à l’Élysée !

Expand the current two-level route into a six-level platformer. Retain the pixel art and reserve neon arrows for genuinely ambiguous junctions.

| Level | Setting | Main mechanics |
| --- | --- | --- |
| 1 | Parisian rooftops | Introductory jumps and enemies |
| 2 | Paris at night | Wall jumps, trampolines and vertical climbs |
| 3 | Paris Métro | Moving trains, closing doors and electrical hazards |
| 4 | Assemblée nationale | Collapsing benches, flying documents and security guards |
| 5 | Demonstrations | Barricades, smoke and moving crowds |
| 6 | Élysée Palace | A multi-stage final boss |

Give each character a distinctive movement ability. Hide alternate routes and collectible campaign scandals throughout the levels. Add a speedrun mode with personal bests and ghost runs, plus optional challenges such as finishing without taking damage. Tailor each boss's arena and attack patterns to the encounter.

## 4. Débat K.-O. !

Build on the game's humour and short matches with formats that reward replay.

| Mode | Format |
| --- | --- |
| Tournament | Eight or sixteen candidates in a knockout bracket |
| Survival | Consecutive opponents with limited health recovery |
| Coalition | Two-character teams with mid-fight substitutions |
| Daily challenge | A shared matchup with special rules |
| Rivalries | Pair-specific dialogue and match conditions |

Start Rivalries with Hollande versus Sarkozy, Macron versus Mélenchon, Le Pen versus Zemmour, Chirac versus Balladur and Villepin versus Sarkozy.

Further differentiate fighting styles with counters and perfect blocks. Add destructible stage elements, character-specific victory lines and unlockable costumes. Show damage, accuracy, combos and special attacks in the post-fight report.

## 5. Le Poste

### What the simulations revealed

The [balance test](tests/novel-balance.cjs) covered 2,340 campaigns across 18 playable characters. Run it from the repository root with `node tests/novel-balance.cjs 60`.

| Simulated strategy | Cabinet appointment | Presidential victory |
| --- | ---: | ---: |
| Random choices | 382/1,080 (35.4%) | 144/1,080 (13.3%) |
| Maximize trust or personal support | 18/18 (100%) | 18/18 (100%) |
| Adaptive strategy with occasional random choices | 72/72 (100%) | 72/72 (100%) |

Random outcomes fall within the proposed ranges of 25–40% for a cabinet post and 10–20% for the presidency. Both scripted strategies won every tested campaign. The scripts can inspect the immediate effects of choices, so these figures cannot predict human win rates. They do suggest that maximizing one score works too reliably.

**First design priority** — Make the best choice depend on previous commitments, personal relationships and the player's intended career. For example, a popular adviser could attract endorsements for an independent bid while making a suspicious candidate reluctant to offer a ministry. Give players enough dialogue cues to anticipate that risk.

### Character and story changes

- **Hidden traits.** Let players gradually discover each candidate's loyalty, ambition, temperament, integrity, paranoia and sensitivity to media pressure.
- **Competing advisers.** Add two or three fictional colleagues per campaign. They can compete for a ministry, leak information, claim credit, offer secret alliances or betray the player before an election.
- **Relationships.** Track ties with the candidate, journalists, mayors, trade unions, business leaders, other parties and campaign colleagues. Use them to unlock dialogue options and change later events.
- **Delayed consequences.** Bring January commitments back during April interviews. Let players explain a reversal, honour a costly promise or lose credibility.
- **More endings.** Aim for 15–20 outcomes. Possibilities include president, prime minister, finance minister, interior minister, justice minister, government spokesperson, presidential adviser, opposition leader, betrayal by the candidate, dismissal after a scandal, forced resignation, retirement or becoming the subject of an investigative bestseller.

### Presentation and polling

Break up longer passages with fictional newspaper front pages, television interviews, incoming phone messages, confidential documents and illustrated locations. Reveal election-night results progressively. Add a historical polling chart and a date selector so players can revisit earlier leaderboards and compare trajectories.

### How to judge the next balance pass

Repeat the seeded simulations by character and route. Track ballot qualification, runoff qualification and final outcomes separately. Check whether a strategy that reacts to relationships and past promises outperforms a strategy that always maximizes one score. Follow with human playtests to see whether players understand why they won or lost.

## 6. Grand Campaign (deferred)

The existing campaign connects the election simulator to a choice of arcade finales. Add Le Poste as an optional opening chapter.

1. **Le Poste** — Build a political career and decide whose candidacy to back.
2. **Panique à l’Élysée !** — Contest the election and reach the runoff.
3. **La Course à l’Élysée ! or Débat K.-O. !** — Reach the palace or defeat the opposing finalist.
4. **Presidency** — Show a summary of the decisions and achievements that shaped the run.

| Earlier achievement or setback | Possible effect in the next game |
| --- | --- |
| Strong relationships with mayors | Additional endorsements |
| High media popularity | A modest opening polling boost |
| First place in the election | A small advantage in the arcade finale |
| Successful political alliance | Assistance during a boss encounter |
| Major scandal | An additional campaign obstacle |

Keep benefits modest so the finale remains competitive. Preserve standalone play and let players resume between chapters.

## 7. République Arcade homepage and progression

- Use a two-by-two desktop grid. The current three-column layout leaves Le Poste alone on the second row.
- Create a player profile with victories, favourite candidates and personal records.
- Award medals for achievements across the four games.
- Add a candidate encyclopedia with biographies, abilities, statistics and unlocked content.
- Offer shared daily challenges and score comparisons using optional pseudonyms.
- Provide multiple save slots and explicit restart controls.
- Check portrait and landscape layouts on phones and tablets, including touch access to information shown on hover.

## 8. Deferred fifth-game concept — Matignon, 100 jours

A management simulator covering the first 100 days after winning the presidency. Each reform creates winners and losers. Players negotiate compromises, reshuffle the government, consider dissolving Parliament and face possible motions of no confidence.

| Indicator | Player objective |
| --- | --- |
| Popularity | Maintain public support |
| Public finances | Control the deficit |
| Parliament | Secure legislative majorities |
| Social stability | Manage demonstrations and strikes |
| International relations | Handle diplomatic crises |
| Government cohesion | Prevent resignations and betrayals |

This could extend the Grand Campaign from an adviser's first assignment through the first months in government.

## 9. Recommended development order

| Priority | Enhancement | Effort | Expected impact | Status | Review |
| ---: | --- | --- | --- | --- | --- |
| 1 | Le Poste branching storylines and rival advisers | High | Very high | Implemented | Pending |
| 2 | Arcade homepage redesign and shared achievements | Medium | Very high | Implemented | Pending |
| 3 | Débat K.-O. tournament and survival modes | Medium | High | Implemented | Pending |
| 4 | Panique à l’Élysée scandals and dynamic alliances | Medium | High | Implemented | Pending |
| 5 | Four additional platforming levels | High | High | Implemented | Pending |

Deferred outside this release: Grand Campaign integration and Matignon, 100 jours. The existing campaign mode remains available.

## Implementation notes

1. Le Poste has two rival advisers and 11 branching scenes. Begin a new save to play them.
2. The responsive library pairs game cards and tracks medals across games on this device.
3. Eight-fighter knockout tournament with simulated side matches and survival with 15 HP recovery. Both use single-round bouts.
4. Two fictional scandals during regular play and optional runoff endorsement deals with visible electoral trade-offs. Seeded challenges retain their original rules.
5. La Course now has six stages and 12 trophies. The Métro, National Assembly, demonstration and palace follow the tower duel.

## Next step — Give Élysée Arcade its own domain

**Status** Proposed · **Review** Pending

Publish all four games under Élysée Arcade and keep Panique à l’Élysée as the original game’s title. The goal is to keep the personal GitHub username out of player-facing links and previews.

1. Check availability of `elysee-arcade.fr` and `panique-elysee.fr`. Use a dedicated contact email and registration privacy where available.
2. Remove personal GitHub URLs from `index.html`, `en.html` and `race.js`. Use the new domain for shared games and social preview images.
3. Stage the games and existing videos on Cloudflare Pages. Automate deployments from `main` with private repository access, or use Direct Upload to keep GitHub disconnected.
4. Test both languages on desktop and mobile. Verify controls, videos, shared challenges and previews. Warn players before switching domains that browser-local saves and medals will stay on the old origin.
5. Once the new domain works, disable GitHub Pages, make the repository private and verify a fresh deployment. Check the public site while signed out for remaining personal links.

This reduces public exposure. Existing forks, downloaded copies and previously shared links may still identify the original account.

### Website options and budget

The arcade already runs as a static website. All options reuse the games and videos. Difficulty estimates assume one person familiar with GitHub and exclude DNS propagation.

| Route | Hosting cost | Setup difficulty | What changes |
| --- | --- | --- | --- |
| Keep GitHub Pages, add a custom domain | €0 on the existing public repo | Easy, 30–60 min | Configure DNS and HTTPS. The source and account remain discoverable. A custom domain alone does little for privacy. |
| Cloudflare Pages with private Git integration | €0 on Free within limits | Moderate, 1–2 hours | Grant access to this repo only and deploy from main. Best fit for frequent releases. Cloudflare can see the connected account. |
| Cloudflare Pages Direct Upload | €0 on Free within limits | Easy, 30–60 min | Upload a clean static export without Git history. No GitHub connection needed. Repeat each release or automate with a deployment token. |
| Netlify Free | €0 within 300 credits/month | Easy, 30–60 min | Upload an export or connect the repo. Production deploys and traffic consume credits. The hard cap can interrupt service, especially when videos are popular. |

**Domain budget.** A provider subdomain costs nothing. For a custom .fr, [OVHcloud France](https://www.ovhcloud.com/fr/domains/tld/fr/) lists €5.99 including French VAT for registration and €9.35 per year for renewal. With free hosting that is €24.69 over three years at unchanged prices. Check availability, eligibility, tax and renewal terms before buying. Paid storage, email and optional services are excluded.

**Recommendation.** Start with a neutral Cloudflare project name and private Git integration for automatic releases. Choose Direct Upload instead if keeping GitHub disconnected matters more. Decide before creating the project because switching deployment methods can require a new project. Publish only runtime files, excluding tests, documentation and Git metadata. The largest current asset is about 258 KiB, below the 25 MiB Pages limit. Recheck future videos.

Provider references — [GitHub Pages plans](https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages), [Cloudflare limits](https://developers.cloudflare.com/pages/platform/limits/), [Direct Upload](https://developers.cloudflare.com/pages/get-started/direct-upload/), [Netlify credits](https://docs.netlify.com/manage/billing/billing-for-credit-based-plans/credit-based-pricing-plans/).
