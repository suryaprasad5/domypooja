# DoMyPooja mobile apps (Capacitor): build and upload guide

App id `com.domypooja.app`. The app is a native shell that loads the live website
(`server.url` in `capacitor.config.ts`), so website updates reach the app without a new store release.
Only native changes (icons, plugins, permissions, config) need a new build.

## Native features wired in (active only inside the app)
- Share sheet on product pages (native sheet in the app, Web Share or copy link in a browser)
- Haptic tap on "Added to cart"
- Status bar colour, splash screen hiding, Android back button
- Push notification sign-up button on the Account page (saves the device token to `push_tokens`)
- Delete account (Apple requirement), on the Account page. Personal data is erased, orders stay anonymised.
NOT built yet: actually sending push notifications (needs APNs key / Firebase server key and a sender job).

## One-time prep (both platforms)
1. Production domain: set `server.url` and `allowNavigation` in `capacitor.config.ts` to the final domain.
2. Apply the `push_tokens` table in `db/schema.sql` to the Neon database.
3. Icons: make a 1024x1024 PNG logo (no transparency). Run
   `npx @capacitor/assets generate --iconBackgroundColor '#FFF8EE' --splashBackgroundColor '#FFF8EE'`
   with `assets/icon-only.png` (1024px) and `assets/splash.png` (2732px) in an `assets/` folder.
4. Publish a privacy policy page and a support/contact page on the site (both stores ask for URLs).
5. After any change: `npm install`, `npx cap sync`.

## ANDROID: create the file and upload (Windows, Mac or Linux)
Needs: Android Studio (free), a Google Play Console account ($25 one-time).
1. `npx cap sync android` then `npx cap open android` (opens Android Studio; let Gradle sync finish).
2. Set version: `android/app/build.gradle` -> `versionCode` (increase by 1 every upload) and `versionName`.
3. Push notifications on Android only: create a Firebase project, add an Android app with id
   `com.domypooja.app`, download `google-services.json` into `android/app/`. Skip if not using push yet.
4. Android Studio menu: Build > Generate Signed App Bundle / APK > Android App Bundle.
   Create a new keystore (a .jks file) and set passwords. BACK UP THE KEYSTORE AND PASSWORDS SAFELY.
   Losing them means you cannot update the app. (Tick Play App Signing when uploading.)
5. Choose "release", finish. The file is `android/app/release/app-release.aab`.
6. Play Console > Create app > fill store listing: name, short and full description, 512x512 icon,
   1024x500 feature graphic, at least 2 phone screenshots, privacy policy URL, Data safety form,
   content rating, target audience, login test details if reviewers need an account.
7. Testing > Production (or Internal/Closed testing first) > Create release > upload the `.aab` > Review > Roll out.
   New personal developer accounts may need a closed test with testers for a period before production.
   Review usually takes a few days.

## IPHONE: create the file and upload (needs a Mac)
Needs: a Mac with Xcode (free from the Mac App Store), Apple Developer Program ($99/year), an App Store Connect login.
1. Copy the project to the Mac (`git clone`), run `npm install`, `npx cap sync ios`, `npx cap open ios`.
2. In Xcode click the App project > Signing & Capabilities: choose your Team, tick Automatically manage signing,
   Bundle Identifier `com.domypooja.app`.
3. Add capabilities: "Push Notifications" and "Background Modes > Remote notifications".
4. Create an APNs key (Apple Developer site > Keys) if you will send push notifications. (Sending is not built yet.)
5. In App Store Connect: My Apps > New App (same bundle id). Fill name, subtitle, description, keywords,
   support URL, privacy policy URL, App Privacy answers, age rating, screenshots (6.9" and 6.5" iPhone sizes at least).
6. In Xcode set the device to "Any iOS Device (arm64)", then Product > Archive. When the Organizer opens:
   Distribute App > App Store Connect > Upload. (This replaces creating an .ipa by hand.)
7. In App Store Connect, wait for the build to process, then TestFlight to test, then select the build on the version page,
   add a demo login for App Review in "App Review Information", and Submit for Review.
Apple's rule 4.2 rejects apps that are just a website. Ship with the native features above working
(share, haptics, push) and mention them in the review notes. Review takes about 1 to 3 days.

## Test before uploading
- Android: Android Studio > Run on an emulator or a phone with USB debugging.
- iPhone: Xcode > Run on your iPhone (free for your own device), then TestFlight for others.
- Check: login stays logged in after closing the app, cart and checkout, WhatsApp links open, share, back button.
