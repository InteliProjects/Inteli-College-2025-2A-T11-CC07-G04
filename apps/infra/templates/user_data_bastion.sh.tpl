#!/bin/bash
# User data script for bastion_k6 instance

# Ensure the script runs non-interactively
export DEBIAN_FRONTEND=noninteractive

# Update packages and install dependencies
sudo apt-get update
sudo apt-get install -y apt-transport-https software-properties-common wget dirmngr ca-certificates

# --- Grafana Setup ---
# Add Grafana GPG key and repository
sudo mkdir -p /etc/apt/keyrings/
wget -q -O - https://packages.grafana.com/gpg.key | gpg --dearmor | sudo tee /etc/apt/keyrings/grafana.gpg > /dev/null
echo "deb [signed-by=/etc/apt/keyrings/grafana.gpg] https://packages.grafana.com/oss/deb stable main" | sudo tee /etc/apt/sources.list.d/grafana.list

# --- k6 Setup ---
# Download and install k6 binary directly for reliability
while [ ! -e /usr/bin/snap ]; do sleep 1; done # wait for snap
sudo snap install k6

# --- InfluxDB v1 Setup ---
# Add InfluxDB GPG key and repository
wget -q -O - https://repos.influxdata.com/influxdb.key | gpg --dearmor | sudo tee /etc/apt/keyrings/influxdb-archive-keyring.gpg > /dev/null
echo "deb [signed-by=/etc/apt/keyrings/influxdb-archive-keyring.gpg] https://repos.influxdata.com/ubuntu focal stable" | sudo tee /etc/apt/sources.list.d/influxdb.list

# --- Installation ---
# Update all package lists and install all tools at once
sudo apt-get update
sudo apt-get install -y grafana influxdb influxdb-client

# --- Service Configuration ---
# Start and enable services
sudo systemctl start grafana-server
sudo systemctl enable grafana-server
sudo systemctl start influxdb
sudo systemctl enable influxdb

# --- Automatic Grafana & InfluxDB Configuration ---

# Wait for InfluxDB to be ready (will retry for ~30 seconds)
echo "Waiting for InfluxDB to start..."
for i in {1..15}; do
  if curl -s -o /dev/null -w "%%{http_code}" http://localhost:8086/ping | grep -q "204"; then
    echo "InfluxDB is up!"
    break
  fi
  sleep 2
done

# Create the 'k6' database in InfluxDB via its API
echo "Creating 'k6' database in InfluxDB..."
curl -i -XPOST http://localhost:8086/query --data-urlencode "q=CREATE DATABASE k6"

# Create directory for Grafana datasource provisioning
sudo mkdir -p /etc/grafana/provisioning/datasources

# Create the datasource YAML file using a heredoc
echo "Creating Grafana datasource provisioning file..."
sudo tee /etc/grafana/provisioning/datasources/influxdb.yaml > /dev/null <<EOF
apiVersion: 1
datasources:
  - name: InfluxDB-k6
    type: influxdb
    access: proxy
    url: http://localhost:8086
    database: k6
    isDefault: true
    editable: false
    jsonData:
      timeInterval: "10s"
EOF

# Restart Grafana to apply the new datasource
sudo systemctl restart grafana-server

# --- k6 Runner Script ---
# Create a helper script to run k6 tests with the correct output to InfluxDB
echo "Creating k6 runner script..."
sudo tee /usr/local/bin/run-k6.sh > /dev/null <<'EOF'
#!/bin/bash
set -e
if [ -z "$1" ]; then
  echo "Usage: $0 <path_to_k6_script.js>"
  exit 1
fi
K6_SCRIPT=$1
shift
# Run k6, sending results to the local InfluxDB.
# All additional arguments are passed to k6.
K6_INFLUXDB_ORGANIZATION="" K6_INFLUXDB_BUCKET="k6" K6_INFLUXDB_TOKEN="" k6 run "$K6_SCRIPT" -o influxdb=http://localhost:8086 "$@"
EOF

sudo chmod +x /usr/local/bin/run-k6.sh