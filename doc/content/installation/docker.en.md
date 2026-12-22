---
title: Docker
description: Run yarrss in a Docker container with a persistent volume.
weight: 3
---

The image is available on [GitHub Container Registry](https://github.com/sangtd05/yarrss/pkgs/container/yarrss).

Pull the image from the registry:

{{< code "docker-pull.sh" >}}

Run the container:

{{< code "docker-run.sh" >}}

The database is stored in the volume `yarrss-data`.

The image sets `YARRSS_ADDR=0.0.0.0:7070` and `YARRSS_DB=/data/yarrss.db`. Add [command-line options]({{< relref "command-line" >}}) after the image name or as `YARRSS_*` environment variables (`-e`); both override these defaults.

## Docker Compose with PostgreSQL

To run yarrss with PostgreSQL, use a `docker-compose.yml` file:

{{< code "docker-compose.yml" >}}

Start the services:

{{< code "docker-compose-up.sh" >}}
