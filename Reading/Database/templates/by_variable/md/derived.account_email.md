# `derived.account_email`  ·  by-variable record

> GENERATED from the data variable map (`Reading/Database/datamap/`). Do not hand-edit. Change the four JSON files of the map, then run `node tools/build-template-twins.mjs` in `Elementum_App`.

Written and missing are the map's own count. See `Reading/Database/datamap/README.md` for the day it was taken and how to recount.

## In the data variable map

|   |   |
|---|---|
| Variable | `derived.account_email` |
| Name | The email of the account, or the one just typed into the sign-in sheet |
| Type | derived |
| Axis and count | no axis |
| Forms | 1 |
| Alternates | 1 |
| Units | 0 |
| Written | worked out |
| Status | live |
| Lives today | code: `src/store/authContext.jsx`, user.email |
| New since the Beta 1 design | yes: the old map did not hold it |
| Flags | none |
| Notes | A free value. Never written. |

## Fields that draw it

Each line reads `[UI Field] - [Var] - [AXIS] × [Count]`.

- `profile`: Signed in line: the account email - derived.account_email - no axis (derived, from free)
- `profile.auth`: Email in the confirm and reset lines - derived.account_email - no axis (derived, from free)
- `upgrade.sheet`: Resume card: the account email - derived.account_email - no axis (derived, from free)

## Members

No axis: a free number, date or fact. Nothing is written for it.
<!-- view seal 64e2456e7975 9f47e3b08814e3b05da0e3b02cb2e3b08c834199543ad1c266ba324f0ad3574d2787c54e4c78be763c7f62bc6721e3b0ecafe3b007d7e3b01023ba270144e3b049efe3b01d96e3b0 -->
