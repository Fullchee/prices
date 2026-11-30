variable "account_id" {
  description = "Cloudflare account ID, shown on the Workers & Pages overview."
  type        = string
}

variable "allowed_emails" {
  description = "Emails that may sign in to the app."
  type        = list(string)

  validation {
    condition     = length(var.allowed_emails) > 0
    error_message = "List at least one email, or nobody can sign in."
  }
}
