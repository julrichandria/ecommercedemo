const bcrypt = require('bcryptjs');

async function generateHashes() {
  const adminPassword = 'admin123';
  const userPassword = 'user123';

  const adminHash = await bcrypt.hash(adminPassword, 12);
  const userHash = await bcrypt.hash(userPassword, 12);

  console.log('Admin hash:', adminHash);
  console.log('User hash:', userHash);
  
  console.log('\nSQL UPDATE:');
  console.log(`UPDATE users SET password = '${adminHash}' WHERE email = 'admin@demo.com';`);
  console.log(`UPDATE users SET password = '${userHash}' WHERE email = 'user@demo.com';`);
}

generateHashes().catch(console.error);
