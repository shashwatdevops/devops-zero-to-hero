# ============================================================
#  TaskFlow Frontend — Production Dockerfile
#  Serves the static site (HTML/CSS/JS) with Nginx.
# ============================================================

# Base image: minimal Alpine + Nginx, pinned to a specific
# version for reproducible builds (never use :latest in prod).
FROM nginx:1.27-alpine

# Image metadata (modern replacement for the deprecated MAINTAINER).
LABEL maintainer="Shashwat Khare <shashwatkhareit@gmail.com>" \
      description="TaskFlow static frontend served by Nginx"

# Remove Nginx's default welcome page so only our app is served.
RUN rm -rf /usr/share/nginx/html/*

# Use our own Nginx config (gzip, caching, SPA-style fallback).
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Copy only the static site into Nginx's web root.
# Being selective (+ .dockerignore) keeps the image small and clean.
COPY index.html style.css script.js /usr/share/nginx/html/
COPY assets/ /usr/share/nginx/html/assets/

# --- Run as the unprivileged `nginx` user (defence in depth) ------
# The base image ships an `nginx` user (uid 101). A non-root master
# process cannot bind ports < 1024, so we serve on 8080 (see nginx.conf)
# and grant that user write access to the only paths Nginx touches at
# runtime: its temp/cache dir and the master pid file. (Access/error
# logs are already symlinked to stdout/stderr in the base image.)
RUN chown -R nginx:nginx /usr/share/nginx/html /var/cache/nginx \
    && touch /var/run/nginx.pid \
    && chown nginx:nginx /var/run/nginx.pid
USER nginx

# Document the listening port (does NOT publish it — use -p at runtime).
EXPOSE 8080

# Tell Docker how to verify the container is actually serving requests.
# Use 127.0.0.1 (not "localhost") so wget targets IPv4 — Nginx's
# `listen 8080;` binds IPv4 only, and localhost may resolve to IPv6 [::1].
# `--spider` requests headers only; `|| exit 1` marks the container
# unhealthy when the request fails.
HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
  CMD wget -q --spider http://127.0.0.1:8080/ || exit 1

# Run Nginx in the foreground so it stays PID 1 and the container lives.
# Exec form = correct signal handling (graceful shutdown on SIGTERM).
CMD ["nginx", "-g", "daemon off;"]
