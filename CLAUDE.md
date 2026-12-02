# Notes for Claude Code sessions

## Commits

- The owner is the **author** of every commit; Claude stays the **committer**. In each fresh clone, before the first
  commit: `git config author.name "dev-Armaan"` and `git config author.email "134523744+dev-Armaan@users.noreply.github.com"`.
  Leave `user.name` / `user.email` as the session set them (Claude), so commits stay signed and show as Verified.
  Claude also goes in a `Co-Authored-By:` trailer. A commit should never be Claude's alone.
- A push to `main` deploys www.armaan.world. Push to `main` only when asked.
