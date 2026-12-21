# Architecture

This guide explains how Space Kids is put together and why. It is written for two readers:

- **New to the code or to React?** Read "The short version", "A tour of the folders" and "How to add things". Look up
  unfamiliar words in the glossary at the end.
- **Experienced?** Read "The short version", "Design decisions" and "Invariants and gotchas". The rest is reference.

## The short version

Space Kids is a single-page React app with two tabs. Each tab shows a canvas animation (Earth, Moon and planets; Santa's
sleigh), some buttons that change the animation, and a small quiz. It has no server and no network calls. It is built
with Vite and hosted on GitHub Pages.

The code follows **MVVM** (Model, ViewModel, View). Each layer has one folder under `src/`, and dependencies point one
way only:

```mermaid
flowchart LR
  View["view/<br/>components, Tailwind, canvas drawing"] --> ViewModel["viewmodel/<br/>React hooks: state and actions"]
  ViewModel --> Model["model/<br/>pure TypeScript: maths, data, rules"]
  View --> Model
```

| Layer       | Knows about             | Must not know about   | Why it exists                                     |
| ----------- | ----------------------- | --------------------- | ------------------------------------------------- |
| `model`     | Nothing else            | React, the DOM, sound | Holds the rules. Easy to test, easy to reuse.     |
| `viewmodel` | `model`                 | Components, Tailwind  | Holds state and turns a user action into changes. |
| `view`      | `viewmodel` and `model` | How state is stored   | Shows things and reports what the user did.       |

If you are unsure where code belongs, ask: _does it need the browser or React?_ If not, it is `model`. _Does it hold
state or react to a click?_ That is `viewmodel`. _Does it produce pixels or HTML?_ That is `view`.

## A tour of the folders

```text
src/
├── main.tsx           Entry point: mounts <App /> into #root
├── index.css          Tailwind import, font theme, body background
├── index.ts           Barrel for model, view and viewmodel
├── model/             Pure TypeScript
│   ├── shared/        Stars (used by both tabs), random-number type
│   ├── space/         Orbit simulation: planets, speed, view, seasons, eclipse
│   ├── santa/         Sleigh flight and snow
│   └── quiz/          Questions and the answer rules
├── viewmodel/         React hooks
│   ├── sound/         useSound, plus the Web Audio chime
│   ├── space/         useSpaceSimulation
│   ├── santa/         useSantaStory
│   └── quiz/          useQuiz
├── view/              Components and drawing
│   ├── app/           <App />: owns the hooks and the active tab
│   ├── layout/        Tab bar, tab button, screen header
│   ├── controls/      ActionButton and its colour variants
│   ├── canvas/        CanvasStage (the animation loop) and the drawing code
│   │   ├── space/     One file per thing drawn in the space tab
│   │   └── santa/     One file per thing drawn in the Santa tab
│   ├── space/         Space tab: SpaceTab, SpaceControls, SeasonBar
│   ├── santa/         Santa tab: SantaTab, SantaControls
│   └── quiz/          QuizSection, QuizCard, OptionButton
└── test-utils/        Fakes shared by tests (never imported by the app)
```

Every folder has an `index.ts` (a barrel) that re-exports its files, so you import from the folder, not the file:
`import { createSimulation } from '../../model'`.

## How the app runs

### Startup

`main.tsx` renders `<App />`. `App` creates, once, everything that must survive a tab switch:

- the **stars** (one set, shared by both tabs),
- the **sound** hook, the **space** hook, the **Santa** hook and the **quiz** hook.

`App` then renders the tab bar and the active tab. Only the active tab is mounted. Because the hooks live in `App`, the
animation state and the quiz answers are kept when the child switches tabs and comes back.

### The animation loop

React is good at describing a screen that changes now and then. An animation changes 60 times a second, and re-rendering
React components that often would be wasteful. So the loop runs **outside** React's state:

```mermaid
sequenceDiagram
  participant B as Browser (requestAnimationFrame)
  participant C as CanvasStage
  participant T as SpaceTab onFrame
  participant M as Model (simulation object)
  participant D as draw functions
  B->>C: next frame, time t
  C->>C: measure wrapper, clear canvas
  C->>T: onFrame(ctx, width, height, t)
  T->>M: tick(): move the angles a little
  T->>D: drawSpaceFrame(ctx, ..., simulation)
  D->>C: pixels on the canvas
  C->>B: ask for the next frame
```

