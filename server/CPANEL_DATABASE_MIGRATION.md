# Database Migration Guide for cPanel

This guide shows you how to set up and migrate your ReactPress database on cPanel.

## Method 1: Using cPanel phpMyAdmin (Easiest)

### Step 1: Create Database in cPanel

1. **Login to cPanel**
2. **Go to "MySQL Databases"**
3. **Create New Database:**
   - Database Name: `reactpress` (cPanel will prefix it with your username)
   - Example: `username_reactpress`
   - Click "Create Database"

4. **Create Database User:**
   - Username: `reactpress_user`
   - Password: Generate a strong password (save it!)
   - Click "Create User"

5. **Add User to Database:**
   - Select the user you just created
   - Select the database
   - Check "ALL PRIVILEGES"
   - Click "Make Changes"

6. **Note Your Credentials:**
   ```
   DB_HOST=localhost
   DB_NAME=username_reactpress
   DB_USER=username_reactpress_user
   DB_PASSWORD=your_generated_password
   ```

### Step 2: Export Database Schema from Local

On your local machine:

```bash
cd reactpress/server

# Make sure your local database is set up
npm run migrate
npm run seed

# Export the database structure and data
mysqldump -u root -p reactpress > reactpress_export.sql
```

Or use a database tool like MySQL Workbench, phpMyAdmin, or TablePlus to export.

### Step 3: Import to cPanel Database

1. **Go to cPanel → phpMyAdmin**
2. **Select your database** (username_reactpress)
3. **Click "Import" tab**
4. **Choose File:** Select `reactpress_export.sql`
5. **Click "Go"**

Wait for the import to complete. You should see a success message.

### Step 4: Update .env File

Update your `chooli-backend/.env` file with the cPanel database credentials:

```env
DB_HOST=localhost
DB_NAME=username_reactpress
DB_USER=username_reactpress_user
DB_PASSWORD=your_generated_password
```

---

## Method 2: Using SSH and Sequelize CLI (Advanced)

If you have SSH access to your cPanel:

### Step 1: Create Database (same as Method 1, Steps 1-6)

### Step 2: Connect via SSH

```bash
ssh your_username@your_domain.com
cd ~/public_html/chooli-backend
```

### Step 3: Update .env File

```bash
nano .env
```

Add your database credentials:
```env
DB_HOST=localhost
DB_NAME=username_reactpress
DB_USER=username_reactpress_user
DB_PASSWORD=your_password
```

Save and exit (Ctrl+X, then Y, then Enter)

### Step 4: Run Migrations

```bash
# Install dependencies if not already done
npm install --production

# Run migrations to create tables
npm run migrate

# Seed initial data (optional)
npm run seed
```

---

## Method 3: Manual SQL Script (No Local Database)

If you don't have a local database set up, I'll create a SQL script for you.

### Step 1: Create Database (same as Method 1, Steps 1-6)

### Step 2: Run SQL Script

1. **Go to cPanel → phpMyAdmin**
2. **Select your database**
3. **Click "SQL" tab**
4. **Copy and paste the SQL script below**
5. **Click "Go"**

I'll create this script for you in the next file...

---

## Verification

After migration, verify the database:

### Check Tables Exist

In phpMyAdmin, you should see these tables:
- users
- posts
- pages
- categories
- tags
- comments
- settings
- post_categories
- post_tags
- SequelizeMeta (migration tracking)

### Test Database Connection

Create a test script `test-db.js` in your `chooli-backend` folder:

```javascript
require('dotenv').config();
const { sequelize } = require('./models');

async function testConnection() {
  try {
    await sequelize.authenticate();
    console.log('✅ Database connection successful!');
    
    // Test query
    const [results] = await sequelize.query('SHOW TABLES');
    console.log('📋 Tables in database:', results);
    
    process.exit(0);
  } catch (error) {
    console.error('❌ Database connection failed:', error);
    process.exit(1);
  }
}

testConnection();
```

Run it:
```bash
node test-db.js
```

---

## Default Admin Account

After seeding, you can login with:
- **Email:** admin@reactpress.com
- **Password:** admin123

**⚠️ IMPORTANT:** Change this password immediately after first login!

---

## Troubleshooting

### "Access denied for user"
- Check database credentials in `.env`
- Verify user has privileges on the database
- Make sure you're using the full database name (with cPanel prefix)

### "Unknown database"
- Database doesn't exist - create it in cPanel
- Check database name spelling in `.env`

### "Table already exists"
- Tables were already created
- Either drop all tables and re-run, or skip migration

### "Cannot connect to MySQL server"
- Check if MySQL is running (it should be on cPanel)
- Verify DB_HOST is set to `localhost`
- Check if your cPanel account has database access

### Migration fails with foreign key errors
- Make sure you're running migrations in order
- Drop all tables and start fresh if needed

---

## Updating Database Schema

When you make changes to your models:

### On Local Machine:
```bash
# Create a new migration
npx sequelize-cli migration:generate --name add-new-field

# Edit the migration file in migrations/ folder
# Then run it
npm run migrate
```

### On cPanel:
```bash
# Via SSH
cd ~/public_html/chooli-backend
npm run migrate
```

Or manually run the SQL in phpMyAdmin.

---

## Backup Your Database

### Using phpMyAdmin:
1. Go to phpMyAdmin
2. Select your database
3. Click "Export"
4. Choose "Quick" export method
5. Click "Go"
6. Save the .sql file

### Using SSH:
```bash
mysqldump -u username_reactpress_user -p username_reactpress > backup_$(date +%Y%m%d).sql
```

**💡 TIP:** Set up automatic backups in cPanel under "Backup Wizard"

---

## Next Steps

After successful migration:
1. ✅ Verify all tables exist
2. ✅ Test database connection
3. ✅ Update `.env` with production credentials
4. ✅ Start your Node.js application
5. ✅ Test API endpoints
6. ✅ Login with admin account
7. ✅ Change default passwords
