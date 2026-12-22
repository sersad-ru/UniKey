# UniKey
Additional keyboard for unicode characters.
<p align="center"><img src="img/main.png" width="400"/></p>


## Table of contents
* [Overview](#overview)
* [Hardware](#hardware)
* [Software](#software)
* [History](#history)


## Overview

This is a little keypad which helps to enter unicode symbols. It emulates `<Alt>+0+<Keypad>` sequence for Windows and `<Ctrl>+<Shift>+<u>` for Gnome. 
Of course it can send HTML `&#`-codes and [entities](https://en.wikipedia.org/wiki/List_of_XML_and_HTML_character_entity_references). 
You can specify [`HTML entities`](https://en.wikipedia.org/wiki/List_of_XML_and_HTML_character_entity_references) for keys in a 
separate array. If an entity is not specified, the `&#`-code will be sent. Otherwise, the [`HTML entity`](https://en.wikipedia.org/wiki/List_of_XML_and_HTML_character_entity_references) will be sent.

3-position switch helps to choose the mode. 
* First position (`green` LED) used (by default) for `Windows` mode.
* Second position (`red` LED) used for `HTML` mode.
* Middle position (`yellow` LED) used for `Gnome` mode.

Default behavior of switch and symbol codes for keys can be configured through [Serial port](#Serial-configuration).

The device implements HID protocol and needs no drivers for your OS.


## Hardware
The device is based on:
*  `Arduino Pro Micro ATMega32U4` 
*  16 keys width diodes
*  3-mode side switch
*  Red-green control LED

<p align="center"><img src="img/schematic.png"/></p>

<p align="center"><img src="img/without-case.jpg" width="400"/></p>


## Software
This device emulates a HID keyboard. When you press a key it emulates the key sequence (depended on mode-switch) to send the unicode symbol to your OS.

>*Note. When using this device with `Gnome`, make sure that the sequence `<Ctrl>+<Shift>+<u>` is not used by the active application for its own purposes.*

### Dependencies
1. [Arduino <Keyboard.h> library](https://docs.arduino.cc/libraries/keyboard/)
2. [ssMultiPrint libraty](https://github.com/sersad-ru/ssMultiPrint)
3. [ssExecutor library](https://github.com/sersad-ru/ssExecutor)


### Serial configuration
In addition to emulating HID devices, UniKey also sends and receives messages via a COM port. You can connect to it using any COM terminal program. Port specification: `9600 8N1`. This connection can be used to configure device settings.

>*Simple Ubuntu example:*
```
$minicom -D /dev/ttyACM0
<Ctrl>-A E  
<Ctrl>-A U  
...
<Ctrl>-A X
```

Available configuration commands are:

|Command|Params|Description|
|:---:|:---:|:---|
|`h`|none|Get the list of available commands|
|`?`|none|Get the version information and current configuration|
|`l`|none|Dispaly the keyboard layout|
|`&`|`F`|Reset the configuration to defaults. Example: `&F`|
|`t`|none|Turn on or off the test mode. In the test mode key numbers and unicode codes will be send only to COM-port. No key-sequence will be sent to the PC.|
|`g`|none|Swap `Windows` and `Gnome` mode between the `First` (`green` LED) and `Middle` (`yellow` LED) position of the mode-switch. The `Second` position (`red` LED) is always used for `HTML` mode.|
|`k`|`X=C`|Assign the code `C` to the `X` key. Example: `k0=169`. The code **169** (unicode symbol `©`) will be assigned to the key **0**.|
|`e`|`e=S`|Assign the `HTML entity` `S` to the `X` key. Example: `e0=&copy;`. The [`HTML entity`](https://en.wikipedia.org/wiki/List_of_XML_and_HTML_character_entity_references) `&copy;` (unicode symbol `©`) will be assigned to the key **0**. Maximum entity length: **28** characters. To delete [`HTML entity`](https://en.wikipedia.org/wiki/List_of_XML_and_HTML_character_entity_references) for key **0** use `e0=`.|

### Keyboard layout
```
┌─────┬─────┬─────┬─────┬─────┐
│ k00 │ k01 │ k02 │ k03 │     │
├─────┼─────┼─────┼─────┤     │
│ k04 │ k05 │ k06 │ k07 │     │
├─────┼─────┼─────┼─────┤     │
│ k08 │ k09 │ k10 │ k11 │     │
├─────┼─────┼─────┼─────┤     │
│ k12 │ k13 │ k14 │ k15 │     │
└─────┴─────┴─────┴─────┴─────┘ 

```

### Web configuration
A web-based configurator is available at [https://sersad-ru.github.io/UniKey/](https://sersad-ru.github.io/UniKey/). It works directly in the browser using the [Web Serial API](https://developer.mozilla.org/en-US/docs/Web/API/Web_Serial_API) and the same serial protocol (port specification: `9600 8N1`, the same commands as in the serial terminal). The page is static and requires no installation or drivers.

Features:
* connect to UniKey and read the device version, BuildID and current configuration;
* the 4x4 keyboard layout showing every key's symbol, Unicode code and HTML entity;
* a key editor with decimal/hex Unicode input, pasting a character, and a local HTML5 named character references table (2125 entities) that substitutes entities for matching codes and back;
* drafts with **Apply all** (writes `kN=C` and `eN=S` commands to the device, reports which keys were applied if an error occurs);
* switching the green light mode (`WIN`/`GNOME`), resetting to defaults, and exporting/importing the configuration as JSON;
* test mode (`t`) with live highlighting of pressed keys;
* a terminal and log for sending raw serial commands;
* English and Russian interface (`EN | RU`).

The page requires a desktop browser with Web Serial API support: Chrome/Edge 89+ or Firefox 151+. It must be opened over HTTPS or `localhost` (both GitHub Pages and `localhost` work).

**Ubuntu and snap Chromium:** if Chromium/Chrome is installed as a snap, its sandbox hides serial devices and the port selection dialog shows *"No compatible devices found"*. Connect the `raw-usb` interface once and restart the browser:

```sh
sudo snap connect chromium:raw-usb
```

After that `/dev/ttyACM0` becomes accessible to Chromium. The `serial-port` interface cannot be connected on regular Ubuntu (it requires a slot provided by an Ubuntu Core/gadget device), and the snap build of Firefox has no serial/USB interface at all — use a non-snap Firefox (official tarball or Mozilla APT repository) or Chromium with `raw-usb` connected.

## History
* 2.0 - [Web configurator](https://sersad-ru.github.io/UniKey/) was added. 2026-12-22.
* 2.0 - [`HTML entities`](https://en.wikipedia.org/wiki/List_of_XML_and_HTML_character_entity_references) was added. 2026-03-24.
* 1.0 - First stable release. 2025-05-26.
