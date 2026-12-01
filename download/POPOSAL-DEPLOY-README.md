# Publishing DeepMindQ/poposal — 2 ways

Local repo is fully ready: `main` (5 commits) + `gh-pages` (fresh static export,
basePath `/poposal`, verified) are staged and only need to be PUSHED.
The sandbox has no stored GitHub credentials, so pick one of:

## Option A — give the assistant a token (fastest)

1. GitHub → Settings → Developer settings → Personal access tokens
2. Fine-grained token → Repository access: `DeepMindQ/poposal`
   Permissions: **Contents: Read and write**
   (or a classic token with `repo` scope)
3. Paste it in chat; both branches get pushed immediately.

## Option B — push it yourself from your machine

1. Download `poposal-deploy.bundle` (this folder).
2. In a terminal:

```bash
git clone poposal-deploy.bundle poposal-push
cd poposal-push
git checkout main
git push https://github.com/DeepMindQ/poposal.git main gh-pages
```

3. Wait ~1 minute for GitHub Pages to rebuild, then hard-refresh:
   https://deepmindq.github.io/poposal/

## What is in the update

- Redesigned cover (Cover.tsx) and Library chrome refresh
- Break-even module rebuilt around the six-month consulting window
- Updated funding-ledger / timing / settlement / achievement screens
- New smaller `achala-uae-proposal-source.zip` download
- Build config: `STATIC_EXPORT=1 bunx next build` now reproduces the Pages export
