const fs = require('node:fs/promises');
const os = require('node:os');
const path = require('node:path');
const pokemon = require('pokemon');
const ExcelJS = require('exceljs');

const pokemonCount = 300;
const pokemonNames = pokemon.all('ko');

if (pokemonNames.length < pokemonCount) {
  throw new Error(
    `포켓몬 목록이 부족합니다. 필요한 수: ${pokemonCount}, 현재 수: ${pokemonNames.length}`,
  );
}

const desktopPath = path.join(os.homedir(), 'Desktop');
const folderPath = path.join(desktopPath, '포켓몬리스트');
const filePath = path.join(folderPath, '랜덤 포켓몬 300마리.xlsx');
const shuffledPokemon = pokemonNames.map((name, index) => ({
  id: index + 1,
  name,
}));

for (let index = shuffledPokemon.length - 1; index > 0; index -= 1) {
  const randomIndex = Math.floor(Math.random() * (index + 1));
  [shuffledPokemon[index], shuffledPokemon[randomIndex]] = [
    shuffledPokemon[randomIndex],
    shuffledPokemon[index],
  ];
}

const workbook = new ExcelJS.Workbook();
const worksheet = workbook.addWorksheet('포켓몬 목록');

worksheet.columns = [
  { header: '도감 번호', key: 'id', width: 14 },
  { header: '포켓몬 이름', key: 'name', width: 24 },
];
worksheet.getRow(1).font = { bold: true };
worksheet.addRows(shuffledPokemon.slice(0, pokemonCount));

async function createPokemonExcelFile() {
  await fs.mkdir(folderPath, { recursive: true });
  await workbook.xlsx.writeFile(filePath);
  console.log(`포켓몬 ${pokemonCount}마리 엑셀 파일 생성 완료: ${filePath}`);
}

createPokemonExcelFile().catch((error) => {
  console.error('엑셀 파일 생성 중 오류가 발생했습니다:', error);
  process.exitCode = 1;
});