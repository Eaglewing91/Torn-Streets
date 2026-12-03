TORN STREETS v0.3.0 - by Eaglewing [571041]
============================================
A new script. Every picture here is a COPY; nothing in "Aethra Build" was changed.

FILES
- Torn-Streets.user.js   the script (install in Tampermonkey)
- preview.html           try it offline: open it in Chrome (door clicks only show what they would open)
- pictures/              54 copied backdrops: 7 district streets + 47 building interiors

BEFORE IT WORKS ON TORN
1. Make a public GitHub repo Eaglewing91/Torn-Streets and upload the "pictures" folder to its main branch.
   The script loads pictures from https://raw.githubusercontent.com/Eaglewing91/Torn-Streets/main/pictures/
2. Confirm these page links (marked ? in the build data) - send me any that are wrong:
   Bazaar Directory bazaar.php | Messaging Inc messageinc.php | City Hall citystats.php |
   Chronicle Archives archives.php | Community Center fans.php | Visitor Center wiki.php |
   Player Committee committee.php | Travel Agency travelagency.php

HOW IT PLAYS
- Open from "Torn Streets" under City in the sidebar (or the STREETS tab on the left edge).
- Click the ground or use WASD / arrows to walk (hold Shift to run). You grow or shrink with depth, like Aethra. Walk off a street sign (e.g. "North Side >") to change district,
  or use the district tabs.
- Click a building sign: you walk to its door. Click it again at the door (or press Enter) to open that Torn page.
- On a matching Torn page, the building's interior picture shows as a header with its sign.

DISTRICTS
East Side (The Sumps) | North Side (Market Ward) | Financial (Lantern Heights) | City Centre (Thornbrook)
Red-Light (Gilded Spire) | West Side (Halcyon) | Residential (Lumen)
The walker is a realistic figure drawn live (skeleton, walk cycle, turns any direction); no Aethra models.

RULES CHECK
- One click on a door = one normal page visit made by you. Nothing is clicked or loaded on Torn automatically.
- Walking, districts and signs are drawn in the script only: no requests to Torn.
- No API key, no API calls, no WebSockets.
- Flag for staff: pictures load from raw.githubusercontent.com (images only, nothing is sent).

TERMS OF SERVICE
| Data Storage        | Only locally (last street position and the picture on/off setting) |
| Data Sharing        | Nobody                                                              |
| Purpose of Use      | Public amusement                                                    |
| Key Storage/Sharing | Not stored / Not shared (no API key used)                           |
| Key Access Level    | None needed                                                         |
Pictures are served by GitHub: https://docs.github.com/en/site-policy/github-terms/github-terms-of-service
