# The Fourth Dimension — P707 project documentation

A static project documentation website following the structure in the supplied root `index` file: Introduction, Why This Project Was Made, About the Project, Problem Definition, Requirements, System Design, Results, Showcase Demo, and Demo Video. There is no build step. The video front page, interactive system diagram and visitor-score demonstration use bundled assets and browser JavaScript.

## Preview

Open `index.html` directly, or double-click `START-WEBSITE.cmd` to open it in your default browser. No installation is needed. Optionally run `node server.mjs` in this folder and visit http://127.0.0.1:4174. Set `PORT` to use another port.

## Editing

- `index.html`: page copy, chapter index, and diagram component buttons.
- `styles.css`: responsive layout, cream white/deep blue palette, local Anton headings and DM Sans body text.
- `script.js`: component explanations, active states, diagram connections, and the script reader.
- `script-details.js`: explanations of the seven core Unity scripts from the updated design document.
- `section-navigation.js`: fixed current-section indicator, updated on scroll, resizing and chapter navigation.
- `behaviour-model.js`: score bounds, Hare/Turtle classification and score-dependent information delay.
- `behaviour-demo.js`: interactive score slider and simulated Interest Point wait.
- `font-toggle.js`: front-page button switching all rendered text to Comic Sans and back.
- `perspective-model.js`: projection through a fixed screen plane and simple room geometry.
- `perspective-demo.js`: mouse/touch/keyboard controls, optional webcam tracking and installation-photo switching.
- `hero-video.js`: muted background playback, pause control, reduced-motion preference and offscreen playback suspension.
- `word-game-model.js` and `word-game.js`: the secret, offline Wordle-style mini-game and its curated word list.
- `assets/`: bundled Anton and DM Sans fonts with their SIL Open Font Licenses, plus project images.

The System Design chapter starts with a merged white panel: the Hare and Turtle visitor profiles appear above three equal-height blue cards for dwell duration, revisits, and exhibition coverage. These profiles and the score demonstration use only the Hare and Turtle names. The high-level overview appears directly after the points introduction, before the score demonstration. It recreates the supplied diagram with live HTML labels and decorative SVG connectors, using DM Sans at the same size and weight for every diagram label, matching the Dwell time box. Every element has a navy-blue rectangular box with cream text and a light border, set on a deep-blue diagram background with light connectors. Colours use the shared site variables. It preserves the original tracking, classification and adaptation flow, with responsive sizing and an accessible text description. The original JPEG remains in `assets/images/system-overview.jpg` as a source asset. The interactive implementation overview follows the score demonstration. Its diagram follows the architecture figure in `Design+implementation-med7_Pages.docx`. Component explanations and the script reader are paraphrased from the updated document, including scene-score transfers, per-scene IP states, JSON persistence, and the NumberCounter year-display script. The original diagram is linked from the interactive overview and retains its original labels. Project author names and section structure come from the supplied root `index` file, which remains unchanged.

Every diagram component has a Read script button. The seven implementation components open their own script explanation. The four input components open the relevant related script, with a note explaining the relationship: visitor to PlayerStats, setup to PlayZoneTrigger, IP collider to CategorizeUserPoint, and time-travel collider to SceneSwitcher. The reader pairs responsibilities, fields and methods with the original code and Unity Inspector screenshots from the document. It uses a native modal dialog with a Close button, Escape support and keyboard focus management.

The 14 original script figures are extracted unchanged from the document into `assets/images/script-snippets`. They appear beside the relevant explanations rather than in a separate gallery. Images keep their full aspect ratio and a minimum width equal to their original resolution; wide snippets scroll horizontally instead of shrinking the code on narrow screens. Each figure has descriptive alternative text and a link to its full-size image. The document's partial snippets are preserved as supplied.

The front page uses a full-screen, muted showcase montage behind the title. A 40% black overlay covers the frame, with an additional gradient making the left side darker. The title and header use cream white text. The background has a play/pause button, pauses offscreen or in hidden tabs, and starts paused for reduced-motion preferences. A poster extracted from the first shot remains visible while loading or if autoplay is unavailable. The full-length video is embedded with sound and native controls at the bottom of Showcase; the Demo Video chapter links directly to it.

