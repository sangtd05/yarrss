---
title: Storage
description: How to store your data with SQLite, PostgreSQL or MySQL.
weight: 4
---

yarrss stores all data in a database. You can choose between SQLite, PostgreSQL
and MySQL by setting the `-db` flag (or the `YARRSS_DB` environment variable).

## SQLite

SQLite is the default and is used when the `-db` value is an ordinary file path.
If no database path is given, yarrss stores the data in a `storage.db` file inside
the user's config directory:

- Linux - `$XDG_CONFIG_HOME/yarrss/storage.db` (or `~/.config/yarrss/storage.db`)
- macOS - `~/Library/Application Support/yarrss/storage.db`
- Windows - `%AppData%\yarrss\storage.db`

To use a custom SQLite file:

{{< code "storage-sqlite.sh" >}}

SQLite support is backed by the `mattn/go-sqlite3` driver. The file path accepts
the [connection string arguments](https://pkg.go.dev/github.com/mattn/go-sqlite3#readme-connection-string)
of that driver. When no arguments are given, yarrss applies the defaults
`_journal=WAL&_sync=NORMAL&_busy_timeout=5000&cache=shared`. If you pass your
own arguments, they replace the defaults entirely.

## PostgreSQL

PostgreSQL is enabled when the `-db` value is a connection string that starts
with `postgres://` or `postgresql://`.

{{< code "storage-postgres.sh" >}}

The database must already exist; yarrss creates and updates the tables
automatically on startup.

PostgreSQL support is backed by the `lib/pq` driver. The connection string
supports URI parameters. For a full list of options, see the
[lib/pq connection configuration](https://pkg.go.dev/github.com/lib/pq#Config).

## MySQL

MySQL is enabled when the `-db` value is a connection string that starts with
`mysql://` or `mariadb://`.

{{< code "storage-mysql.sh" >}}

The database must already exist; yarrss creates and updates the tables
automatically on startup. Use credentials that can create those tables (or
run yarrss once with an account that can, before switching to a limited one).

MySQL support is backed by the `go-sql-driver/mysql` driver. The connection
string uses URL syntax:

`mysql://user:password@host:port/dbname?option=value`

Supported options include the usual
[go-sql-driver parameters](https://github.com/go-sql-driver/mysql#parameters)
such as `tls`, `timeout`, `readTimeout` and `writeTimeout`. yarrss always forces
`parseTime=true` and `loc=UTC` so timestamps stay consistent across databases.
MySQL 8.0+ or MariaDB 10.2+ is required.
