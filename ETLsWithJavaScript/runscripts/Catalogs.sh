#!/bin/bash
# Resolve paths relative to this script's location
SCRIPT_DIR="$(cd "$(dirname "$0")" && pwd)"
JSS_HOME="$(dirname "$SCRIPT_DIR")"
WORK_DIR="$JSS_HOME/scripts/catalogs"

cd "$WORK_DIR" || exit 1

java --enable-native-access=ALL-UNNAMED --sun-misc-unsafe-memory-access=allow -cp "$JSS_HOME/jss-1.2.jar:$JSS_HOME/jarlib/*" org.jss.jss "Catalogs.jss" "$@"

