DOWNLOAD_DIR="./downloaded"

mkdir -p "$DOWNLOAD_DIR"

resp=$(curl http://127.0.0.1:5050/downloadAsync -s -OJ --output-dir "$DOWNLOAD_DIR")
echo "${resp}"
