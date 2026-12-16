/* Explanations from the design document, with its original code and Inspector screenshots. */
window.P707ScriptDetails={
  "stats": {
    "title": "PlayerStats",
    "summary": "Maintains the shared visitor score, assigns the Hare or Turtle profile, and manages scores across historical scenes.",
    "sections": [
      {
        "title": "Shared visitor state",
        "text": "PlayerStats is a singleton. Other scripts can access its shared instance to read or change the visitor score and classification.",
        "fields": [
          [
            "Playerpoints",
            "The current visitor score."
          ],
          [
            "MinPlayerpoints / MaxPlayerpoints",
            "Configurable lower and upper score limits."
          ],
          [
            "CategorizationDivitionThreshold",
            "The boundary used to distinguish the two profiles."
          ],
          [
            "Lookercategorization / Cookercategorization",
            "The Boolean states representing Hare and Turtle respectively."
          ]
        ]
      },
      {
        "title": "Classifying the visitor",
        "text": "During Update, the score is kept within its configured limits and compared with the categorisation threshold. The resulting profile determines which information layout the experience presents.",
        "snippets": [
          {
            "src": "assets/images/script-snippets/player-stats-update.png",
            "caption": "PlayerStats: Update",
            "alt": "Original document code showing score clamping and Hare/Turtle classification in Update.",
            "width": 661,
            "height": 295
          }
        ]
      },
      {
        "title": "Moving between scenes",
        "text": "A scene transition saves the previous scene score. On the first forward visit to a new period, the score is divided by two so that earlier behaviour does not dominate the rest of the visit. Returning to a visited period restores its saved score.",
        "fields": [
          [
            "Scene2Forward / Scene3Forward",
            "Save the outgoing scene and initialise or restore the next scene score."
          ],
          [
            "Scene2Backward / Scene1Backward",
            "Save the outgoing scene and restore the earlier scene score."
          ]
        ],
        "snippets": [
          {
            "src": "assets/images/script-snippets/player-stats-scene-events.png",
            "caption": "PlayerStats: OnSceneLoaded",
            "alt": "Original document code checking the outgoing scene and calling the appropriate forward or backward scene-score function.",
            "width": 441,
            "height": 559
          },
          {
            "src": "assets/images/script-snippets/player-stats-scene-transfer.png",
            "caption": "PlayerStats: Scene2Forward",
            "alt": "Original document code saving scene 1, restoring a revisited scene 2 score or dividing the score on the first forward visit.",
            "width": 425,
            "height": 363
          }
        ]
      },
      {
        "title": "Coverage and saving",
        "text": "The script tracks which unique IPs were visited in the current scene and records penalties for skipped IPs. At application shutdown, it participates in collecting the scene and interaction data for persistence."
      }
    ]
  },
  "categorize": {
    "title": "CategorizeUserPoint",
    "summary": "Tracks the state of each Interest Point in each scene and applies the configured entry, completion, exit and revisit rules.",
    "sections": [
      {
        "title": "One collider, separate scene states",
        "text": "Each of the three IP colliders holds a state for each historical scene. Timers, flags and score changes can therefore be maintained separately when the visitor changes periods. The entry, penalty and completion values are shared settings on the component.",
        "snippets": [
          {
            "src": "assets/images/script-snippets/categorize-user-point-state.png",
            "caption": "CategorizeUserPoint: scene state in the Inspector",
            "alt": "Original document Unity Inspector showing timer settings, revisit cooldown, runtime flags and the entry, penalty and completion values.",
            "width": 843,
            "height": 716
          }
        ]
      },
      {
        "title": "Dwell timer",
        "fields": [
          [
            "InterestPoint_TimeAmount",
            "Required time inside the IP to qualify for its completion bonus."
          ],
          [
            "TimeAmount_Timer",
            "Elapsed time inside the active IP."
          ],
          [
            "TimerCompleted",
            "Whether the required dwell duration has been reached."
          ],
          [
            "HasReadAndRecievedPoints",
            "Prevents the completion bonus from being awarded repeatedly for the same state."
          ]
        ]
      },
      {
        "title": "Revisit cooldown",
        "fields": [
          [
            "ReEnterTimer",
            "Required time outside the IP before a revisit bonus becomes eligible."
          ],
          [
            "ReEnterTimerCurrent",
            "Elapsed time outside the IP."
          ],
          [
            "ReEnterBonus",
            "Configured points for an eligible revisit."
          ],
          [
            "ReEnterBonusReady",
            "Indicates that the cooldown has finished."
          ],
          [
            "ReEnterBonusRecieved",
            "Records whether the revisit reward has already been received."
          ]
        ]
      },
      {
        "title": "Interaction state",
        "fields": [
          [
            "HasExitedInterestPoint / IsInsideInterestPoint",
            "Track whether the visitor is currently in the zone."
          ],
          [
            "HasInteracted",
            "Records the first interaction with this IP."
          ],
          [
            "HasRecievedPenalty",
            "Prevents repeated deductions for the same early-exit state."
          ],
          [
            "PointsEarnedOrLost",
            "The accumulated score change at this IP."
          ],
          [
            "TimeSpentInPoint",
            "The total dwell time documented for this IP."
          ]
        ]
      },
      {
        "title": "Identifying the active state",
        "fields": [
          [
            "PointID",
            "Identifies the left, middle or right IP across scenes."
          ],
          [
            "SceneNames",
            "Names of the historical scenes associated with the collider."
          ],
          [
            "SceneStates",
            "The individual state records for those scenes."
          ],
          [
            "CurrentState / CurrentSceneIndex",
            "Select the state belonging to the active scene."
          ]
        ]
      },
      {
        "title": "Rewards and penalties",
        "fields": [
          [
            "EnterBonus",
            "Points for the first entry."
          ],
          [
            "CompletionBonus",
            "Points for reaching the reading-time requirement."
          ],
          [
            "Penalty",
            "Points deducted for an early exit."
          ]
        ],
        "text": "The component applies these values to PlayerStats and keeps its own record of the points gained or lost. Its state is passed to the saving system when the experience ends."
      }
    ]
  },
  "save": {
    "title": "SaveData / SaveSystem",
    "summary": "Collects the visitor and Interest Point states and writes them to a JSON record of the experience.",
    "sections": [
      {
        "title": "What is recorded",
        "text": "The document describes separate records for the IPs in each scene, alongside global scene scores and skipped-IP penalties. Data is supplied by PlayerStats and CategorizeUserPoint.",
        "fields": [
          [
            "PointID / SceneName",
            "Identify the spatial IP and historical scene."
          ],
          [
            "PointsEarnedOrLost",
            "Total score change associated with an IP state."
          ],
          [
            "TimeSpentInPoint",
            "Total recorded dwell time."
          ],
          [
            "Interaction flags",
            "Record interaction, completion, re-entry and early-exit penalty states."
          ],
          [
            "Scene scores",
            "Store the visitor score associated with each historical scene."
          ],
          [
            "PenaltyNoInteractAmount",
            "Tracks the cumulative score loss from skipped IPs."
          ]
        ],
        "snippets": [
          {
            "src": "assets/images/script-snippets/save-data-fields.png",
            "caption": "PointValueData and SaveData",
            "alt": "Original document code defining the serializable per-IP records, scene scores, skipped-IP penalty total and point-value list.",
            "width": 458,
            "height": 460
          }
        ]
      },
      {
        "title": "Saving at shutdown",
        "text": "OnApplicationQuit initiates the final collection process. The active scene score, the individual IP states and the skipped-IP penalty total are gathered before SaveSystem.SaveAsNewFile creates a new JSON file.",
        "snippets": [
          {
            "src": "assets/images/script-snippets/categorize-user-point-save.png",
            "caption": "CategorizeUserPoint: SaveAllPointValues",
            "alt": "Original document code iterating through the IP scene states and passing their identifiers, points, dwell time and flags to SaveSystem.",
            "width": 332,
            "height": 400
          },
          {
            "src": "assets/images/script-snippets/player-stats-save-on-quit.png",
            "caption": "PlayerStats: OnApplicationQuit",
            "alt": "Original document code collecting all IP states, saving the active scene score and penalty total, and writing one new JSON file.",
            "width": 333,
            "height": 542
          }
        ]
      },
      {
        "title": "Managing the data",
        "text": "Additional functions support saving all data, saving individual point records, clearing stored data and resetting values. SaveData represents the stored state, while SaveSystem provides the persistence operations.",
        "snippets": [
          {
            "src": "assets/images/script-snippets/save-data-methods.png",
            "caption": "SaveSystem: SaveAll and SavePointValue",
            "alt": "Original document code writing formatted JSON to disk and the parameter list for saving an individual IP record.",
            "width": 347,
            "height": 398
          }
        ]
      }
    ]
  },
  "trigger": {
    "title": "PlayZoneTrigger",
    "summary": "Translates entry, exit, dwell and first-time interactions with a collider into configurable UnityEvents.",
    "sections": [
      {
        "title": "Target configuration",
        "text": "A designated player collider is assigned in the Inspector. Other objects are ignored so that only the visitor can activate the zone."
      },
      {
        "title": "Timing configuration",
        "text": "A configurable duration sets how long the visitor must continuously remain in the trigger before a duration event fires. The documented default is 10 seconds."
      },
      {
        "title": "Entry and exit",
        "text": "Entering and leaving the zone invoke their associated UnityEvents. Functions from other components are connected in the Inspector rather than hardcoded into this script.",
        "snippets": [
          {
            "src": "assets/images/script-snippets/play-zone-trigger-events.png",
            "caption": "PlayZoneTrigger: Inspector event assignments",
            "alt": "Original document Unity Inspector showing player-entry, player-exit and duration-event callbacks assigned to other components.",
            "width": 828,
            "height": 665
          }
        ]
      },
      {
        "title": "Stay events",
        "text": "While the player remains inside, a stay event is invoked every frame. This supports behaviour that must continue throughout the interaction."
      },
      {
        "title": "Duration event",
        "text": "When the configured dwell duration is reached, the duration event fires once. Leaving resets that visit timer so it can be used again on re-entry."
      },
      {
        "title": "First-time events",
        "text": "Separate flags allow events to fire only on the first entry or first exit, independently of later visits."
      }
    ]
  },
  "receiver": {
    "title": "ZoneReceiver",
    "summary": "Identifies a configured zone and switches the associated information GameObject on or off.",
    "sections": [
      {
        "title": "Selecting a zone",
        "text": "The ZoneType enum provides named choices in the Unity Inspector. This avoids manually entering zone identifiers.",
        "fields": [
          [
            "FL Collider",
            "The left IP zone."
          ],
          [
            "FM Collider",
            "The middle IP zone."
          ],
          [
            "FR Collider",
            "The right IP zone."
          ],
          [
            "Custom",
            "A separately configured zone."
          ]
        ],
        "snippets": [
          {
            "src": "assets/images/script-snippets/zone-receiver-enum.png",
            "caption": "ZoneReceiver: zone selection and SetActiveState",
            "alt": "Original document code defining ZoneType, resolving the configured zone ID and switching the attached GameObject active state.",
            "width": 449,
            "height": 496
          }
        ]
      },
      {
        "title": "Controlling the information",
        "text": "The component uses the selected zone to control the active state of its attached GameObject. This connects the visitor’s position to the appropriate information display in the current historical scene."
      }
    ]
  },
  "scene": {
    "title": "SceneSwitcher",
    "summary": "Handles forward and backward travel through the historical scenes when the visitor enters the wall trigger zones.",
    "sections": [
      {
        "title": "Forward travel",
        "text": "LoadNextScene reads the active build index and calculates the next index. It checks that this scene exists in Build Settings before updating the permitted scene range and starting the transition.",
        "fields": [
          [
            "LoadNextScene",
            "Calculates and validates the following scene."
          ],
          [
            "UpdateMinimumAllowedIndex",
            "Updates the minimum scene index the visitor can access."
          ],
          [
            "TransitionToScene",
            "Performs the transition to the validated scene."
          ]
        ],
        "snippets": [
          {
            "src": "assets/images/script-snippets/scene-switcher-next.png",
            "caption": "SceneSwitcher: LoadNextScene",
            "alt": "Original document code calculating the next scene index, validating Build Settings, updating the allowed index and starting the transition.",
            "width": 665,
            "height": 291
          }
        ]
      },
      {
        "title": "Backward travel",
        "text": "LoadPreviousScene subtracts one from the current build index. It verifies that the earlier scene is within the allowed range before passing it to TransitionToScene.",
        "snippets": [
          {
            "src": "assets/images/script-snippets/scene-switcher-previous.png",
            "caption": "SceneSwitcher: LoadPreviousScene",
            "alt": "Original document code calculating the previous scene index and checking it against the minimum allowed build index.",
            "width": 915,
            "height": 266
          }
        ]
      },
      {
        "title": "Where the input comes from",
        "text": "The left and right wall colliders in the technical setup invoke this navigation. Scene changes also allow PlayerStats to manage scene-specific scores and NumberCounter to update the visible year."
      }
    ]
  },
  "year": {
    "title": "NumberCounter",
    "summary": "Detects the current historical scene, animates the year counter and can fade the counter into view during a transition.",
    "sections": [
      {
        "title": "Detecting the historical period",
        "text": "The script reads SceneManager.GetActiveScene().buildIndex to identify the active period. Scene-specific Boolean flags prevent the same scene from repeatedly triggering its animation.",
        "snippets": [
          {
            "src": "assets/images/script-snippets/number-counter-scenes.png",
            "caption": "NumberCounter: detecting the historical scene",
            "alt": "Original document code assigning the target years -4000, 1130 and 1620 using scene-specific trigger flags.",
            "width": 443,
            "height": 438
          }
        ]
      },
      {
        "title": "Choosing and displaying the year",
        "fields": [
          [
            "targetValue",
            "The year the current scene should display."
          ],
          [
            "OnSceneTriggeredCount",
            "Starts the response to a newly triggered scene."
          ],
          [
            "UpdateDisplay",
            "Updates the year text shown in the interface."
          ]
        ]
      },
      {
        "title": "Animating the counter",
        "text": "StartCounting stores the current number as startValue, resets the timer and sets isCounting. The display then moves from the current value towards the assigned target year.",
        "snippets": [
          {
            "src": "assets/images/script-snippets/number-counter-animation.png",
            "caption": "NumberCounter: animation, fade and display",
            "alt": "Original document code for OnSceneTriggeredCount, UpdateDisplay and StartCounting, including the optional CanvasGroup fade.",
            "width": 406,
            "height": 490
          }
        ]
      },
      {
        "title": "Optional fade-in",
        "text": "If a counterCanvasGroup is configured and the fade effect is enabled, the counter starts at zero alpha and gradually becomes visible. This provides additional feedback when the historical period changes."
      }
    ]
  }
};
