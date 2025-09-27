## Setup Project

Make sure you have installed docker desktop in your computer. And get mailtrap credentials from https://mailtrap.io to
test sending mail and put in .env file.

## Copy env file

```bash
  cp .env.example .env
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
    