- `CanvasStage` owns the canvas, the resize handling and the frame loop. It always calls the **latest** `onFrame`, so a
  re-render never restarts the loop.
- The simulation lives in a `useRef` inside the hook. `tick()` changes it in place. The draw functions read it.
- React state is used only for things that change what the **buttons and captions** show: `speedMode`, `viewMode` and
  `caption`.

### What happens when you click "Pause"

```mermaid
sequenceDiagram
  participant U as Child
  participant B as ActionButton (view)
  participant H as useSpaceSimulation (viewmodel)
  participant M as setSpeedMode (model)
  participant S as useSound
  U->>B: click
  B->>H: setSpeed('pause')
  H->>M: setSpeedMode(simulation, 'pause')
  H->>H: setSpeedState('pause'), setCaption(...)
  H->>S: play(392)
  Note over B: React re-renders, Pause gets its white ring
  Note over M: Next frame, tick() adds zero movement
```

Two copies of the speed exist on purpose: one inside the simulation (the drawing reads it every frame) and one in React
state (the buttons read it to show the ring). The hook keeps them in step. If you add an action, update both.

### Sound

`useSound` creates the browser's `AudioContext` the first time a chime plays (browsers only allow audio after a user
gesture). `play(frequency, duration)` does nothing while sound is off. Chime pitches are named in
`viewmodel/sound/constants.ts`.

## How to add things

| I want to…              | Do this                                                                                                                                                          |
| ----------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Add a planet            | Add an entry to `PLANET_TEMPLATES` in `model/space/constants.ts`. The schema checks it when the app loads. Update the planet-count test.                         |
| Add a quiz question     | Add it to `SPACE_QUESTIONS` or `SANTA_QUESTIONS` in `model/quiz/constants.ts`. Use a unique `id` and exactly one `correct: true` option.                         |
| Add a button to a tab   | Add the action in the ViewModel hook (and its test), then an `ActionButton` in the tab's controls component. Pick a colour variant from `controls/constants.ts`. |
| Draw something new      | Add one file to `view/canvas/space/` or `view/canvas/santa/` with one `drawX(ctx, ...)` function, call it from the frame function, add it to the barrel.         |
| Add a tab               | New model folder, new ViewModel hook, new `XTab` component in `view/`, add the tab id in `layout/types.ts`, add a button in `TabBar`, switch on it in `App`.     |
| Add a new kind of sound | Add the pitch to `CHIME` and call `sound.play(...)` from the ViewModel action.                                                                                   |

Always write the test first (see "Testing"). The lint rules will tell you if you break the file conventions.

## Conventions

The full rules are in `CLAUDE.md`. The ones you will meet every day:

- **One function per file**, named like the file (`tick-simulation.ts` exports `tickSimulation`). Constants go in
  `constants.ts`, types and schemas in `types.ts`.
- **Arrow functions only.** No classes. No default exports.
- **Import from the folder**, without `.ts` or `/index`.
- **Tests sit beside the code**: `foo.ts` and `foo.test.ts`.
- **Tailwind classes are written in full** (`bg-[#4ade80]`, never `bg-[#${colour}]`), or the build cannot see them.

`mise run lint` enforces the first three. `mise run check` runs everything CI runs.

## Testing

| What is tested       | How                                                                                                              |
| -------------------- | ---------------------------------------------------------------------------------------------------------------- |
| `model` functions    | Plain unit tests. No DOM, no mocks.                                                                              |
| ViewModel hooks      | `renderHook` from Testing Library, with a fake `Sound`. See `viewmodel/space/use-space-simulation.test.ts`.      |
| Drawing code         | A fake canvas context that records every call (`test-utils/create-fake-context.ts`). Assert on what was drawn.   |
| `CanvasStage`        | Fake browser APIs injected through `deps` (`test-utils/create-fake-canvas-deps.ts`). Tests drive frames by hand. |
| Components and `App` | Testing Library queries by role and text, running in `happy-dom`.                                                |

The runner is `bun test`. `bunfig.toml` loads a DOM (`test/register-dom.ts`) and fails the run if coverage drops below
90%. Index files, `types.ts`, `constants.ts`, `main.tsx` and `test-utils` are excluded because they hold no logic.

