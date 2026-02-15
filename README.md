## Secure Product Showcase Web App

A full-stack web application built with Next.js, Node.js, and Contentful CMS that demonstrates secure authentication, role-based access control, and protected API design.

Originally developed as a dynamic product showcase, the project was enhanced with a production-style security layer to simulate real-world CMS workflows.

# 🚀 Tech Stack

Frontend: Next.js, React, JavaScript (ES6+)

Backend: Node.js, Next.js API Routes

CMS: Contentful (Delivery & Management APIs)

Authentication: JSON Web Tokens (JWT)

Security: httpOnly Cookies, Secure & SameSite=Strict

# 🔐 Key Features

Dynamic product pages using static site generation (SSG) and dynamic routing

Secure JWT authentication stored in httpOnly cookies (prevents XSS attacks)

Role-Based Access Control (RBAC) with Admin, Author, and Viewer roles

Protected API routes with custom authentication middleware (401/403 handling)

Ownership validation and draft/publish workflow logic

Version control handling (sys.version) to prevent Contentful update conflicts

# 🎯 What This Project Demonstrates

Full-stack application development

Secure authentication & authorization implementation

Headless CMS integration

RESTful API protection

Scalable, modular architecture
