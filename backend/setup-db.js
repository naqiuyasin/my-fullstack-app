const mysql = require('mysql2/promise');
const dotenv = require('dotenv');
dotenv.config();

const createDatabase = async () => {
  try {
    console.log('Connecting to MySQL server...');
    
    // First, create connection without database
    const connection = await mysql.createConnection({
      host: process.env.DB_HOST || 'localhost',
      user: process.env.DB_USER || 'root',
      password: process.env.DB_PASSWORD || 'password1'
    });

    console.log('Connected to MySQL server');

    const dbName = process.env.DB_NAME || 'myapp';

    // Create database if it doesn't exist
    console.log(`Creating database ${dbName}...`);
    await connection.execute(`CREATE DATABASE IF NOT EXISTS ${dbName}`);
    console.log(`Database ${dbName} created or already exists`);

    // Select the database
    await connection.execute(`USE ${dbName}`);

    // Create users table
    console.log('Creating users table...');
    const createTableQuery = `
      CREATE TABLE IF NOT EXISTS users (
        id INT AUTO_INCREMENT PRIMARY KEY,
        full_name VARCHAR(255) NOT NULL,
        email VARCHAR(255) NOT NULL UNIQUE,
        phone VARCHAR(50),
        username VARCHAR(100) NOT NULL UNIQUE,
        password VARCHAR(255) NOT NULL,
        role ENUM('admin','student') NOT NULL DEFAULT 'student',
        is_active TINYINT(1) NOT NULL DEFAULT 1,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `;
    
    await connection.execute(createTableQuery);
    console.log('Users table created or already exists');

    // Ensure role and activation columns exist for older schemas
    const [roleColumn] = await connection.execute("SHOW COLUMNS FROM users LIKE 'role'");
    if (!roleColumn.length) {
      console.log('Adding role column to users table...');
      await connection.execute("ALTER TABLE users ADD COLUMN role ENUM('admin','student') NOT NULL DEFAULT 'student'");
    }

    const [activeColumn] = await connection.execute("SHOW COLUMNS FROM users LIKE 'is_active'");
    if (!activeColumn.length) {
      console.log('Adding is_active column to users table...');
      await connection.execute('ALTER TABLE users ADD COLUMN is_active TINYINT(1) NOT NULL DEFAULT 1');
    }

    await connection.end();
    console.log('Database setup completed successfully!');
    process.exit(0);
  } catch (err) {
    console.error('Error setting up database:', err.message);
    console.error('Make sure:');
    console.error('1. MySQL server is running');
    console.error('2. .env file has correct DB_HOST, DB_USER, DB_PASSWORD');
    console.error('3. User has permission to create databases');
    process.exit(1);
  }
};

createDatabase();
