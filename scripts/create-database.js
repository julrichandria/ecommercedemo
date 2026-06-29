const mysql = require('mysql2/promise');
const fs = require('fs');
const path = require('path');

async function createDatabase() {
  const connection = await mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '',
  });

  try {
    console.log('🔗 Connexion à MySQL...');

    // Drop database if exists
    console.log('🗑️  Suppression de la base de données existante...');
    await connection.query('DROP DATABASE IF EXISTS ecommerce_db');

    // Create database
    console.log('📝 Création de la base de données...');
    await connection.query('CREATE DATABASE ecommerce_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci');
    console.log('✅ Base de données créée!');

    await connection.end();

    // Connect to the new database
    const dbConnection = await mysql.createConnection({
      host: 'localhost',
      user: 'root',
      password: '',
      database: 'ecommerce_db',
      multipleStatements: true
    });

    // Read schema.sql
    const schemaPath = path.join(__dirname, '../database/schema.sql');
    const schema = fs.readFileSync(schemaPath, 'utf8');

    console.log('📝 Création des tables...');
    await dbConnection.query(schema);
    console.log('✅ Tables créées avec succès!');

    // Read seed.sql
    const seedPath = path.join(__dirname, '../database/seed.sql');
    const seed = fs.readFileSync(seedPath, 'utf8');

    console.log('🌱 Insertion des données de démonstration...');
    await dbConnection.query(seed);
    console.log('✅ Données insérées avec succès!');

    await dbConnection.end();

    console.log('\n🎉 Base de données ecommerce_db créée et peuplée avec succès!');
    console.log('📊 Vous pouvez maintenant démarrer l\'application avec: npm run dev');

  } catch (error) {
    console.error('❌ Erreur:', error.message);
    throw error;
  }
}

createDatabase().catch(console.error);
