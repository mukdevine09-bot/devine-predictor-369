# DEVINE BACCARAT AI — Complete Manual-Entry Project

## What this app does
- Manual card entry only. **No camera, camera permission, OCR, or automatic card recognition is used.**
- 1, 2, 4, 6, or 8 deck shoe setup.
- Tap individual card ranks as they are exposed.
- Enter completed Player and Banker hands by typing card ranks.
- Standard baccarat third-card rules for the Player/Banker/Tie probability simulation.
- Blazing 7s running-count tags and true-count display based on the supplied reference video's method.
- +4 true-count marker shown as the video's stated trigger, not a guarantee or betting recommendation.
- Undo last card, clear shoe records, start a new shoe, hand log, and JSON session export.
- Saves the current manually entered shoe and hand history locally in the browser/app.
- Responsive website and Capacitor Android wrapper configuration.

## Run as a website
1. Extract this ZIP.
2. Upload all files and folders inside `devine_baccarat_ai/` to a GitHub repository (or upload the folder contents).
3. In GitHub, open **Settings → Pages**.
4. Choose **Deploy from a branch**, select `main` and `/ (root)`, then Save.
5. Open the GitHub Pages URL. The app works offline after its first successful load in a supported browser.

## Build an Android APK
You need a computer with Node.js and Android Studio:
1. Extract this ZIP and open a terminal in the `devine_baccarat_ai` folder.
2. Run `npm install`.
3. Run `npx cap add android` (only the first time).
4. Run `npx cap sync android`.
5. Run `npx cap open android`.
6. In Android Studio choose **Build → Build Bundle(s) / APK(s) → Build APK(s)**.
7. Android Studio will show the generated APK location, normally `android/app/build/outputs/apk/debug/app-debug.apk`.

The ZIP is a complete source project, **not a precompiled APK**. Android Studio is required to compile the APK.

## Important limitations
- This is an educational probability/counting assistant. It does not connect to Evolution Gaming or any live casino.
- Estimates use the manually entered exposed-card composition and random simulations. Incorrect or incomplete card entry makes the estimates less useful.
- Baccarat remains random. A count threshold or displayed probability is not a guaranteed prediction, does not guarantee an advantage, and should not be treated as a betting instruction.
- The Blazing 7s tags and trigger are transcribed from the supplied reference video; confirm any side-bet rules and payouts against the actual table rules.
- Virtual/demo analysis only; no deposits, withdrawals, cash prizes, or real-money wagering.

## Security PIN
On first launch, the app asks you to create a 4–8 digit PIN. The PIN is required on subsequent launches and can be changed using the Lock button in the top bar. The PIN and session data are stored locally in the app/browser on that device. This is a basic local access lock, not encrypted account authentication; anyone with access to browser/app storage may be able to reset or inspect local data. Do not reuse a banking or email password.

## Correct virtual-bet settlement
The completed-hand entry includes a virtual bet selector and stake. Settlement is:
- Player win: 1:1 profit (stake plus equal profit returned).
- Banker win: 0.95:1 profit (5% commission deducted).
- Tie bet wins on Tie: 8:1 profit (stake plus eight times profit returned).
- Player or Banker bet when the hand is Tie: PUSH; original stake returned, net zero.
- Any other losing bet: stake lost.
A Player/Banker bet is never marked PUSH merely because it is that side's bet; push occurs only when the actual hand result is Tie.

## Fast compact card entry
In the completed-hand inputs, cards can be typed without commas or spaces:
- Player `92J` means 9, 2, Jack.
- Banker `3JK` means 3, Jack, King.
You can also type `9, 2, J` or `9 2 J`. Ten, Jack, Queen and King all have baccarat value zero.

## Next-hand signal labels
A separate relative signal appears under the Monte Carlo estimates:
- Strong Player / Strong Banker when the simulated Player-vs-Banker probability gap is at least 5 percentage points.
- Moderate Player / Moderate Banker when the gap is 2 to under 5 percentage points.
- No Clear Advantage when the gap is under 2 points or fewer than 20 cards have been recorded.
These labels describe only relative simulation output, not a profitable edge, a reliable prediction, or betting advice. The 5% Banker commission is not fully represented by these relative labels.

## Dashboard layout update
The manual Player and Banker completed-hand entry boxes now appear directly below the exposed-card buttons near the top of the dashboard, before the next-hand estimates. The recent hand history remains in its own section below.
