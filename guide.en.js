'use strict';
window.PLAY_GUIDE_EN = {
  "profiles": {
    "purpose": "A profile stores the GPU curve, power limit and VRAM offset. Six slots in the main window give you quick access to saved profiles.",
    "benefit": "You can link one profile to multiple slots and games. Save a copy if you want to test a variation and keep the original.",
    "how": "Right-click a slot and choose Edit profile. Manage profiles shows your saved profiles and the Stabilizer tab lists corrections. Clicking an occupied slot applies its saved profile globally.",
    "limit": "Desktop presets depend on your GPU model. Test them on your card in the games you play. On laptops, use your own profiles or matching entries from UV Try.",
    "controls": [
      [
        "Profile slots",
        "You can reassign any slot. Choosing an occupied slot in the main window selects it in an open curve editor too. Your drafts for the other slots are still there when you switch back."
      ],
      [
        "Eco",
        "Eco prioritizes lower power use. Play adjusts the power limit of each built-in desktop preset to the range your card reports. For example, if the minimum is 84%, Eco uses 84% instead of 83%. Your custom profiles stay unchanged."
      ],
      [
        "Balanced",
        "Balanced is a starting point for everyday gaming. Compare frame rate and power draw against Eco and Performance in the same game."
      ],
      [
        "Performance",
        "Performance allows more clock headroom than Balanced. Check the change in performance and power draw in your game."
      ],
      [
        "Max",
        "Max uses the highest target clock of the four standard presets. Pay close attention to stability and temperature when testing it."
      ],
      [
        "MFG · Multi Frame Generation",
        "On supported RTX 50 desktop cards, MFG follows Eco in the default slot order. The preset uses a 100% power limit. On the RTX 5090 it uses the Eco curve. Enable Multi Frame Generation itself in the game."
      ],
      [
        "Custom",
        "Save your curve under a name you will recognize. You can use a custom profile in any of the six slots."
      ],
      [
        "Default",
        "Restores the default GPU settings and switches off UV Pilot. Your saved profiles and game assignments are kept."
      ],
      [
        "Manage profiles",
        "Edit, assign or place saved profiles in a slot. The Stabilizer tab shows learned corrections and lets you save independent profile copies."
      ],
      [
        "Rename",
        "Gives a profile a meaningful name. This changes its label, not its tuning values."
      ],
      [
        "Save only / Save as new",
        "Saves a draft or a new copy. Useful when preparing settings without immediately changing the active profile."
      ],
      [
        "Community profiles through UV Try",
        "Compare entries for your GPU model under Curve editor → UV Try. Check the preview and rate the settings after testing them on your card."
      ],
      [
        "Restore or clear a profile slot",
        "On desktop cards, resetting slots 1 to 4 restores Eco, Balanced, Performance or Max respectively. You can clear slots 5 and 6. On laptops, Clear slot is available for all six. This discards the slot’s draft and keeps saved profiles and game assignments."
      ],
      [
        "Edit profile",
        "Edit profile opens the voltage, target frequency, power limit and VRAM offset settings. Updating a shared profile affects all linked slots and games."
      ],
      [
        "Use as startup profile",
        "Right-click a filled slot or use the tray for the active saved profile. Your Windows sign-in choice is independent of keeping the profile on exit."
      ],
      [
        "V-droop comp.",
        "Choose Off or one of five levels for each profile. Level 1 moves the same clock target to the next higher voltage point on your GPU’s curve. This may help sustain the clock under load, but power draw and temperature can rise."
      ],
      [
        "Hotkeys and keeping the active profile on exit",
        "Ctrl + left Alt + 1 selects slot 1 by default. Right-click the Play tray icon and select Keep active profile on exit. If you quit from the tray with that saved profile active, its GPU curve, power limit and VRAM offset stay applied."
      ]
    ]
  },
  "pilot": {
    "purpose": "UV Pilot detects games through the Game Library and automatically uses their assigned profiles.",
    "benefit": "Use different settings for different games without switching manually before each launch.",
    "how": "Open Game override & presets in the Game Library. Pick your desktop profile. On a supported desktop GPU, use Global power limit for games to set one limit for detected games.",
    "limit": "Clicking a global profile slot switches off UV Pilot. If Play does not switch profiles when a game starts, check the game executable and its assignment in the Game Library.",
    "controls": [
      [
        "UV Pilot on / off",
        "On enables game assignments. Off uses the last selected global profile."
      ],
      [
        "Game detection",
        "Game detection needs a matching process. The launcher can use a different executable. On laptops, link detected games to your own profiles."
      ],
      [
        "Desktop profile",
        "The desktop uses stock settings by default. Choose a desktop profile in Game override & presets. The game override affects games only."
      ]
    ],
    "scenarioTitle": "One power limit across game presets",
    "scenario": "Game A uses Eco and game B uses Balanced. They keep separate curves while sharing one power limit. Give game B its own limit if needed. When the game closes, Play restores the desktop profile and its power limit."
  },
  "library": {
    "purpose": "The Game Library links games to profiles and manages the entries used for game detection.",
    "benefit": "A demanding game can use a different profile from an older or lighter title. UV Pilot uses these assignments automatically.",
    "how": "Find your game and choose a profile. To set a separate limit, use Power limit for this game. Enable UV Pilot to use the assignment when the game starts.",
    "limit": "Desktop presets are unavailable on laptops and the power limit is read-only. Without a custom assignment, Play uses stock settings there.",
    "controls": [
      [
        "Profile assignment",
        "Choose the curve for this game. On supported desktop cards, a game-specific power limit takes priority over the shared limit for the four game presets."
      ],
      [
        "Add Game",
        "Adds a game using its executable file. This also supports titles not yet in the shared database."
      ],
      [
        "Request a game",
        "When you request a game, Play checks known executables and aliases across launchers. Include the game name, the actual game executable and a store link."
      ],
      [
        "Game override / No Override",
        "A game override selects one profile for all detected games. Titles marked No Override keep their individual assignments. Set the override to None to use all individual game profiles again."
      ],
      [
        "Search / Filter",
        "Find entries in a large library, for example by name or profile."
      ],
      [
        "Stabilizer Adjustments",
        "Shows learned corrections for games and profiles so you can see which adjustments were made."
      ],
      [
        "Database update",
        "Play 2.1.17.1 ships with database 2.60 covering 789 games. A database update can add entries without changing the installed Play version."
      ],
      [
        "Choose MFG for a game",
        "Supported RTX 50 desktop cards offer MFG as a game profile. Enable frame generation in the game. UV Pilot applies the assigned GPU settings when it detects the game."
      ],
      [
        "Desktop profile",
        "The game override leaves your desktop profile unchanged. When the game closes, Play also restores the desktop profile’s power limit."
      ]
    ]
  },
  "curve": {
    "purpose": "The curve editor lets you choose a GPU clock for each voltage point. The preview shows how the selected mode affects the rest of the curve.",
    "benefit": "Before applying the curve, you can see which points can reach your target. Blue points have reached the driver’s minimum offset. The blue ring marks the first point where the curve rises again.",
    "how": "Choose a slot and select a voltage point. Drag it or enter a target clock or offset. Check the calculation under Mode. Save curve opens the apply and save options. Ctrl+S saves without applying.",
    "limit": "The target point itself must be within range. If the GPU uses a blue point under load, it can run above your target clock. A fixed clock is not guaranteed. Compare the curve reported by the driver with the live readings in your game and check stability.",
    "controls": [
      [
        "Profile slots",
        "Selects the profile whose curve you want to edit. The draft and the currently active GPU profile can be different."
      ],
      [
        "Edit a point",
        "Select a point and drag it or use the arrow keys to fine-tune it. The flatline preview stays visible even when every point to the right can reach your target."
      ],
      [
        "Save curve",
        "Apply only lets you try the curve without overwriting a profile. It is preselected for an occupied slot. Apply and save activates the curve and saves it. Before updating a profile, check which games and slots share it."
      ],
      [
        "Save only · Ctrl+S",
        "Ctrl+S saves the previewed flatline without applying it to the GPU. In Free point editing, it saves your individual point edits."
      ],
      [
        "Save as new profile",
        "Give the copy a new name. You can assign it to a slot and keep the original profile for comparison."
      ],
      [
        "Power limit and VRAM",
        "The power limit caps power draw. VRAM adjusts the memory clock. Test memory changes separately from the GPU curve to help identify the cause of any errors."
      ],
      [
        "Curve readback and comparison",
        "Read the curve back from the driver. Advanced curve options can show the yellow draft line, differences and capture time. Check live clock speed and voltage to see the operating point in a game."
      ],
      [
        "Stock curve",
        "Loads the stock curve as a draft. The active GPU curve stays unchanged."
      ],
      [
        "Undo / Redo",
        "Ctrl+Z undoes an edit and Ctrl+Y redoes it. AltGr+Z and AltGr+Y remain available for text input."
      ],
      [
        "UV Try, Auto-UV and Scanner",
        "UV Try provides community profiles. Auto-UV provides an NVIDIA starting point. The scanner checks candidates under test load. None of these methods guarantees stability on every GPU."
      ],
      [
        "Advanced GPU Tuning and Vix",
        "After enabling experimental features, open Advanced options in the curve editor. Tuning values belong to the profile. On supported cards the Vix section also includes the GPU offset floor."
      ],
      [
        "Clear slot / Restore preset",
        "Clear slot removes the link. You can also restore a desktop preset assignment. Saved profiles, game assignments and the active GPU settings are kept."
      ],
      [
        "Assign to games",
        "Assigns the profile to a game. UV Pilot can then use it automatically when the game launch is detected."
      ],
      [
        "Enable UV Pilot",
        "Enables automatic use of game assignments. Assignments and the global profile are explained in the UV Pilot section."
      ],
      [
        "Voltage",
        "Choose a target voltage. An unsaved flatline target follows your selection. On Blackwell the normal view starts at 800 mV. Right-click the chart to see the full curve."
      ],
      [
        "Target frequency and offset (MHz)",
        "The offset is the difference from the stock clock at that point. A 1980 MHz target at a point with a stock clock of 1657 MHz needs +323 MHz. Edit either field to preview the result."
      ],
      [
        "Power limit (%)",
        "The driver reports the available range for your card. Play rounds the maximum down to a whole percent. If your card supports more than 150%, you can save a higher limit in a slot."
      ],
      [
        "VRAM (MHz)",
        "Changes the graphics-memory clock offset. This is separate from the GPU curve. Check memory changes for errors and stability."
      ],
      [
        "Flatline",
        "A flatline aims for your target clock from the selected point onward. Only points that cannot go low enough stop at their lower limit. The gradient leading up to the target is preserved."
      ],
      [
        "Offset range and blue points",
        "The displayed range is relative to each point’s own stock clock. The blue ring marks the first limited point. Other blue points also sit above the target. Limits vary by GPU and driver."
      ],
      [
        "Mode and free point editing",
        "Open Mode. Flatline + gradient calculates the rise before the target. Selected point keeps the lower points. Free point editing lets you set individual points without automatically creating a flatline."
      ],
      [
        "Start rise at…",
        "Only Flatline + gradient lets you choose where the rise starts. Automatic (preset) is the default. Choose a voltage below the target to keep the points below that voltage unchanged. Play keeps a starting point saved in the profile."
      ],
      [
        "GPU family and preset mode",
        "A manual rise needs Gradient Lock. On RTX 30 cards, also enable the optional Ampere gradient. Without it, and on RTX 20 cards, Flatline + preset uses stock clocks below the target. RTX 20 cards do not offer a manual rise."
      ],
      [
        "Selected point",
        "All points below the selected voltage keep their values. From the target onward, Play tries to hold the clock steady. The preview also shows where RTX 20 cards reach the lower limit."
      ],
      [
        "Automatic (preset)",
        "This is the default rise setting. Play recalculates the curve using your GPU family and lock settings. This replaces individual point edits."
      ],
      [
        "Draft",
        "A draft shows changes you have yet to apply. Switching slots preserves each slot’s draft. Check the preview or undo changes before applying them."
      ],
      [
        "Discard draft",
        "Reloads the selected profile slot’s saved settings into the editor. Find Discard draft beside Undo/Redo or in the selected slot’s right-click menu. Unsaved power-limit, VRAM and tuning settings are discarded too. Active GPU settings remain unchanged."
      ],
      [
        "Default",
        "Default works even when the target frequency field is empty. It restores stock GPU settings and keeps saved profiles."
      ],
      [
        "Window size and scaling",
        "Scroll the settings beside the chart independently. This keeps the curve visible while you adjust values in a small window."
      ],
      [
        "Free point editing",
        "You set each point individually. Saving leaves your edits in place without adding an automatic flatline. Review the curve before applying it."
      ],
      [
        "875 mV · 1980 MHz",
        "The −1000 MHz floor takes effect at 1110 mV. At 1240 mV the result is 2195 MHz. Under load the GPU may run above the target clock."
      ],
      [
        "875 mV · 2265 MHz",
        "At 2265 MHz the last point needs only −930 MHz. The preview stays flat to the end."
      ],
      [
        "Apply only",
        "Test the curve on the GPU without overwriting the saved profile."
      ],
      [
        "Update profile",
        "This replaces the values in the named profile. To keep the earlier version, save a new profile."
      ],
      [
        "Curve correction",
        "With Gradient Lock, Play adjusts each MHz target when you apply the curve. The target voltage, your manual offsets and the flatline stay intact. With Voltage Lock, Play automatically corrects the lock point on curves it generates."
      ],
      [
        "Flatline + preset",
        "Play uses the GPU preset up to the target, then flattens the curve. This replaces individual point edits. This preset has no adjustable starting point for the rise."
      ],
      [
        "Prepare a flatline with Ctrl+Alt+F",
        "Select an unmodified point and press Ctrl+Alt+F. Check the draft before applying it. You can undo the edit."
      ],
      [
        "Sharing a profile",
        "Sharing keeps the original targets and whether you entered a clock or an offset. The switch and calculated adjustments stay local. The person importing the profile can enable correction on their own GPU."
      ]
    ],
    "scenarioTitle": "Why does the flatline rise again at 1980 MHz?",
    "scenario": "On the example RTX 5090, reaching 1980 MHz at 875 mV takes a +323 MHz offset. At 1110 mV the stock clock is already 2992 MHz. The driver on this card can cut at most 1000 MHz, leaving 1992 MHz. At a higher target of 2265 MHz, this card has enough room to keep the curve flat to the end. Your GPU may have different limits.",
    "views": {
      "mode": {
        "purpose": "With Gradient Lock, Curve correction is available in all three editing modes. You’ll find it under Mode. It’s off by default.",
        "scenarioTitle": "Set 2900 MHz but read back 2887 MHz?",
        "scenario": "In this example, Play raises the offset at 950 mV from +298 to +311 MHz. The driver then reports 2900 MHz. A small difference may remain on your GPU.",
        "benefit": "With Gradient Lock, Play adjusts each MHz target when you apply the curve. The target voltage, your manual offsets and the flatline stay intact. With Voltage Lock, Play automatically corrects the lock point on curves it generates.",
        "how": "Choose an editing mode, enable Curve correction and apply your curve. Use the curve readback to check the result.",
        "limit": "If your GPU needs more voltage for 2900 MHz, you can try V-droop compensation in the profile editor. Higher voltage can increase power draw and temperature. Test stability under load."
      }
    }
  },
  "scanner": {
    "purpose": "The Voltage Step Scanner checks voltage points and clocks with a configurable GPU test load. Results and test history help you refine your settings.",
    "benefit": "Verify a chosen voltage point, search for suitable clocks or test graphics memory separately. The results help you work towards a profile for your card.",
    "how": "Open the scanner in the curve editor. Choose a starting profile, mode and test duration. Save any open work before starting. After the test, compare the measured clocks with your target.",
    "limit": "The scanner requires one supported NVIDIA desktop GPU and its stock curve. Turn off DCC and complete any pending recovery first. Unstable settings can cause a crash under load. A pass applies only to that test.",
    "controls": [
      [
        "Configure the test",
        "Selects the settings and scope to test. A brief test tells you less about long gaming sessions than a suitable, broader check."
      ],
      [
        "Start / Cancel",
        "Start begins the test load. Cancel stops the current run. Save open work before starting a scan."
      ],
      [
        "Results / History",
        "In History you can delete one entry or all displayed entries. Your profiles and slot assignments are kept. Error messages remain in the log."
      ],
      [
        "NVIDIA Auto-UV",
        "Uses the NVIDIA method to derive a starting point from your GPU’s factory curve. Save and activate it in a profile slot. Auto-UV itself does not run a stability test."
      ],
      [
        "UV Try",
        "Opens community profiles with your GPU model preselected. Compare entries, import one into a slot, test it on your card and rate your experience. You do not need to draw a curve by hand."
      ],
      [
        "Verify point",
        "Tests a specific voltage and clock. A completed run without errors can pass even if the measured clock differs from the target. Review the readings separately."
      ],
      [
        "Scan frequency",
        "Searches for a suitable clock in steps while keeping the target voltage fixed. Check the result in your game afterwards."
      ],
      [
        "VRAM-only · stock core",
        "Tests graphics memory with the GPU core at stock settings. This helps separate memory changes from your custom core curve."
      ],
      [
        "Optimize point · voltage probes",
        "Probes only lower voltage points available on the GPU, up to 100 mV below the start and never below 700 mV. Starting at 875 mV gives a lower bound of 775 mV. Compare measured clocks and select a point to verify."
      ],
      [
        "Reopening a saved lock",
        "The green target line stays at the lock frequency beyond the lock point where offset limits allow. The GPU readback separately shows what the driver accepted."
      ]
    ]
  },
  "dcc": {
    "purpose": "DCC can adjust the GPU clock to the workload in recognized games. The same window lets you set the global NVIDIA frame rate limit and VSync independently of DCC.",
    "benefit": "If you are already hitting an FPS cap, the GPU may need less clock speed. Compare frame rate and power draw in the same scene to see the effect.",
    "how": "In DCC settings, choose the automatic algorithm or the experimental NVIDIA Power Efficiency Mode. Click Apply. Enable the NVIDIA mode before starting the game and restart the game after changing it.",
    "limit": "DCC cannot run alongside Stabilizer or Hard Lock. Changes to the global driver settings for FPS and VSync remain in place when you turn DCC off.",
    "controls": [
      [
        "DCC algorithm (automatic)",
        "Play learns separately for each recognized game on the selected GPU. After standby it first checks the active GPU and the game in the foreground."
      ],
      [
        "NVIDIA Power Efficiency Mode (experimental)",
        "This mode adjusts the power budget globally through the NVIDIA driver. It requires a single supported NVIDIA GPU and pauses if a second one appears. After Windows restarts, Play re-enables the selected mode if it can identify the GPU unambiguously."
      ],
      [
        "Set efficiency target manually",
        "AUTO uses the primary monitor’s refresh rate. With Smart Hz enabled, it uses the native gaming rate. If you play on another monitor, you can set the efficiency target manually. The actual frame rate can differ."
      ],
      [
        "FPS limit and VSync",
        "The window reads the global settings from the NVIDIA driver. Apply saves your changes even when DCC is off. Check whether your game also has its own settings."
      ],
      [
        "Diagnostics and learning data",
        "Performance logging records readings for troubleshooting. Diagnostics can still help explain missing GPU readings when logging is off."
      ],
      [
        "Reset selected learned profile",
        "Once applied, discards only the selected learning data. Useful if you want this game to learn again."
      ],
      [
        "Apply changes",
        "Apply saves changes, including the blocklist. Cancel discards pending edits. A UV profile copy you already saved is kept."
      ],
      [
        "DCC and Stabilizer",
        "DCC adjusts performance during play. Stabilizer responds to detected driver crashes. Turn one off before enabling the other."
      ],
      [
        "NVIDIA Max Frame Rate",
        "The global NVIDIA limit ranges from 20 to 1000 FPS in steps of 1 FPS. Apply saves it even when DCC is off. Switching DCC on or off leaves the cap unchanged. To remove it, turn off the frame limit itself and click Apply."
      ],
      [
        "Global NVIDIA VSync",
        "The open dialog tracks VSync changes in NVIDIA Control Panel. Apply saves your selection directly in the driver even when DCC is off. Switching DCC on or off leaves VSync unchanged."
      ],
      [
        "Enable performance logging",
        "Records FPS, GPU clock and power draw locally. Recent recordings are included when you preview or export a diagnostic report. Turn off logging here if you no longer need it."
      ],
      [
        "History → Learned profiles",
        "History lists the learned settings for each game. Right-click an entry to save a UV copy or block the automatic algorithm for that game. Blocking preserves the learned settings."
      ],
      [
        "Save as UV profile",
        "Right-click a learned profile in History and save it as a UV profile in a slot. The result is a fixed curve using the lowest saved learning clock. Saving the copy leaves it inactive."
      ],
      [
        "History → Blocked profiles",
        "Add the game executable or right-click a learned entry to block it. Apply saves the list. You can unblock entries later. The list applies only to the automatic algorithm."
      ],
      [
        "Why is Save as UV profile unavailable?",
        "Export requires complete curve data. You can keep using an older learned profile without that data. To make a fresh recording, reset the entry, click Apply and play the game again with DCC."
      ],
      [
        "What is blocked?",
        "The executable name applies across folders. Apply ends an active automatic DCC session for that game. The blocklist leaves experimental NVIDIA Power Efficiency Mode and the global FPS and VSync settings unchanged."
      ],
      [
        "Recover DCC",
        "The button in DCC settings becomes available when recovery is needed. Its tooltip explains the current state. After successful manual recovery, DCC stays off and your saved profiles are kept."
      ],
      [
        "Waiting for data in OpenGL games",
        "Once DCC recognizes a game, automatic control still needs current frame times. I’m looking into how to measure them reliably in OpenGL games such as Counter-Strike 1.6."
      ]
    ],
    "scenarioTitle": "High clock at low utilization?",
    "scenario": "Your game reaches its FPS cap while the GPU runs at a high clock with 40% utilization. The automatic algorithm gradually lowers the maximum clock and checks frame rate and power draw. It raises the clock again when more performance is needed."
  },
  "overlay": {
    "purpose": "The overlay shows frame rate, frame times, power draw and other readings on the desktop or in a game.",
    "benefit": "See how a profile affects frame rate, power consumption and temperature while playing, without constantly switching windows.",
    "how": "Enable the overlay and choose when to show it under Display. Select the values under Readings. In Layout, move and resize tiles and add headings.",
    "limit": "Play output supports windowed and borderless games. Exclusive fullscreen support depends on the game and output renderer. RTSS requires version 7.3.7 or later. NVIDIA integration is experimental. HDR, anti-cheat and missing sensor data can affect the display.",
    "scenarioTitle": "How can I tell whether my UV profile is working?",
    "scenario": "Watch GPU clock, voltage and power draw together with FPS. Compare the same game scene with identical settings and FPS cap, once at stock and once with the UV profile. Lower voltage at a comparable clock shows the effect of undervolting. Lower watts at similar FPS shows the efficiency gain. Low power draw alone can simply mean less load. HWiNFO or GPU-Z are alternatives to Play telemetry.",
    "controls": [
      [
        "Enable overlay",
        "Turns the display on or off. Opening its settings or preview is not the same as enabling the overlay."
      ],
      [
        "Show overlay",
        "Choose Always, Only in game or Desktop only. The game in the foreground determines which view is active. You can let either Play or RTSS control RTSS visibility."
      ],
      [
        "Display, Readings, Layout, Colors, Profiles",
        "Use Display to choose a monitor, visibility and shortcut. Choose content under Readings, adjust position and size in Layout and set colours under Colors. Manage saved layouts under Profiles."
      ],
      [
        "Mixed Setup",
        "Connect NVIDIA and RTSS independently. Enable the overlay in the NVIDIA App first. Its own statistics display can stay hidden. Play remembers your connection choice and pauses NVIDIA readings when the desktop overlay is hidden. Readings resume in a recognized game or in the preview."
      ],
      [
        "Output renderer",
        "Choose Play, RTSS or NVIDIA to display your layout. Connected sources supply readings independently of the output. Disconnecting the active output switches it to Play. NVIDIA output uses the Play layout for readings from different sources."
      ],
      [
        "Position and appearance",
        "Choose a position and adjust the horizontal and vertical offsets. Font size and opacity help keep the overlay readable against light and dark scenes."
      ],
      [
        "Live preview",
        "Drag a tile to move it. Right-click a reading, status badge or graph to see its original name and source. Editing handles appear in the preview only."
      ],
      [
        "Game FPS, Render/Present FPS and frame time",
        "Experimental Game FPS (Reflex) counts original frames when the game provides Reflex markers. Render/Present FPS counts frames submitted for display. With 3× frame generation and a 120 FPS output cap, you might see 40 game FPS. Check 1% Low and frame time for stutters."
      ],
      [
        "GPU power / Voltage / Clock",
        "Compare readings in the same scene with the same FPS cap. Check the unit for voltage. A reading of 0.950 V equals 950 mV. Lower power draw at a similar frame rate suggests better efficiency."
      ],
      [
        "Temperature / Hotspot",
        "GPU temperature and hotspot temperature are different readings. The available sensors depend on the card."
      ],
      [
        "CPU / RAM / VRAM",
        "Find VRAM usage as a percentage under Readings → GPU. In VRAM Task Manager you can also check how much memory Windows attributes to each application on each GPU."
      ],
      [
        "Show / hide shortcut",
        "Shows or hides an enabled overlay. The default is Ctrl + Left Alt + O, leaving AltGr available for typing. A conflicting Play shortcut does not replace the existing action."
      ],
      [
        "Sensor support",
        "Sets up additional sensor support when needed. This may require internet access, administrator approval and possibly a restart."
      ],
      [
        "Display",
        "Choose when the overlay is visible and which monitor displays it. The display selection is independent of the GPU supplying the readings."
      ],
      [
        "Readings",
        "With two NVIDIA GPUs, select GPU 1, GPU 2 or both. The iGPU category currently supports integrated AMD graphics. Available sensors can show clock, load, temperature, memory and power. Additional readings from the NVIDIA App and RTSS have their own section."
      ],
      [
        "Layout",
        "Select a tile to adjust its width and minimum height. Under Layout → Readings, hide the reading name or enter a heading. Leave the text field to save. Move heading shifts only the heading within the tile."
      ],
      [
        "Colors",
        "Changes text and element colors to keep the overlay readable against different game backgrounds."
      ],
      [
        "Profiles",
        "Selecting a saved layout loads it immediately. Tile dimensions stay with the reading when you move it and are saved in layouts and JSON exports. Overlay profiles are separate from UV profiles."
      ],
      [
        "Font size",
        "Adjust label and value sizes separately. Both can go down to 10%. When space is tight, the label is shortened or hidden."
      ],
      [
        "Opacity",
        "Changes the overlay background’s opacity. A stronger background often improves readability."
      ],
      [
        "Frame-time trend",
        "Shows how frame times change over time. The graph scrolls between updates and keeps short spikes visible. Available sources include Play ETW and RTSS."
      ],
      [
        "GPU usage",
        "Shows reported GPU utilization. Together with FPS, clock and power draw, this helps explain the current load."
      ],
      [
        "Reset defaults",
        "Resets overlay settings to their defaults. This affects the display, not the GPU’s UV profile. Play saves overlay changes automatically."
      ],
      [
        "Monitor and game presentation path (CASO)",
        "Choose Display → Monitor to show the overlay on a second screen. If the NVIDIA GPU renders for a display connected to the iGPU, Game presentation path (CASO) can show “CASO · 1 copy” or “2 copies” when Windows reports the path. CASO support alone does not tell you which path the game is using."
      ],
      [
        "Export overlay settings",
        "Save the overlay settings to a JSON file. This does not record your game."
      ],
      [
        "GPU 1, GPU 2 or both",
        "Choose one or both GPUs for the overlay. Paired values follow the names at the top. This display choice is independent of the target GPU for profiles."
      ],
      [
        "Game FPS (Reflex)",
        "This experimental reading uses Reflex markers from the game to count original frames. It may be unavailable without suitable markers. Render / Present FPS is a separate reading."
      ],
      [
        "FPS with a separate launcher",
        "Select Play ETW and focus the game window. For Vodka, LARP and Darner in the GTA VI community port, Play checks the game process, its path and, where required, files in the game folder. Other launchers may work if they use the same process and folder layout."
      ]
    ]
  },
  "fan": {
    "purpose": "Fan control offers GPU automatic control, a fixed fan setting or a custom temperature curve for each supported channel.",
    "benefit": "Adapt cooling and noise to your everyday use. Zero Fan allows 0% curve points in the low-temperature range.",
    "how": "Open fan control and choose GPU automatic, a fixed speed or a temperature curve for each channel. Apply & save activates the software settings. Supported cards also have a separate BIOS curve section.",
    "limit": "At 0% the GPU decides whether to stop the fans. Custom software curves require Play to be running. For a BIOS curve applied through Vix, use automatic GPU fan control and check the result after restarting Windows.",
    "scenarioTitle": "Software curve or BIOS curve?",
    "scenario": "Play controls the fans with your software curve while it is running. For a Vix transfer, the preview shows how the curve maps to the available BIOS points. Depending on the BIOS, you can set target RPM or percentages. Transfer is limited to supported Blackwell cards.",
    "controls": [
      [
        "GPU automatic",
        "Play releases its own control. With all channels on Auto, an app such as FanControl can continue managing your fans."
      ],
      [
        "Fixed speed",
        "Holds a selected fan setting. Useful for comparisons, but it does not automatically adapt to temperature."
      ],
      [
        "Custom curve",
        "Assigns fan values to temperatures so the fan can provide more cooling at higher temperatures."
      ],
      [
        "Channels and profiles",
        "Configure supported fan channels separately. Saved profiles and optional activation at startup make recurring settings easier."
      ],
      [
        "Zero Fan · GPU auto at 0%",
        "Enable Zero Fan and set low-temperature points to 0%. The GPU takes over in that range. Above 0%, Play follows your curve within the driver’s limits."
      ],
      [
        "Apply & save",
        "Applies and saves the selected fan settings. Editing a curve or loading a profile alone does not activate those settings."
      ],
      [
        "Select a profile",
        "Loads a saved fan profile for editing. Loading alone does not change running fan control."
      ],
      [
        "Save",
        "Saves changes to the selected fan profile. Running fan control stays unchanged."
      ],
      [
        "Save as new…",
        "Saves these settings as a separate named fan profile."
      ],
      [
        "Profile actions",
        "Opens actions to rename or delete the selected fan profile."
      ],
      [
        "Activate at Play start",
        "Activates the saved fan profile when Play opens. The GPU startup profile at Windows sign-in is independent of this setting."
      ],
      [
        "Hysteresis",
        "Sets the temperature drop required since the last speed change before fans slow down. This reduces frequent speed changes. Higher speeds are requested immediately."
      ],
      [
        "Minimum hold",
        "Minimum time before reducing fan speed. A curve must meet both this time and the configured temperature hysteresis."
      ],
      [
        "Curve points",
        "Assigns fan settings to temperatures. Select a point, edit °C and percent, or drag it. Plus and minus add or remove points in the draft."
      ],
      [
        "GPU automatic · all",
        "Releases only the fans Play was controlling. An all-Auto profile leaves external control alone at startup and when you select Apply & save. Use the separate fan settings restore option in the BIOS section for Vix changes."
      ],
      [
        "Discard edits",
        "Discards unsaved changes and reloads the saved profile. Running fan control stays unchanged."
      ],
      [
        "RPM and Running",
        "Shows measured fan speed and the running mode. Modes selected below can still belong to an unapplied draft."
      ],
      [
        "Sync curves",
        "Select Curve for Fan 1. The other controllable fans then follow its curve within their own limits."
      ],
      [
        "Reset curves",
        "Loads the default curves, hysteresis and minimum hold time into the draft. The saved profile stays available."
      ],
      [
        "Using FanControl",
        "Choose Auto for every channel. If you activate a fan profile when Play starts, check those channels too. A fixed speed or custom curve lets Play take control."
      ]
    ]
  },
  "hz": {
    "purpose": "Smart Hz switches between a lower desktop refresh rate and the native rate for games.",
    "benefit": "When a high desktop refresh rate is unnecessary, lowering it can reduce power use on some systems. The appropriate high rate is available again in games.",
    "how": "Enable Smart Hz and choose the desktop refresh rate. Check that the monitor switches to the expected rate when a game starts and again when it closes.",
    "limit": "Use a supported monitor mode. The refresh rate in Hz tells you how often the screen refreshes. The FPS reading tells you how many frames the game delivers.",
    "controls": [
      [
        "Idle refresh rate",
        "The desktop rate when no game is detected. Choose a mode your monitor actually supports."
      ],
      [
        "Game refresh rate",
        "Games use the native refresh rate. With Smart Hz enabled, the automatic target in NVIDIA Power Efficiency Mode uses that rate too. A manual efficiency target stays unchanged."
      ]
    ]
  },
  "stabilizer": {
    "purpose": "After detecting a driver crash, Stabilizer can lower the GPU clock, raise the target voltage or reduce a positive VRAM offset.",
    "benefit": "You do not have to make every correction manually after a detected driver crash. Play handles both game profiles and the global profile, saving adjustments in the appropriate context.",
    "how": "Turn DCC off and right-click Stabilizer to open its settings. Choose a strategy, step size and limits. View saved corrections under My profiles → Stabilizer or in the Game Library.",
    "limit": "Stabilizer pauses when Play detects multiple NVIDIA GPUs because it cannot reliably attribute a driver crash to one card. Your setting is saved. Even with one GPU, Stabilizer cannot detect every crash.",
    "controls": [
      [
        "Correction strategy",
        "Choose a lower clock, higher voltage or both. VRAM only reduces a positive memory offset toward 0 MHz. It stops at zero and leaves negative offsets alone. The GPU target stays unchanged."
      ],
      [
        "Frequency step",
        "Sets the clock reduction per detected crash. Voltage-only recovery shows 0 MHz. Switching back to a clock reduction restores the step size you chose."
      ],
      [
        "Voltage step",
        "Sets the voltage increase after a detected crash. If the target moves from 875 to 885 mV in Selected point mode, your edits below 875 mV stay in place. A higher voltage may increase power consumption."
      ],
      [
        "Limits",
        "Frequency floor and Voltage ceiling limit corrections. They do not guarantee a safe or stable operating range."
      ],
      [
        "Saved adjustments",
        "The list shows the game or global profile, the original settings, the adjustment, the crash count and the time."
      ],
      [
        "Save / Cancel",
        "Save confirms your settings. Cancel discards the draft. Enhanced Stabilizer accepts both commas and periods as decimal separators."
      ],
      [
        "Frequency floor",
        "Sets the minimum clock to which Stabilizer may reduce frequency, limiting the range of automatic correction."
      ],
      [
        "Voltage ceiling",
        "Sets the upper limit for automatic voltage corrections. This is your chosen limit, not a voltage Play guarantees to be safe."
      ],
      [
        "Save as a UV profile",
        "Saves an independent copy without activating it. The power limit comes from the source profile. If a matching VRAM correction exists, the copy uses the adjusted memory offset. A missing or changed source can prevent export."
      ],
      [
        "Reset one correction",
        "Removes only the selected correction and cancels its pending recovery. Corrections for other games and profiles are kept."
      ],
      [
        "Also reduce VRAM offset",
        "Alongside the GPU correction, Stabilizer can lower a positive VRAM offset in steps down to 0 MHz. Choose VRAM only to leave the GPU curve unchanged."
      ],
      [
        "Stabilizer and Curve correction",
        "After Apply & save, the Stabilizer respects the correction setting for the current profile. Loading the profile again or restarting Play leaves optional correction off."
      ]
    ],
    "scenarioTitle": "What happens after a driver crash?",
    "scenario": "Play saves the correction for the affected profile and waits 15 seconds before reapplying the adjusted settings. Resetting the correction during this interval cancels the pending recovery. Check the profile in your game afterwards."
  },
  "expert": {
    "purpose": "Advanced GPU Tuning adds experimental clock and voltage settings to profiles. On supported cards, optional Vix integration also lets you review and adjust GPU-wide limits and fan settings.",
    "benefit": "The GPU offset floor determines how far each point can be lowered. The ceiling limits how far it can be raised. Below each field, compare the driver and ROM values. Adjusting the floor is off by default.",
    "how": "Enable Settings → Experimental features → Advanced GPU Tuning. Use Vix setup to install or update the separate tools. Open Advanced options in the curve editor. After restarting Windows, check which limits the driver reports.",
    "limit": "Vix applies settings through a driver override. Switching profiles does not undo these GPU-wide changes. Review the backup and recovery instructions. Unsuitable values can cause crashes, data loss and permanent hardware damage. Available controls depend on the card, BIOS and driver.",
    "controls": [
      [
        "XBAR / SYS",
        "Additional clock and voltage requests for specific GPU domains. A voltage request is not a fixed rail voltage."
      ],
      [
        "Video clock / Core / Fabric / Voltage Boost",
        "Further hardware-dependent tuning parameters. Availability and effects vary by GPU and driver."
      ],
      [
        "Apply & save profile",
        "Applies and saves the entire selected profile with its curve, power limit, VRAM and tuning values. These values stay in effect while that profile is active, whether selected globally or through UV Pilot."
      ],
      [
        "Live readings / Remove from profile",
        "Green values show live readings. Remove from profile clears the tuning settings in the draft. For an active profile, Play immediately restores the values it managed. The curve and other profile settings are kept."
      ],
      [
        "Difference from DCC",
        "Experimental NVIDIA Power Efficiency Mode controls the power budget through DCC. Advanced GPU Tuning changes the selected profile’s clock and voltage settings. Vix limits apply to the entire card."
      ],
      [
        "Save profile",
        "Saves the draft without applying further GPU values. Values already restored by turning them Off remain restored."
      ],
      [
        "Profile switching",
        "The newly active profile uses its own tuning values. A profile without tuning values releases the preceding adjustments to the values Play captured earlier. A zero offset is not a factory reset."
      ],
      [
        "More…",
        "Includes reloading the draft and copying previous global values into this profile. Copying alone does not apply anything."
      ],
      [
        "Clock offset · XBAR / SYS / Video",
        "Offsets the clock of that GPU domain relative to its baseline. The green reading shows the currently measured clock, not the offset you entered."
      ],
      [
        "Voltage demand · XBAR / SYS",
        "Offsets the voltage demand for that domain. It does not promise a fixed measured voltage."
      ],
      [
        "Minimum offset · Core / Fabric",
        "Adjusts the lower voltage limit for Core or Fabric. This field controls voltage. The GPU offset floor in Vix controls the clock offset in MHz."
      ],
      [
        "Reliability offset · Core / Fabric",
        "Offsets the reliability voltage limit reported by the driver. The name does not guarantee stability for your setting."
      ],
      [
        "Operating offset · Core / Fabric",
        "Offsets the reported operating voltage limit. Unavailable fields stay disabled. Limits can vary by GPU, driver and operating state."
      ],
      [
        "Voltage Boost",
        "An additional driver-dependent boost parameter expressed as a percentage. Unsupported settings remain disabled."
      ],
      [
        "Remove from profile",
        "Removes tuning values from the profile draft. For an active profile, Play immediately restores the values it managed. Cancel does not reapply them. The curve and other profile settings are kept."
      ],
      [
        "Live readings",
        "Green values show current measurements. They change with load without overwriting your inputs. Reported GPU voltage and individual rail sensors can show different readings."
      ],
      [
        "Enable a field or turn it Off",
        "Check a field to include it in the draft. Apply & save profile activates the value. Clearing the checkbox in the active profile immediately restores only that field to the value Play previously captured. Cancel leaves that value in place."
      ],
      [
        "In the profile editor",
        "Once enabled, you can store tuning values per profile. Enabling access alone leaves GPU values unchanged. Play accepts either a comma or a period as the decimal separator."
      ],
      [
        "Core / XBAR ratio",
        "Sets the requested XBAR clock relative to the core clock. GPU limits still apply. Higher values may cause instability."
      ]
    ]
  },
  "settings": {
    "purpose": "Settings lets you select your GPU, language, display scaling and keyboard shortcuts.",
    "benefit": "Play starts in your Windows display language if it supports it. Choose German, English, Russian, Spanish, Simplified Chinese or Brazilian Portuguese. Other Windows languages default to English.",
    "how": "Open Settings → General → Language. Play saves the selection and restarts. Your Windows display language and keyboard layout stay the same.",
    "limit": "The GPU selection determines which card Play controls. A game or Lossless Scaling may use another card. Check the GPU setting in that application.",
    "controls": [
      [
        "Select NVIDIA GPU",
        "Select the NVIDIA GPU for profiles, readings and automatic DCC. Save and restart Play after a change. If the saved card is unavailable, Play asks you to choose again."
      ],
      [
        "Autostart",
        "Autostart opens Play when you sign in to Windows. If you move the portable folder, launch the new copy once so Play can repair an enabled task that points to a missing executable. Disabled tasks stay off."
      ],
      [
        "UI scaling",
        "Changes the size of Play windows and text. Useful for high resolutions or larger text."
      ],
      [
        "Advanced curve options",
        "Set the method for presets here. Startup behaviour is under General and shortcuts are under Hotkeys."
      ],
      [
        "Experimental features",
        "Read the notices before enabling experimental features. Advanced GPU Tuning and the optional Vix tools have separate requirements. NVIDIA Power Efficiency Mode is a DCC setting."
      ],
      [
        "Notifications",
        "Controls application notifications. These settings are separate from tuning values."
      ],
      [
        "Patch notes / About",
        "Open the patch notes and press Ctrl+F to search for a term such as “power limit”. Earlier entries also appear in your chosen language. About shows the installed version."
      ],
      [
        "Windows and scaling",
        "Play remembers the size and position of resizable windows. At high scaling levels, scroll horizontally in the Community table to see ratings and sources."
      ],
      [
        "Minimizing and memory",
        "When minimized or hidden in the tray, Play releases memory that Windows can reload as needed. The separate VRAM Task Manager beside Settings shows memory use by app and GPU."
      ],
      [
        "About: Blackwell",
        "On Blackwell, About shows ASIC quality as a percentage and the core voltage limit in mV. Play reads the limit at startup. It is not a fixed voltage for the stock curve."
      ],
      [
        "Language",
        "Open Settings → General → Language. Play saves the selection and restarts. Your Windows display language and keyboard layout stay the same."
      ],
      [
        "Temperature unit",
        "Choose Celsius or Fahrenheit. The overlay can use its own unit."
      ],
      [
        "Open data folder",
        "Open the folder containing local Play data. For a bug report, create a diagnostic report from the main window."
      ]
    ]
  },
  "updates": {
    "purpose": "The built-in updater finds, downloads and installs verified Play updates.",
    "benefit": "Install improvements and fixes without manually preparing a new working folder for every update.",
    "how": "Open Updates and select Check now. Download the offered version and confirm installation and restart. Play then shows the patch notes for the update.",
    "limit": "Versions before 2.1.9 require a one-time manual update to a current version because the signing key changed. Game database updates are separate.",
    "controls": [
      [
        "Check now",
        "Checks whether a new Play version is available using the configured update source."
      ],
      [
        "Download",
        "Downloads the offered update. Downloading alone does not mean the new version is installed."
      ],
      [
        "Install & restart",
        "Installs after confirmation and restarts Play. Check the version and saved settings afterwards."
      ],
      [
        "Portable ZIP",
        "Download the portable ZIP from the official Play release. Extract the entire archive together. If you move the folder, launch the new copy once so Play can check for an outdated autostart path."
      ],
      [
        "Application cache",
        "Play extracts application files under LocalAppData and cleans up old, unused cache versions. It keeps the current and one previous version and protects files used by running instances."
      ]
    ]
  },
  "diagnostics": {
    "purpose": "Use diagnostic export to document an issue and review the report before sharing it.",
    "benefit": "For a curve issue, compare the target, driver readback and stock clock. When a matching reference is available, diagnostics also show each point’s difference from stock.",
    "how": "Note the time, game, profile, GPU and driver version. Describe your settings and what happened. For a curve issue, include the mode, voltage, target clock and displayed offset range.",
    "limit": "A missing reading cannot tell you how far the clock deviated. Review the report and share diagnostics privately.",
    "controls": [
      [
        "Diagnostic export",
        "Creates a local package. Depending on the available data, it includes curve comparisons, CPU and memory usage and readings from the VRAM Task Manager. Where a matching reference is available, diagnostics also show the difference between the reported and stock clock for each point."
      ],
      [
        "Report a problem",
        "Open the preview through Report a problem. For overlay issues include the game, renderer, reading source, frame generation setting and FPS cap. Review the report before deciding whether to send it."
      ],
      [
        "DCC performance logging",
        "Check Enable performance logging before starting the game and note the time of the issue. For VSync issues, the report also includes the global values before and after DCC startup and any changes saved by Play."
      ],
      [
        "Missing game",
        "For a library request, include the actual EXE and a store link. This is different from a crash report."
      ],
      [
        "GPU and other tuning tools",
        "Diagnostics cover GPU detection, reading failures, startup-profile status and Afterburner information. Saved startup settings do not prove that a GPU write occurred."
      ]
    ]
  },
  "community": {
    "purpose": "UV Try lists community profiles for your GPU model. RTX 50, RTX 40 and RTX 30 laptops have separate tables showing the GPU model for each entry.",
    "benefit": "Compare voltage, clock, power limit and VRAM offset. If space is tight, scroll horizontally to see ratings and sources.",
    "how": "Open Curve editor → UV Try and check the selected model. Load matching values into the editor for a preview. The context menu also lets you save a profile directly to a slot and activate it.",
    "limit": "Compare the board variant and test notes. A labeled desktop reference is not a validated laptop preset. Identical model names do not guarantee stability.",
    "scenarioTitle": "Why does a shared profile look different on my card?",
    "scenario": "UV Try shares target settings. Play recalculates the curve using your GPU’s stock curve and limits. Even at the same voltage and clock, the blue section can start earlier, later or never appear.",
    "controls": [
      [
        "GPU model",
        "Play preselects the detected model. On a laptop, check the RTX series and GPU listed in the row. Review the device details and power limit."
      ],
      [
        "Compare profiles",
        "Compare voltage in mV and GPU clock in MHz. PL is the power limit and VRAM is the memory clock offset."
      ],
      [
        "Card variant and Source",
        "The card variant, notes and source help you assess an entry. Source shows available origin information so you can understand which card or experience the settings refer to."
      ],
      [
        "Search",
        "Searches card variants, notes, sources, voltage and clock values. Useful when looking for a manufacturer or a particular entry."
      ],
      [
        "Right-click → Slot 1 to 6",
        "The context menu saves the community profile in the chosen slot and activates it. Check the slot assignment before replacing it."
      ],
      [
        "Test on your GPU",
        "Use the profile in your own games and check frame rate, power consumption, temperature and stability. Other users’ experience helps with selection but does not replace testing your card."
      ],
      [
        "Rating",
        "Rate an entry from one to five stars after testing it on your GPU. Ratings can help you choose a profile. Check stability on your own card. If a high UI scale pushes Rating or Source out of view, scroll right at the bottom of the table. This also works at 300% scaling."
      ],
      [
        "Load into editor",
        "Loads matching settings as a draft. Review the preview and choose Save curve. Apply only lets you try it before saving."
      ],
      [
        "Share values",
        "Send submits the target voltage, clock, power limit, VRAM offset, GPU model, optional card details and a random community ID for review. Individual curve points stay local."
      ],
      [
        "Refresh",
        "Updates community entries and ratings so you can consider new profiles and feedback."
      ]
    ]
  },
  "autouv": {
    "purpose": "NVIDIA Auto-UV calculates a starting voltage and clock from your GPU’s stock curve.",
    "benefit": "If you want to start with a conservative profile for your card, Auto-UV provides a starting point for your tests. You do not have to create a curve manually.",
    "how": "Open Auto-UV in the curve editor and select Read GPU. Review the proposal and destination slot. Save & activate applies the settings.",
    "limit": "Auto-UV does not run a stability test. Check the result in your games or with the Voltage Step Scanner. A calculated starting point does not guarantee a stable setting.",
    "scenarioTitle": "Compare a starting point with stock",
    "scenario": "Check frame rate and power draw at stock settings first. Activate the Auto-UV proposal and repeat the same scene with the same FPS cap. Use the overlay to compare clock, voltage and power draw.",
    "controls": [
      [
        "Read GPU",
        "Reads the NVIDIA starting point and data for the suggestion. Reading does not yet change the GPU settings."
      ],
      [
        "NVIDIA starting point",
        "Shows the derived starting point from the GPU curve, including voltage and clock, so you can see what the suggestion is based on."
      ],
      [
        "Auto-UV target",
        "Shows the suggested Auto-UV target values. Review them before activating the profile."
      ],
      [
        "Save to",
        "Chooses one of the six profile slots as the destination. Check whether the slot is already occupied."
      ],
      [
        "Save & activate",
        "Saves the suggestion as a profile and activates it. Play asks before replacing an occupied slot."
      ],
      [
        "Power limit and VRAM",
        "The proposal uses a 100% power limit within your GPU’s supported range and a 0 MHz VRAM offset. This lets you check the GPU curve separately from the memory clock."
      ],
      [
        "Test afterwards",
        "Check the profile in the games you actually play. Use the Voltage Step Scanner for targeted tests of individual voltage points."
      ]
    ]
  },
  "advanced": {
    "purpose": "Advanced options control how Play applies simple UV profiles. Choose saved slots in the main window, with a shortcut, from the tray or on the command line.",
    "benefit": "Gradient Lock shapes the rise toward the target voltage. Voltage Lock keeps the lower points at their stock clocks. With either method, the offset limit affects the rest of the curve.",
    "how": "Open Settings → Advanced curve options. Compare how the points below the target are calculated and check the curve the driver reports after applying.",
    "limit": "Manually edited curves retain their own points. On RTX 30, Gradient Lock is experimental and off by default. V-droop compensation is set per profile.",
    "controls": [
      [
        "Autostart without minimizing",
        "Shows the main window when Play starts with Windows. Otherwise, Play starts in the tray. Manual launches still show the window."
      ],
      [
        "Gradient Lock",
        "Shapes the rise before the target and the flatline beyond it. Under Mode, you can turn on Curve correction for individual MHz targets."
      ],
      [
        "Voltage Lock",
        "Points below the target keep their stock clocks. Points to the right are subject to the card’s offset limits. The voltage you measure in a game can vary with load. Play automatically corrects the lock point on curves it generates."
      ],
      [
        "Hard Lock",
        "Requests the same minimum and maximum GPU clock at the preset target. Prevents normal idle downclocking and may increase consumption. Requires GPU and driver support and DCC to be off."
      ],
      [
        "V-droop comp. in the profile editor",
        "V-droop compensation moves the same clock target to a higher voltage point, up to five steps away. Step size depends on the GPU. Extra voltage may help sustain the clock under load, but power draw and temperature can rise."
      ],
      [
        "Gradient Lock on Ampere",
        "Optional experimental access to Gradient Lock for RTX 30. Without it, Ampere uses Voltage Lock. It does not change other GPU families."
      ],
      [
        "Save / Cancel",
        "Saving changes to presets can immediately reapply the active preset. Cancel closes the window without saving."
      ],
      [
        "Hotkeys and tray",
        "By default, Ctrl + left Alt + 0 restores GPU defaults. Use 1 to 6 with the same modifiers for an occupied slot. You can also switch in the tray. Previous and next profile can include all saved profiles."
      ],
      [
        "Default shortcuts / None",
        "None clears an assignment. Default shortcuts restores the original bindings. Play ignores dead keys and ongoing input method editor composition when recording shortcuts."
      ],
      [
        "Algorithm selector in the curve editor",
        "Shows the method selector in the curve editor. Displaying it alone leaves your profile curve unchanged."
      ],
      [
        "Readback comparison in the curve editor",
        "This extra comparison is off by default. Applied profiles still show the actual curve points reported by the driver."
      ]
    ]
  },
  "startup": {
    "purpose": "Apply your saved GPU profile at Windows sign-in without keeping Play open afterwards.",
    "benefit": "Choose it once and use it again after a restart. Normal Play Autostart can stay off.",
    "how": "Right-click the Play icon in the system tray and select Use as startup profile for the active saved profile. To choose another profile, right-click its slot.",
    "limit": "Choose a profile you have tested. DCC, Stabilizer, UV Pilot, the overlay, Smart Hz and software fan curves require Play to keep running.",
    "scenarioTitle": "Keep a profile on exit or apply it at sign-in?",
    "scenario": "You can quit from the tray with Balanced active today and start with Eco at your next Windows sign-in. Choose Use as startup profile on the saved Eco slot. With Balanced active, select Keep active profile on exit in the tray.",
    "controls": [
      [
        "Use as startup profile",
        "Click again to clear the check mark. If the option is disabled, check that a saved profile is active. Play waits 15 seconds after sign-in before applying it."
      ],
      [
        "15 seconds after sign-in",
        "The startup process waits 15 seconds after sign-in, applies the saved profile and exits. The full app runs separately if you launch it yourself or enable autostart."
      ],
      [
        "Shift: skip this startup",
        "Hold Shift while signing in to Windows. Play skips automatic application for this sign-in."
      ],
      [
        "Change a profile after a failed attempt",
        "Sign in with Shift held, then open Play manually and choose another tested startup profile. Shift does not reset a curve that was already applied."
      ],
      [
        "Autostart and startup profile",
        "Autostart opens the full app. A startup profile applies only the saved GPU values. The slot menu also offers Keep this profile when exiting Play. This takes effect if that profile is active when you quit from the tray."
      ],
      [
        "Voltage points at sign-in",
        "Play checks the voltage point mapping before applying the profile. If it confirms that the points have shifted, it reads the stock curve again."
      ]
    ]
  },
  "vram": {
    "purpose": "Is there room for a game or a local AI model? The experimental VRAM Task Manager shows free memory and usage by process.",
    "benefit": "In the example, the model server uses 21,000 MiB on the RTX, leaving 7.97 GiB free on that card. The 24.50 GiB next to it is available system memory.",
    "how": "Open VRAM Task Manager next to Settings. Select the NVIDIA card, click the sort arrow under VRAM and expand an app to see its child processes.",
    "limit": "Save your work before closing or restarting an app. The amount of memory you can free depends on the running processes.",
    "controls": [
      [
        "Graphics card",
        "Select the card you want to check or optimize. If you have multiple GPUs, the table lists memory usage separately for each."
      ],
      [
        "Free VRAM",
        "This is the dedicated memory available on the selected card. Compare it before and after a change."
      ],
      [
        "Available system memory",
        "This figure covers the whole PC. Adding it to free VRAM would overstate the memory available on the card."
      ],
      [
        "Processes and PID",
        "Expand an app to see its child processes. The process ID (PID) distinguishes entries with the same name. Right-click a supported app to close or restart it."
      ],
      [
        "GPU preference and iGPU use",
        "With integrated graphics enabled, you can tell Windows to prefer the iGPU for eligible apps. Play saves the preference and restarts supported apps. Some apps choose their own GPU. Select Windows default to undo the preference."
      ],
      [
        "VRAM by process",
        "Windows reports each process’s usage on each GPU. Click the arrow to put the largest users first."
      ],
      [
        "System RAM per GPU",
        "This column shows the system memory the process shares with this GPU. The app’s total system memory usage can be higher."
      ],
      [
        "Optimize VRAM",
        "Play can close selected background apps that use VRAM on this card and, if needed, check whether apps can release memory. The result shows the measured change in free VRAM and RAM."
      ],
      [
        "Arrow next to Optimize VRAM",
        "Choose background apps here. Closing an app during optimization and pausing its startup are separate choices."
      ]
    ]
  },
  "background": {
    "purpose": "Use the arrow next to Optimize VRAM to choose how Play handles each supported app during optimization and at Windows sign-in.",
    "benefit": "For example, you can let Play close a wallpaper app before gaming and still have it start as usual next time you sign in.",
    "how": "Find the app, enable the option you want and save the selection. To optimize now, return to VRAM Task Manager and click Optimize VRAM.",
    "limit": "Save open files first. A startup entry stays paused until you restore it. You can still open the app manually.",
    "controls": [
      [
        "Search and source",
        "Check the source before choosing between entries with similar names."
      ],
      [
        "Close when optimizing",
        "This allows Play to close the app during optimization if it uses VRAM on the selected card."
      ],
      [
        "Pause Windows startup",
        "A supported entry will skip the next Windows sign-in. Turn the pause off here to restore automatic startup."
      ],
      [
        "Save selection",
        "Play remembers your choices for the next optimization. Saving the selection leaves the running app open."
      ]
    ]
  },
  "power": {
    "purpose": "On supported desktop GPUs, UV Pilot can use one power limit for detected games. Each game keeps its assigned curve.",
    "benefit": "Want one game to run at 95%? Right-click it to set a game-specific limit. That takes priority over the shared value. When the game ends, the desktop profile’s limit returns.",
    "how": "In the game library, open Game override & presets. Enable Global power limit for games and select a value.",
    "limit": "A custom profile uses its saved limit unless the game has its own override. The driver reports the available range for the card. The 110% shown is an example.",
    "controls": [
      [
        "Game override",
        "Choose one profile for all recognized games. Leave the override off to keep individual assignments."
      ],
      [
        "Global power limit for games",
        "On desktop GPUs you can set a shared power limit for detected games. A limit set for the game takes priority. If the game has a custom profile, its power limit also takes precedence over the shared value. Your desktop profile stays unchanged."
      ],
      [
        "Slider and exceptions",
        "Select a value within the reported range. A per-game limit takes priority. A power limit is a ceiling, so actual consumption can be lower."
      ]
    ]
  },
  "exit": {
    "purpose": "Your GPU can keep using the curve, power limit and VRAM offset of an active saved profile when you exit Play from the system tray.",
    "benefit": "You can keep playing with Balanced today and start with Eco as usual at your next Windows sign-in.",
    "how": "Right-click the Play tray icon. Select Keep active profile on exit, then Exit. You can also mark another saved profile in its slot menu.",
    "limit": "The chosen profile must be active when you exit. Live features such as UV Pilot and DCC still need Play running in the background.",
    "controls": [
      [
        "Use as startup profile",
        "Sets the active saved profile for the next Windows sign-in. Click again to clear the selection. This leaves the separate setting for keeping a profile on exit unchanged."
      ],
      [
        "Keep on exit",
        "This option applies to the active saved profile when you exit from the tray. Minimizing the window keeps Play running."
      ]
    ]
  },
  "hotkeys": {
    "purpose": "In Settings → Hotkeys, you can turn off all global profile hotkeys and keep your saved bindings. The overlay hotkey has its own setting.",
    "benefit": "By default, Ctrl + Left Alt + 1 activates slot 1 on the primary GPU. Use 0 instead of 1 to restore GPU defaults. Both work with the main window minimized.",
    "how": "Click an assignment, press the new key combination and save the change. Play also supports profile control from the command line for scripts.",
    "limit": "For CMD control, Play must be running with profile control enabled. Run the calling program as administrator under the same Windows account in the same session.",
    "controls": [
      [
        "Previous and next profile",
        "By default, Ctrl + Left Alt + Page Up or Page Down cycles through occupied slots."
      ],
      [
        "Restore GPU defaults",
        "By default, Ctrl + Left Alt + 0 restores GPU defaults. In this example, no shortcut is assigned to this action."
      ],
      [
        "Slots 1 to 6",
        "The number identifies the slot. Check which profile is stored there before switching."
      ],
      [
        "Toggle overlay",
        "The default shortcut is Ctrl + Left Alt + O. Select None in this row and save to remove the shortcut. You can still toggle the overlay in Play."
      ],
      [
        "Include all saved profiles",
        "Include saved profiles outside the six slots when cycling. Number shortcuts still select the corresponding slots."
      ],
      [
        "Reset profile hotkeys and save",
        "When profile hotkeys are off, this button resets only the profile bindings. The switch stays off. Select Save to apply your changes."
      ],
      [
        "In-window shortcuts",
        "In the curve editor, Ctrl + S saves the draft without applying it. In the release notes, Ctrl + F opens search."
      ],
      [
        "Profile control via CMD",
        "Use NV-UV-Play.exe --status --json and --list-slots --json to read status and list slots. Use --profile 1 to activate an occupied slot 1, --restore-default to restore GPU defaults and --auto to switch to UV Pilot."
      ],
      [
        "Active input hooks",
        "The status at the top shows whether Play is using a keyboard or mouse hook. Each row shows how its shortcut works. A standard hotkey works without a hook. Changes take effect when you save."
      ],
      [
        "Enable global profile hotkeys",
        "Turn the switch off and save. Your bindings are available again when you turn it back on. To clear a single shortcut, select None in its row."
      ]
    ]
  },
  "vix": {
    "purpose": "In the experimental Vix section, supported cards let you adjust negative and positive GPU offset limits separately. The GPU offset floor override is off by default.",
    "benefit": "At a point with a stock clock of 2992 MHz and a floor of −1000 MHz, the lowest target is 1992 MHz. A lower floor may extend the flat part of the curve if the driver accepts it.",
    "how": "Open Settings → Experimental features → Vix setup / recovery. The available BIOS options appear under Advanced GPU Tuning. Compare the driver and ROM offset limits. After restarting Windows, check the reported limit and the curve in the editor.",
    "limit": "The limit applies to the GPU. It does not create a curve or guarantee a fixed clock. The values shown are examples only.",
    "controls": [
      [
        "GPU offset floor",
        "The left field limits how far a point can go below its stock clock. Without an override, the curve editor uses the limit reported by the driver."
      ],
      [
        "GPU offset ceiling",
        "The right field controls how far a point can go above its stock clock. It does not extend the negative range."
      ],
      [
        "Driver and ROM",
        "These values can differ. The editor uses the range currently permitted by the driver. Play accepts either a comma or a period as the decimal separator."
      ],
      [
        "Clock behaviour and idle",
        "Depending on the card’s BIOS, advanced options can include additional controls. Use the original value to return to the BIOS setting. Actual behaviour depends on the GPU and driver."
      ],
      [
        "Reset fan settings",
        "Depending on the BIOS, you can set a target speed or fan power. You can restore just the fan settings while retaining power and offset limits."
      ],
      [
        "Fan stop and restart",
        "The example shows 45 °C for stopping and 50 °C for restarting. Check measured RPM to see whether the fans actually stop. The thresholds you can edit depend on the BIOS."
      ],
      [
        "RPM limits",
        "This example shows the stored RPM range for fan 1. Lowering the minimum may have no effect on measured speed."
      ],
      [
        "BIOS fan curve",
        "Each of the three points pairs a temperature with a fan speed. Choose GPU automatic cooling to use BIOS control. Confirmed BIOS changes take effect after restarting Windows."
      ]
    ],
    "views": {
      "vixfan": {
        "purpose": "Open Fan curve → BIOS curve to see which fan controls your card supports through Vix.",
        "benefit": "The GPU can use its BIOS curve even when Play is closed. This example shows three temperature points for fan 1 and separate stop and restart thresholds.",
        "how": "Check the original values and units first. In this example the target at 82 °C is 1600 RPM. Some cards use percentages. Select GPU automatic cooling to use the BIOS curve.",
        "limit": "Confirmed BIOS changes require a Windows restart. Check temperatures and actual fan speeds afterwards. The values shown are examples."
      },
      "resetfans": {
        "purpose": "Restore BIOS defaults lets you restore just the original fan settings.",
        "benefit": "Selecting Fan settings alone keeps your power and offset limits in place.",
        "how": "Review the listed changes. Only the first switch is on in this example. Select Continue to review the selection before confirming.",
        "limit": "All VBIOS settings & restart also removes the other VBIOS overrides made through Play."
      },
      "clock": {
        "purpose": "Your card’s BIOS determines which controls appear under Clock behaviour & idle power.",
        "benefit": "Compare the original BIOS value with the stored value. This example shows a utilization target of 44% compared with the original 40%.",
        "how": "Select only the fields you want to change. Use original copies the BIOS value into your draft. Greyed-out fields are read-only.",
        "limit": "Confirmed changes affect the entire GPU after a Windows restart. Clock behaviour also depends on the driver."
      }
    }
  },
  "experimental": {
    "purpose": "Open Settings → Experimental features to find Advanced GPU Tuning, Vix setup and Enhanced Stabilizer.",
    "benefit": "You decide whether to edit additional profile values and whether Stabilizer can adjust them after a detected driver crash. Each feature has its own switch.",
    "how": "Read the notes on risks and how profile values are applied. To use Advanced GPU Tuning, acknowledge the risks and click Enable Advanced GPU Tuning. Both features are off in this example.",
    "limit": "Unsuitable values can cause crashes, data loss or hardware damage. Turning off runtime tuning leaves persistent VBIOS overrides in place. They have their own restore option.",
    "controls": [
      [
        "Advanced GPU Tuning",
        "Unlocks additional clock and voltage settings in profiles and in the curve editor. The available fields depend on your GPU."
      ],
      [
        "Risks and how profile values are applied",
        "Expand this section before you decide. Acknowledging the risks alone leaves tuning disabled."
      ],
      [
        "Vix setup and recovery",
        "Install or update the Vix tools here. You can then find supported BIOS options under Advanced GPU Tuning."
      ],
      [
        "Enhanced Stabilizer",
        "Automatic adjustments require both Advanced GPU Tuning and Stabilizer to be enabled. Set rules for each profile in Stabilizer Settings → Show Advanced GPU Tuning."
      ],
      [
        "How automatic corrections work",
        "Choose the order, steps and stop values. After a detected driver crash, Stabilizer can run the first unfinished rule alongside the usual correction."
      ]
    ]
  }
};

