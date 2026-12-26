# The render worker: this repository's worker code plus a set-up copy of its
# pipeline (ffmpeg, its Python environments, headless Chrome).
#
#   docker buildx build -f packages/worker-render/Dockerfile -t contentskills-worker-render .

FROM node:22-bookworm-slim AS build
WORKDIR /app
COPY package.json package-lock.json turbo.json tsconfig.base.json ./
COPY packages ./packages
# Build, then keep only what the worker needs at run time.
RUN npm ci && npx turbo run build --filter=@contentskills/worker-render \
    && npm prune --omit=dev --workspace @contentskills/worker-render --include-workspace-root

FROM node:22-bookworm-slim
# ffmpeg and git for the pipeline; the libraries headless Chrome needs; Mesa for
# the shader transitions (OpenGL 3.3 in software) and a virtual display for them,
# because the pipeline asks for its OpenGL context through X; espeak for the local voice; a
# compiler, because some Python packages build from source on arm64.
# yt-dlp: the pipeline's `style from <link>` downloads a reference reel with it.
RUN apt-get update && apt-get install -y --no-install-recommends \
      ca-certificates curl git git-lfs unzip ffmpeg espeak-ng build-essential pkg-config \
      libnss3 libatk1.0-0 libatk-bridge2.0-0 libcups2 libdrm2 libxkbcommon0 libxcomposite1 \
      libxdamage1 libxfixes3 libxrandr2 libgbm1 libasound2 libpango-1.0-0 libcairo2 fonts-liberation \
      libegl1 libgl1 libgl1-mesa-dri libglx-mesa0 libosmesa6 xvfb xauth \
      yt-dlp \
    && rm -rf /var/lib/apt/lists/*
COPY --from=ghcr.io/astral-sh/uv:latest /uv /usr/local/bin/uv

RUN useradd --create-home worker
USER worker
WORKDIR /home/worker

# The pipeline, with its tools installed once at build time.
# The same folders `npm run pipeline:sync` copies into .pipeline/ on a developer's machine.
COPY --chown=worker library pipeline/library
COPY --chown=worker pipeline pipeline/pipeline
COPY --chown=worker templates pipeline/templates
COPY --chown=worker examples pipeline/examples
COPY --chown=worker settings pipeline/settings
COPY --chown=worker style pipeline/style
COPY --chown=worker dashboard pipeline/dashboard
COPY --chown=worker docs/readme pipeline/docs/readme
COPY --chown=worker skills/personal-brand-os/scripts pipeline/skills/personal-brand-os/scripts
RUN cd pipeline && printf '{"name":"contentskills-pipeline","private":true,"type":"module"}\n' > package.json && node pipeline/setup.mjs

# The pipeline is pointed at a wrapper around Chrome (chrome-wrapper.sh). It sends
# the browser's traffic through the worker's filtering proxy, and decides whether
# Chrome keeps its own sandbox: that needs user namespaces, which Docker's default
# seccomp profile forbids, so it is on only when the container is started with
# `--security-opt seccomp=seccomp/chrome.json -e CHROME_SANDBOX=1`.
COPY --chown=worker packages/worker-render/chrome-wrapper.sh /home/worker/chrome
RUN chmod +x /home/worker/chrome \
    && echo "$(find /home/worker/pipeline/.tools/browser -name chrome-headless-shell -type f | head -1)" > /home/worker/chrome-bin

# The worker itself belongs to root and lives outside its user's home, so nothing a job runs can change it.
COPY --from=build /app/node_modules /app/node_modules
COPY --from=build /app/packages/worker-render/dist /app/packages/worker-render/dist
COPY --from=build /app/packages/worker-render/package.json /app/packages/worker-render/package.json
ENV NODE_ENV=production \
    PIPELINE_DIR=/home/worker/pipeline \
    WORKER_CACHE_DIR=/home/worker/cache \
    CHROME_PATH=/home/worker/chrome
WORKDIR /app/packages/worker-render
# Start a virtual display first, so the shader engine can open an OpenGL context,
# then become the worker (so it receives the stop signal and can finish its job).
# The worker's settings hold its database and storage keys. Linux lets a process
# read the environment of any other of the same user, except one started from a
# file that user may run but not read: so the worker runs from such a copy of
# Node, and the display is started without the settings. --disable-sigusr1: no
# other process may open the worker's debugger. own-secrets.ts checks all this.
# The start script belongs to root too: a restarted container runs it again.
USER root
RUN install -o root -g root -m 0711 "$(command -v node)" /usr/local/bin/worker-node \
    && printf '#!/bin/sh\nenv -i PATH="$PATH" HOME="$HOME" Xvfb :99 -screen 0 1280x1024x24 -nolisten tcp >/dev/null 2>&1 &\nexport DISPLAY=:99\nexport CHROME_BIN="$(cat /home/worker/chrome-bin)"\nexec /usr/local/bin/worker-node --disable-sigusr1 dist/index.js\n' > /usr/local/bin/start-worker \
    && chmod 0755 /usr/local/bin/start-worker
USER worker
CMD ["/usr/local/bin/start-worker"]
