# Project TODO — Shadow Leads CRM

A polished, elegant leads & contacts management web app inspired by Klaviyo's premium feel.

## Data & Backend
- [x] Add `contacts` table (name, phone, email, notes, status, lastContactedAt, ownerId)
- [x] Add `activity_log` table (contactId, type [call|text|note|status_change|created], detail, createdAt, actorId)
- [x] Generate Drizzle migration and apply via webdev_execute_sql
- [x] Server query helpers for contacts CRUD, activity log, dashboard stats, CSV import
- [x] tRPC router: `contacts.list` with search / filter / sort
- [x] tRPC router: `contacts.create`, `contacts.update`, `contacts.delete`
- [x] tRPC router: `contacts.byId` (returns contact + activity log)
- [x] tRPC router: `contacts.logActivity` (call / text / note / status_change)
- [x] tRPC router: `contacts.importCsv` (bulk upload)
- [x] tRPC router: `stats.overview` (Total Leads, Contacted Today, Pending Follow-Ups)
- [x] tRPC router: `auth.unlockConfidential` (password gate, password = imsasucks)

## Frontend
- [x] Premium ivory/ink theme with Fraunces display + Inter UI typography
- [x] DashboardLayout sidebar nav: Overview, Contacts, Import
- [x] Overview page with stats: Total Leads, Contacted Today, Pending Follow-Ups
- [x] Status pipeline visualization (New, Contacted, Follow-Up, Closed)
- [x] Contacts table: search, status filter, sortable columns (name, status, last contacted, createdAt)
- [x] Add/Edit/Delete contact via modal forms with validation
- [x] Contact detail page with full profile, pipeline switcher, notes, activity log
- [x] Click-to-call via `tel:` link (auto-logs activity)
- [x] One-click SMS via `sms:` link with pre-filled body (auto-logs activity)
- [x] Password-gated reveal popup for phone & email (password: imsasucks)
- [x] CSV import page with drag-drop, paste, preview, and confirm
- [x] Empty states, loading skeletons, toasts for actions

## Testing
- [x] Vitest: password gate accepts `imsasucks`, rejects others (server/auth.unlockConfidential.test.ts)
- [x] Existing auth.logout test passes

## Polish & Delivery
- [x] Verify all flows in preview
- [x] Save checkpoint before delivery