**Dependency injection** is how the browser is kept out of tests. A function that touches the outside world takes that
as a parameter with a real default:

```ts
createStars(count, random = Math.random)
useSound({ createAudioContext })
<CanvasStage deps={{ requestFrame, getContext, ... }} />
```

Tests pass fakes; the app passes nothing and gets the real thing.

## Design decisions

| Decision                                         | Reason                                                                                                                                 | Cost                                                                                      |
| ------------------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------- |
| MVVM with hooks as ViewModels                    | Hooks already hold state and expose actions, so a separate controller class would add nothing. The model stays testable without React. | More folders than a small app needs. It was the project owner's choice.                   |
| Mutable simulation in a ref, outside React state | 60 frames a second without re-rendering. Matches how the original script worked.                                                       | Some state exists twice (see "Pause" above). Model functions mutate their argument.       |
| Canvas drawing split into one file per shape     | Follows the one-function-per-file rule, and each shape is testable alone.                                                              | Many small files. Barrels keep the imports short.                                         |
| Zod schemas in `types.ts`                        | One source of truth for a shape: the TypeScript type is derived from it, and static data (planets, quiz) is validated when loaded.     | Props and hook types stay plain TypeScript, because functions and refs cannot be schemas. |
| Tailwind v4 utility classes                      | Standard, maintained, no separate CSS to keep in step with the markup.                                                                 | Long class strings in components.                                                         |
| `bun test` with `happy-dom`                      | Matches the team's TypeScript standards. Fast. No second test runner next to Bun.                                                      | Bun's coverage report has no branch metric, only lines and functions.                     |
| Tools through mise, with a lockfile              | Same versions locally and in CI. Checksums are recorded.                                                                               | Some tools come from GitHub releases because their npm packages run install scripts.      |

## Invariants and gotchas

- **Keep the two copies of speed and view in step.** An action must update both the simulation and the React state.
- **`CanvasStage` is the only place that touches `requestAnimationFrame`, `ResizeObserver` and the canvas context.**
  Keep it that way so it stays injectable.
- **The model must never import React or touch the DOM.** If a model file needs `window`, the logic belongs in the
  ViewModel or the View.
- **`earthSpinAngle` is updated but not drawn.** It was in the original script and nothing draws it today.
- **The name `QuizOption` is the model's type** (data). The clickable component is `OptionButton`. Do not reuse the
  name: both are exported through the top barrel and would clash.
- **`vite.config.ts` sets `base: '/space-kids/'`.** GitHub Pages serves the site from that path. Rename the repository,
  and the base must change too.
- **Browsers block audio until the first click.** That is why the audio context is created lazily.
- **Do not commit `coverage/` or `dist/`.** Both are ignored.

## Where the checks run

Locally, the `hk` pre-commit hook runs Prettier, ESLint, markdownlint and `tsc` on staged files. In CI, one job runs
every check on pull requests and on `main`, and a second job deploys to GitHub Pages only for a push to `main`. See
`README.md` for the task list and `.github/workflows/pages.yml` for the pipeline.

## Glossary

| Term                    | Meaning                                                                                                          |
| ----------------------- | ---------------------------------------------------------------------------------------------------------------- |
| MVVM                    | Model-View-ViewModel. Rules live in the model, state and actions in the ViewModel, and display in the view.      |
| Hook                    | A React function whose name starts with `use`. It keeps state or runs side effects for a component.              |
| ViewModel               | Here, a hook that holds state and returns the actions a view can call.                                           |
| Ref (`useRef`)          | A box that survives re-renders and can be changed without causing one. Used for the animation state.             |
| Barrel                  | An `index.ts` that re-exports the other files in its folder.                                                     |
| Dependency injection    | Passing a thing a function needs (a clock, a random source, a browser API) as a parameter, so tests can swap it. |
| `requestAnimationFrame` | The browser call that runs a function just before the next screen repaint, about 60 times a second.              |
| Canvas 2D context       | The object you draw on (`arc`, `fillText`, and so on).                                                           |
| Zod schema              | A description of a shape that can both check data at run time and give the TypeScript type.                      |
| happy-dom               | A light fake browser used to run component tests without a real one.                                             |
| mise                    | The tool that installs the exact versions of Bun, Node and the linters, and runs the project tasks.              |
