# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.

# 🌸 SheTrack – Women's Wellness Tracking Platform

SheTrack is a comprehensive wellness web application designed to help women track their menstrual cycles, mood, BMI, and water intake. It also includes a blog system, user dashboard, and admin panel with extended management features.

---

## ⭐ Features

### 🔓 Public Features (No Login Required)
- View **Home Page** and platform introduction.
- **Signup / Login** to create and access your account.
- Access **Period Tracker (basic)**.
- Browse **Blogs** under:
  - Skincare
  - Menstrual Health
  - Mental Health

---

## 👤 User Features (After Login)

### 🌿 Wellness Tracker
- **BMI Calculator**
  - Calculates BMI.
  - Saves BMI history.
  - Shows **BMI Graph**.
- **Water Intake Tracker**
  - Track daily water consumption.
- **Mood Tracker**
  - Add your mood with notes.
  - Save and view mood history.
  - suggest jokes based on your mood
  - **Delete mood entries** anytime.

### 🩸 Period Tracker
- Add cycle start date, cycle length, period length.
- View **Period History**.
- See **Period Graph** on dashboard.

### ✍️ Blog Interaction
- Add **comments** on any blog.
- **Edit your comments**.
- **Delete your comments**.

### 📊 User Dashboard
- View:
  - BMI history graph
  - Period tracking graph
  - Mood history
  - Personal profile information
- **Edit your profile**
- **Delete your mood history**

---

## 🛠 Admin Features

Admins have extended permissions beyond normal users.

### 📚 Blog Management
- Create blogs in:
  - Skincare
  - Menstrual Health
  - Mental Health
- Edit any blog
- Delete blogs

### 💬 Comment Moderation
- Delete **any user's comments**

### 👥 User Management
- View all registered users
- Edit any user’s profile
- Delete any user account
- View/edit own admin profile

---

## 🧰 Tech Stack
> *(Change this based on your own project setup)*

- **Frontend:** React.js, CSS  
- **State Management:** React Hooks  
- **Database / Storage:** MongoDB / LocalStorage  
- **Charts:** Recharts / Chart.js  

---

## 📁 Project Structure
```text
my-react-app/
│
├── public/                          # Static assets
│   ├── vite.svg
│   └── ...
│
├── src/
│   │
│   ├── assets/                      # Images, icons, and other assets
│   │
│   ├── Components/                  # Reusable React components
│   │   ├── Addblogs.jsx             # Add blog interface
│   │   ├── Addmentalblog.jsx        # Add mental health blog
│   │   ├── Addskinblog.jsx          # Add skincare blog
│   │   ├── Admininfo.jsx            # Admin profile information
│   │   ├── Adminmain.jsx            # Admin dashboard
│   │   ├── Adminnavbar.jsx          # Admin navigation bar
│   │   ├── Blogs.jsx                # Blog listing component
│   │   ├── Blognav.jsx              # Blog navigation
│   │   ├── BMI.jsx                  # BMI calculator
│   │   ├── BMIPieChart.jsx          # BMI visualization chart
│   │   ├── Cardblogs.jsx            # Blog card component
│   │   ├── Chartuser.jsx            # User analytics charts
│   │   ├── Editblogs.jsx            # Edit existing blogs
│   │   ├── Footer.jsx               # Application footer
│   │   ├── HomeContent.jsx          # Homepage content
│   │   ├── Infouser.jsx             # User information display
│   │   ├── LoginUserInfo.jsx        # Logged-in user details
│   │   ├── Maingoin.jsx             # Main landing section
│   │   ├── Maimore.jsx              # Additional homepage content
│   │   ├── Mainperiod.jsx           # Period tracking section
│   │   ├── Mainsuggest.jsx          # Health suggestions
│   │   ├── Menstrualhealth.jsx      # Menstrual health content
│   │   ├── Mentalhealth.jsx         # Mental health resources
│   │   ├── Navbar.jsx               # Main navigation bar
│   │   ├── PeriodGraph.jsx          # Menstrual cycle visualization
│   │   ├── Queries.jsx              # User queries management
│   │   ├── SignupuserInfo.jsx       # User registration details
│   │   ├── Skincare.jsx             # Skincare recommendations
│   │   ├── Userinfoquery.jsx        # User profile information
│   │   ├── Usernav.jsx              # User navigation bar
│   │   ├── Watertracker.jsx         # Daily water intake tracker
│   │   └── Wellnessfoodnav.jsx      # Nutrition & wellness section
│   │
│   ├── Pages/                       # Application pages
│   │   ├── About.jsx                # About page
│   │   ├── Admin.jsx                # Admin portal
│   │   ├── Blogs.jsx                # Blogs page
│   │   ├── Home.jsx                 # Landing page
│   │   ├── Login.jsx                # User login
│   │   ├── MoodTracker.jsx          # Mood tracking page
│   │   ├── Periodtracker.jsx        # Period tracker page
│   │   ├── Signup.jsx               # User registration
│   │   └── User.jsx                 # User dashboard
│   │
│   ├── App.jsx                      # Root React component
│   ├── main.jsx                     # Application entry point
│   ├── App.css
│   └── index.css
│
├── index.html                       # HTML entry template
├── package.json                     # Project metadata & dependencies
├── package-lock.json                # Dependency lock file
├── vite.config.js                   # Vite configuration
├── eslint.config.js                 # ESLint configuration
├── README.md                        # Project documentation
└── .gitignore                       # Ignored files and folders
```

### Install Dependencies
- install npm
### 3. Run the Project
- npm rundev
## 📌 Additional Notes
- Full dashboard access requires a user account.
- Admin and User dashboards have completely different permissions.
- All graphs update based on saved tracking history.


