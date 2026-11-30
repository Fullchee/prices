# scripts/sync-access-vars.ts copies these into wrangler.jsonc.

output "access_aud" {
  value = cloudflare_zero_trust_access_application.prices.aud
}

output "access_team_domain" {
  value = data.cloudflare_zero_trust_organization.team.auth_domain
}
