
#!/usr/bin/env bash
set -euo pipefail

cd "$(dirname "$0")/.."

PIDFILE=".server.pid"

if [ ! -f "dist/index.html" ]; then
    echo "Erreur : compilation absente."
    echo "Exécute d'abord pnpm build."
    exit 1
fi

if [ -f "$PIDFILE" ]; then
    PID=$(cat "$PIDFILE")

    if kill -0 "$PID" 2>/dev/null; then
        echo "Serveur déjà démarré (PID: $PID)"
        exit 0
    fi

    rm -f "$PIDFILE"
fi

nohup ./node_modules/.bin/serve dist \
    -l tcp://0.0.0.0:5192 \
    > server.log 2>&1 < /dev/null &

PID=$!
echo "$PID" > "$PIDFILE"

echo "Serveur démarré."
echo "PID : $PID"
echo "Adresse : http://0.0.0.0:5192"
