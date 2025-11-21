# Booking website ui for events and occurances

## Folder structure
```
frontend/
├── public/
│   └── index.html
├── src/
│   ├── assets/
│   │   └── logo.svg
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Header.tsx
│   │   │   ├── Footer.tsx
│   │   │   └── Sidebar.tsx
│   │   ├── ui/
│   │   │   ├── Button.tsx
│   │   │   ├── Input.tsx
│   │   │   ├── Modal.tsx
│   │   │   └── Spinner.tsx
│   │   └── common/
│   │       ├── EventCard.tsx
│   │       ├── TicketCard.tsx
│   │       ├── QRCodeDisplay.tsx
│   │       └── ProtectedRoute.tsx
│   ├── features/
│   │   ├── auth/
│   │   │   ├── LoginPage.tsx
│   │   │   ├── RegisterPage.tsx
│   │   │   ├── ForgotPassword.tsx
│   │   │   └── authService.ts
│   │   ├── events/
│   │   │   ├── EventListPage.tsx
│   │   │   ├── EventDetailPage.tsx
│   │   │   ├── CreateEventPage.tsx
│   │   │   ├── EditEventPage.tsx
│   │   │   └── eventService.ts
│   │   ├── bookings/
│   │   │   ├── BookingPage.tsx
│   │   │   ├── BookingSuccessPage.tsx
│   │   │   └── bookingService.ts
│   │   ├── tickets/
│   │   │   ├── MyTicketsPage.tsx
│   │   │   ├── TicketDetailsPage.tsx
│   │   │   └── ticketService.ts
│   │   ├── payments/
│   │   │   ├── PaymentPage.tsx
│   │   │   ├── PaymentSuccess.tsx
│   │   │   └── paymentService.ts
│   │   ├── dashboard/
│   │   │   ├── OrganizerDashboard.tsx
│   │   │   ├── EventAnalyticsPage.tsx
│   │   │   └── dashboardService.ts
│   │   └── admin/
│   │       ├── AdminDashboard.tsx
│   │       ├── ManageUsersPage.tsx
│   │       ├── ApproveEventsPage.tsx
│   │       └── adminService.ts
│   ├── hooks/
│   │   ├── useAuth.ts
│   │   ├── useFetch.ts
│   │   └── useLocalStorage.ts
│   ├── lib/
│   │   ├── apiClient.ts             # Axios config
│   │   ├── formatDate.ts            # Date formatter
│   │   └── barcodeGenerator.ts      # QR/barcode utils
│   ├── pages/                       # Optional if not using file-based routing
│   │   └── index.tsx                # Redirect to homepage or login
│   ├── routes/
│   │   └── AppRoutes.tsx            # React Router routes
│   ├── services/                    # Backend API calls grouped logically
│   │   ├── userService.ts
│   │   ├── fileUploadService.ts
│   │   └── analyticsService.ts
│   ├── state/
│   │   ├── store.ts                 # Zustand or Redux store config
│   │   ├── authSlice.ts
│   │   └── eventSlice.ts
│   ├── types/
│   │   ├── event.ts
│   │   ├── ticket.ts
│   │   ├── user.ts
│   │   └── api.ts
│   ├── theme/
│   │   ├── tailwind.config.ts
│   │   └── colors.ts
│   ├── i18n/
│   │   └── en.json                  # English translations (optional)
│   ├── App.tsx                      # App layout with routes
│   ├── main.tsx                     # Entry point
│   └── index.css                    # Global styles
├── .env
├── tsconfig.json
├── tailwind.config.ts
└── vite.config.ts                  # or webpack.config.js
```