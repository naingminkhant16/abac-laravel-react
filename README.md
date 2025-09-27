## About Project

This project is about implementaion Attribute-Based-Access Control (ABAC) using Laravel + React with inertiaJS.

## Admin Features

- Admin can create system users with department and clearence level.
- System users can create the documents belongs to department and classification level.

- Assign each user:

        1. Department

        2.Clearance Level

        3. Temporary Password (emailed to the user for first login).

- View all documents.

## System User Features

- Create the document with classification level.
- Can view the documents if he is the owner OR only if he belongs to department of that document AND his clearence level
  is greater than or eaqul to the classification level of the document.
- Can reset temporary password.

## ABAC Policies for Documents

- View → Users can view documents if they own them, belong to the same department (with sufficient clearance), or if
  they are an Admin.
- Edit → Users can edit their own documents, or documents in their department if they meet clearance level.
- Delete → Allowed only during business hours (09:00–18:00), with proper clearance and same department.

## Temporary Password Flow

Admin creates a user from the dashboard.

A temporary password is generated automatically.

The temporary password is emailed to the user.

On first login, the user is prompted to reset their password.

## Setup Project

Make sure you have installed docker desktop in your computer. And get mailtrap credentials from https://mailtrap.io to
test sending mail and put in .env file.

## Copy env file

```bash
  cp .env.example .env
```

## Configure mail in .env

```bash
MAIL_MAILER=smtp
MAIL_HOST=smtp.mailtrap.io
MAIL_PORT=2525
MAIL_USERNAME=xxxx
MAIL_PASSWORD=xxxx
MAIL_ENCRYPTION=tls
MAIL_FROM_ADDRESS="admin@abac.com"
MAIL_FROM_NAME="ABAC ADMIN"
```

## Configure Database in .env

```bash
DB_CONNECTION=mysql
DB_HOST=mysql
DB_PORT=3306
DB_DATABASE=laravel
DB_USERNAME=sail
DB_PASSWORD=password
```

## How to run project?

Step 1 - Run project with docker container

```bash
  ./vendor/bin/sail up -d
```

Step 2 - Database Setup

```bash
  ./vendor/bin/sail php artisan migrate:fresh --seed
```

Step 3 - Run NPM

```bash
  ./vendor/bin/sail npm run dev
```
    
