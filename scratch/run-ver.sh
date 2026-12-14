#!/bin/sh
cd "$(dirname "$0")/.." || exit 1
node scratch/dump-ver.mjs
