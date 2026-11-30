#!/usr/bin/env bash
# Checks infra/ without Cloudflare credentials: format, schema validation and tflint.
set -euo pipefail

terraform fmt -check -diff -recursive infra
terraform -chdir=infra init -backend=false -input=false >/dev/null
terraform -chdir=infra validate
tflint --chdir=infra
