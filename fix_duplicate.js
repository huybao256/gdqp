const fs = require('fs');
const path = 'c:/Users/Huy Bao/gdqpcinhthuc/index.html';

let content = fs.readFileSync(path, 'utf8');
let lines = content.split('\n');

const endOfValidScript = 3331; // 0-indexed: 3330 (</script>)
const startOfValidBody = 3693; // 0-indexed: 3693 (</body>)

// We want lines 0 to 3330, and then lines 3693 onwards!
const newLines = [...lines.slice(0, 3331), ...lines.slice(3693)];

fs.writeFileSync(path, newLines.join('\n'), 'utf8');
console.log('Successfully removed duplicate block at end of file!');
