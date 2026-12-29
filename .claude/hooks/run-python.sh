#!/bin/bash
# Runs Python 3 with the given arguments on Windows (Git Bash), Linux and macOS.
# On Windows, python3 can be a Microsoft Store stub, so use the py launcher.
case "$OSTYPE" in
  msys*|cygwin*) exec py -3 "$@" ;;
  *) exec python3 "$@" ;;
esac
