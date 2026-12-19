# playwright-android-adb-shell-non-ascii-repro

Requires an Android device or emulator connected through adb (`adb devices` lists it).

```
npm ci
npm run repro
```

Expected:

```
"echo hello" -> "hello\n"
"echo こんにちは" -> "こんにちは\n"
"echo café" -> "café\n"
"echo 😀" -> "😀\n"
```

Actual (Playwright 1.66.1):

```
"echo hello" -> "hello\n"
"echo こんにちは" -> "こ�\n"
"echo café" -> "caf�\n"
"echo 😀" -> "�\n"
```
