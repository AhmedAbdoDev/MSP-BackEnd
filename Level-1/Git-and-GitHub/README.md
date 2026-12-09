# Joint MSP Session — Git & GitHub

> [!IMPORTANT]
> **Full Workshop Repository & Slides:** All presentation slides, command cheat sheets, and live demo files are hosted in the dedicated cross-track repository:
> **[➡️ Open MSP-Git-GitHub-Workshop Repository](https://github.com/AhmedAbdoDev/MSP-Git-GitHub-Workshop)**

- **Track:** Cross-Committee Shared Session (All MSP Tech Club - ASU Tracks)
- **Speakers:** [Ahmed Abd El-Latif](https://github.com/AhmedAbdoDev) & Mostafa Medhat
- **Role in Backend Track:** Core prerequisite required for managing source code, submitting upcoming Backend tasks/projects via GitHub repositories, and collaborating on team milestones.

---

## Overview

Delivered as a joint technical session across all **MSP Tech Club - ASU** committees between Session 03 and Session 04, this workshop covers the complete version control workflow from local command-line fundamentals to collaborative team workflows on GitHub.

Mastering these tools is mandatory for all Backend trainees moving forward, as upcoming project milestones and assignments require structured Git commit history, `.gitignore` hygiene, branching, and GitHub repository submissions.

---

## Topics Covered

### Part 1 — Git & Terminal Fundamentals *(Presented by Mostafa Medhat)*
- **Terminal Basics:** Navigating directories and managing files (`ls`, `cd`, `mkdir`, `touch`, `rm`, `clear`).
- **Version Control Concepts:** Understanding Local, Centralized, and Distributed VCS architectures.
- **Repository & Identity Setup:** Configuring global Git user credentials (`git config`) and initializing repositories (`git init`).
- **Tracking & Snapshots:** Working Directory vs. Staging Area (`git status`, `git add`), creating descriptive checkpoints (`git commit -m`), and inspecting history (`git log`).
- **Local History Management:** Undoing uncommitted/local mistakes safely using `git reset`.

### Part 2 — GitHub & Team Collaboration *(Presented by Ahmed Abd El-Latif)*
- **Remote Repositories:** Connecting local repositories to GitHub (`git remote add origin`), pushing branches (`git push -u origin main`), and cloning (`git clone`).
- **Repository Hygiene (`.gitignore`):** Excluding `node_modules/`, `.env` secrets, build outputs, and OS/log files from version control.
- **Parallel Development:** Creating and switching branches (`git branch`, `git checkout -b`), pulling remote updates (`git pull`), and merging branches (`git merge`).
- **Pull Requests (PRs) & Code Review:** Fork-and-branch collaboration model and submitting Pull Requests for review.
- **Merge Conflicts & Safe Team Rollbacks:** Resolving same-line conflict markers (`<<<<<<<`, `=======`, `>>>>>>>`) and undoing pushed commits without rewriting shared history (`git revert`).

---

## Official Workshop Repositories & Resources

| Resource | Description | Direct Link |
|----------|-------------|-------------|
| **Main Workshop Repository** | Complete session guide, presentation slides, command cheat sheet, and live demo starter files | [MSP-Git-GitHub-Workshop ↗](https://github.com/AhmedAbdoDev/MSP-Git-GitHub-Workshop) |
| **Hands-On Playground** | Interactive sandbox repository used during the session for practicing forks, branches, and Pull Requests | [MSP-Git-Playground ↗](https://github.com/AhmedAbdoDev/MSP-Git-Playground) |

---

## Back to Track Dashboard

- [Level 1 — Backend Development Overview](../README.md)