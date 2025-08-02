#!/bin/bash
# Start gradle build in the background
trap 'echo Shutting down...; kill $BUILD_PID $RUN_PID; exit 0' SIGTERM SIGINT


gradle build --no-daemon --continuous -xtest &
BUILD_PID=$!

gradle bootRun --no-daemon &
RUN_PID=$!

wait $BUILD_PID
wait $RUN_PID

