#!/bin/bash
set -e

export DH_USER=t11m7g4
export TAG=v1

docker login -u $DH_USER # digitar a senha da conta que está pinned no slack

# first build (can do all simultaenously)
docker build -t $DH_USER/ms_user:$TAG -f apps/backend/ms_user/Dockerfile apps/backend/ms_user
docker build -t $DH_USER/ms_notifications:$TAG -f apps/backend/ms_notifications/Dockerfile apps/backend/ms_notifications
docker build -t $DH_USER/ms_events:$TAG -f apps/backend/ms_events/Dockerfile apps/backend/ms_events

# done one at a time
docker push $DH_USER/ms_user:$TAG
docker push $DH_USER/ms_notifications:$TAG
docker push $DH_USER/ms_events:$TAG
