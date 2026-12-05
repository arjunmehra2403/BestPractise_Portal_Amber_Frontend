# BP Portal – Frontend (Next.js 14 + Tailwind + RTK Query)

```
app/
  login/                 Login page
  (admin)/admin/         Admin dashboard: overview, practices, users, history
  (user)/user/           User dashboard: feed, submit, my-practices
components/
  common/   Modal, Avatar, Badge, Spinner, QueryState, PageHeader
  layout/   Sidebar, AdminSidebar, UserSidebar, Topbar, DashboardShell
  practice/ PracticeCard, StatusBadge        (shared)
  admin/    ReviewItem, RejectModal, CreateUserForm, UserTable, ...
  user/     FeedCard, AdoptModal, SubmitPracticeForm, MyPracticeItem
store/api/  baseApi, authApi, practiceApi (user), adminApi (admin)
lib/        constants, utils (getErrorMessage), notify (run() + toast)
hooks/      useAuthGuard (role protection)
```
Setup: `cp .env.example .env.local && npm i && npm run build && npm start`
