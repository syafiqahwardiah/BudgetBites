# BudgetBites final prototype — FAT / UAT
All results are NOT RUN. Record actual results after browser testing.

## FAT (functional acceptance test)
| ID | Test | Expected result | Actual / status |
|---|---|---|---|
| FAT01 | Browse available meals | Image, name, price and vendor shown | Not run |
| FAT02 | Search meal name | Matching meals only | Not run |
| FAT03 | Set maximum RM5 then clear | Prices <= RM5; clear restores list | Not run |
| FAT04 | Open meal details | Description, availability, pickup location | Not run |
| FAT05 | Change quantity and add | Correct total and cart quantity | Not run |
| FAT06 | Register and log in with dummy account | Account works; invalid login rejected | Not run |
| FAT07 | Guest checkout | Login required | Not run |
| FAT08 | Invalid phone or missing pickup time | Submission blocked | Not run |
| FAT09 | Cancel confirmation | Cart retained, no order created | Not run |
| FAT10 | Confirm mixed-vendor order | Order saved, cart cleared, both vendors see own items | Not run |
| FAT11 | Vendor accepts then prepares then marks ready then collected | Only legal next actions shown; student sees changes | Not run |
| FAT12 | Other vendor rejects mixed order | Independent status; history only after all vendors terminal | Not run |
| FAT13 | Change vendor price / availability | New price requires review; sold-out checkout blocked | Not run |
| FAT14 | Log in as second student | First student's orders not displayed | Not run |
| FAT15 | Mobile, desktop and dark mode | Controls usable, readable and no horizontal overflow | Not run |
| FAT16 | Hosted HTML launch | Student and vendor pages load; same-origin storage works | Not run |
| FAT17 | Budget after status progression | Accepted value retained through collection; rejected excluded | Not run |
| FAT18 | Measure listing load under documented conditions | Within 3 seconds | Not run |

## UAT (student / vendor)
| ID | Requirement to evaluate | Accepted / comments |
|---|---|---|
| UAT01 | Student can discover and compare affordable meals easily | |
| UAT02 | Student can locate a meal within three main navigation steps | |
| UAT03 | Student can filter meals within budget and reset filters | |
| UAT04 | Student can understand food details and pickup information | |
| UAT05 | Student can review and submit a pickup order independently | |
| UAT06 | Student can distinguish active orders and history | |
| UAT07 | Vendor can accept/reject and progress own orders | |
| UAT08 | Vendor can update menu prices and availability | |
| UAT09 | Interface is readable and usable on Android-sized screens | |
| UAT10 | Validation messages are understandable | |

Tester: __________ Date: __________ Device/browser: __________

V3 additional manual checks (not executed): seven vendor tiles and directions; 67 menu cards; search/category/price sort; budget range and custom maximum; required choices and optional extras; different configurations remain separate cart lines; price change at checkout; rejection reason; vendor date/history/status filters; collected sales; student date/history/status filters; daily budget; notifications; vendor variation availability; mobile and dark mode; load time under 3 seconds. JavaScript syntax and data/price smoke checks executed successfully. Full browser end-to-end testing remains required.

## Vendor authentication regression tests (manual, not yet executed)
- Register PAP Lot 1 and Cafe FKOM with different passwords and emails.
- Sign out; select FKOM and enter PAP's password: reject.
- Sign in with FKOM's own password: show only FKOM records.
- Try registering an existing vendor or duplicate email: reject.
- Try mismatched passwords: reject.
- Open dashboard.html without a valid vendor session: redirect to login.

### Vendor application (additional test cases; browser execution pending)
- Submit valid sample details: reference and Pending Review appear; record persists locally.
- Submit blank required fields or invalid Malaysian phone: submission prevented.
- Submit same business name (case-insensitive) or email twice: duplicate rejected.
- Submit existing listed vendor name: directed to existing registration.
- Confirm applicant is absent from vendor login and student listings.
- Confirm existing vendor login and student ordering remain unchanged.

## Dedicated student vendor menu
- Select each vendor from tiles and dropdown; only its available meals appear.
- Search, budget and sorting affect only the selected vendor.
- Open FKOM Nasi Goreng; verify no options; add to cart.
- Return to browsing; verify home filters remain intact.
- Verify vendor availability updates across same-origin tabs.

### Mobile dialogs
- Reject: cancel leaves order pending; select each reason or enter Other; verify reason in student order.
- Accept and Mark Collected: cancel leaves status unchanged; confirm advances status.
- Preparing and Ready for Pickup: update directly and show toast.
- Student remove and both logout actions: cancel preserves state; confirm performs action.
- Check light/dark mode, narrow mobile viewport and itch.io embed; verify existing checkout dialog.

Notification checks (manual): reject in second same-origin tab; verify toast, unread badge, reason, View Order, Mark all as read, reload persistence and account isolation.

## Separate vendor history
- Verify Dashboard shows active orders only; History shows collected/rejected orders only for the signed-in vendor.
- Check date, all dates, status filter, details, navigation highlight, and cross-tab refresh.
