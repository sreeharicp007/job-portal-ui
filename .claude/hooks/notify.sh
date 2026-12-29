#!/bin/bash
# Notification hook: shows a desktop alert when Claude Code needs attention.
TITLE="Claude Code"
MESSAGE="Claude Code needs your attention"

case "$OSTYPE" in
  msys*|cygwin*)
    powershell.exe -Command "[System.Reflection.Assembly]::LoadWithPartialName('System.Windows.Forms'); [System.Windows.Forms.MessageBox]::Show('$MESSAGE', '$TITLE')"
    ;;
  *)
    # Skip quietly where notify-send is not installed (servers, macOS)
    if command -v notify-send >/dev/null 2>&1; then
      notify-send "$TITLE" "$MESSAGE"
    fi
    ;;
esac
