const mysql = require('mysql2/promise');
const fs = require('fs');
const path = require('path');

async function setupDatabase() {
  const connection = await mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '',
    multipleStatements: true
  });

  try {
    console.log('🔗 Connexion à MySQL...');

    // Read schema.sql
    const schemaPath = path.join(__dirname, '../database/schema.sql');
    const schema = fs.readFileSync(schemaPath, 'utf8');

    console.log('📝 Création du schéma de base de données...');
    await connection.query(schema);
    console.log('✅ Schéma créé avec succès!');

    // Read seed.sql
    const seedPath = path.join(__dirname, '../database/seed.sql');
    const seed = fs.readFileSync(seedPath, 'utf8');

    console.log('🌱 Insertion des données de démonstration...');
    await connection.query(seed);
    console.log('✅ Données insérées avec succès!');

    console.log('\n🎉 Base de données ecommerce_db créée et peuplée avec succès!');
    console.log('📊 Vous pouvez maintenant démarrer l\'application avec: npm run dev');

  } catch (error) {
    console.error('❌ Erreur:', error.message);
    throw error;
  } finally {
    await connection.end();
  }
}

setupDatabase().catch(console.error);
