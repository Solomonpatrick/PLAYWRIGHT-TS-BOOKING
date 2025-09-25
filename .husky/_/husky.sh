#!/bin/sh

if [ -z "$husky_skip_init" ]; then
  debug () {
    [ -n "$HUSKY_DEBUG" ] && echo "husky:debug $1"
  }
  readonly hook_name="$(basename "$0")"
  debug "starting $hook_name..."
  if [ "$HUSKY" = "0" ]; then
    debug "HUSKY is disabled, skipping hook"
    exit 0
  fi
  if [ -f ~/.huskyrc ]; then
    debug "sourcing ~/.huskyrc"
    . ~/.huskyrc
  fi
  export readonly husky_skip_init=1
  sh -e "$0" "$@"
  exitCode=$?
  debug "$hook_name hook finished with exit code $exitCode"
  exit $exitCode
fi