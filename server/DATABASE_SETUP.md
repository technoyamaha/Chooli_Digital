# ReactPress Database Setup

This document provides instructions for setting up the ReactPress database.

## Prerequisites

- MySQL server installed and running
- Node.js and npm installed
- Dependencies installed (`npm install` in the server directory)

## Setup Steps

### 1. Create the Database

Connect to your MySQL server and create the database:

```sql
CREATE DATABASE reactpress;
CREATE DATABASE reactpress_test; -- For testing
```

### 2. Configure Environment Variables

Update the `.env` file in the `server` directory with your database credentials:

```env
DB_HOST=localhost
DB_PORT=3306
DB_NAME=reactpress
DB_USER=root
DB_PASSWORD=your_password_here
DB_TEST_NAME=reactpress_test
```

### 3. Run Migrations

Execute the database migrations to create all tables:

```bash
npm run migrate
```

This will create the following tables:
- `users` - User accounts with roles
- `posts` - Blog posts
- `pages` - Static pages
- `categories` - Post categories
- `tags` - Post tags
- `comments` - Post comments
- `settings` - Site configuration
- `post_categories` - Junction table for post-category relationships
- `post_tags` - Junction table for post-tag relationships

### 4. Run Seeders

Populate the database with sample data:

```bash
npm run seed
```

This will create:
- **Admin user**: admin@reactpress.com / admin123
- **Editor user**: editor@reactpress.com / admin123
- **Author user**: author@reactpress.com / admin123
- Sample categories (Technology, Lifestyle, Travel, Food)
- Sample tags (JavaScript, React, Node.js, Tutorial, Tips)
- Sample posts (2 published, 1 draft)
- Sample pages (About, Contact)
- Initial settings

## Database Schema

### Users Table
- id, name, email (unique), password (hashed), role (Admin/Editor/Author/User)
- Timestamps: created_at, updated_at

### Posts Table
- id, title, slug (unique), content, excerpt, featured_image, status (draft/published)
- meta_title, meta_description (for SEO)
- author_id (foreign key to users)
- Timestamps: created_at, updated_at

### Pages Table
- id, title, slug (unique), content, status (draft/published)
- meta_title, meta_description
- Timestamps: created_at, updated_at

### Categories Table
- id, name, slug (unique)
- Timestamps: created_at, updated_at

### Tags Table
- id, name, slug (unique)
- Timestamps: created_at, updated_at

### Comments Table
- id, post_id (foreign key), user_id (foreign key), content
- status (pending/approved/rejected)
- Timestamp: created_at

### Settings Table
- id, site_title, site_description, active_theme
- Timestamps: created_at, updated_at

## Rollback

To undo the last migration:

```bash
npm run migrate:undo
```

To undo all seeders:

```bash
npm run seed:undo
```

## Troubleshooting

### Connection Issues
- Verify MySQL is running
- Check database credentials in `.env`
- Ensure the database exists

### Migration Errors
- Check if tables already exist
- Verify foreign key constraints
- Review migration order

### Seeder Errors
- Ensure migrations have been run first
- Check for duplicate data conflicts
- Verify bcrypt is installed for password hashing

## Model Associations

The following relationships are configured:

- **User** hasMany **Posts** (as author)
- **User** hasMany **Comments**
- **Post** belongsTo **User** (as author)
- **Post** belongsToMany **Categories** (through post_categories)
- **Post** belongsToMany **Tags** (through post_tags)
- **Post** hasMany **Comments**
- **Category** belongsToMany **Posts** (through post_categories)
- **Tag** belongsToMany **Posts** (through post_tags)
- **Comment** belongsTo **Post**
- **Comment** belongsTo **User** (as author)

## Next Steps

After completing the database setup:
1. Proceed to Task 3: Checkpoint - Database setup complete
2. Continue with Task 4: Implement authentication system
