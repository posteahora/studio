# PosteAhora Workflows & Tool Reference

This reference maps every publishing step of `personal-brand-os` to the PosteAhora connector (`https://mcp.posteahora.com/mcp`). Scheduling, Comment-to-DM and analytics happen there. The studio keeps the week's files (read and written with the `contentskills_*` brand workspace tools) and does not post anything itself.

> **Beginner Rule:** Keep tool names behind the scenes. Always report results to the user in plain, friendly language. Never dump raw JSON or expose API keys.

---

## 1. Connection check

Before any publishing step, call `list_accounts` on PosteAhora.

**Not connected:** never show an error, and **never ask the user to paste an API key into chat**. Deliver the work first (`calendar.md`, `post.md`, rendered slides and video, all visible on the Brand and posts page), then walk them through "Connecting PosteAhora" in the `post-scheduler` skill (`contentskills_get_skill {id: "post-scheduler"}`), one part at a time. The studio's **Connections** page shows the same steps with copy buttons.

**`Check my PosteAhora connection`:** call `list_accounts` and show a short summary: connected, then the accounts grouped by platform, with any that need reconnecting.

---

## 2. What worked lately, and links (Mode 2)

1. `list_accounts` shows which platforms are connected.
2. `get_analytics` shows which posts did best. Zero posts yet: skip quietly and build from the brand brief (`contentskills_get_brand_brief`).
3. When the user pastes a link, read the page yourself, pull the 3–5 sharpest facts, quotes or contrarian angles, and translate them through the brand brief before drafting. Keep the link as the source of every number.

---

## 3. Pictures and clips from a paid service (Mode 3)

**HARD SAFETY RULE:** Never spend credits without saying the cost and getting the user's confirmation.

Carousels and drawn videos are made here at no cost. When the user wants generated pictures or footage and has Higgsfield connected, follow "Connected services" in the `video-rules` playbook: the cost first, their yes, then the file comes in with `contentskills_import_media` (a project) or a brand upload (a post folder).

---

## 4. Sending carousels (PNGs) and videos (MP4s) to PosteAhora

The files are on the user's computer, in the post folder of the brand workspace (`weeks/YYYY-MM-DD/<day-folder>/slide-01.png` … or `video.mp4`). Their links open only there, so PosteAhora gets the file itself:

1. `contentskills_list_brand_files {prefix: "weeks/YYYY-MM-DD/<day-folder>"}` gives each file's path and exact `bytes`.
2. For each file in order: `create_upload_url {filename, sizeBytes, contentType}` on PosteAhora, then at once `contentskills_send_to_posteahora {uploadUrl, path}`. Keep the `publicUrl`.
3. Pass the `publicUrl`s in the same order as `mediaUrls`.
4. After scheduling, write `**Status:** Scheduled ✓` into that day's `post.md` and `calendar.md` with `contentskills_write_brand_file`.

---

## 5. Approval-gated scheduling (Mode 5)

**HARD SAFETY RULE:** Show the complete approval table, **naming the connected account**, so a post never goes to the wrong one, and wait for an explicit `yes`. Always schedule; publish at once only when asked to.

1. `list_accounts` maps each platform to its account.
2. For each approved post, `schedule_post`:
   - `accountMappings`: `[{ platform, username }]`, one entry per platform
   - `caption`, and `platformCaptions` where a platform gets its own text
   - `mediaUrls`, `mediaType`, `postType` (`reel` for a vertical video, `carousel` for slides); media is **required** on Instagram, TikTok, YouTube and Pinterest
   - `scheduledAt` and `timezone`. No time given: suggest one with `get_best_times` and say how sure it is
   - YouTube: `title` (≤ 100 characters), `platformOptions.youtube` `privacyStatus`, `categoryId`, `madeForKids`. TikTok: `platformOptions.tiktok.privacyLevel`. Pinterest: `platformOptions.pinterest.boardId` from `list_boards`
3. Check each with `get_post_status`. `pending_approval` means somebody in their team approves it first: say so.
4. Return a clean table (`Day | Platform | Account | Scheduled time | Status | Post ID`).

---

## 6. Optional Comment-to-DM (after scheduling)

On **Instagram** or **Facebook**, when the post asks people to comment a word:

1. Offer it once: *"Want everyone who comments **`<KEYWORD>`** to get your link in a private message automatically?"*
2. On a yes, confirm the keyword, the message (short, warm, human; 640 characters at most with a button), the public reply and the link.
3. Show all of it, wait for `yes`, then `create_automation {platform, kind: "comment_dm", name, keywords, dmText, dmButtons: [{title, url}], publicReplyText}`.
4. Say in plain words that it is on, and how to switch it off.

---

## 7. Weekly review (Mode 6)

When the user asks **`How did I do`** or **`Weekly review`**:

1. `get_analytics` on PosteAhora for the last 7–30 days.
2. No published posts yet: answer warmly and offer to show [references/sample-review.md](sample-review.md).
3. Group the results:
   - **Top 2–3 winners** (the number and *why* it worked: hook, format, pillar)
   - **Bottom 2–3** (what underperformed and what to drop)
   - **Next week** (exact changes of mix and topic)
4. Save to `weeks/YYYY-MM-DD/review.md` (`contentskills_write_brand_file`) AND append a short dated summary to `## What's Working` in the brand brief (`contentskills_get_brand_brief`, add the summary, then `contentskills_save_brand_brief` with the whole brief).
