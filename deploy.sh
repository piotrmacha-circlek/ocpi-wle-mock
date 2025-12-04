#!/usr/bin/env bash

REMOTE="root@ocpi-wle-mock.piotrmacha.pl"
TARGET="/opt/ocpi-wle-mock"

rsync -avz ./ ${REMOTE}:${TARGET}/ --exclude 'node_modules' --exclude '.git' --exclude 'deploy.sh' --delete

ssh ${REMOTE} "cd ${TARGET} && docker compose up -d --build"