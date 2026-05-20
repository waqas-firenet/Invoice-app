# Invoice App with Client Portal

Complete invoice management system with admin dashboard and client portal for job tracking.

## Features

### Admin Panel
- **Dashboard** - Overview with stats cards (jobs, clients, bank accounts, notifications)
- **Jobs Management** - Create jobs, update status with location tracking, automatic client notifications
- **Client Management** - Add clients, enable/disable portal access, generate portal links
- **Bank Account Management** - Add multiple bank accounts manually, set default account, delete accounts

### Client Portal
- **Secure Access** - Token-based authentication via unique portal links
- **Job Tracking** - View all jobs with status filters, detailed timeline with location history
- **Notifications** - Real-time notifications when job status changes (email + in-app)
- **Bottom Navigation** - Mobile-friendly toolbar with Home, Jobs, Notifications tabs
- **Fixed Bottom Toolbar** - Content padding ensures text is never hidden behind toolbar

### Notifications
- Automatic email notifications via Resend API when job status changes
- In-app notification center with unread badges
- Status updates include location information (Warehouse, Repair Center, etc.)

### Vercel Deployment
- Dynamic portal link based on hosting environment
- Auto-detects `VERCEL_URL` for preview deployments
- Supports custom domains via `NEXT_PUBLIC_PORTAL_DOMAIN`

## Tech Stack

- Next.js 14 (App Router)
- TypeScript
- Tailwind CSS
- Prisma ORM
- PostgreSQL
- NextAuth.js
- Resend (Email)

## Setup

### 1. Install Dependencies
```bash
npm install
```

### 2. Environment Variables
Copy `.env.example` to `.env.local` and fill in:

```env
# Database
DATABASE_URL="postgresql://user:password@localhost:5432/invoiceapp"

# NextAuth
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="your-secret-key-here"

# Email (Resend)
RESEND_API_KEY="re_xxxxxxxx"
FROM_EMAIL="notifications@yourdomain.com"

# Portal Domain (optional - auto-detected on Vercel)
NEXT_PUBLIC_PORTAL_DOMAIN=""
```

### 3. Database Setup
```bash
npx prisma db push
```

### 4. Create Admin User
```bash
# Use Prisma Studio or API to create first admin
npx prisma studio
```

### 5. Run Development Server
```bash
npm run dev
```

## Vercel Deployment

### Environment Variables in Vercel Dashboard
1. Go to Project Settings → Environment Variables
2. Add:
   - `DATABASE_URL` - Your database connection string
   - `NEXTAUTH_SECRET` - Random secret string
   - `RESEND_API_KEY` - For email notifications
   - `FROM_EMAIL` - Sender email address
   - `NEXT_PUBLIC_PORTAL_DOMAIN` - Your custom domain (optional)

### Build Settings
The `vercel.json` is already configured with:
- `prisma generate` in build command
- Next.js framework preset

## Portal Link Behavior

The portal link automatically adapts to the hosting environment:

| Environment | Portal Link |
|------------|-------------|
| Local Dev | `http://localhost:3000/portal` |
| Vercel Preview | `https://[project].vercel.app/portal` |
| Vercel Production | `https://yourdomain.com/portal` |
| Custom Domain | Uses `NEXT_PUBLIC_PORTAL_DOMAIN` |

## Job Status Flow

```
PENDING → RECEIVED_AT_WAREHOUSE → IN_REPAIR → REPAIR_COMPLETE → READY_FOR_DELIVERY → DELIVERED
```

Each status change:
1. Updates job in database
2. Creates log entry with timestamp
3. Sends notification to client
4. Triggers email via Resend

## Bank Account Management

- Add multiple bank accounts manually
- Set one as default for invoices
- Masked account numbers for security (****1234)
- Delete accounts when no longer needed

## Mobile Responsive

- Bottom toolbar navigation for client portal
- Safe area padding for iPhone notch
- Scrollable content with proper padding
- Touch-friendly buttons and cards

## File Structure

```
invoice-app/
├── app/
│   ├── api/
│   │   ├── auth/[...nextauth]/     # NextAuth configuration
│   │   ├── banks/                  # Bank account CRUD
│   │   ├── clients/               # Client CRUD + verify
│   │   ├── jobs/                  # Job CRUD + status updates
│   │   └── notifications/         # Notification management
│   ├── admin/
│   │   ├── banks/                 # Bank management UI
│   │   ├── clients/               # Client management UI
│   │   ├── jobs/                  # Job management UI
│   │   └── layout.tsx             # Admin layout with nav
│   ├── portal/
│   │   ├── jobs/                  # Client job list + detail
│   │   ├── notifications/         # Client notifications
│   │   └── layout.tsx             # Portal layout + bottom toolbar
│   ├── login/                     # Admin login page
│   ├── globals.css                # Global styles + toolbar fix
│   ├── layout.tsx                 # Root layout
│   └── page.tsx                   # Landing page
├── components/
│   └── providers.tsx              # NextAuth provider
├── lib/
│   ├── auth.ts                    # Auth configuration
│   ├── notifications.ts           # Notification service
│   ├── portal-config.ts           # Dynamic portal link
│   ├── prisma.ts                  # Prisma client
│   └── utils.ts                   # Utility functions
├── prisma/
│   └── schema.prisma              # Database schema
├── types/
│   └── index.ts                   # TypeScript types
└── vercel.json                     # Vercel deployment config
```

## License

MIT
