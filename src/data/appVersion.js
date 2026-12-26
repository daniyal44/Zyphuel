// Centralized Zyphuel Mobile App Version Configuration
// Update this file on every application release to dynamically sync versions across the platform.
//
// Verified source of truth: the Zyphuel app repository's shared version file
// (Claude/version.properties), which drives BOTH platforms:
//   versionName = 2.6.4.0.0.508 | versionCode = 260400508 | compileSdk = 36 | minSdk = 24 (Android 7.0)
//   package = com.aistudio.zyphuel.appv2 | AGP 9.1.1
//   AndroidManifest merged output confirms versionCode="260400508" versionName="2.6.4.0.0.508"
//
// NOTE: Every user-visible version, build, size, minimum-Android and SHA-256 string on the
// website, in the SEO/GEO metadata and in the knowledge files is derived from this file.
// Never hardcode these values anywhere else.

export const APP_VERSION = '2.6.4.0.0.508';
export const BUILD_NUMBER = '260400508';
export const RELEASE_DATE = 'December 27, 2026';
export const APP_SIZE = '42.0 MB';
export const APP_BYTES = '44,016,886';
export const MIN_ANDROID = '7.0 (Nougat)+';
export const TARGET_SDK = '36 (Android 15/16 Ready)';
export const APP_SHA256 = 'cd90581afee24f91e2655d5e753d983b853731ff54abf5f852e7096795124e0b';
export const APP_PACKAGE = 'com.aistudio.zyphuel.appv2';

// iOS distribution — the .ipa ships directly from this website (no App Store listing yet).
// iOS reads the same shared version.properties: MARKETING_VERSION 2.6.4.0.0.508,
// CURRENT_PROJECT_VERSION 260400508, IPHONEOS_DEPLOYMENT_TARGET 17.0.
export const IOS_VERSION = '2.6.4.0.0.508';
export const IOS_BUILD_NUMBER = '260400508';
export const IOS_MIN_OS = 'iOS 17.0+';
export const IOS_SIZE = '1.4 MB';
export const IOS_BYTES = '1,447,841';
export const IOS_SHA256 = '64246ead3331f4100e2efc8c9b83a23b1c6c86e7e7e2a67e11811f7d905b0ee0';
export const IOS_FILENAME = 'Zyphuel.ipa';
export const IOS_DOWNLOAD_URL = '/IOS/Zyphuel.ipa';

