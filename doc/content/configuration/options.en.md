---
title: Options
description: Command line flags and their environment variable equivalents.
weight: 3
---

The server accepts options as command line arguments and/or environment variables.
A command line flag takes precedence over its environment variable.

| Flag         | Environment variable | Description                                                                  |
| ------------ | -------------------- | ---------------------------------------------------------------------------- |
| `-addr`      | `YARRSS_ADDR`          | Address to run the server on (default `127.0.0.1:7070`)                      |
| `-base`      | `YARRSS_BASE`          | Base path of the service URL                                                 |
| `-auth`      | `YARRSS_AUTH`          | Username and password in the format `username:password`                      |
| `-auth-file` | `YARRSS_AUTHFILE`      | Path to a file containing `username:password`. Takes precedence over `-auth` |
| `-cert-file` | `YARRSS_CERTFILE`      | Path to the TLS certificate file                                             |
| `-key-file`  | `YARRSS_KEYFILE`       | Path to the TLS key file                                                     |
| `-db`        | `YARRSS_DB`            | Storage file path                                                            |
| `-log-file`  | `YARRSS_LOGFILE`       | Path to the log file                                                         |
| `-client-timeout` | `YARRSS_CLIENT_TIMEOUT` | Overall HTTP timeout for feed and site fetches (default `30s`)     |
| `-open`      | —                    | Open the server in the browser                                               |

## HTTPS

Both `-cert-file` and `-key-file` are required to enable HTTPS.

## Timeout

`-client-timeout` accepts a human-readable duration such as `120s`, `2m` or `1m30s`. Increase it when slow upstreams (e.g. self-hosted feed generators) take longer than the default `30s` to respond.
