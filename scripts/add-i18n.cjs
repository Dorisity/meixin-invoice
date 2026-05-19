const fs = require('fs');
const path = require('path');

const dirs = [
  'src/pages/dashboard',
  'src/pages/inbox',
  'src/pages/processing/components',
  'src/pages/posting/components',
  'src/pages/archive/components',
  'src/pages/settings/components',
  'src/pages/ai-training/components',
  'src/pages/non-po',
];

const root = 'd:/Desktop/美心智能发票/meixin4/meixin-invoice';
let totalFiles = 0;

dirs.forEach(dir => {
  const fullDir = path.join(root, dir);
  if (!fs.existsSync(fullDir)) return;
  fs.readdirSync(fullDir).forEach(file => {
    if (!file.endsWith('.tsx')) return;
    const filePath = path.join(fullDir, file);
    let content = fs.readFileSync(filePath, 'utf8');
    
    if (content.includes("from '@/contexts/LanguageContext'")) {
      console.log('SKIP: ' + dir + '/' + file);
      return;
    }
    
    let changed = false;
    
    // Add import after last import line
    const lines = content.split('\n');
    let lastImportIdx = -1;
    for (let i = 0; i < lines.length; i++) {
      if (lines[i].startsWith('import ')) lastImportIdx = i;
    }
    if (lastImportIdx >= 0) {
      lines.splice(lastImportIdx + 1, 0, "import { useLang } from '@/contexts/LanguageContext'");
      changed = true;
    }
    content = lines.join('\n');
    
    // Add const { t } = useLang() after component function declarations
    const funcPattern = /^(export\s+default\s+function\s+\w+|export\s+function\s+\w+|function\s+\w+)\s*\([^)]*\)\s*\{/gm;
    let match;
    const insertPositions = [];
    while ((match = funcPattern.exec(content)) !== null) {
      const before = content.substring(Math.max(0, match.index), match.index + match[0].length);
      const funcNameMatch = before.match(/function\s+([A-Z]\w+)/);
      if (funcNameMatch) {
        insertPositions.push(match.index + match[0].length);
      }
    }
    for (let i = insertPositions.length - 1; i >= 0; i--) {
      const pos = insertPositions[i];
      content = content.substring(0, pos) + '\n  const { t } = useLang()' + content.substring(pos);
      changed = true;
    }
    
    // Replace bilingual patterns in JSX: 中文 / English -> {t('中文', 'English', '繁體')}
    // Handle patterns like: 发票号 / Invoice No.
    // Handle patterns in text content between > and <
    content = content.replace(/([>\s])([\u4e00-\u9fff][\u4e00-\u9fff\w\s%·\-：:、，,（）()\[\]]+?)\s*\/\s*([A-Z][A-Za-z\s&%\-:,.()#]+?)([<\n])/g, (match, pre, zh, en, post) => {
      const zt = zh.trim();
      return pre + "{t('" + zh.trim() + "', '" + en.trim() + "', '" + zt + "')}" + post;
    });
    
    // Handle patterns in placeholder attributes
    content = content.replace(/placeholder="([\u4e00-\u9fff][\u4e00-\u9fff\w\s%·\-：:、，,（）()\[\]]+?)\s*\/\s*([A-Za-z\s&%\-:,.()#]+?)"/g, (match, zh, en) => {
      return "placeholder={t('" + zh.trim() + "', '" + en.trim() + "', '" + zh.trim() + "')}";
    });
    
    // Handle dynamic patterns like {inv.labelZh} / {inv.labelEn}
    content = content.replace(/\{(\w+\.labelZh)\}\s*\/\s*\{(\w+\.labelEn)\}/g, (match, zhExpr, enExpr) => {
      return "{t(" + zhExpr + ", " + enExpr + ", " + zhExpr + ")}";
    });
    
    // Handle dynamic patterns like {inv.nameZh} / {inv.nameEn}
    content = content.replace(/\{(\w+\.\w+Zh)\}\s*\/\s*\{(\w+\.\w+En)\}/g, (match, zhExpr, enExpr) => {
      return "{t(" + zhExpr + ", " + enExpr + ", " + zhExpr + ")}";
    });
    
    if (changed) {
      fs.writeFileSync(filePath, content, 'utf8');
      console.log('UPDATED: ' + dir + '/' + file);
      totalFiles++;
    } else {
      console.log('NO CHANGES: ' + dir + '/' + file);
    }
  });
});

console.log('\nTotal: ' + totalFiles + ' files updated');
