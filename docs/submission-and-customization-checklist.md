# Customization, Hosting & Submission Checklist

OpenSesame's application guide explicitly notes:
> *"Applications without an accessible link will not be reviewed. Please check that the link opens without a login."*

Follow this 10-minute checklist before pasting your link into Greenhouse.

---

## 1. Personalize Your Real Details (Required — 3 minutes)
- [ ] Open `web/index.html` in Chrome/Edge/Firefox.
- [ ] Click **Customize** in the top bar (or the amber draft banner).
- [ ] Replace **every placeholder**:
  - Full Name, Headline, University/Program & Grad Year, Target Term
  - Email, LinkedIn URL, GitHub/Portfolio URL
  - Q1 summary & 3–5 year goal (make it sound like *your* voice!)
  - Q2 **STAR Story** (Situation, Task, Action, **real measurable Result**) — never leave `[Replace with...]` text in a final submission!
- [ ] Click **Save & Update Page**. (Confirm the top `[Draft]` banner disappears.)
- [ ] Optional: Click **Export JSON** to back up your profile text.
- [ ] Open `presentation/deck.html` from the same folder and verify Slides 1, 3, 5, and 12 show your real info.

---

## 2. Export Backup PDF Deck (2 minutes)
- [ ] Open `presentation/deck.html` (after personalizing).
- [ ] Click **Print PDF** (`Ctrl+P`).
- [ ] Set Destination: **Save as PDF**, Layout: **Landscape**, Paper size: **Letter / A4** (or default `@page` 13.333 × 7.5 in), Margins: **None**, **Background graphics: ON**.
- [ ] Save as `YourName-OpenSesame-AI-Intern-Project.pdf` and inspect all 12 slides visually.

---

## 3. Pick One Free, Zero-Login Hosting Option (3 minutes)

### Option A — **Netlify Drop (Fastest, no Git required)**
1. Copy your folder somewhere clean containing `web/` (rename `web/index.html` as root OR deploy the whole `opensesame-ai-intern-project/` folder and share `/web/`).
2. Better: copy the contents of `web/` + `presentation/` + `docs/` + `README.md` into one deploy folder with `index.html` at the root — *or* simply drag the `opensesame-ai-intern-project` folder onto https://app.netlify.com/drop (verify relative links `../presentation/deck.html` work cleanly when visiting `https://<site>.netlify.app/web/`).
3. Test the public URL in an **Incognito** window.

### Option B — **GitHub Pages (Best for showing Python CLI + unit tests!)**
1. Create a public repo (e.g., `opensesame-sesamelens`).
2. Push this entire project folder.
3. Enable **Settings → Pages → Deploy from branch (`main` / `/ (root)`)**.
4. Share your live link (`https://<username>.github.io/opensesame-sesamelens/web/`) — reviewers can *both* play with the live demo *and* inspect `sesamelens-cli/` + passing tests!
5. Note: On a hosted site, **edit `web/data.js` (`defaultProfile`) directly** before pushing so *every visitor* sees your real name & STAR story (remember `localStorage` only persists in your own browser!).

### Option C — **Video + PDF (Simplest OpenSesame format)**
1. Record a **2:30–4:15 video** using `docs/video-script-and-storyboard.md`.
2. Upload to **YouTube (Unlisted)** or **Google Drive (Anyone with link can view)**.
3. Optionally share the exported 12-slide PDF in the video description.

---

## 4. Critical Reminder Before Sharing Public URL!
Because `localStorage` stays **only on your computer**, if you host `web/index.html` publicly on Netlify/GitHub Pages/Vercel, edit **`defaultProfile`** inside `web/data.js` (and default text inside `presentation/deck.html`) with your real name, school, links, and STAR story, and set `isDraft: false`!

---

## 5. Final Incognito QA Before Submitting
- [ ] Link opens cleanly in an **Incognito / Private browser window** with **zero login prompt**.
- [ ] All 3 OpenSesame questions are clearly answered (Q1 career fit, Q2 strengths + real example, Q3 AI build + future of learning & work).
- [ ] Live SesameLens demo works: switching docs changes charts, clicking **Apply Plain-Language Rewrites** jumps score `63 → 86`, quiz buttons show citations, export buttons download files.
- [ ] Zero `[Your Name]` or `[Draft]` placeholders remain visible anywhere.
- [ ] LinkedIn, GitHub, and email links all work properly.
- [ ] Greenhouse application form has the **exact verified public URL** pasted cleanly.
