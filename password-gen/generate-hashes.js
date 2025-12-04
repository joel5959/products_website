const bcrypt = require('bcryptjs')

console.log('Admin (admin123): ', bcrypt.hashSync('admin123', 10));
console.log('Vendor (vendor123): ', bcrypt.hashSync('vendor123', 10));