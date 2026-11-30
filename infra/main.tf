# Wrangler owns the Worker's code, bindings and settings; Terraform owns what wrangler can't configure.
# See docs/adr/0002-terraform-owns-access-and-d1.md.

data "cloudflare_worker" "prices" {
  account_id = var.account_id
  worker_id  = "prices"
}

data "cloudflare_zero_trust_organization" "team" {
  account_id = var.account_id
}

# Created by `wrangler d1 create` before Terraform existed; wrangler.jsonc pins this ID.
import {
  to = cloudflare_d1_database.prices
  id = "${var.account_id}/1e2ea1c8-f1fb-44da-9519-7c706235c787"
}

resource "cloudflare_d1_database" "prices" {
  account_id = var.account_id
  name       = "prices"

  lifecycle {
    prevent_destroy = true
  }
}

resource "cloudflare_zero_trust_access_policy" "owner" {
  account_id = var.account_id
  name       = "prices: owner"
  decision   = "allow"
  include    = [for email in var.allowed_emails : { email = { email = email } }]
}

resource "cloudflare_zero_trust_access_application" "prices" {
  account_id = var.account_id
  name       = "prices"
  type       = "self_hosted"
  # A grocery-aisle app shouldn't ask for a PIN every day.
  session_duration = "720h"

  destinations = [{ type = "worker", worker_id = data.cloudflare_worker.prices.id }]
  policies     = [{ id = cloudflare_zero_trust_access_policy.owner.id, precedence = 1 }]
}
