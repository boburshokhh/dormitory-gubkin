// Minimal MVP: DOCX template -> data + QR -> PDF via ONLYOFFICE Document Builder (Docker)
// Run: npm run doc:mvp

import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'
import { promisify } from 'util'
import { spawn } from 'child_process'
import QRCode from 'qrcode'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

const access = promisify(fs.access)
const mkdir = promisify(fs.mkdir)
const writeFile = promisify(fs.writeFile)

async function ensureDir(dirPath) {
  try {
    await mkdir(dirPath, { recursive: true })
  } catch {}
}

function run(command, args, options = {}) {
  return new Promise((resolve, reject) => {
    const child = spawn(command, args, { stdio: 'inherit', shell: false, ...options })
    child.on('error', reject)
    child.on('exit', (code) => {
      if (code === 0) resolve()
      else reject(new Error(`${command} exited with code ${code}`))
    })
  })
}

function formatDateRu(d = new Date()) {
  return d.toLocaleDateString('ru-RU', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  })
}

async function main() {
  const projectRoot = path.resolve(__dirname, '..', '..')
  const templatesDir = path.join(projectRoot, 'templates')
  const documentsDir = path.join(projectRoot, 'documents')

  await ensureDir(templatesDir)
  await ensureDir(documentsDir)

  const templatePath = path.join(templatesDir, 'template.docx')
  try {
    await access(templatePath, fs.constants.R_OK)
  } catch {
    console.error('🚫 Не найден шаблон DOCX:', templatePath)
    console.error('Создайте файл templates/template.docx с плейсхолдерами ${FULL_NAME} и ${DATE}')
    process.exit(1)
  }

  // 1) Тестовые данные
  const fullName = 'Иванов Иван'
  const dateStr = formatDateRu()

  // 2) Генерация QR
  const qrPngPath = path.join(documentsDir, 'qr.png')
  const verifyUrl = `https://example.org/verify?code=DEMO-CODE&name=${encodeURIComponent(fullName)}`
  await QRCode.toFile(qrPngPath, verifyUrl, { width: 512, margin: 1 })

  // 3) Генерация .docbuilder-скрипта
  const builderScriptPath = path.join(documentsDir, 'build.docbuilder')
  const scriptContent = `
// Open existing template
builder.OpenFile("docx", "/work/templates/template.docx");
var oDocument = Api.GetDocument();

// Replace placeholders
var oTextPr = Api.CreateTextPr();
oDocument.ReplaceText("${FULL_NAME}", "${fullName}", oTextPr);
oDocument.ReplaceText("${DATE}", "${dateStr}", oTextPr);

// Insert QR image at the end
try {
  var oBody = oDocument.GetBody();
  var oParagraph = Api.CreateParagraph();
  var oImage = Api.CreateImage("/work/documents/qr.png", 100 * 36000, 100 * 36000); // ~100x100 px
  oParagraph.AddDrawing(oImage);
  oDocument.Push(oParagraph);
} catch (e) {
  // no-op
}

// Save as PDF
builder.SaveFile("pdf", "/work/documents/output.pdf");
builder.CloseFile();
`

  await writeFile(builderScriptPath, scriptContent, 'utf8')

  // 4) Запуск Docker ONLYOFFICE Document Builder
  // Требуется установленный Docker и образ onlyoffice/documentbuilder
  // Пример: docker pull onlyoffice/documentbuilder:latest

  const workDir = projectRoot

  console.log('🛠  Запуск ONLYOFFICE Document Builder в Docker...')
  const image = 'onlyoffice/documentbuilder:latest'

  // pull (best-effort)
  try {
    await run('docker', ['pull', image])
  } catch {
    console.warn('⚠️  Не удалось выполнить docker pull, пробую продолжить...')
  }

  // Windows-путь -> монтируем в /work (read-write)
  const volumeArg = `${workDir}:/work`
  const cmdArgs = [
    'run',
    '--rm',
    '-v',
    volumeArg,
    image,
    // В контейнере доступна утилита documentbuilder
    'documentbuilder',
    '/work/documents/build.docbuilder',
  ]

  await run('docker', cmdArgs)

  const outPdf = path.join(documentsDir, 'output.pdf')
  try {
    await access(outPdf, fs.constants.R_OK)
    console.log('✅ Готово! PDF сгенерирован:', outPdf)
  } catch {
    console.error('❌ PDF не найден. Проверьте логи Docker и корректность шаблона.')
    process.exit(1)
  }
}

main().catch((err) => {
  console.error('Ошибка выполнения MVP:', err)
  process.exit(1)
})



