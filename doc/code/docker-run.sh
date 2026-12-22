docker run -d --name yarrss \
  -p 7070:7070 \
  -v yarrss-data:/data \
  ghcr.io/sangtd05/yarrss:latest