## Showcase video exports

The supplied source is `Fourth Dimension Showcase (1).mp4` in the parent project folder: 3840 × 2160, 224.96 seconds, 2,147,045,873 bytes. It remains unchanged. Windows Media APIs were used to make these H.264 MP4 exports:

| File in assets/videos | Duration | Resolution | Size | Sound |
| --- | --- | --- | --- | --- |
| `hero-showcase.mp4` | 40 seconds | 1280 × 720, 30 fps | 9.02 MB | Muted export, no audio track |
| `showcase-full.mp4` | 3:44.96 | 1920 × 1080, 30 fps | 75.93 MB | Original audio preserved as AAC |

The montage uses these source ranges in order: 00:34–00:39, 00:48–00:52, 00:58–01:02, 01:32–01:37, 02:18–02:23, 02:28–02:32, 02:38–02:42, 02:54–02:59 and 03:18–03:22. Together these show the visitor, movement, Interest Point information, Kinect and all three historical environments. The complete export retains the opening, full interactions, soundtrack and closing music credits. The full file is about 96.5% smaller than the source.

Both MP4s have their movie headers at the start for streaming. The local preview server supports byte-range requests for seeking and uses the correct video MIME type. The full player uses preload="none" so it is fetched when the reader chooses to play it. Keep both video files with the site when publishing.

The header navigation is centred between equal-width side columns. Use Comic Sans sits on the right, vertically aligned with the navigation, and toggles all live text, including headings, buttons and script-reader text, to the installed Comic Sans MS font (with Comic Sans/cursive fallbacks). The button changes to Restore original fonts while enabled. Reloading starts with the original typography. Text inside supplied screenshots remains part of those images.

## Head-coupled perspective

After the system overview and before Historical Environments, a full-screen topic introduces head-coupled perspective. Its simple room demonstrates an off-axis viewpoint through a fixed screen: the screen boundary stays still while objects behind it change with the viewer's position. Mouse movement, touch dragging and arrow keys control the view; Home or Centre view returns it to centre.

Enable webcam requests camera access only after a click. It lazily loads MediaPipe Tasks Vision 0.10.14 from jsDelivr and Google's face-landmarker model. Eye landmarks estimate horizontal/vertical position and relative distance, calibrated to the first detected face. Detection runs at most once every 80 ms, with a smoothed rendering loop. This is a browser illustration of the perspective principle, rather than calibrated Kinect tracking. Camera frames stay in the browser. The implementation follows the [MediaPipe Face Landmarker Web API](https://developers.google.com/edge/mediapipe/solutions/vision/face_landmarker?tab=Web).

Webcam mode needs internet access and a camera-capable secure context (HTTPS or localhost). Use `node server.mjs` for a local preview if opening the file directly does not support webcam access. Unavailable, declined or failed camera/model access leaves mouse and touch controls working. The camera stops when switching to Real installation, scrolling away from the topic, hiding the page, or clicking Stop webcam. Cancelling during permission/model loading also releases any stream that arrives afterwards.

Real installation switches the same panel to supplied photographs, with buttons for 4000 BCE, 1130 and 1620 and a full-size link. The following Historical Environments topic has a minimum height of 100vh, growing naturally on narrow screens. The former Scene Transitions text block has been removed.

## Installation photographs

The supplied `IMG` folder provides the following photographs. The originals remain unchanged, and copies use web-friendly filenames within `assets/images`:

| Source photograph | Site asset | Placement |
| --- | --- | --- |
| `4000ftv-Information point.png` | `interest-point-4000-bce.png` | 4000 BCE historical-environment card |
| `1130 information point.png` | `interest-point-1130.png` | 1130 historical-environment card |
| `1620 information point.png` | `interest-point-1620.png` | 1620 historical-environment card |
| `4000ftv.png` | `installation-4000-bce.png` | Showcase installation view and front-page photo |

