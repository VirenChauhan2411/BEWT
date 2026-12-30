const fs = require('fs');

fs.copyFile('data/a.txt', 'data/b.txt', (err) => {
  if (err) {
    console.error('Error copying file:', err);
  }
  else
  {
    console.log('successfully');
  }
});