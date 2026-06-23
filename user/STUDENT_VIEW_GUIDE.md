# Portal Akademik SMA Budi Murni 1 Medan - User Guide

## Overview
Portal Akademik SMA Budi Murni 1 Medan is a comprehensive web-based academic management system with two distinct user interfaces:

1. **Admin Interface** - For Super Admin users to manage the entire system
2. **Student Interface** - For students to view their academic information

## How to Access

### Landing Page
When you first access the application, you'll see a **Role Selection** page where you can choose your role:

- **Super Admin** - Access the administrative dashboard
- **Siswa (Student)** - Access the student portal

---

## Admin Interface

### Access Route: `/admin`

### Features Available:
✅ **Fully Implemented:**
- Dashboard with statistics and analytics
- Credit Point Management (CRUD operations)
- Student Master Data management
- Reporting Dashboard with charts and analytics

🚧 **Coming Soon:**
- Data Guru (Teacher Management)
- Data Kelas (Class Management)
- Data Mata Pelajaran (Subject Management)
- Data Tahun Ajaran (Academic Year)
- Data Jenis Pelanggaran (Violation Types)
- Absensi (Attendance)
- Nilai Akademik (Academic Grades)
- Manajemen User (User Management)
- Pengaturan (Settings)

### Admin Navigation:
The admin sidebar includes:
- Dashboard
- All master data management sections
- Credit point management
- Attendance tracking
- Academic grades
- Reports and analytics
- User management
- Settings
- Logout button (returns to role selection)

---

## Student Interface

### Access Route: `/student`

### Features Available:

#### ✅ Fully Implemented Pages:

1. **Dashboard Siswa** (`/student`)
   - Personal statistics (Credit Points, Attendance, Academic Average)
   - Credit point trend chart
   - Attendance trend chart
   - Recent violations list
   - Recent grades list
   - School announcements

2. **Kredit Poin Saya** (`/student/kredit-poin`)
   - Total credit points with progress bar
   - Monthly increase tracking
   - Category breakdown (Kedisiplinan, Kerapian, Akademik)
   - Complete violation history table
   - Search and filter functionality
   - Warning alerts when approaching limits
   - Export functionality

3. **Profil Saya** (`/student/profil`)
   - Personal information (Name, NIS, NISN, Birth info)
   - Contact information (Phone, Email)
   - Parent/Guardian information
   - Academic information (Class, Major, Homeroom Teacher)
   - Academic summary (Average, Attendance, Ranking)
   - Profile photo upload

#### 🚧 Coming Soon Pages:

4. **Absensi Saya** (`/student/absensi`)
   - Attendance history
   - Monthly attendance statistics
   - Absence reasons tracking

5. **Nilai Akademik** (`/student/nilai`)
   - Subject grades
   - Exam results
   - Academic reports

6. **Jadwal Pelajaran** (`/student/jadwal`)
   - Daily class schedule
   - Weekly timetable

7. **Pengumuman** (`/student/pengumuman`)
   - School announcements
   - Important notices
   - Academic calendar events

### Student Navigation:
The student sidebar includes:
- Dashboard (personal overview)
- Kredit Poin Saya (my credit points)
- Absensi Saya (my attendance)
- Nilai Akademik (academic grades)
- Jadwal Pelajaran (class schedule)
- Pengumuman (announcements)
- Profil Saya (my profile)
- Logout button (returns to role selection)

---

## Student Interface Features in Detail

### 1. Dashboard
The student dashboard provides a comprehensive overview:

**Summary Cards:**
- Credit Points: Shows current points out of 100 with status badge (Baik/Good, Perlu Perhatian/Needs Attention, Kritis/Critical)
- Attendance Percentage: Shows current semester attendance rate
- Academic Average: Shows current GPA/average score
- Academic Status: Shows enrollment status

**Analytics Charts:**
- Credit Point Trend: 4-month bar chart showing violation points accumulation
- Attendance Trend: 4-month line chart showing attendance (Hadir/Present, Izin/Permission, Sakit/Sick)

**Recent Data:**
- Latest 3 violations with points and dates
- Latest 5 grades with subject and score

**Announcements:**
- Important school announcements with priority badges
- Event dates and descriptions

### 2. Credit Points Page
Detailed credit point tracking system:

**Summary:**
- Total points with progress bar
- Points remaining before reaching limit
- Monthly increase/decrease
- Total violation count

**Category Breakdown:**
- Visual breakdown by category (Kedisiplinan/Discipline, Kerapian/Neatness, Akademik/Academic)
- Points per category with progress bars

**Violation History Table:**
- Complete list of all violations
- Searchable by violation type, category, or teacher
- Filterable data
- Export functionality
- Details include: Date, Time, Violation type, Category, Points, Reporting teacher, Notes

**Warning System:**
- Automatic alerts when points ≥50
- Sanksi (Sanctions) information:
  - ≥80 points: Written warning
  - ≥100 points: Suspension

### 3. Profile Page
Complete student information management:

**Personal Information:**
- Full name
- NIS (Student ID Number)
- NISN (National Student ID)
- Birth place and date
- Gender
- Religion
- Address

**Contact Information:**
- Phone number
- Email address

