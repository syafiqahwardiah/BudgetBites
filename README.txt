BudgetBites V3 — academic prototype
Run index.html using VS Code Live Server (localhost) or HTTPS. Vendor portal: vendor.html; register each listed vendor before signing in. Student accounts, orders and menu changes use browser localStorage; separate devices do not sync. This is not production authentication. Use dummy student details. Existing student accounts and order history retain their keys; V3 menu uses a new key and old cart entries must be removed/reselected. Old vendor names in historical orders are not migrated to new vendors. Prices not supplied are estimates. Verify photo permissions and map links before public deployment.
Food photos: put JPG files in images/ using lowercase hyphenated menu names, e.g. nasi-berlauk.jpg, shawarma.jpg, caffe-latte.jpg. Roti Canai uses roti-canai.svg; change image field in meals.js if replacing. Missing images use placeholder.svg. Seven supplied location photos are in images/locations/.

Vendor account update: register each vendor once in vendor.html before signing in. The shared 1234 password is removed. Accounts are browser-local; registration does not verify real vendor ownership. Use Live Server (localhost) or HTTPS for Web Crypto. Existing menu and order storage keys are unchanged.

Become a Vendor: open vendor.html and select Become a Vendor. Submit sample business details to record a pending application in this browser. No administrator receives it, no approval workflow exists, and applicants cannot sign in or appear in the student listings. Applications use a separate storage key.

Vendor browsing: select a vendor tile or dropdown entry to open its dedicated menu screen. Use Back to Browse Vendors to return. Vendor menu search, maximum budget and sorting are independent of home filters.

Mobile dialogs: app-dialog.js provides shared in-app confirmation and rejection forms. Native browser prompts are no longer used. Test on actual mobile browsers and itch.io before submission.

Notifications: local same-browser order updates; no cross-device sync or push. Historical records before this version show latest known status only.

Vendor History is a dedicated read-only screen for collected and rejected orders, with date and status filters.
