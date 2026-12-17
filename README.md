# The Fourth Dimension - P707 project documentation

## Research article update (17 December 2026)

Updated to revision 5: the Results chapter now includes the closed laboratory, five-metre rear-projection setup, theme-only briefing and 20–30 minute sessions from Section 4.3.2. The summary and sampling limitations reflect the revised article; numerical results are unchanged. The linked PDF includes the completed abstract and revised acknowledgements. Existing layout and user-requested section removals are preserved.

The main editorial source is `MED_707 (5).pdf`, bundled unchanged as `assets/documents/p707-research-article.pdf`. Concept and physical interaction follow Section 3; scoring and method follow Section 4; results and limitations follow Sections 5–7. The original design document remains the source for the script explorer and its code screenshots.

The study score range is −5 to +3, capped after events and halved between periods. Negative period scores are Hare, positive scores Turtle, and zero Undecided. A visit label follows the majority of period labels. The website slider uses the same range; its existing score-dependent countdown is an illustrative interaction, not an article-reported reading threshold or a full scoring simulation.

Results report N=20, mean SUS 82.0 (SD 9.6), 75% system–questionnaire agreement, and the original confusion matrix. The page explains the failure to identify questionnaire Turtles, the disagreement between kappa and AC1, unregistered returns, mismatched interaction scoring, sampling limitations and readability issues.

All nine newly supplied PNG screenshots have web-size WebP copies at their original dimensions and quality 88, with captions, alternative text and full-size links. Three appear in Historical Environments and six in Showcase, alongside all four physical installation photographs. Original files in `IMG` are unchanged. Existing video, perspective, script-reader and word-game interactions are preserved.

The PDF and WebP files use relative URLs for GitHub Pages. The preview server serves their corresponding MIME types. This workspace is the editable source; `COPY-WEBSITE-TO-REPO.cmd` copies it to the sibling GitHub repository. Publication remains a separate Git commit/push step.


A static project documentation website following the structure in the supplied root `index` file: Introduction, Why This Project Was Made, About the Project, Problem Definition, System Design, Results, and Showcase Demo. There is no build step. The video front page, interactive system diagram and visitor-score demonstration use bundled assets and browser JavaScript.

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

The front page places the title on the left and a muted showcase video in a separate panel on the right, with page padding on every side. The cream background and navy text match the rest of the site. The title and video frame are vertically centred in the viewport. The video uses a 5:4 landscape frame with a centred crop, and its controls sit below the preview. On narrow screens the video follows the title. Playback still pauses offscreen or in hidden tabs and starts paused for reduced-motion preferences. The full-length video is embedded with sound and native controls at the bottom of Showcase.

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



## GitHub Pages

This folder can be served as static files, with no build or package installation. All local asset URLs are relative, so it works under a GitHub Pages repository path. Publish the contents of `Website` as the Pages source, or copy this folder's static files into the repository's configured Pages directory. Include `index.html`, `styles.css`, `script.js`, `script-details.js`, `section-navigation.js`, `behaviour-model.js`, `behaviour-demo.js`, `font-toggle.js`, `perspective-model.js`, `perspective-demo.js`, `hero-video.js`, `word-game-model.js`, `word-game.js`, `.nojekyll`, and `assets/`; the local preview server is not required on the host. No GitHub publication has been performed.

## Secret word game

Five tiny outlined boxes in the footer form a discreet, keyboard-accessible button. It opens a Wordle-style game in a native dialog: five letters, six guesses, green for the correct spot, gold for a letter elsewhere and grey for an absent letter. Repeated letters are matched against the remaining answer counts after exact matches are assigned. Key colours retain the strongest known result. Feedback is available in text and accessible row/key labels as well as colour.

The game accepts physical typing and the on-screen keyboard, with Enter to submit and Backspace to delete. New word starts a different random round; Close or Escape returns to the page. Closing and reopening preserves the current round until the page is reloaded. The curated English word list is bundled locally and is not a complete dictionary; unlisted guesses and incomplete guesses do not consume a turn. There is no network service, account or daily-puzzle restriction.

## Interaction

Hover with a mouse, tab to a component, or select it by touch/click to update the explanation panel. The latest component stays selected. Related connections are highlighted. Select Read script beneath a component to open its implementation details; close the reader with Close or Escape. Motion respects the browser's reduced-motion preference.