**Parent/Guardian Information:**
- Father's details (name, occupation, phone, education)
- Mother's details (name, occupation, phone, education)

**Academic Information:**
- Current class
- Major/Department
- Year of entry
- Homeroom teacher
- Academic status

**Academic Summary:**
- Current average grade
- Attendance percentage
- Credit points
- Class ranking

---

## Design Principles

Both interfaces follow the same design system:
- **Primary Color:** Blue (#3B82F6)
- **Background:** White with light gray (#F9FAFB)
- **Style:** Clean, modern, minimalist, professional
- **Layout:** Card-based with soft shadows and rounded corners
- **Suitable for:** Formal academic institution

### Responsive Design
- Desktop-first approach
- Optimized for large screens
- Fixed sidebar navigation
- Scrollable content areas

---

## Mock Data

The student interface uses the following mock student data:
- **Name:** Ahmad Santoso
- **NIS:** 2024001
- **Class:** XII IPA 1
- **Total Credit Points:** 31/100
- **Attendance:** 94%
- **Academic Average:** 84.6

You can easily modify this data in the respective component files.

---

## Navigation Between Roles

### From Admin to Landing Page:
Click the "Keluar" (Logout) button in the admin sidebar

### From Student to Landing Page:
Click the "Keluar" (Logout) button in the student sidebar

### From Landing Page to Admin:
Click on the "Super Admin" card or the "Masuk sebagai Admin" button

### From Landing Page to Student:
Click on the "Siswa" card or the "Masuk sebagai Siswa" button

---

## Routes Reference

### Landing & Auth
- `/` - Role Selection page

### Admin Routes
- `/admin` - Admin Dashboard
- `/data-siswa` - Student Master Data
- `/kredit-poin` - Credit Point Management
- `/laporan` - Reporting Dashboard
- `/data-guru` - Teacher Management (Coming Soon)
- `/data-kelas` - Class Management (Coming Soon)
- `/data-mapel` - Subject Management (Coming Soon)
- `/tahun-ajaran` - Academic Year (Coming Soon)
- `/jenis-pelanggaran` - Violation Types (Coming Soon)
- `/absensi` - Attendance (Coming Soon)
- `/nilai-akademik` - Academic Grades (Coming Soon)
- `/manajemen-user` - User Management (Coming Soon)
- `/pengaturan` - Settings (Coming Soon)

### Student Routes
- `/student` - Student Dashboard ✅
- `/student/kredit-poin` - My Credit Points ✅
- `/student/profil` - My Profile ✅
- `/student/absensi` - My Attendance (Coming Soon)
- `/student/nilai` - Academic Grades (Coming Soon)
- `/student/jadwal` - Class Schedule (Coming Soon)
- `/student/pengumuman` - Announcements (Coming Soon)

---

## Technical Implementation

### Technologies Used:
- **Framework:** React with TypeScript
- **Routing:** React Router v6
- **Styling:** Tailwind CSS v4
- **Charts:** Recharts
- **Icons:** Lucide React
- **UI Components:** Custom shadcn/ui components

### File Structure:
```
src/app/
├── components/
│   ├── Sidebar.tsx              # Admin sidebar
│   ├── StudentSidebar.tsx       # Student sidebar
│   ├── TopNavbar.tsx            # Admin navbar
│   ├── StudentTopNavbar.tsx     # Student navbar
│   └── ...other components
├── pages/
│   ├── Dashboard.tsx            # Admin dashboard
│   ├── CreditPointManagement.tsx
│   ├── StudentMasterData.tsx
│   ├── ReportingDashboard.tsx
│   ├── RoleSelection.tsx        # Landing page
│   └── student/
│       ├── StudentDashboard.tsx
│       ├── StudentCreditPoints.tsx
│       ├── StudentProfile.tsx
│       └── ComingSoonStudent.tsx
└── routes.tsx                    # Route configuration
```

---

## Future Enhancements

### Student Interface:
1. Implement Attendance tracking page
2. Implement Academic Grades page
3. Implement Class Schedule page
4. Implement Announcements page
5. Add real-time notifications
6. Add file upload for assignments
7. Add parent/guardian access
8. Add mobile responsive design

### Admin Interface:
1. Complete all "Coming Soon" pages
2. Add advanced filtering and search
3. Add bulk operations
4. Add data export (Excel, PDF)
5. Add email notifications
6. Add role-based access control
7. Add audit logs

---

## Notes for Developers

1. **Mock Data**: All data is currently mocked in the components. Replace with API calls when backend is ready.

2. **Student Info**: Student information (name, NIS) is hardcoded. Implement authentication to fetch real student data.

3. **Recharts Warnings**: Console warnings from Recharts are suppressed in App.tsx. This is a known issue with the library's internal implementation.

4. **Responsive Design**: While the layout is desktop-first, the student interface includes some responsive breakpoints that can be expanded.

5. **Customization**: Colors, fonts, and other theme variables are in `/src/styles/theme.css`.

---

## Support & Contact

For questions or issues regarding this portal, please contact:
- **School:** SMA Budi Murni 1 Medan
- **System Type:** Academic Management Portal

---

**Last Updated:** April 15, 2024
**Version:** 1.0.0
