# Getting Pip's Shelf Shot into the app stores

The game is ready to be packaged as an iPhone app and an Android app. This guide covers what's already done and the steps only you can take: the accounts, the signing and the submission.

Store rules and prices change. Check the linked Apple and Google pages when you get to each step.

## What's already in the project

| Item | Where |
|---|---|
| 1024 × 1024 App Store icon | `icon-1024.png`, and `assets/icon-only.png` for the app tools |
| Launch screen artwork | `assets/splash.png`, `assets/splash-dark.png` |
| iPhone screenshots, 1320 × 2868 (the 6.9-inch size Apple asks for) | `store/screenshots/` |
| Privacy policy | `privacy.html`, live at https://gearytime.github.io/Pips-Shelf-Shot/privacy.html |
| App wrapper setup (Capacitor 9) | `package.json`, `capacitor.config.json`, `scripts/build-web.mjs` |
| Fonts bundled in the game, with their licences | `fonts/` |

The game makes no outside requests, has no ads, accounts or analytics, and keeps all progress on the device. That makes the privacy questions in both stores simple: **no data collected**.

## Before you start: decisions

- **App ID** (bundle ID): set to `com.gearytime.pipsshelfshot` in `capacitor.config.json`. You can change it now, but it can't be changed once the app is uploaded to a store.
- **Seller name:** with an individual developer account, your legal name is shown as the seller. An organization account shows a company name but needs a D-U-N-S number.
- **Price:** Free is simplest. Charging money or adding in-app purchases means extra tax and banking setup.

## iPhone: the App Store

### You need

- A Mac with the latest Xcode from the Mac App Store. Xcode only runs on a Mac. Without one, a cloud build service such as Codemagic can build for you, but it's more setup.
- An Apple Developer Program membership: about US$99 a year, at https://developer.apple.com/programs/. Approval can take a day or two.
- Node.js 24 LTS from https://nodejs.org (Capacitor 9 requires version 24 or later).

### 1. Build the iPhone project (once)

In Terminal on the Mac:

```
git clone https://github.com/Gearytime/Pips-Shelf-Shot.git
cd Pips-Shelf-Shot
npm install
npm run build
npx cap add ios
npm run icons
npm run ios
```

`npm run ios` opens the project in Xcode. After any change to the game, run `npm run ios` again to copy it into the app.

### 2. Settings in Xcode

Click **App** at the top of the left sidebar, then the **App** target:

- **General → Supported Destinations:** keep iPhone only. If iPad stays, the store also asks for iPad screenshots.
- **General → Deployment Info:** tick Portrait only. The game is portrait-only.
- **General → Identity:** Version `1.0`, Build `1`. Each new upload needs a higher Build number.
- **Signing & Capabilities:** tick *Automatically manage signing* and choose your team (your developer account).

### 3. Try it on your iPhone

Plug the iPhone in, pick it at the top of the Xcode window and press ▶ Run. The first time, the iPhone asks you to turn on Developer Mode in Settings. Check:

- The score bar isn't hidden behind the notch or Dynamic Island.
- Music and sound effects play, and the volume settings work.
- Share opens the share sheet.
- Progress, coins and leaderboards are still there after closing and reopening the app.

### 4. Create the listing in App Store Connect

At https://appstoreconnect.apple.com choose **Apps → + → New App**: platform iOS, name *Pip's Shelf Shot*, your bundle ID, and any SKU, for example `pips-shelf-shot`. Then fill in the listing using the text in [Store listing text](#store-listing-text) below, and:

- **App Privacy:** choose *Data Not Collected*.
- **Age rating:** answer the questionnaire honestly. There's no realistic violence, gambling or web access, so expect the lowest rating.
- **Screenshots:** upload the five files in `store/screenshots/`.
- **Support URL:** https://github.com/Gearytime/Pips-Shelf-Shot/issues
- **Privacy Policy URL:** https://gearytime.github.io/Pips-Shelf-Shot/privacy.html

### 5. Upload, test and submit

