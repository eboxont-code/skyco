# SkyCo Flutter testing conventions

**Status:** source conventions only. The Flutter scaffold has not been compiled, analysed or run on an emulator or physical device.

## Unit tests

Place pure Dart tests under `apps/skyco_app/test/`, mirroring the source path where practical. Test exact values, dates, ordering, nulls, empty states, invalid input and errors. Reuse reviewed Chronos, Grocery Packs and Float fixtures; never weaken expected outputs to make a port pass.

Persistence tests must cover schema versions, sequential migrations, malformed input, unsupported future versions, failed writes and unavailable storage. The current `LocalPersistence` is an interface only and has no durable storage implementation.

## Widget tests

Test each feature through its public screen. Verify accessible labels, keyboard/focus behaviour, 44px targets, light/dark themes, system text scaling, loading, empty, offline, error and retry states. Do not share product state between tests.

The source `app_shell_test.dart` covers only Home, Tools and Settings navigation. It is not evidence of device behaviour.

## Integration tests

Add emulator and physical-device tests only after the Windows toolchain and Android host project exist. Cover each product's main flow, process recreation, storage migration, sharing and cancellation.

## CI

Flutter workflow configuration is source only until a hosted run passes. The website CI is separate. Never use an unrun Flutter test as evidence of a release-ready app.