The environment cards use identical 4:3 frames with absolutely fitted images and object-fit: cover, cropping photographs whose original proportions differ; clicking a photograph opens its uncropped original copy in a new tab. The Showcase photo is shown at its natural aspect ratio. Documentation photographs use lazy loading and explicit dimensions to reduce loading shifts. The existing section-size and fixed diagram-panel rules remain in place.

The diagram and explanation use explicit grid row heights at each responsive breakpoint. The explanation scrolls within its reserved space when necessary, so switching components cannot change the diagram's height.

Every main topic, including the front page and contents, has a minimum height of 100vh. Short chapters are centred vertically; longer chapters grow naturally. The fixed square stays hidden on the front page and contents, fades in at 01 Introduction, and then displays the active chapter number and short name. Returning above Introduction fades it out. It follows the reading position about a quarter of the way down the screen and tracks hash links, restored scroll positions and viewport/layout changes.

The research focus reflects the project brief: classification of Hare and Turtle visitor profiles. No evaluation results are asserted. The index's placeholder evaluation content and limitations remain explicitly pending. Installation photographs have been added to the environment cards and Showcase, alongside the supplied showcase video. Other introductory/design content is grounded in the index, project brief and supplied Word document.

## How behaviour affects points

The three behaviours are dwell duration, exhibit revisit frequency and exhibition coverage. The cards describe the supplied Unity setup's entry bonus (+1), reading-completion bonus (+2), early-exit penalty (-3), and scene-exit penalty (-1 per skipped IP, for three available IPs). Revisit bonuses depend on the configured amount and cooldown, so the page does not invent a numeric revisit reward. Returning before the cooldown does not itself impose a revisit penalty.

The interactive model uses the requested range of -3 to +5, adjustable in 0.01 increments. Negative scores are Hare; positive scores are Turtle. Zero is presented as a classification boundary rather than being assigned a new visitor type. A Hare's wait is `round(15 - 5 * score)` seconds: -3 gives 30 s, -2 gives 25 s, -1 gives 20 s, and -0.01 gives 15 s. A Turtle sees detailed information immediately.

Entering the simulated IP starts the countdown. Changing scores during the visit preserves elapsed time and recalculates the remaining wait, including revealing detailed information immediately if the shorter threshold has already been reached. Leaving or resetting clears the visit. At zero, a new visit cannot be started, but an existing visit can still be left or reset. Timer completion changes the information preview without changing the selected score or classification. The earlier footer explanations and "One continuous visit" label have been removed from the demo. This is a website demonstration of the requested parameters, not a change to the Unity project.

## GitHub Pages

This folder can be served as static files, with no build or package installation. All local asset URLs are relative, so it works under a GitHub Pages repository path. Publish the contents of `Website` as the Pages source, or copy this folder's static files into the repository's configured Pages directory. Include `index.html`, `styles.css`, `script.js`, `script-details.js`, `section-navigation.js`, `behaviour-model.js`, `behaviour-demo.js`, `font-toggle.js`, `perspective-model.js`, `perspective-demo.js`, `hero-video.js`, `word-game-model.js`, `word-game.js`, `.nojekyll`, and `assets/`; the local preview server is not required on the host. No GitHub publication has been performed.

## Secret word game

Five tiny outlined boxes in the footer form a discreet, keyboard-accessible button. It opens a Wordle-style game in a native dialog: five letters, six guesses, green for the correct spot, gold for a letter elsewhere and grey for an absent letter. Repeated letters are matched against the remaining answer counts after exact matches are assigned. Key colours retain the strongest known result. Feedback is available in text and accessible row/key labels as well as colour.

The game accepts physical typing and the on-screen keyboard, with Enter to submit and Backspace to delete. New word starts a different random round; Close or Escape returns to the page. Closing and reopening preserves the current round until the page is reloaded. The curated English word list is bundled locally and is not a complete dictionary; unlisted guesses and incomplete guesses do not consume a turn. There is no network service, account or daily-puzzle restriction.

## Interaction

Hover with a mouse, tab to a component, or select it by touch/click to update the explanation panel. The latest component stays selected. Related connections are highlighted. Select Read script beneath a component to open its implementation details; close the reader with Close or Escape. Motion respects the browser's reduced-motion preference.