1. In Xcode, set the run destination to **Any iOS Device**, then choose **Product → Archive**.
2. When the Organizer window opens, choose **Distribute App → App Store Connect** and follow the prompts.
3. After processing (often 10 to 30 minutes), the build appears under **TestFlight**. Install the TestFlight app on your iPhone to try the real store build, and invite family or friends if you like.
4. Back on the app's page in App Store Connect, pick that build, then **Add for Review → Submit**. Reviews usually take a day or two. If Apple asks for changes, they say exactly what, and you can reply in App Store Connect.

## Android: Google Play

### You need

- Android Studio, free, on Windows, Mac or Linux: https://developer.android.com/studio
- A Google Play developer account: a one-time US$25 fee and an identity check, at https://play.google.com/console
- Node.js 24 LTS, as above.

### Steps

1. Build the Android project once:
   ```
   npm install
   npm run build
   npx cap add android
   npm run icons
   npm run android
   ```
   Android Studio opens. Run it on your phone (turn on Developer options and USB debugging) or on an emulator. Check the score bar isn't under the status bar and the sound works.
2. Make the upload file: **Build → Generate Signed App Bundle or APK → Android App Bundle**. Create a new keystore when asked. **Back up the keystore file and its passwords somewhere safe**: you need them for every update.
3. In Play Console, create the app, then complete the setup checklist. *Data safety*: no data collected or shared. *Content rating*: complete the questionnaire. *Target audience*: choosing ages under 13 adds Google's Families policy rules. The game already meets them (no ads, no data), but there's more to fill in.
4. **New personal accounts must run a closed test first.** At the time of writing that's at least 12 testers opted in for 14 days in a row before Google lets you publish publicly. Family and friends with Android phones count.
5. After the closed test, apply for production access in Play Console, upload the bundle to the **Production** track and send it for review.

## Store listing text

Use, edit or replace any of this.

**Name** (30 characters max): Pip's Shelf Shot

**Subtitle** (iPhone, 30 max): Holiday darts vs a cheeky elf

**Promotional text** (iPhone, 170 max, can be changed without a new review):
Ring in the New Year with Around the Clock: race Pip to the bullseye at midnight and watch the fireworks.

**Description:**

> Pip the shelf elf has taken over the dartboard, and he isn't giving it back without a fight.
>
> Flick darts up at the board to throw. Every night Pip pulls a new prank: a swinging board, a spinning board, jumbled numbers, lights out, a blizzard, falling ornaments and more. Survive all twelve nights to see what's waiting on Christmas morning.
>
> MODES
> • 12 Nights of Pip: twelve nights, twelve pranks, one rising score
> • Around the Clock: a New Year's Eve countdown from 1 to 20 and the bullseye at midnight, with fireworks to finish
> • Daily challenge: new pranks every day, one best score to beat
> • Cricket, 501 and 301: play Pip at four skill levels, or pass the phone to a friend
>
> MORE TO DO
> • Spend jingle coins in The Workshop on darts with sparkle trails, outfits for Pip and shelf pets
> • Unlock over 50 achievements and earn titles from Coal Collector to Father Time
> • Top-10 leaderboards and lifetime stats on your device
> • Holiday music, plays fully offline, no ads, no accounts, no tracking

**Keywords** (iPhone, 100 characters, commas, no spaces needed):
darts,christmas,holiday,dartboard,cricket,501,new year,countdown,elf,winter,casual,family,arcade

**Category:** Games, with the subcategories Casual and Sports.

**Short description** (Google Play, 80 max): Holiday darts against a cheeky elf. Twelve nights of pranks and a New Year countdown.

## Things to avoid

- **Other companies' trademarks.** Don't use "Elf on the Shelf" or similar brand names in the name, keywords, description or screenshots: both stores reject listings that use other brands' names. "Shelf elf" in plain words is fine, as it is in the game.
- **"Demo" or "beta" wording.** Apple rejects apps described as demos, trials or betas.
- **Losing the Android keystore.** Without it you can't update the app.

## After launch

- Every update: raise the Build number (iPhone) or `versionCode` in `android/app/build.gradle` (Android), then repeat the upload and review steps.
- The website at https://gearytime.github.io/Pips-Shelf-Shot/ keeps working alongside the apps, and its offline cache stays on there. The apps turn it off, because they update through the stores.
