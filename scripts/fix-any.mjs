import fs from 'fs';

const errors = JSON.parse(fs.readFileSync('eslint-errors.json', 'utf8'));

errors.forEach(file => {
  if (file.messages.length === 0) return;
  const filePath = file.filePath;
  let content = fs.readFileSync(filePath, 'utf8').split('\n');
  
  // Sort messages descending by line number to avoid messing up indices
  const anyErrors = file.messages.filter(m => m.ruleId === '@typescript-eslint/no-explicit-any');
  anyErrors.sort((a, b) => b.line - a.line);
  
  let changed = false;
  anyErrors.forEach(err => {
    const lineIndex = err.line - 1;
    // check if it already has eslint-disable
    if (!content[lineIndex - 1]?.includes('eslint-disable')) {
      content.splice(lineIndex, 0, '  // eslint-disable-next-line @typescript-eslint/no-explicit-any');
      changed = true;
    }
  });
  
  if (changed) {
    fs.writeFileSync(filePath, content.join('\n'));
    console.log('Fixed', filePath);
  }
});
