---
title: 存储
description: 如何使用 SQLite、PostgreSQL 或 MySQL 存储数据。
weight: 4
---

yarrss 将所有数据存储在数据库中。您可以通过设置 `-db` 标志（或 `YARRSS_DB` 环境变量）来选择 SQLite、PostgreSQL 或 MySQL。

## SQLite

SQLite 是默认选项，当 `-db` 的值为普通文件路径时使用。如果没有提供数据库路径，yarrss 会将数据存储在用户配置目录下的 `storage.db` 文件中：

- Linux - `$XDG_CONFIG_HOME/yarrss/storage.db`（或 `~/.config/yarrss/storage.db`）
- macOS - `~/Library/Application Support/yarrss/storage.db`
- Windows - `%AppData%\yarrss\storage.db`

要使用自定义 SQLite 文件：

{{< code "storage-sqlite.sh" >}}

SQLite 支持由 `mattn/go-sqlite3` 驱动提供。文件路径支持该驱动的[连接字符串参数](https://pkg.go.dev/github.com/mattn/go-sqlite3#readme-connection-string)。未提供参数时，yarrss 默认使用 `_journal=WAL&_sync=NORMAL&_busy_timeout=5000&cache=shared`。如果您传递自定义参数，将完全覆盖默认参数。

## PostgreSQL

当 `-db` 的值是以 `postgres://` 或 `postgresql://` 开头的连接字符串时，启用 PostgreSQL。

{{< code "storage-postgres.sh" >}}

数据库必须事先存在；yarrss 会在启动时自动创建并更新表结构。

PostgreSQL 支持由 `lib/pq` 驱动提供。连接字符串支持 URI 参数。有关选项的完整列表，请参阅 [lib/pq 连接配置](https://pkg.go.dev/github.com/lib/pq#Config)。

## MySQL

当 `-db` 的值是以 `mysql://` 或 `mariadb://` 开头的连接字符串时，启用 MySQL。

{{< code "storage-mysql.sh" >}}

数据库必须事先存在；yarrss 会在启动时自动创建并更新表结构。请使用有权限创建这些表的账号（或先用有权限的账号启动一次，再切换到受限账号）。

MySQL 支持由 `go-sql-driver/mysql` 驱动提供。连接字符串使用 URL 形式：

`mysql://user:password@host:port/dbname?option=value`

支持常用的 [go-sql-driver 参数](https://github.com/go-sql-driver/mysql#parameters)，例如 `tls`、`timeout`、`readTimeout`、`writeTimeout`。yarrss 会强制使用 `parseTime=true` 和 `loc=UTC`，以确保时间戳在各数据库之间保持一致。需要 MySQL 8.0+ 或 MariaDB 10.2+。