import { DiffLine } from '../types';

export function computeSimpleDiff(oldCode: string, newCode: string): DiffLine[] {
  const oldLines = oldCode.split('\n');
  const newLines = newCode.split('\n');
  const result: DiffLine[] = [];

  let i = 0;
  let j = 0;
  let oldLineNum = 1;
  let newLineNum = 1;

  while (i < oldLines.length || j < newLines.length) {
    if (i < oldLines.length && j < newLines.length && oldLines[i] === newLines[j]) {
      result.push({
        type: 'normal',
        content: oldLines[i],
        oldLineNumber: oldLineNum++,
        newLineNumber: newLineNum++,
      });
      i++;
      j++;
    } else {
      // Find if oldLines[i] appears later in newLines
      let matchInNew = -1;
      if (i < oldLines.length) {
        for (let k = j + 1; k < Math.min(j + 8, newLines.length); k++) {
          if (oldLines[i] === newLines[k]) {
            matchInNew = k;
            break;
          }
        }
      }

      if (matchInNew !== -1) {
        // Insertion of new lines before match
        while (j < matchInNew) {
          result.push({
            type: 'added',
            content: newLines[j],
            newLineNumber: newLineNum++,
          });
          j++;
        }
      } else {
        if (i < oldLines.length) {
          result.push({
            type: 'removed',
            content: oldLines[i],
            oldLineNumber: oldLineNum++,
          });
          i++;
        }
        if (j < newLines.length && (i >= oldLines.length || oldLines[i] !== newLines[j])) {
          result.push({
            type: 'added',
            content: newLines[j],
            newLineNumber: newLineNum++,
          });
          j++;
        }
      }
    }
  }

  return result;
}