// Rectangles in percent of the matching unmodified screenshot.
window.PLAY_SCREENS_EN = {
  main: {"file": "play-main-en-v2.1.16.1.png", "width": 566, "height": 1001, "shape": "main", "alt": "Play 2.1.16.1 with the MFG profile active and VRAM Task Manager next to Settings", "caption": "Play 2.1.16.1 · MFG with simulated GPU data.",
    "spots": [
      ["profiles", 1, [10.777, 23.776, 12.898, 5.095], "Eco"],
      ["profiles", 5, [25.088, 23.776, 12.898, 5.095], "MFG"],
      ["profiles", 2, [39.399, 23.776, 12.898, 5.095], "Balanced"],
      ["profiles", 3, [53.71, 23.776, 12.898, 5.095], "Performance"],
      ["profiles", 4, [68.021, 23.776, 12.898, 5.095], "Max"],
      ["profiles", 6, [82.332, 23.776, 12.898, 5.095], "Empty slot"],
      ["profiles", 7, [75.972, 30.37, 19.258, 4.396], "Default"],
      ["fan", null, [10.777, 35.964, 41.166, 4.396], "Fan curve"],
      ["curve", null, [54.064, 35.964, 41.166, 4.396], "Curve editor"],
      ["pilot", null, [10.777, 43.856, 84.452, 5.095], "UV Pilot"],
      ["library", null, [66.608, 48.951, 28.622, 4.396], "Game Library"],
      ["dcc", null, [10.777, 56.344, 84.452, 5.694], "DCC"],
      ["stabilizer", null, [10.777, 62.038, 84.452, 5.095], "Stabilizer"],
      ["hz", null, [10.777, 67.133, 84.452, 5.095], "Smart Hz"],
      ["overlay", null, [10.777, 72.228, 84.452, 5.095], "Overlay"],
      ["settings", null, [11.661, 85.115, 19.081, 3.796], "Settings"],
      ["vram", null, [32.155, 85.115, 28.092, 3.796], "VRAM Task Manager"],
      ["updates", null, [61.484, 85.115, 14.488, 3.796], "Updates"],
      ["diagnostics", null, [77.208, 85.115, 18.021, 3.796], "Diagnostics"],
      ["settings", 1, [10.777, 79.52, 84.452, 5.095], "Autostart"],
      ["settings", 2, [23.852, 95.504, 19.788, 3.297], "UI scaling"]
    ]},
  vix: {"file": "play-vix-en-v2.1.16.1.png", "width": 1004, "height": 204, "shape": "wide", "alt": "Vix with GPU offset floor on the left and ceiling on the right", "caption": "Play 2.1.16.1 · Simulated values. Both overrides are off.",
    "spots": [
      ["vix", 0, [0.996, 5.882, 47.211, 66.176], "GPU offset floor"],
      ["vix", 1, [50.299, 5.882, 48.506, 66.176], "GPU offset ceiling"],
      ["vix", 2, [0.996, 73.039, 98.008, 24.51], "Driver and ROM"]
    ]},
  curve1980: {"file": "play-curve-1980-en-v2.1.16.1.png", "width": 1954, "height": 806, "shape": "plot", "alt": "RTX 5090 · 875 mV · 1980 MHz", "caption": "The −1000 MHz floor takes effect at 1110 mV. At 1240 mV the result is 2195 MHz. Under load the GPU may run above the target clock.",
    "spots": [
      ["curve", 21, [14.33, 39.95, 4.811, 16.005], "Start rise at…"],
      ["curve", 30, [19.345, 33.871, 4.299, 10.422], "875 mV · 1980 MHz"],
      ["curve", 18, [23.746, 35.484, 43.398, 7.196], "Flatline"],
      ["curve", 30, [67.298, 31.266, 29.324, 12.779], "Blue section"],
      ["curve", 19, [0.563, 84.491, 98.516, 14.888], "Offset range and blue points"]
    ]},
  curve2265: {"file": "play-curve-2265-en-v2.1.16.1.png", "width": 1954, "height": 806, "shape": "plot", "alt": "RTX 5090 · 875 mV · 2265 MHz", "caption": "At 2265 MHz the last point needs only −930 MHz. The preview stays flat to the end.",
    "spots": [
      ["curve", 21, [14.33, 34.119, 4.811, 21.836], "Start rise at…"],
      ["curve", 31, [19.345, 28.04, 4.299, 10.422], "875 mV · 2265 MHz"],
      ["curve", 18, [23.746, 29.653, 43.398, 7.196], "Flatline"],
      ["curve", 31, [67.298, 25.434, 29.324, 12.779], "End of the flatline"],
      ["curve", 24, [0.563, 84.491, 98.516, 14.888], "Automatic (preset)"]
    ]},
  stabilizer: {"file": "play-stabilizer-en-v2.1.16.1.png", "width": 780, "height": 1230, "shape": "portrait", "alt": "Stabilizer with strategy, limits and VRAM step", "caption": "Example with combined correction. The values shown are illustrative.",
    "spots": [
      ["stabilizer", 0, [3.59, 15.528, 92.564, 9.593], "Correction strategy"],
      ["stabilizer", 1, [3.59, 26.504, 92.564, 5.528], "Frequency step"],
      ["stabilizer", 2, [3.59, 32.683, 92.564, 5.935], "Voltage step"],
      ["stabilizer", 6, [3.59, 39.35, 92.564, 6.179], "Frequency floor"],
      ["stabilizer", 7, [3.59, 46.341, 92.564, 6.341], "Voltage ceiling"],
      ["stabilizer", 10, [3.59, 53.415, 92.564, 15.528], "Also reduce VRAM offset"],
      ["stabilizer", 4, [3.59, 75.203, 92.564, 12.195], "Saved adjustments"],
      ["stabilizer", 5, [60.0, 93.821, 36.154, 4.228], "Save / Cancel"],
      ["experimental", 3, [3.59, 69.756, 92.564, 4.715], "Show Advanced GPU Tuning"]
    ]},
  settings: {"file": "play-settings-en-v2.1.16.1.png", "width": 705, "height": 1140, "shape": "portrait", "alt": "Settings including Hotkeys and VRAM Task Manager", "caption": "Play 2.1.16.1 · Choose the language under General.",
    "spots": [
      ["settings", 10, [1.986, 5.965, 93.901, 5.263], "General"],
      ["hotkeys", null, [1.986, 11.754, 93.901, 5.263], "Hotkeys"],
      ["overlay", null, [1.986, 17.544, 93.901, 5.263], "Telemetry & Overlay"],
      ["dcc", null, [1.986, 23.333, 93.901, 5.263], "DCC"],
      ["vram", null, [1.986, 29.123, 93.901, 5.263], "VRAM Task Manager"],
      ["stabilizer", null, [1.986, 34.912, 93.901, 5.263], "Stabilizer"],
      ["hz", null, [1.986, 40.702, 93.901, 5.263], "Smart Hz"],
      ["advanced", null, [1.986, 46.491, 93.901, 5.263], "Advanced curve options"],
      ["experimental", null, [1.986, 52.281, 93.901, 5.263], "Experimental features"],
      ["updates", null, [1.986, 60.351, 93.901, 5.263], "Updates"],
      ["settings", 6, [1.986, 66.14, 93.901, 5.263], "Patch notes"],
      ["settings", 12, [1.986, 71.93, 93.901, 5.263], "Open data folder"],
      ["diagnostics", null, [1.986, 77.719, 93.901, 5.263], "Help"],
      ["diagnostics", 1, [1.986, 83.509, 93.901, 5.263], "Report a problem"],
      ["settings", 9, [1.986, 89.298, 93.901, 4.123], "About"]
    ]},
  general: {"file": "play-general-en-v2.1.16.1.png", "width": 1200, "height": 1326, "shape": "wide", "alt": "General with language, temperature unit and hotkeys", "caption": "Finish active tasks before switching languages. Play restarts automatically.",
    "spots": [
      ["settings", 10, [2.667, 4.676, 92.167, 8.748], "Language"],
      ["settings", 11, [2.667, 15.385, 92.167, 8.748], "Temperature unit"],
      ["advanced", 0, [2.667, 26.094, 92.167, 8.974], "Autostart without minimizing"],
      ["hotkeys", null, [2.667, 38.839, 92.167, 52.64], "Hotkeys"]
    ]},
  dcc: {"file": "play-dcc-en-v2.1.16.1.png", "width": 1695, "height": 1368, "shape": "dcc", "alt": "DCC with NVIDIA Max Frame Rate and VSync", "caption": "Play 2.1.16.1 · Simulated driver values. No DCC recovery needed.",
    "spots": [
      ["dcc", 0, [3.245, 12.792, 92.094, 6.067], "DCC algorithm (automatic)"],
      ["dcc", 1, [3.245, 19.956, 92.094, 7.675], "NVIDIA Power Efficiency Mode (experimental)"],
      ["dcc", 2, [5.192, 28.509, 90.147, 10.088], "Set efficiency target manually"],
      ["dcc", 8, [3.245, 45.249, 92.094, 15.351], "NVIDIA Max Frame Rate"],
      ["dcc", 9, [3.245, 61.696, 92.094, 6.506], "Global NVIDIA VSync"],
      ["dcc", 10, [3.245, 77.12, 92.094, 4.386], "Enable performance logging"],
      ["dcc", 11, [3.245, 87.5, 11.209, 3.363], "History → Learned profiles"],
      ["dcc", 13, [15.162, 87.5, 11.15, 3.363], "History → Blocked profiles"],
      ["dcc", 16, [72.802, 94.079, 9.027, 3.801], "Recover DCC"],
      ["dcc", 6, [90.678, 94.079, 7.434, 3.801], "Apply changes"]
    ]},
  dccrecover: {"file": "play-dcc-recovery-en-v2.1.16.1.png", "width": 1695, "height": 1269, "shape": "dcc", "alt": "DCC with a recovery message", "caption": "Simulated recovery case. Check the message at the top of the window.",
    "spots": [
      ["dcc", 16, [1.888, 9.377, 94.808, 11.426], "Recover DCC"],
      ["dcc", 0, [3.245, 26.399, 92.094, 6.541], "DCC algorithm (automatic)"],
      ["dcc", 1, [3.245, 34.121, 92.094, 8.274], "NVIDIA Power Efficiency Mode (experimental)"],
      ["dcc", 2, [5.192, 43.341, 90.147, 10.875], "Set efficiency target manually"],
      ["dcc", 8, [3.245, 61.387, 92.094, 16.548], "NVIDIA Max Frame Rate"],
      ["dcc", 9, [3.245, 79.117, 92.094, 7.013], "Global NVIDIA VSync"],
      ["dcc", 16, [72.802, 93.617, 9.027, 4.098], "Recover DCC"],
      ["dcc", 6, [90.678, 93.617, 7.434, 4.098], "Apply changes"]
    ]},
  advanced: {"file": "play-advanced-en-v2.1.16.1.png", "width": 1050, "height": 1290, "shape": "wide", "alt": "Advanced curve options with Gradient Lock and readback comparison", "caption": "Play 2.1.16.1 · The yellow comparison line is optional.",
    "spots": [
      ["advanced", 1, [3.048, 12.016, 92.476, 8.837], "Gradient Lock"],
      ["advanced", 2, [3.048, 22.093, 92.476, 5.349], "Voltage Lock"],
      ["advanced", 3, [3.048, 28.605, 92.476, 7.054], "Hard Lock"],
      ["advanced", 9, [3.048, 37.287, 92.476, 4.651], "Algorithm selector in the curve editor"],
      ["advanced", 5, [3.048, 47.054, 92.476, 4.651], "Gradient Lock on Ampere"],
      ["advanced", 10, [3.048, 66.899, 92.476, 4.651], "Readback comparison in the curve editor"],
      ["advanced", 6, [70.476, 94.109, 26.571, 4.109], "Save / Cancel"],
      ["curve", 6, [5.048, 76.357, 16.476, 3.798], "Curve readback and comparison"]
    ]},
  vram: {"file": "play-taskmanager-en-v2.1.16.1.png", "width": 1338, "height": 780, "shape": "wide", "alt": "RTX 5090 with 21,000 MiB of VRAM used by the AI model server and 7.97 GiB free", "caption": "Simulated example. llama-server.exe uses the most VRAM. Play excludes this model server from the list of apps you can close under Background apps.",
    "spots": [
      ["vram", 0, [2.167, 10.897, 24.664, 2.821], "Graphics card"],
      ["vram", 1, [28.401, 10.256, 22.945, 4.103], "Free VRAM"],
      ["vram", 2, [52.915, 10.256, 29.522, 4.103], "Available system memory"],
      ["vram", 3, [2.317, 16.667, 19.208, 43.205], "Processes and PID"],
      ["vram", 4, [21.599, 16.667, 15.321, 43.205], "GPU preference and iGPU use"],
      ["vram", 3, [36.996, 16.667, 6.353, 43.205], "PID"],
      ["vram", 5, [43.423, 16.667, 15.396, 43.205], "VRAM by process"],
      ["vram", 6, [58.894, 16.667, 38.789, 43.205], "System RAM per GPU"],
      ["vram", 4, [70.478, 90.385, 10.463, 6.667], "iGPU usage"],
      ["vram", 7, [81.764, 90.769, 12.855, 5.769], "Optimize VRAM"],
      ["vram", 8, [94.768, 90.769, 2.84, 5.769], "Arrow next to Optimize VRAM"]
    ]},
  background: {"file": "play-background-en-v2.1.16.1.png", "width": 1110, "height": 863, "shape": "wide", "alt": "Only WallpaperApp is selected for closing. It will still start with Windows.", "caption": "With these settings, Play may close only WallpaperApp when optimizing VRAM. It starts again the next time you sign in to Windows.",
    "spots": [
      ["background", 0, [3.423, 17.845, 43.333, 4.519], "Search"],
      ["background", 0, [3.243, 24.218, 44.505, 47.393], "Search and source"],
      ["background", 1, [48.559, 24.218, 22.162, 47.393], "Close when optimizing"],
      ["background", 2, [71.351, 24.218, 24.505, 47.393], "Pause Windows startup"],
      ["background", 3, [67.658, 90.151, 16.486, 6.141], "Save selection"]
    ]},
  hotkeys: {"file":"play-hotkeys-en-v2.1.17.1.png","width":1950,"height":2088,"shape":"wide","alt":"Profile hotkeys off, overlay shortcut set to None and no global input hooks active","caption":"Example with custom bindings. Ctrl + Shift + F7 is still assigned to slot 1 but is inactive.",
    "spots": [
      ["hotkeys",8,[3.282,7.759,90.359,4.981],"Active input hooks"],
      ["hotkeys",9,[3.333,14.272,90.308,7.854],"Enable global profile hotkeys"],
      ["hotkeys",0,[3.282,23.515,90.359,9.77],"Previous and next profile"],
      ["hotkeys",1,[3.282,33.716,90.359,4.837],"Restore GPU defaults"],
      ["hotkeys",2,[3.282,38.889,90.359,31.322],"Slots 1 to 6"],
      ["hotkeys",3,[3.282,70.833,90.359,5.029],"Toggle overlay"],
      ["hotkeys",4,[4.41,78.065,43.385,4.167],"Include all saved profiles"],
      ["hotkeys",5,[3.487,84.579,21.641,4.454],"Reset profile hotkeys and save"],
      ["hotkeys",5,[84,93.008,12.718,4.55],"Save"]
    ]},
  pilot: {"file": "play-pilot-en-v2.1.16.1.png", "width": 930, "height": 1140, "shape": "portrait", "alt": "UV Pilot with MFG for games and Eco for the desktop", "caption": "Play 2.1.16.1 · In this example UV Pilot uses MFG for games and returns to Eco afterwards. Protected games keep their assignments.",
    "spots": [
      ["power", 0, [2.796, 4.912, 77.419, 12.807], "Game override"],
      ["profiles", 8, [81.505, 11.93, 13.548, 4.298], "Profiles…"],
      ["power", 1, [2.796, 19.123, 94.409, 7.105], "Global power limit for games"],
      ["power", 2, [2.796, 26.404, 94.409, 6.579], "Slider and exceptions"],
      ["pilot", 2, [2.796, 34.298, 94.409, 12.456], "Desktop profile"],
      ["profiles", 1, [2.796, 48.07, 94.409, 7.281], "Eco"],
      ["profiles", 5, [2.796, 56.404, 94.409, 7.281], "MFG · Multi Frame Generation"],
      ["profiles", 2, [2.796, 64.737, 94.409, 7.281], "Balanced"],
      ["profiles", 3, [2.796, 73.07, 94.409, 7.281], "Performance"],
      ["profiles", 4, [2.796, 81.404, 94.409, 7.281], "Max"]
    ]},
  power: {"file": "play-power-en-v2.1.16.1.png", "width": 930, "height": 1140, "shape": "portrait", "alt": "Global game power limit of 90% with no profile override", "caption": "Play 2.1.16.1 · In this example game assignments stay in place. The shared power limit is 90%. Game-specific limits take priority.",
    "spots": [
      ["power", 0, [2.796, 4.912, 77.419, 12.807], "Game override"],
      ["profiles", 8, [81.505, 11.93, 13.548, 4.298], "Profiles…"],
      ["power", 1, [2.796, 19.123, 94.409, 7.105], "Global power limit for games"],
      ["power", 2, [2.796, 26.404, 94.409, 6.579], "Slider and exceptions"],
      ["pilot", 2, [2.796, 34.298, 94.409, 12.456], "Desktop profile"],
      ["profiles", 1, [2.796, 48.07, 94.409, 7.281], "Eco"],
      ["profiles", 5, [2.796, 56.404, 94.409, 7.281], "MFG · Multi Frame Generation"],
      ["profiles", 2, [2.796, 64.737, 94.409, 7.281], "Balanced"],
      ["profiles", 3, [2.796, 73.07, 94.409, 7.281], "Performance"],
      ["profiles", 4, [2.796, 81.404, 94.409, 7.281], "Max"]
    ]},
  fan: {"file": "play-fan-en-v2.1.16.1.png", "width": 1650, "height": 1140, "shape": "wide", "alt": "Fan control with a curve, fixed speed and GPU automatic control", "caption": "Play 2.1.16.1 · Each fan shows a different draft. The top of each card shows how the GPU is currently controlling the fan. All readings are simulated.",
    "spots": [
      ["fan", 6, [1.576, 12.895, 17.212, 3.947], "Select a profile"],
      ["fan", 7, [19.515, 12.632, 4.97, 4.386], "Save"],
      ["fan", 8, [25.212, 12.632, 9.758, 4.386], "Save as new…"],
      ["fan", 9, [35.697, 12.632, 11.212, 4.386], "Profile actions"],
      ["fan", 10, [47.636, 12.632, 12.97, 4.386], "Activate at Play start"],
      ["fan", 17, [29.939, 18.07, 12.667, 3.947], "Sync curves"],
      ["fan", 11, [1.576, 18.07, 11.576, 3.947], "Hysteresis"],
      ["fan", 12, [14.364, 18.07, 15.394, 3.947], "Minimum hold"],
      ["fan", 16, [2.727, 23.772, 29.455, 10.965], "Fan 1"],
      ["fan", 0, [2.727, 35.088, 9.455, 3.947], "Fan 1 · Auto"],
      ["fan", 1, [12.545, 35.088, 9.455, 3.947], "Fan 1 · Fixed"],
      ["fan", 2, [22.364, 35.088, 9.818, 3.947], "Fan 1 · Curve"],
      ["fan", 13, [2.727, 40.351, 29.455, 26.93], "Curve points"],
      ["fan", 16, [35.273, 23.772, 29.455, 10.965], "Fan 2"],
      ["fan", 0, [35.273, 35.088, 9.455, 3.947], "Fan 2 · Auto"],
      ["fan", 1, [45.091, 35.088, 9.455, 3.947], "Fan 2 · Fixed"],
      ["fan", 2, [54.909, 35.088, 9.818, 3.947], "Fan 2 · Curve"],
      ["fan", 1, [35.273, 40.351, 29.455, 26.93], "Fixed speed"],
      ["fan", 16, [67.818, 23.772, 29.455, 10.965], "Fan 3"],
      ["fan", 0, [67.818, 35.088, 9.455, 3.947], "Fan 3 · Auto"],
      ["fan", 1, [77.636, 35.088, 9.455, 3.947], "Fan 3 · Fixed"],
      ["fan", 2, [87.455, 35.088, 9.818, 3.947], "Fan 3 · Curve"],
      ["fan", 0, [67.818, 40.351, 29.455, 26.93], "GPU automatic"],
      ["fan", 13, [2.727, 72.982, 4.909, 3.947], "Temperature"],
      ["fan", 13, [9.697, 72.982, 4.0, 3.947], "Fan target"],
      ["fan", 13, [15.636, 72.982, 2.364, 3.947], "Add point"],
      ["fan", 13, [18.364, 72.982, 2.364, 3.947], "Remove point"],
      ["fan", 13, [28.121, 72.982, 4.061, 3.947], "Undo"],
      ["fan", 4, [2.727, 77.632, 29.455, 3.158], "Allow Zero Fan"],
      ["fan", 1, [58.788, 70.263, 4.0, 3.947], "Fixed speed"],
      ["fan", 1, [35.273, 75.175, 29.455, 2.632], "Fixed speed"],
      ["fan", 5, [1.576, 93.421, 9.455, 4.298], "Apply & save"],
      ["fan", 14, [11.758, 93.421, 12.485, 4.298], "GPU automatic · all"],
      ["fan", 15, [24.97, 93.421, 9.212, 4.298], "Discard edits"],
      ["fan", 18, [34.909, 93.421, 9.03, 4.298], "Reset curves"]
    ]},
  profiles: {"file": "play-profiles-en-v2.1.16.1.png", "width": 900, "height": 1263, "shape": "portrait", "alt": "Custom profile with voltage, target frequency and advanced GPU tuning", "caption": "Play 2.1.16.1 · Only the XBAR clock is enabled under Advanced GPU Tuning in this example. The simulated values are not recommendations.",
    "spots": [
      ["profiles", 9, [21.889, 7.047, 74.556, 4.117], "Profile name"],
      ["profiles", 13, [3.556, 12.114, 92.889, 2.85], "Voltage"],
      ["profiles", 13, [3.556, 15.439, 92.889, 2.85], "Target frequency"],
      ["profiles", 15, [3.556, 18.765, 92.889, 2.85], "V-droop comp."],
      ["profiles", 13, [3.556, 22.09, 92.889, 2.85], "Power Limit"],
      ["profiles", 13, [3.556, 25.416, 92.889, 2.85], "VRAM Offset"],
      ["expert", 17, [3.556, 30.166, 82.889, 2.85], "Advanced GPU Tuning"],
      ["expert", 14, [87.111, 30.166, 9.333, 2.85], "Clear all"],
      ["expert", 8, [3.556, 33.729, 92.889, 3.088], "XBAR · Clock offset"],
      ["expert", 9, [3.556, 37.292, 92.889, 3.088], "XBAR · Voltage demand"],
      ["expert", 18, [3.556, 40.855, 92.889, 3.088], "Core / XBAR ratio"],
      ["expert", 8, [3.556, 44.418, 92.889, 3.088], "SYS · Clock offset"],
      ["expert", 9, [3.556, 47.981, 92.889, 3.088], "SYS · Voltage demand"],
      ["expert", 8, [3.556, 51.544, 92.889, 3.088], "Video · Clock offset"],
      ["expert", 10, [3.556, 57.799, 92.889, 3.088], "NVVDD · Minimum offset"],
      ["expert", 11, [3.556, 61.362, 92.889, 3.088], "NVVDD · Reliability offset"],
      ["expert", 12, [3.556, 64.925, 92.889, 3.088], "NVVDD · Operating offset"],
      ["expert", 10, [3.556, 68.488, 92.889, 3.088], "MSVDD · Minimum offset"],
      ["expert", 11, [3.556, 72.051, 92.889, 3.088], "MSVDD · Reliability offset"],
      ["expert", 12, [3.556, 75.614, 92.889, 3.088], "MSVDD · Operating offset"],
      ["expert", 13, [3.556, 79.177, 92.889, 3.088], "Voltage Boost"],
      ["profiles", 10, [82.444, 94.062, 14.0, 3.88], "Save"]
    ]},
  expert: {"file": "play-expert-en-v2.1.16.1.png", "width": 1965, "height": 1365, "shape": "wide", "alt": "Clock and voltage tuning in the curve editor’s advanced options", "caption": "Play 2.1.16.1 · The green readings show simulated activity. The fields contain the profile’s tuning values. These values are not recommendations.",
    "spots": [
      ["community", null, [1.323, 5.861, 6.718, 3.516], "UV Try"],
      ["autouv", null, [8.651, 5.861, 6.616, 3.516], "Auto-UV"],
      ["scanner", null, [15.878, 5.861, 6.31, 3.516], "Scanner"],
      ["vix", null, [1.323, 15.165, 6.107, 3.37], "Vix setup…"],
      ["profiles", 9, [15.115, 10.696, 6.31, 3.37], "Rename"],
      ["expert", 17, [7.888, 15.165, 9.008, 3.37], "Advanced options"],
      ["expert", 6, [2.494, 24.762, 13.995, 2.125], "Profile"],
      ["expert", 15, [3.511, 29.231, 28.804, 2.637], "Live readings"],
      ["expert", 15, [35.115, 29.231, 28.804, 2.637], "Live readings"],
      ["expert", 15, [66.718, 29.231, 28.804, 2.637], "Live readings"],
      ["expert", 15, [3.511, 64.176, 28.804, 2.637], "Live readings"],
      ["expert", 15, [35.115, 64.176, 28.804, 2.637], "Live readings"],
      ["expert", 1, [66.718, 64.176, 28.804, 2.637], "GPU Boost"],
      ["expert", 8, [3.511, 33.114, 28.804, 2.857], "XBAR · Clock offset"],
      ["expert", 9, [3.511, 38.462, 28.804, 2.857], "XBAR · Voltage demand"],
      ["expert", 18, [3.511, 43.81, 28.804, 2.857], "Core / XBAR ratio"],
      ["expert", 8, [3.511, 68.059, 28.804, 2.857], "SYS · Clock offset"],
      ["expert", 9, [3.511, 73.407, 28.804, 2.857], "SYS · Voltage demand"],
      ["expert", 8, [35.115, 68.059, 28.804, 2.857], "Video · Clock offset"],
      ["expert", 10, [35.115, 37.216, 28.804, 2.857], "NVVDD · Minimum offset"],
      ["expert", 11, [35.115, 44.176, 28.804, 2.857], "NVVDD · Reliability offset"],
      ["expert", 12, [35.115, 51.136, 28.804, 2.857], "NVVDD · Operating offset"],
      ["expert", 10, [66.718, 37.216, 28.804, 2.857], "MSVDD · Minimum offset"],
      ["expert", 11, [66.718, 44.176, 28.804, 2.857], "MSVDD · Reliability offset"],
      ["expert", 12, [66.718, 51.136, 28.804, 2.857], "MSVDD · Operating offset"],
      ["expert", 13, [66.718, 68.059, 28.804, 2.857], "Voltage Boost"],
      ["expert", 2, [2.494, 89.451, 10.229, 3.15], "Apply & save profile"],
      ["expert", 5, [13.181, 89.451, 6.616, 3.15], "Save profile"],
      ["expert", 14, [20.254, 89.451, 10.178, 3.15], "Remove from profile"],
      ["expert", 7, [30.891, 89.451, 4.885, 3.15], "More…"]
    ]},
  curve: {"file": "play-curve-editor-en-v2.1.16.1.png", "width": 1965, "height": 1320, "shape": "wide", "alt": "Curve editor with the Quiet profile active and a preview at 950 mV and 2805 MHz", "caption": "The dashed preview shows the automatic rise and flatline. The profile in slot 6 stays active until you apply the change.",
    "spots": [
      ["curve", 0, [6.768, 6.364, 33.842, 5.0], "Profile slots"],
      ["curve", 27, [41.069, 6.364, 5.7, 5.0], "Default"],
      ["community", null, [49.466, 7.045, 6.718, 3.636], "UV Try"],
      ["autouv", null, [56.794, 7.045, 6.616, 3.636], "Auto-UV"],
      ["scanner", null, [64.02, 7.045, 6.31, 3.636], "Scanner"],
      ["profiles", 9, [12.824, 13.106, 5.649, 3.485], "Rename"],
      ["curve", 11, [18.931, 13.106, 5.496, 3.485], "Clear slot / Restore preset"],
      ["profiles", 8, [1.323, 17.727, 6.26, 3.712], "Manage profiles"],
      ["curve", 12, [8.041, 17.727, 9.059, 3.712], "Assign to games"],
      ["curve", 13, [17.557, 17.727, 8.092, 3.712], "Enable UV Pilot"],
      ["curve", 25, [38.931, 26.667, 2.494, 1.591], "Draft"],
      ["curve", 1, [1.73, 29.167, 76.845, 54.773], "Edit a point"],
      ["curve", 14, [80.967, 36.136, 16.387, 8.106], "Voltage"],
      ["curve", 15, [80.967, 45.152, 16.387, 8.333], "Target frequency and offset (MHz)"],
      ["curve", 19, [80.967, 53.939, 16.387, 1.667], "Offset range and blue points"],
      ["curve", 20, [80.967, 56.742, 6.361, 3.939], "Mode and free point editing"],
      ["curve", 2, [87.786, 56.742, 9.618, 3.939], "Save curve"],
      ["curve", 16, [80.967, 63.106, 16.387, 5.758], "Power limit (%)"],
      ["curve", 17, [80.967, 70.0, 16.387, 5.758], "VRAM (MHz)"],
      ["curve", 7, [1.323, 88.636, 6.361, 3.485], "Stock curve"],
      ["curve", 8, [8.142, 88.636, 8.244, 3.485], "Undo / Redo"],
      ["curve", 26, [16.845, 88.636, 6.921, 3.485], "Discard draft"]
    ]},
  mode: {"file": "play-correction-en-v2.1.17.png", "width": 374, "height": 324, "shape": "compact", "alt": "Mode with Flatline + preset and Curve correction enabled", "caption": "Curve correction is on here. Start rise at… appears only in Flatline + gradient.",
    "spots": [
      ["curve", 35, [2.139, 2.469, 95.722, 23.765], "Flatline + preset"],
      ["curve", 23, [2.139, 26.852, 95.722, 23.148], "Selected point"],
      ["curve", 29, [2.139, 50.926, 95.722, 19.136], "Free point editing"],
      ["curve", 34, [2.139, 73.457, 95.722, 24.074], "Curve correction"]
    ]},
  save: {"file": "play-slot-en-v2.1.16.1.png", "width": 765, "height": 503, "shape": "compact", "alt": "Apply temporarily, save as a new profile or update Quiet", "caption": "Apply only keeps the profile in slot 6 unchanged. Use Ctrl+S in the editor to save without applying.",
    "spots": [
      ["curve", 32, [4.967, 28.032, 88.627, 10.338], "Apply only"],
      ["curve", 4, [4.967, 40.755, 88.627, 10.338], "Save as new profile"],
      ["curve", 33, [4.967, 53.479, 88.627, 10.338], "Update Quiet"]
    ]},
  newprofile: {"file": "play-curve-profile-en-v2.1.16.1.png", "width": 795, "height": 573, "shape": "compact", "alt": "New profile with a name and optional slot", "caption": "In this example, the copy goes into slot 2. The MFG preset remains available and the original stays in slot 6.",
    "spots": [
      ["curve", 4, [4.78, 23.909, 90.566, 8.901], "Profile name"],
      ["profiles", 0, [4.78, 42.408, 90.566, 3.839], "Profile slot"],
      ["curve", 2, [4.78, 85.515, 24.151, 9.075], "Apply and save"]
    ]},
  community: {"file": "play-uv-try-rtx50-en-v2.1.16.1.png", "width": 1815, "height": 1322, "shape": "wide", "alt": "UV Try with 20 RTX 50 laptop entries and an RTX 5060 Laptop GPU selected", "caption": "Example from the bundled database. Compare the GPU, laptop model and power mode. Entries marked as desktop references have not been tested on the laptop.",
    "spots": [
      ["community", 0, [3.802, 11.12, 14.05, 3.707], "GPU model"],
      ["community", 3, [18.678, 11.12, 74.215, 3.707], "Search"],
      ["community", 9, [93.719, 11.12, 5.234, 3.707], "Refresh"],
      ["community", 1, [1.157, 15.809, 37.521, 72.39], "Compare profiles"],
      ["community", 2, [38.678, 15.809, 38.182, 72.39], "Laptop model"],
      ["community", 6, [76.86, 15.809, 12.893, 72.39], "Rating"],
      ["community", 2, [89.752, 15.809, 9.091, 72.39], "Source"],
      ["community", 8, [1.102, 95.159, 8.154, 3.328], "Share values"],
      ["community", 7, [84.904, 95.159, 8.981, 3.328], "Load into editor"]
    ]},
  overlay: {"file": "play-overlay-display-en-v2.1.16.1.png", "width": 1740, "height": 1290, "shape": "wide", "alt": "Overlay preview with 120 present FPS, 40 game FPS and RTX 5090 readings", "caption": "Simulated example with 3× frame generation. The game runs at 40 FPS and presents 120 FPS. The tile outlines are editing guides.",
    "spots": [
      ["overlay", 0, [1.667, 3.876, 12.414, 3.721], "Enable overlay"],
      ["overlay", 13, [1.667, 10.543, 5.402, 3.798], "Display"],
      ["overlay", 15, [7.586, 10.543, 5.172, 3.798], "Layout"],
      ["overlay", 14, [13.276, 10.543, 6.264, 3.798], "Readings"],
      ["overlay", 16, [20.057, 10.543, 5.0, 3.798], "Colors"],
      ["overlay", 17, [25.575, 10.543, 5.46, 3.798], "Profiles"],
      ["overlay", 4, [31.552, 10.543, 9.598, 3.798], "RTSS integration"],
      ["overlay", 4, [41.667, 10.543, 11.092, 3.798], "NV-APP integration"],
      ["overlay", 3, [53.276, 10.543, 7.874, 3.798], "Mixed Setup"],
      ["overlay", 1, [2.989, 17.984, 23.851, 6.589], "Show overlay"],
      ["overlay", 23, [2.989, 33.566, 23.851, 6.977], "Monitor and game presentation path (CASO)"],
      ["overlay", 11, [2.989, 45.039, 23.851, 7.287], "Show / hide shortcut"],
      ["overlay", 24, [3.161, 52.868, 13.161, 3.798], "Export overlay settings"],
      ["overlay", 12, [2.989, 58.14, 23.851, 8.837], "Sensor support"],
      ["overlay", 4, [2.989, 67.597, 23.851, 21.938], "Output renderer"],
      ["overlay", 6, [31.724, 17.364, 65.287, 14.961], "Live preview"],
      ["overlay", 6, [47.126, 42.403, 34.483, 9.612], "Live preview"],
      ["overlay", 7, [48.161, 52.093, 16.207, 3.023], "Render / present FPS"],
      ["overlay", 26, [64.368, 52.093, 16.207, 3.023], "Game FPS (Reflex)"],
      ["overlay", 7, [48.161, 55.116, 16.207, 3.101], "1% low"],
      ["overlay", 8, [64.368, 55.116, 16.207, 3.101], "GPU power / Voltage / Clock"],
      ["overlay", 21, [48.161, 58.217, 16.207, 3.101], "GPU usage"],
      ["overlay", 8, [64.368, 58.217, 16.207, 3.101], "GPU power / Voltage / Clock"],
      ["overlay", 9, [48.161, 61.318, 16.207, 3.101], "Temperature / Hotspot"],
      ["overlay", 8, [64.368, 61.318, 16.207, 3.101], "GPU power / Voltage / Clock"],
      ["overlay", 10, [48.161, 64.419, 16.207, 3.101], "CPU / RAM / VRAM"],
      ["overlay", 6, [64.368, 64.419, 16.207, 3.101], "GPU fan RPM"],
      ["overlay", 10, [48.161, 67.519, 16.207, 3.101], "CPU / RAM / VRAM"],
      ["overlay", 10, [64.368, 67.519, 16.207, 3.101], "CPU / RAM / VRAM"],
      ["overlay", 22, [73.276, 94.651, 9.195, 3.798], "Reset defaults"]
    ]},
  dual: {"file": "play-dual-gpu-en-v2.1.16.1.png", "width": 1106, "height": 401, "shape": "wide", "alt": "RTX 5090 and RTX 4080 shown individually and together", "caption": "Simulated readings. On the right, RTX 5090 readings come first and RTX 4080 readings second. The frame rate is shown once.",
    "spots": [
      ["overlay", 25, [0.723, 1.995, 31.917, 88.778], "GPU 1"],
      ["overlay", 25, [33.996, 1.995, 32.007, 88.778], "GPU 2"],
      ["overlay", 25, [67.36, 1.995, 31.917, 96.01], "Both GPUs"]
    ]},
  reflex: {"file": "play-reflex-fps-en-v2.1.16.1.png", "width": 399, "height": 702, "shape": "portrait", "alt": "Enabled Play readings for Render / Present FPS, 1% Low and Game FPS (Reflex)", "caption": "Find all three FPS readings under Readings → General. Game FPS (Reflex) requires compatible markers from the game.",
    "spots": [
      ["overlay", 26, [4.261, 47.009, 91.479, 8.832], "Game FPS (Reflex) · Experimental"],
      ["overlay", 7, [4.261, 75.071, 91.479, 8.832], "Render / Present FPS"],
      ["overlay", 7, [4.261, 83.903, 91.479, 8.832], "Render / Present FPS · 1% Low"]
    ]},
  experimental: {"file": "play-experimental-en-v2.1.16.1.png", "width": 885, "height": 1117, "shape": "portrait", "alt": "Experimental features with Vix setup and Enhanced Stabilizer", "caption": "Both features are off. You can open Vix setup separately.",
    "spots": [
      ["experimental", 0, [4.52, 9.848, 89.831, 11.459], "Advanced GPU Tuning"],
      ["experimental", 1, [4.52, 21.934, 89.831, 14.682], "Risks and how profile values are applied"],
      ["experimental", 0, [5.424, 37.69, 33.559, 4.924], "Enable tuning"],
      ["experimental", 2, [4.52, 43.241, 89.831, 11.459], "Vix setup and recovery"],
      ["experimental", 3, [4.52, 58.192, 89.831, 24.082], "Enhanced Stabilizer"],
      ["experimental", 4, [4.52, 82.453, 89.831, 4.834], "How automatic corrections work"]
    ]},
  vixfan: {"file": "play-vix-fan-control-en-v2.1.16.1.png", "width": 1005, "height": 1527, "shape": "portrait", "alt": "Zero RPM, fan speed limits and three BIOS fan curve points", "caption": "Simulated BIOS data for one fan. Select GPU automatic cooling to use the BIOS curve.",
    "spots": [
      ["vix", 5, [3.184, 2.62, 92.04, 13.36], "Fan stop"],
      ["vix", 5, [3.184, 16.437, 92.04, 10.936], "Temperature thresholds"],
      ["vix", 6, [4.478, 37.983, 88.856, 9.889], "RPM limits"],
      ["vix", 7, [4.478, 48.33, 88.856, 23.641], "BIOS fan curve"],
      ["vix", 7, [4.478, 72.233, 88.856, 13.556], "Temperature and speed"]
    ]},
  clock: {"file": "play-vix-clock-en-v2.1.16.1.png", "width": 1155, "height": 473, "shape": "wide", "alt": "Vix clock and idle settings", "caption": "The original BIOS value in this example is 40%. The stored value is 44%.",
    "spots": [
      ["vix", 3, [2.944, 33.192, 46.84, 28.964], "Clock behaviour and idle"]
    ]},
  resetfans: {"file": "play-vix-fans-en-v2.1.16.1.png", "width": 780, "height": 840, "shape": "compact", "alt": "Reset just the Vix fan settings", "caption": "Only fan settings are selected. The other limits stay in place.",
    "spots": [
      ["vix", 4, [5.256, 13.929, 84.744, 7.143], "Reset fan settings"]
    ]},
  exit: {"file": "play-exit-en-v2.1.16.1.png", "width": 412, "height": 248, "shape": "compact", "alt": "Profile slot menu with independent startup and exit options", "caption": "Only the option to keep the profile on exit is selected here.",
    "spots": [
      ["exit", 0, [0.971, 41.532, 97.816, 12.903], "Use as startup profile"],
      ["exit", 1, [0.971, 55.242, 97.816, 13.306], "Keep on exit"]
    ]},
  tray: {"file": "play-tray-en-v2.1.17.png", "width": 288, "height": 170, "shape": "tray", "alt": "Tray menu showing startup and exit options", "caption": "Here the active profile stays applied on exit. It isn’t selected for the next sign-in.",
    "spots": [
      ["exit", 0, [0.694, 41.765, 98.611, 18.824], "Use as startup profile"],
      ["exit", 1, [0.694, 60.588, 98.611, 18.824], "Keep active profile on exit"]
    ]},
};
