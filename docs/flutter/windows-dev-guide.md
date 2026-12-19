# SkyCo Flutter Android development on Windows

**Status:** setup guide for an early source scaffold. Flutter, Android Studio and an emulator have not been installed in the repository environment. The scaffold under `apps/skyco_app/` has not been compiled, analysed or run. Follow the official installers on a Windows development machine and record the actual tool versions when that work is done.

## Pinned source toolchain

The source baseline is Flutter stable 3.50.0 with Dart 3.14.0. `apps/skyco_app/.flutter-version` and `pubspec.yaml` record the intended versions. This is a source pin, not evidence that the SDK is installed or that the app has compiled. Any toolchain upgrade needs its own source review, tests and documentation update.

## Official setup

1. Install Flutter using [Flutter's official Windows installation guide](https://docs.flutter.dev/get-started/install/windows).
2. Install [Android Studio](https://developer.android.com/studio). In SDK Manager, install the Android SDK, platform tools and emulator components recommended by Flutter.
3. Accept Android SDK licences:

   ```powershell
   flutter doctor --android-licenses
   ```

4. Check the toolchain and connected targets:

   ```powershell
   flutter doctor -v
   flutter --version
   flutter devices
   ```

   Resolve Android-specific issues before implementation. Record the actual Flutter, Dart, Android SDK, emulator/device and Java versions. A successful doctor run is not evidence that the SkyCo app has been built or tested.

5. Start an emulator or connect a physical Android device. Use physical hardware for later sharing, storage, backup and app-link checks.

Do not require macOS or begin iOS setup for this milestone.

## Project boundary

The source scaffold is in `apps/skyco_app/`. After verifying the Windows toolchain, generate the Android host folders and remaining metadata without replacing the existing source:

```powershell
cd apps/skyco_app
flutter create --org online.skyco --project-name skyco_app .
```

The Vite/TanStack website remains at the repository root. Do not replace it with a WebView or move its configuration into the Flutter directory.

The only current tool modules are:

- Chronos — seven calendar systems.
- Grocery Packs — ready-to-use shopping lists.
- Float — local-first spending planning.

The current Flutter screens are placeholders. There are no product calculations, persistence implementation, native integrations or release configuration in this scaffold. Keep the three feature modules independent. Do not add backend calls for browser-local behaviour or add a new service merely for architectural symmetry.

## Local secrets and generated files

The scoped `apps/skyco_app/.gitignore` contains rules for build output, local databases, keystores, signing credentials, IDE state and machine-specific files. Keep real signing material outside Git and Flutter assets. Review staged files before each commit rather than assuming ignore rules cover every new secret location.

## First implementation checks

After the Android project is generated on Windows, run and record:

```powershell
cd apps/skyco_app
flutter analyze
flutter test
flutter build apk --debug
flutter devices
```

Run the debug app on both an emulator and a physical device before claiming a native implementation or release gate. These commands are instructions for future Windows work, not checks run by this repository change.
