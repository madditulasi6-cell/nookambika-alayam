# Sri Sri Sri Nookambika Ammavari Alayam — Devotee Portal Roadmap
- **Address:** Palla Vari Veedhi, Old Gajuwaka Junction - 530026
- **Managed by:** Chinni Krishna Youth Members
- **Stack (Free):** VS Code, HTML/CSS/JS, PWA (`manifest.json` + `sw.js`), Supabase (PostgreSQL + Auth), GitHub, Vercel
- **Constraints:** No Google Maps; PhonePe UPI QR + UTR manual verification; no Google Business Profile required for launch
- **Active Visual Direction:** Dark navy + blue text (with earlier Sandstone/Terracotta notes for Annadanam & Cultural Events if re-enabled)

## Build Checklist
1. Create `index.html`, `style.css`, `script.js`, `manifest.json`, `sw.js`, and `qr-phonepe.png`.
2. Run the SQL script in Supabase SQL Editor (stores `project_roadmap` + core tables + RLS).
3. Paste Supabase Project URL & anon key in `script.js`.
4. Push to GitHub and deploy on Vercel.
5. Test login, PhonePe UTR submission, Copy Address, WhatsApp share, and "Add to Home Screen".