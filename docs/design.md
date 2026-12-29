# Design system

Measured on agenticaiinstitute.ai (home and /claude-certified) on 29 Dec 2026. Values live as tokens at the top of `app/globals.css`.

## Colour
| Token | Value | Use |
|---|---|---|
| night, navy | `#001517`, `#04275e` | Hero gradient (night to navy); nav, dark sections, footer |
| blue | `#006fff` | Arrow tile, the blue phrase in a heading, selected states |
| link | `#0a66c2` | Small blue text on light backgrounds, LinkedIn button |
| sky | `#73b0ff` | The same accents on navy |
| orange, peach | `#ff6f00`, `#ff943d` | 8px square before a section label; ticks on navy; the second line of the hero headline (peach) |
| claude | `#d97757` | Only for things that mean "Claude certified" |
| ink, grey | `#000d0e`, `#666666` | Headings; body text |
| tint, mist | `#e8f1ff`, `#f4f7fc` | Alternate section background; inside of a tile |

Sections alternate tint, white and navy. No cream, no gradients outside the hero.

## Type
- **Geist 500**, -0.055em: hero and closing headline only.
- **Golos Text 400**, -0.055em, 46px: section headings, with one phrase in blue. Also nav, buttons, labels, large numbers.
- **Geist 400**, 16 to 19px: body text.
- **Geist 600**, 13px, capitals, 0.1em: small labels inside a section.
- **Geist Mono**: terminal text only.

## Components
- **Section label**: 8px orange square, then sentence-case Golos 16px.
- **Button**: white, 4px radius, Golos 17px, ending in a 30px blue arrow tile (`components/Arrow.tsx`). Navy on white cards.
- **Radius**: 4px controls and stat tiles, 10px inner cards, 16px tiles, 28px photo, 100px pills.
- **Navy surfaces**: faint 72px square grid, faded out behind text.

## Lessons
The four topics are a list with a round marker, a title in Golos 500 and one line of detail, with no divider lines. When the picture has numbered parts (lessons 1 and 2), the markers carry the same numbers, so each topic points at its part of the picture. Otherwise the marker is a tick.

Lesson 1 (`components/AgentRun.tsx`) plays one multi-agent run: the task drops to the orchestrator, splits to three agents, each agent's icon moves while it works, files travel through the handoffs, and the merged result lights up. Only the picture moves: the topics and the numbers beside it stay still. Icons are line drawings on a 44px tile, 1.8px stroke, in sky blue.

Lesson 2 (`LearningPath` in `components/Illustrations.tsx`) has one stage per topic. Its topics follow the picture: a line fills down from one number to the next while each stage plays, finished numbers turn navy with a tick, and picking a topic jumps there.

Both use `components/useLoop.ts`: the picture starts when 40% of it is on screen, loops while it is visible, and rewinds once it has left. Each has a pause button. With reduced motion on, it stays still on the finished picture.

Lesson 3 is one still illustration (`components/Certificate.tsx`): a paper certificate sealed with the official Claude Certified Developer badge, the one Anthropic issues on Credly. Use the badge artwork as it is; never redraw or recolour it. The name stays "Your Name", with no signature, date or ID, so it reads as the goal and not as someone's real certificate. Newsreader, a serif close to the badge's lettering, is used only on the certificate.
