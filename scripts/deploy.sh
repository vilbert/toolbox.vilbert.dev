#!/usr/bin/env bash
set -euo pipefail

PROJECT_NAME="toolbox.vilbert.dev"
TARGET_DIR="/opt/${PROJECT_NAME}"
SERVICE_NAME="toolbox-vilbert-dev.service"
REPO_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"

echo "==> Building ${PROJECT_NAME}..."
cd "${REPO_DIR}"
bun run build

echo "==> Stopping existing service..."
systemctl stop "${SERVICE_NAME}" 2>/dev/null || true

echo "==> Removing old deployment..."
rm -rf "${TARGET_DIR}"

echo "==> Copying standalone build to ${TARGET_DIR}..."
mkdir -p "${TARGET_DIR}"
cp -r "${REPO_DIR}/.next/standalone" "${TARGET_DIR}/"
cp -r "${REPO_DIR}/.next/static" "${TARGET_DIR}/.next/static"
cp -r "${REPO_DIR}/public" "${TARGET_DIR}/"

echo "==> Installing/updating systemd service..."
cat > "/etc/systemd/system/${SERVICE_NAME}" <<EOF
[Unit]
Description=${PROJECT_NAME}
After=network.target

[Service]
Type=simple
User=root
WorkingDirectory=${TARGET_DIR}
ExecStart=/usr/bin/node ${TARGET_DIR}/server.js
Restart=always
RestartSec=3
Environment=NODE_ENV=production
Environment=PORT=3000

[Install]
WantedBy=multi-user.target
EOF

systemctl daemon-reload
systemctl enable "${SERVICE_NAME}"
systemctl restart "${SERVICE_NAME}"

echo "==> ${PROJECT_NAME} deployed and running!"
systemctl status "${SERVICE_NAME}" --no-pager
