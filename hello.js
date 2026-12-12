const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');

const desktopPath = path.join(os.homedir(), 'Desktop');
const currentYear = new Date().getFullYear();

for (let month = 1; month <= 12; month += 1) {
  const folderName = `${currentYear}년 ${month}월`;
  const folderPath = path.join(desktopPath, folderName);

  fs.mkdirSync(folderPath, { recursive: true });
  console.log(`폴더 생성 완료: ${folderPath}`);
}