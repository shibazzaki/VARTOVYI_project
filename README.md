# 🛡️ Vartovyi (StatusGuard)

> A modern Incident Management System & Status Page built with NestJS.
> Designed to help Support & DevOps teams track system uptime and communicate outages.

![Project Status](https://img.shields.io/badge/status-active-success.svg)
![License](https://img.shields.io/badge/license-MIT-blue.svg)

## 📸 Demo

<img width="908" height="717" alt="image" src="https://github.com/user-attachments/assets/1cba2622-a14d-42d3-ade9-acbe4ed983ad" />


## 🚀 About the Project

**Vartovyi** is a backend-focused application that simulates real-world infrastructure monitoring. It solves the problem of transparent communication between IT teams and end-users during system outages.

### Key Features:
- **System Monitoring:** CRUD operations for tracking services (Websites, Databases, APIs).
- **Incident Management:** Log incidents with detailed descriptions.
- **Automated Logic:** Creating an incident automatically updates the linked system's status to `DOWN`.
- **Public Status Page:** Server-Side Rendered (SSR) dashboard using Handlebars & TailwindCSS.
- **Admin API:** Fully documented REST API with Swagger UI.
- **Validation:** Strict DTO validation to prevent data corruption.

## 🛠️ Tech Stack

- **Framework:** [NestJS](https://nestjs.com/) (Node.js)
- **Database:** SQLite (dev), TypeORM
- **API Docs:** Swagger (OpenAPI)
- **Frontend:** Handlebars (HBS), TailwindCSS
- **Tools:** WebStorm, Postman/HTTP Client

## ⚙️ Installation & Run

1. **Clone the repository**
   ```bash
   git clone [https://github.com/YOUR_USERNAME/vartovyi.git](https://github.com/YOUR_USERNAME/vartovyi.git)
   cd vartovyi ```

2. **Install dependencies**
```bash
npm install

```


3. **Run the application**
```bash
# Development mode
npm run start:dev

```


4. **Access the App**
* **Public Dashboard:** `http://localhost:3000`
* **Admin Swagger UI:** `http://localhost:3000/api`



## 🔌 API Endpoints

| Method | Endpoint | Description |
| --- | --- | --- |
| `GET` | `/systems` | Get all monitored systems |
| `POST` | `/systems` | Add a new system to monitor |
| `POST` | `/incidents` | Create an incident (Triggers system DOWN) |
| `PATCH` | `/systems/:id` | Resolve issue (Set status back to Operational) |

## 👨‍💻 Author

**Vladyslav Makhobei**

* Student, Software Engineering (Specialty 121)
* Technical Support Representative at GeeksForLess
* Aspiring Support Engineer / DevOps
