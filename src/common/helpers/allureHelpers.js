import { camelCaseToPhrase, capitalize } from './stringHelpers';

export function parseTestTreeHierarchy(fileName, logger) {
  const normalizedFileName = fileName.replace(/\\/g, '/');
  const testFolder = 'tests/';
  const folderStart = normalizedFileName.indexOf(testFolder);
  const relativePath = folderStart === -1
    ? normalizedFileName
    : normalizedFileName.substring(folderStart + testFolder.length);

  const attributes = relativePath
    .split('/')
    .filter((part) => part && !part.includes('.spec.'))
    .map((attribute) => capitalize(camelCaseToPhrase(attribute)));

  logger.debug(`Parsed test hierarchy: ${JSON.stringify(attributes)}`);

  return attributes;
}
