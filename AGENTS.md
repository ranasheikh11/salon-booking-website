# website/AGENTS.md — Customer Website (React) Engineering & UI/UX Standards

Follow all root `../AGENTS.md` rules plus these strict website rules:

---

## 1. Architecture & Code Rules

1. **Feature-First Structure (`src/features/<name>/`):**
   - Organize by feature (`salon_overview`, `barbers`, `services`, `serial_booking`, `serial_tracker`), with shared infrastructure in `src/core/` and store in `src/app/store.js`.
2. **Strict 120-Line Max Per File:**
   - Every `.jsx` / `.tsx` / `.js` / `.ts` file MUST be **120 lines or fewer**.
   - Split large pages/sections into small focused components inside `features/<name>/widgets/`.
3. **Redux Toolkit + Custom `networkCaller`:**
   - Use `@reduxjs/toolkit` + `react-redux` (`useAppDispatch`, `useAppSelector`) with `createAsyncThunk`.
   - Never call `axios` or `fetch` inside JSX components or slices directly; route all API calls through `src/core/network/networkCaller.js` and feature `api/` modules.
   - Sync live updates (`salon:status_updated`, `seat:updated`, `barber:updated`, `serial:created`, `serial:updated`, `serial:day_reset`) via Socket.IO into Redux state.
4. **Custom Shared Widgets Only (`src/core/widgets/`):**
   - Always use `AppButton`, `AppTextField`, `AppCard`, `AppLoader`, and `AppSnackbar` across all pages—no scattered raw styled buttons, inputs, or spinners.

---

## 2. Human-Crafted UI/UX Design Rules (Zero "AI-Generated" Look)

1. **No AI-Template Clichés:**
   - **Never** use neon purple/cyan dark-mode gradients, glowing borders, heavy glassmorphism blurs, emoji clutter in headings/buttons, or generic SaaS landing-page hero blocks.
   - Design like a real **modern Bangladeshi grooming studio / barbershop**—warm, clean, trustworthy, and effortless to understand.
2. **Global Color System (Matte Charcoal & Warm Gold — 60-30-10):**
   - Always use global color tokens from `src/index.css` (`@theme`) & `src/core/theme/colors.js` (`bg-bg`, `bg-surface`, `bg-card`, `border-line`, `text-ink`, `text-muted`, `bg-accent`, `text-accent`)—never hardcode ad-hoc hex colors in feature components.
   - **60% Surface:** Matte Obsidian (`#141413`), Elevated Charcoal (`#1E1D1A`), and Dark Card (`#252420`) with hairline `1px` borders (`#34322C`).
   - **30% Ink:** Warm Ivory (`#F5F0E6`) and Warm Stone (`#A6A095`).
   - **10% Accent:** Warm Barbershop Gold (`#C89B5C`, hover `#D6AB6E`) with dark `#141413` button text.
   - **Status Pills:** Subtle dark-tinted semantic badges (`Open`, `Break`, `Closed`)—never bright neon blocks.
3. **Typography, Bangla UI & Mobile-First Scannability:**
   - **Full Bangla UI:** Every visible label, button, status badge, validation message, error alert, and empty state MUST be in natural, everyday **Bangla (বাংলা)**.
   - Use clean Bangla + Latin typography (`Hind Siliguri`, `Plus Jakarta Sans`, `sans-serif`) with `tabular-nums` for `৳` rates, seat counts, and serial `#` tokens.
   - Within **2 seconds** of opening the site on mobile, a customer must clearly see: (1) খোলা/বিরতি/বন্ধ স্ট্যাটাস, (2) খালি সিট ও চলমান সিরিয়াল, (3) সার্ভিস ও রেট, and (4) একটি সহজ **সিরিয়াল নিন** বাটন।
   - Keep cards uncluttered (`16px–24px` padding) with generous whitespace and real Cloudinary photos.
