# Quick Start Guide

## 1. Start Server
```bash
npm run dev
```

## 2. Login as Super Admin
- URL: `http://localhost:3000/admin/login.html`
- Email: `ofwonoalex256@gmail.com`
- Password: `alexkochens274!FPsAdmin`

## 3. Access Super Admin Dashboard
- Auto redirect to: `http://localhost:3000/admin/superadmin.html`
- View dashboard statistics
- Manage other admins

## 4. Create New Admin
1. Click "Admin Management" 
2. Click "Invite Admin"
3. Enter email and select role
4. New admin gets email invite
5. They click link and set password

## 5. Dashboard Features
- View revenue, orders, customers
- See sales charts
- Check recent activity
- Reset metrics if needed

## 6. Troubleshooting
- Port in use: `lsof -ti:3000 | xargs kill -9`
- Database issues: Check .env file
- Login fails: Use exact credentials above

## Files to Check
- `/docs/ADMIN_SYSTEM.md` - Full documentation
- `/docs/admin_database.drawio` - Database structure
- `/docs/admin_flow.drawio` - User flow diagram