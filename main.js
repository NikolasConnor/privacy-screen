name: Build Android APK

on:
  workflow_dispatch:

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4

      - name: Check structure
        run: ls -la

      - name: Set up JDK 17
        uses: actions/setup-java@v4
        with:
          java-version: '17'
          distribution: 'temurin'

      - name: Set up Node.js
        uses: actions/setup-node@v4
        with:
          node-version: '20'

      - name: Install dependencies
        run: |
          if [ -d "mobile" ]; then cd mobile; fi
          npm install --legacy-peer-deps

      - name: Prepare Android project
        run: |
          if [ -d "mobile" ]; then cd mobile; fi
          if [ ! -d "android" ]; then npx expo prebuild --platform android --non-interactive || true; fi

      - name: Build Debug APK
        run: |
          if [ -d "mobile/android" ]; then cd mobile/android; elif [ -d "android" ]; then cd android; else echo "Папка android не найдена" && exit 1; fi
          chmod +x gradlew
          ./gradlew assembleDebug

      - name: Upload APK
        uses: actions/upload-artifact@v4
        with:
          name: privacy-screen-apk
          path: "**/app/build/outputs/apk/debug/app-debug.apk"
