# novulis_global_assignment



Setup:
Clone
git clone <repository-url>
cd waiverpro-validator
Install
npm install

Install Playwright browser:

npx playwright install chromium

Run Instructions:
1. Parse PDF
node src/parsePDF.js

Output:
outputs/pdfText.txt

2. Extract Structured Rules
node src/extractRules.js

Output:
outputs/guidelines.json

3. Extract Public Landing Page
node src/extractLanding.js

Outputs:
outputs/landing.png
outputs/ui-state.json

4. Authenticate & Extract Dashboard
Credentials used for extraction:

Email: admin@gmail.com
Password: password

Run:
node src/loginExtract.js

Outputs:
outputs/dashboard.png
outputs/dashboard-ui.json

5. Compare Against Guidelines
node src/compareLanding.js
node src/compareDashboard.js

Outputs:
outputs/discrepancy-report.json
outputs/dashboard-discrepancy-report.json
