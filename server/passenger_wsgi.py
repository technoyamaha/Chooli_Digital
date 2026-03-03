import sys
import os

# This file is required by cPanel's Passenger to run Node.js apps
# It tells Passenger to use Node.js instead of Python

INTERP = "/usr/bin/node"
if sys.executable != INTERP:
    os.execl(INTERP, INTERP, *sys.argv)
