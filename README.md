# The Wild Oasis

A hotel-management dashboard for managing cabins, bookings, check-in and check-out, and property settings. It is built with React, TypeScript, and Supabase.

## Overview

The app uses a feature-oriented structure. Route-level pages compose feature components; feature hooks manage server state with TanStack Query; service modules manage Supabase communications; and shared components are in the `src/ui` folder.

## Key Features

### Operations

- View dashboard booking, sales, check-in, and occupancy metrics; filter the dashboard by the last 7, 30, or 90 days
- Review today's check-in and check-out activity, a sales chart that separates total and extras sales, and a stay-duration chart
- Browse bookings, filter by status, sort by date or amount, and view booking details
- Check guests in and out from booking workflows
- Create, edit, duplicate, and delete cabins, including uploading cabin images
- Update hotel settings
- Switch between light and dark themes; the selected theme is saved locally
- Load bundled sample data for development and testing using the sidebar uploader

The app uses TanStack Query for fetching, caching, and mutation flows, and toast notifications for operation feedback.

### Authentication and access control

- Sign in with an email and password using Supabase Auth
- Load the current Supabase user to determine whether a session is authenticated
- Create user accounts from the Users screen
- Update the signed-in user's name, avatar, and password from Account settings
- Sign out of the current session
- Protect the application routes: unauthenticated visitors are redirected to `/login`, and a loading indicator is shown while the user is checked

The route guard currently checks whether a user is authenticated; it does not implement role-based permissions. Client-side route protection is not a substitute for backend authorization. Configure Supabase Row Level Security (RLS) policies to control access to database rows and storage objects.

## Tech Stack

- React 19
- TypeScript
- Vite
- React Router DOM
- React Query (TanStack Query)
- Supabase JavaScript client
- Styled Components
- React Hook Form
- Heroicons
- React Hot Toast

## Project Structure

```text
src/
├── App.tsx
├── main.tsx
├── features/
│   ├── authentication/     # Login form and user/session hooks
│   ├── bookings/
│   ├── cabins/
│   ├── check-in-out/
│   ├── dashboard/
│   └── settings/
├── pages/
│   └── ...                 # Route-level screens
├── services/
│   ├── apiBookings.ts
│   ├── apiCabins.ts
│   ├── apiSettings.ts
│   ├── apiAuth.ts
│   └── supabase.ts
├── ui/
│   ├── ProtectedRoute.tsx
│   └── ...                 # Shared components and primitives
├── hooks/                  # Shared React hooks
├── utils/
│   ├── constants.ts
│   ├── helpers.ts
│   └── types.ts
├── styles/
│   └── GlobalStyles.ts
└── data/                   # Local sample data and image assets
```

## Data and Backend Integration

The app uses Supabase for authentication, persistence, and image storage. The client is initialized in `src/services/supabase.ts` and the project expects these environment variables:

```env
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_PUBLISHABLE_KEY=your_supabase_anon_key
```

The service modules access these Supabase resources:

- `cabins`, `bookings`, `guests`, and `settings` tables
- `cabin-images` storage bucket for cabin photos
- Supabase Auth for sign-in and current-user lookup

The sidebar's sample-data uploader replaces existing cabins, guests, and bookings with bundled sample records. Its bookings-only action replaces the bookings data. Use these controls only with a development or test project, not production data.

## Setup Instructions

1. Clone the repository.
2. Install dependencies:

```bash
npm install
```

3. Create a `.env` file in the project root and add the Supabase variables listed above.
4. Start the app in development mode:

```bash
npm run dev
```

5. Open the local Vite URL shown in the terminal.

## Available Scripts

```bash
npm run dev      # starts the Vite development server
npm run build    # performs TypeScript build and production bundle
npm run preview  # serves the built project locally
npm run lint     # runs ESLint validation
```

## Application Flow

When changing a feature, follow its existing flow:

1. `src/App.tsx` defines routes and application-wide providers.
2. A route component in `src/pages` composes the screen from feature components.
3. Feature components in `src/features/<feature>` render the UI and use feature hooks.
4. Feature hooks own TanStack Query reads or mutations and call functions in `src/services`.
5. Service modules perform Supabase requests; shared UI, types, and helpers belong in `src/ui` and `src/utils`.

For example, the bookings screen is routed from `App.tsx` to `pages/Bookings.tsx`, which renders `features/bookings/BookingTable.tsx`; its data hook calls `services/apiBookings.ts`.

### Menus and modals

`Menus.Button` closes its menu when clicked. Keep a `Modal.Window` as a sibling of `Menus.List` (inside the same `Modal`), not as a child of the list. The list is unmounted when the menu closes, so placing the modal window inside it can delay or prevent the modal from appearing.

## Current Status

The project is under active development. The dashboard, bookings, cabins, check-in/check-out, settings, account, and users routes are nested under the authenticated application layout; login is available outside that protected route group. Check the relevant page, feature, and service code to understand the current behavior before extending a workflow.

## License

This project is currently for educational and portfolio use unless otherwise specified by the repository owner.
