---
title: Terminal
description: Run yarrss as a server and access it from any browser.
weight: 2
---

## Download

Download the command line version from the [releases page](https://github.com/sangtd05/yarrss/releases/latest). The file name does not contain `_gui`.

| OS | Architecture | Download |
|---|---|---|
| macOS | Apple Silicon | [yarrss_darwin_arm64.zip](https://github.com/sangtd05/yarrss/releases/latest/download/yarrss_darwin_arm64.zip) |
| macOS | Intel | [yarrss_darwin_amd64.zip](https://github.com/sangtd05/yarrss/releases/latest/download/yarrss_darwin_amd64.zip) |
| Windows | ARM64 | [yarrss_windows_arm64.zip](https://github.com/sangtd05/yarrss/releases/latest/download/yarrss_windows_arm64.zip) |
| Windows | x86-64 | [yarrss_windows_amd64.zip](https://github.com/sangtd05/yarrss/releases/latest/download/yarrss_windows_amd64.zip) |
| Linux | ARM64 | [yarrss_linux_arm64.zip](https://github.com/sangtd05/yarrss/releases/latest/download/yarrss_linux_arm64.zip) |
| Linux | ARMv7 | [yarrss_linux_armv7.zip](https://github.com/sangtd05/yarrss/releases/latest/download/yarrss_linux_armv7.zip) |
| Linux | x86-64 | [yarrss_linux_amd64.zip](https://github.com/sangtd05/yarrss/releases/latest/download/yarrss_linux_amd64.zip) |

## Run

Start the server:

{{< code "command-line-run.sh" >}}

The server listens on `127.0.0.1:7070` by default. yarrss stores the data automatically in the user config folder.

## Example

Run the server on all interfaces with password protection:

{{< code "command-line-auth.sh" >}}

Open `http://host:7070` in a browser and sign in with `alice` / `secret`.
