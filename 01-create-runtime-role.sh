#!/bin/sh
set -eu
: "${IKOSA_APP_DB_PASSWORD:?IKOSA_APP_DB_PASSWORD is required}"
psql --username "$POSTGRES_USER" --dbname "$POSTGRES_DB" \
  --set=ON_ERROR_STOP=1 \
  --set=app_password="$IKOSA_APP_DB_PASSWORD" <<'SQL'
CREATE ROLE ikosa_app LOGIN PASSWORD :'app_password' NOSUPERUSER NOCREATEDB NOCREATEROLE NOINHERIT;
SQL
