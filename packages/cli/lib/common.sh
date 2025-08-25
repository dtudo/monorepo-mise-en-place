#!/usr/bin/env bash

# shellcheck disable=SC2034 # unused vars

log() {
	printf '%s\n' "$*"
}

error() {
	log "$1" >&2
	exit 1
}

confirm() {
	local prompt=${1:-"Continue?"}
	read -r -p "$prompt [y/N] " ans
	[[ $ans =~ ^[Yy]$ ]]
}
