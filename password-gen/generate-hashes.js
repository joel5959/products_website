const bcrypt = require('bcryptjs')

console.log('Admin (admin123): ', bcrypt.hashSync('admin123', 10));
console.log('Vendor A (vendor123): ', bcrypt.hashSync('vendor123', 10));
console.log('Vendor B (vendor1234): ', bcrypt.hashSync('vendor1234', 10));