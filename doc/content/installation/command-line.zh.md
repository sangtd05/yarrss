---
title: 终端
description: 将 yarrss 作为服务器运行，并从任何浏览器访问。
weight: 2
---

## 下载

从[发布页面](https://github.com/sangtd05/yarrss/releases/latest)下载命令行版本。文件名不包含 `_gui`。

| 操作系统 | 架构 | 下载 |
|---|---|---|
| macOS | Apple Silicon | [yarrss_darwin_arm64.zip](https://github.com/sangtd05/yarrss/releases/latest/download/yarrss_darwin_arm64.zip) |
| macOS | Intel | [yarrss_darwin_amd64.zip](https://github.com/sangtd05/yarrss/releases/latest/download/yarrss_darwin_amd64.zip) |
| Windows | ARM64 | [yarrss_windows_arm64.zip](https://github.com/sangtd05/yarrss/releases/latest/download/yarrss_windows_arm64.zip) |
| Windows | x86-64 | [yarrss_windows_amd64.zip](https://github.com/sangtd05/yarrss/releases/latest/download/yarrss_windows_amd64.zip) |
| Linux | ARM64 | [yarrss_linux_arm64.zip](https://github.com/sangtd05/yarrss/releases/latest/download/yarrss_linux_arm64.zip) |
| Linux | ARMv7 | [yarrss_linux_armv7.zip](https://github.com/sangtd05/yarrss/releases/latest/download/yarrss_linux_armv7.zip) |
| Linux | x86-64 | [yarrss_linux_amd64.zip](https://github.com/sangtd05/yarrss/releases/latest/download/yarrss_linux_amd64.zip) |

## 运行

启动服务器：

{{< code "command-line-run.sh" >}}

服务器默认监听 `127.0.0.1:7070`。yarrss 会自动将数据存储在用户配置文件夹中。

## 示例

在所有网络接口上运行服务器并启用密码保护：

{{< code "command-line-auth.sh" >}}

在浏览器中打开 `http://host:7070`，使用 `alice` / `secret` 登录。