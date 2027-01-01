# Overdrive America on SideQuest

Everything needed to list and sideload Overdrive America through SideQuest.

## The package

| | |
|---|---|
| File | `CruisingUSA-Quest-1.0.1.apk` (in this folder) |
| Package name | `com.pengamepublishing.cruisingusa` |
| Version | 1.0.1 (version code 2) |
| Type | Meta Quest web app (Trusted Web Activity) that opens https://mrimagemakers.github.io/CrusingUSA/ in the Quest browser engine, so WebXR, controllers and updates all come from the live site |
| Signing certificate SHA-256 | `F8:34:8C:6E:C5:06:BB:B8:C1:44:CF:7F:F2:4F:5C:5D:73:91:9B:14:D1:1B:E7:BE:32:F8:EE:9F:6F:ED:70:A5` |
| Needs | Internet connection |

Game updates go live as soon as the website is updated. A new APK is only needed to change the app name, icon, package settings or start address. Every future APK must be signed with the same key (`cruising-usa-release.keystore`, kept outside Git) and have a higher version code, or Quest will refuse to install it over the old one.

### Remove the browser address bar

The app opens without an address bar once the root site proves it owns the app. Add this entry to `https://mrimagemakers.github.io/.well-known/assetlinks.json` (repository `Mrimagemakers/Mrimagemakers.github.io`), keeping the World of Coasters and Queen of the Seas entries already there:

```json
{
  "relation": ["delegate_permission/common.handle_all_urls"],
  "target": {
    "namespace": "android_app",
    "package_name": "com.pengamepublishing.cruisingusa",
    "sha256_cert_fingerprints": ["F8:34:8C:6E:C5:06:BB:B8:C1:44:CF:7F:F2:4F:5C:5D:73:91:9B:14:D1:1B:E7:BE:32:F8:EE:9F:6F:ED:70:A5"]
  }
}
```

## Install it on your own Quest first

1. Turn on Developer Mode for the headset in the Meta Horizon phone app (Menu → Devices → Headset settings → Developer mode).
2. Connect the Quest to your computer with a USB-C cable, put the headset on and allow USB debugging.
3. Open SideQuest on the computer, wait for the green dot (top left), then drag `CruisingUSA-Quest-1.0.1.apk` onto the SideQuest window.
4. On the Quest open **Library → Unknown Sources → Overdrive America**.

Check before listing: race start, steering, gas, brake, boost, pause, Enter VR, recenter (B), view change (Y), radio, the map (M or the controller's View button), and an Xbox/PlayStation controller if you have one.

## Listing (SideQuest developer portal)

Create the app at https://sidequestvr.com → Developer → Add App, then fill in:

**Name:** Overdrive America

**Summary:** Race coast to coast across 12 American worlds in VR: Pacific Coast to Alaska, with rivals, events, upgrades and live radio.

**Description:**
> One road. Twelve American worlds. Overdrive America is a cross-country driving game that runs from the Pacific Coast through the Redwoods, the Mojave, Monument Valley, the Rockies, the Great Plains, Chicago, Appalachia, Miami, the Bayou and New York, all the way to the Alaskan aurora.
>
> • Race seven rivals, cruise at your own pace, or take on short events with prizes
> • Unlock faster cars and upgrades as your driver levels up
> • Cockpit, hood and chase views, seat-height adjustment, one-button recenter and a comfort vignette
> • Live speedometer, road map and USA route map
> • Turn Up Radio: 30 live internet radio stations, from synthwave to jazz
> • Play with Touch controllers or an Xbox / PlayStation controller
> • Dynamic weather, day and night, and changing seasons along the route
>
> Made by PenGame Publishing, Atlanta.

**Category / tags:** Racing, Driving, Arcade, Simulation, WebXR

**Play modes:** Seated, Standing. Controllers: Touch controllers, Gamepad.

**Comfort:** Moderate (smooth forward motion; comfort vignette on by default; teleport not used).

**Price:** Free (Game Pass purchases happen on the website and are not sold through SideQuest).

**Age:** Everyone. No chat, no user-generated content. The optional radio streams live third-party stations.

**Images** (in `sidequest-media/`; key art: `quest-icons/keyart-1254.png`, banner: `banner-keyart-1920x1080.png`):
- App icon: `quest-icons/icon-512.png` (512×512)
- Cover / banner: `cover-1920x1080.png`
- Screenshots: `screenshot-*.png` (1920×1080). Captures taken in the headset look better: on the Quest, press the Meta button + trigger to take a screenshot, then find it in the Quest's Pictures folder from SideQuest's file manager.

**Upload:** upload the APK file directly, or paste its download address:
`https://github.com/Mrimagemakers/CrusingUSA/raw/main/quest-release/CruisingUSA-Quest-1.0.1.apk`

**Links:** Website https://mrimagemakers.github.io/CrusingUSA/ · Publisher https://pengamepublishing.com

## Copy and paste: SideQuest form fields

**App name**
```
Overdrive America
```

**Package name**
```
com.pengamepublishing.cruisingusa
```

**Version / release notes**
```
1.0.1 - First SideQuest release, with the new Overdrive America key art icon. 12 cross-country courses, races, cruise mode, events, car upgrades, Turn Up Radio, speedometer and maps, Touch controller and Xbox/PlayStation controller support.
```

**Summary (short description)**
```
Race coast to coast across 12 American worlds in VR, from the Pacific Coast to the Alaskan aurora, with rivals, events, upgrades and live radio.
```

**Full description**
```
One road. Twelve American worlds.

Overdrive America is a cross-country driving game that runs from the Pacific Coast through the Redwoods, the Mojave, Monument Valley, the Rockies, the Great Plains, Chicago, Appalachia, Miami, the Bayou and New York, all the way to the Alaskan aurora.

FEATURES
- Race seven rivals, cruise at your own pace, or take on short events with prizes
- Level up your driver to unlock faster cars and better upgrades
- Cockpit, hood and chase views, adjustable seat height, one-button recenter and a comfort vignette
- Live speedometer, road map and a USA route map
- Turn Up Radio: 30 live internet radio stations, from synthwave and hip-hop to jazz and country
- Dynamic weather, day and night along the route
- Play with Quest Touch controllers or an Xbox / PlayStation controller

CONTROLS (TOUCH CONTROLLERS)
Right trigger: gas | Left trigger: brake | Thumbstick: steer | Grip: boost
A: autopilot | B: recenter | X: next radio station | Y: change view

An internet connection is required.

Made by PenGame Publishing, Atlanta, Georgia.
```

**Tags**
```
racing, driving, arcade, cars, road trip, simulation, webxr, seated, gamepad
```

**Category**
```
Racing
```

**Comfort rating**
```
Moderate
```

**Play style / play area**
```
Seated, Standing (stationary)
```

**Supported input**
```
Touch controllers, Gamepad (Xbox / PlayStation)
```

**Supported headsets**
```
Meta Quest 2, Meta Quest 3, Meta Quest 3S, Meta Quest Pro
```

**Price**
```
Free
```

**Age rating / content**
```
Everyone. No violence, no chat, no user-generated content. Optional in-game radio plays live third-party internet radio stations.
```

**APK download link**
```
https://github.com/Mrimagemakers/CrusingUSA/raw/main/quest-release/CruisingUSA-Quest-1.0.1.apk
```

**Website**
```
https://mrimagemakers.github.io/CrusingUSA/
```

**Publisher / developer**
```
PenGame Publishing
```

**Publisher website**
```
https://pengamepublishing.com
```
