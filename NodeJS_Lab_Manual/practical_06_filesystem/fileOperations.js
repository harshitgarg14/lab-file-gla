// fileOperations.js — Demonstrating Node.js fs module

const fs = require('fs');
const path = require('path');

const logFile = path.join(__dirname, 'student_log.txt');

// 1. CREATE / WRITE a file
fs.writeFileSync(logFile, 'Student Activity Log\n====================\n');
console.log('✅ File created: student_log.txt');

// 2. APPEND data
const activities = [
  'Arjun logged in at 09:00',
  'Arjun submitted assignment at 10:30',
  'Arjun logged out at 11:00',
];

activities.forEach(entry => {
  fs.appendFileSync(logFile, entry + '\n');
});
console.log('✅ Data appended to file.');

// 3. READ the file
const content = fs.readFileSync(logFile, 'utf-8');
console.log('\n📄 File Contents:\n');
console.log(content);

// 4. DELETE the file
fs.unlinkSync(logFile);
console.log('🗑️  File deleted: student_log.txt');

// 5. Async write example
fs.writeFile('async_demo.txt', 'This was written asynchronously!\n', (err) => {
  if (err) throw err;
  console.log('✅ Async write successful: async_demo.txt');

  // Read async
  fs.readFile('async_demo.txt', 'utf-8', (err, data) => {
    if (err) throw err;
    console.log('📄 Async read:', data.trim());

    // Delete after reading
    fs.unlink('async_demo.txt', () => console.log('🗑️  async_demo.txt deleted'));
  });
});
