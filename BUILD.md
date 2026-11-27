# MB Services: how to ship an update
Web: edit files here and push to main. GitHub Pages redeploys itself.
APK: Capacitor wrapper (appId com.mpcenter.services, webDir www = these files).
1. Copy these files into www/, run `npx cap sync android`.
2. Raise versionCode/versionName in android/app/build.gradle and APP_VC in app.js (same number).
3. Build with `./gradlew assembleRelease` using the release keystore (private repo mb-keys, alias mp; password is in the owner's vault entry "MB Services keystore", never in git).
4. Upload the APK as MBServices.apk to a new GitHub release so /releases/latest/download/MBServices.apk stays valid.
5. In the app admin screen, publish the new version number and link.
Always sign with the same keystore or users must uninstall to update.