export const CHANGELOG = [
  {
    version: '2.6.4.0.0.508',
    build: '260400508',
    date: 'December 27, 2026',
    title: 'Production Release 2.6.4.0.0.508 (Build 260400508) — Refreshed Android & iOS Binaries, Integrity Metadata Sync',
    features: [
      'Refreshed Android APK (42.0 MB / 44,016,886 bytes) and iOS package/source bundle (1.4 MB / 1,447,841 bytes) built from the shared version.properties with versionCode 260400508',
      'Published SHA-256 hashes and exact byte counts synchronized across src/data/appVersion.js, website metadata, sitemap, feed and documentation so every download page reports the shipped binaries',
      'Single source of truth retained: versionName 2.6.4.0.0.508 and versionCode 260400508 in the app repository version.properties, mirrored by APP_VERSION/IOS_VERSION and BUILD_NUMBER/IOS_BUILD_NUMBER',
      'Doorstep dispatch compliance unchanged: strict 5L–15L Max capacity with synchronized tariff (Rs. 300.00 flat up to 10L, Rs. 320–Rs. 400 for 11L–15L Max)'
    ]
  },
  {
    version: '2.6.4.0.0.421',
    build: '260400421',
    date: 'December 8, 2026',
    title: 'Unified Android + iOS Release 2.6.4.0.0.421 (Build 260400421) — Multi-Source Live Fuel Pricing, Offline Cache & Admin Price Provenance',
    features: [
      'Multi-source live fuel pricing: five independent publishers (PSO, Shell Pakistan, Attock Petroleum, PetrolRateToday, HamariWeb) are fetched in parallel and cross-checked — petrol and diesel require at least two publishers within Rs. 1.50, and the cluster median is displayed so a single outlier cannot move the rate',
      'Price-change-only notifications: the background worker now alerts only when a rate actually moved (e.g. "Petrol ↑ Rs. old → new") instead of broadcasting on every timer tick',
      'Admin price provenance panel: the Admin Center shows how many publishers agreed, which ones, the effective date and the consensus rule — and labels manual overrides honestly as "Manual admin override"',
      'Offline fuel price cache with automatic reconnect sync: the last live rate is persisted on-device (Android SharedPreferences, iOS UserDefaults) and refetched immediately when connectivity returns instead of waiting for the next 4-hour cycle',
      'WebP image migration: all 121 raster assets moved to WebP (quality 85) with EXIF orientation normalised and PNG alpha preserved, cutting image weight across the app',
      'Android and iOS now ship from one shared version.properties (versionCode 260400421), so both platforms always carry identical version numbers',
      'Android build unchanged at compileSdk 36, minSdk 24 (full Android 7.0 Nougat support) and package com.aistudio.zyphuel.appv2',
      'Doorstep dispatch compliance unchanged: strict 5L–15L Max capacity with synchronized tariff (Rs. 300 flat up to 10L, Rs. 320–Rs. 400 for 11L–15L Max)'
    ]
  },
  {
    version: '2.6.4.0.0.41',
    build: '69',
    date: 'November 10, 2026',
    title: 'Optimized Production Build 69 (versionName 2.6.4.0.0.41) — APK Size Reduction, Enhanced Stability & Winter-Ready Dispatch',
    features: [
      'Compiled production release v2.6.4.0.0.41 (Build 69) with Android Gradle Plugin 9.1.1, compileSdk 36 and minSdk 24 (full Android 7.0 Nougat support retained)',
      'APK size reduced from 35.3 MB to 31.7 MB — 10% smaller binary through optimized resource packaging and ProGuard shrinking',
      'Firebase Cloud Messaging push pipeline enhanced for high-priority OGRA daily rate and winter fuel price alert notifications',
      'Calibrated BLE flow-meter telemetry bridge optimized for cold-weather Bluetooth stability on live 0.01L digital dispenser metering',
      'Doorstep dispatch compliance unchanged: strict 5L–15L Max capacity with synchronized tariff (Rs. 300 flat up to 10L, Rs. 320–Rs. 400 for 11L–15L Max)'
    ]
  },
  {
    version: '2.6.4.0.0.38',
    build: '61',
    date: 'October 24, 2026',
    title: 'Verified Production Build 61 (versionName 2.6.4.0.0.38) — Android 7.0+ Compatibility Retention & Signed Binary Release',
    features: [
      'Compiled production release v2.6.4.0.0.38 (versionCode 61) with Android Gradle Plugin 9.1.1, compileSdk 36 and minSdk 24 (full Android 7.0 Nougat support retained)',
      'Signed universal APK refreshed at 35.3 MB (35,321,064 bytes) with published SHA-256 integrity hash f8236bf06c89...aadb for on-device verification',
      'Firebase Cloud Messaging push pipeline retained (ZyphuelFcmService, zyphuel_fcm_channel) for high-priority OGRA rate and dispatch alerts',
      'Calibrated BLE flow-meter telemetry bridge retained for live 0.01L digital dispenser metering on every doorstep delivery',
      'Doorstep dispatch compliance unchanged: strict 5L–15L Max capacity with synchronized tariff (Rs. 300 flat up to 10L, Rs. 320–Rs. 400 for 11L–15L Max)'
    ]
  },
  {
    version: '2.6.4.0.0.31',
    build: '59',
    date: 'October 13, 2026',
    title: 'Precision GPS Telemetry, Firebase Messaging Push Resilience & Android 16 Ready Architecture (Build 59)',
    features: [
      'Compiled production release v2.6.4.0.0.31 (Build 59) with Android Gradle Plugin 9.1.1 and Target SDK 36 (Android 15/16 Ready)',
      'Enhanced Location Foreground Service: Upgraded RiderLocationForegroundService with battery-conservative sub-meter GPS sector tracking across Lahore',
      'Firebase Cloud Messaging Resilience: Fortified ZyphuelFcmService and notification channels (zyphuel_fcm_channel) for high-priority lock-screen OGRA rate alerts',
      'Security & Cryptographic Integrity: Certified SHA-256 binary validation (e2ceae4...) and hardened BiometricPrompt authentication pipeline',
      'Calibrated Flow-Meter Synchronization: Optimized Bluetooth (BLE) telemetry bridge streaming live 0.01L positive displacement dispenser metering',
      'Doorstep Dispatch Compliance: Strict 5L–15L Max capacity safeguards with synchronized delivery tariff (Rs. 300 flat up to 10L, Rs. 320–Rs. 400 for 11L–15L Max)'
    ]
  },
  {
    version: '2.6.4.0.0.22',
    build: '50',
    date: 'October 4, 2026',
    title: 'Precision GPS Calibration, Android 16 Ready & Core Performance Optimization (Build 50)',
    features: [
      'Compiled production release v2.6.4.0.0.22 (Build 50) with Android Gradle Plugin 9.1.1 and Target SDK 36 (Android 15/16 Ready)',
      'Sub-meter GPS Pinning: Upgraded location engine for Lahore sector-level delivery accuracy with reduced battery consumption',
      'Enhanced Digital Dispenser Sync: Improved low-latency Bluetooth bridge for live flow-meter volumetric readings',
      'Security & Integrity Hardening: SHA-256 binary validation (10a23c3...) and zero-leak credential protection across telemetry pipelines',
      'Doorstep Delivery Pricing Alignment: Fixed Rs. 300.00 flat for 5L–10L, dynamic demand dispatch fee for 11L–15L Max'
    ]
  },
  {
    version: '2.6.4.0.0.16',
    build: '44',
    date: 'September 23, 2026',
    title: 'Startup Crash Fix, Zero Data Leak Safeguards, Real-Time Rider GPS & 15L Capacity Cap (Build 44)',
    features: [
      'Compiled production release v2.6.4.0.0.16 (Build 44) with Android Gradle Plugin 9.1.1 and Target SDK 36 (Android 15/16 Ready)',
      'Startup Crash Resolution: Eliminated launch-time NullPointerException on security/biometric state initialization for instant crash-free opening',
      'Zero Data Leak & Anti-Breach Safeguards: Enforced automated credential, token, and API key redaction in logging and anti-breach telemetry',
      'Live Rider GPS Tracking & Smooth Interpolation: Real-time driver coordinates published to Firestore with smooth map marker motion and camera lock prevention',
      'Doorstep Delivery Pricing Alignment: Fixed Rs. 300.00 flat for 5L–10L, dynamic demand dispatch fee for 11L–15L Max, with Cash on Delivery (COD) for 5–10L orders'
    ]
  },
  {
    version: '2.6.4.0.0.10',
    date: 'September 17, 2026',
    title: 'Core Telemetry Engine Upgrade, Live Flow-Meter Optimization & Multi-Sector Dispatch Sync',
    features: [
      'Compiled production release v2.6.4.0.0.10 with high-stability background daemon and enhanced APK security',
      'Optimized low-latency Rider Foreground GPS location service and real-time micro-refueler bowser radar tracking across all Lahore sectors',
      'Synchronized calibrated 0.01L digital flow-meter proofing with 2-hour automated OGRA daily fuel market rate push alerts',
      'Streamlined biometric one-tap checkout authorization (Fingerprint & Face Unlock) for lightning-fast order dispatch'
    ]
  },
  {
    version: '2.6.4.0.0.08',
    date: 'September 14, 2026',
    title: 'Precision Geolocation Telemetry, Dynamic Metering & Real-Time Dispatch Engine',
    features: [
      'Compiled production release v2.6.4.0.0.08 with enhanced runtime performance and security',
      'Refined real-time GPS location auto-pinning and low-latency micro-refueler bowser radar tracking across all Lahore sectors',
      'Synchronized digital metering validation with 2-hour automated OGRA market fuel rate push notifications',
      'Optimized biometric checkout authorization (Fingerprint & Face Unlock) and instant dispatch synchronization'
    ]
  },
  {
    version: '2.6.2',
    date: 'September 9, 2026',
    title: 'Real-Time Invoice Email Engine, High-Contrast Typography & Git Activity Graph',
    features: [
      'Instant HTML tax invoice email engine dispatched immediately to customer inboxes upon checkout',
      'High-contrast pure black typography across Drawer and Profile Settings for WCAG AAA legibility',
      '10-Category marketplace catalog for fuel, water, and automotive accessories with rapid quantity counters',
      '13-step interactive spotlight tour guide with animated onboarding walkthrough',
      'Automated repository engineering velocity chart and GitHub Actions telemetry pipeline'
    ]
  },
  {
    version: '2.3.0.1',
    date: 'September 5, 2026',
    title: 'Daily Fuel Pricing Engine, Biometric Security & Calibrated Telemetry',
    features: [
      'Synchronized with Pakistan OGRA Daily Fuel Pricing Mechanism with automated 2-hour market rate alerts',
      'Added biometric authentication (Fingerprint & Face Unlock) for secure, instantaneous checkout',
      'Engineered Rider Foreground GPS location service with low-latency live dispatch tracking across Lahore',
      'Multi-fuel live rate tracking (Super Euro-V Petrol, High-Octane 97, Euro-V Diesel, LPG Gas) with calibrated digital metering',
      'Upgraded Jetpack Compose Material 3 UI architecture with auto-pinning for Gulberg, DHA, Johar Town, Bahria Town & all Lahore sectors',
      'Encrypted local data storage (DataStore & Room) for offline order staging and zero-latency cloud sync'
    ]
  },
  {
    version: '1.5.0',
    date: 'August 18, 2026',
    title: 'Enhanced Core Telemetry Engine, Expanded Fleet Coverage & High-Speed GPS',
    features: [
      'Engineered high-accuracy GPS real-time auto-detection for all major Lahore sectors (Gulberg, DHA Phase 1-9, Johar Town, Model Town, Green Town, Bahria Town)',
      'Upgraded 2-hour automated market fuel price alert notification service with instant lock-screen push updates',
      'Integrated calibrated flow-meter digital receipt proofing with zero-latency cloud telemetry sync',
      'Optimized network payload, battery efficiency, and enhanced multi-fuel ordering for Petrol, Euro-V Diesel, High-Octane 97, and LPG Gas',
      'Performance update: Increased package features and updated release bundle size to 31.0 MB'
    ]
  },
  {
    version: '1.4.0',
    date: 'July 30, 2026',
    title: 'Live GPS Auto-Detection & 2-Hour Fuel Rate Push Alerts',
    features: [
      'Automatic GPS location detection & address pinning for Lahore',
      'Live fuel rate dashboard for Petrol (Rs 335.06/L), Diesel (Rs 390.62/L), HOBC 97 Octane (Rs 350/L), & LPG Gas',
      'Automated 2-hour market fuel rate push notification system & alert manager',
      'One-tap "Order Now" rapid refueler dispatch launcher'
    ]
  },
  {
    version: '1.2.0',
    date: 'July 2026',
    title: 'Smart Fleet GPS & Instant Digital Receipts',
    features: [
      'Enhanced real-time micro-refueler truck GPS tracking with live dispatch telemetry',
      'Instant digital invoice & flow-meter calibration proofing',
      'Optimized OTP login and 24/7 priority customer support'
    ]
  },
  {
    version: '1.1.0',
    date: 'May 2026',
    title: 'Automated Scheduled Orders & Fleet Management',
    features: [
      'Multi-vehicle corporate fleet fuel quota allocation',
      'Automated weekly generator refueling scheduler'
    ]
  }
];
