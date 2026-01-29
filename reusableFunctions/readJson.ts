import * as fs from 'fs';

export const readJson = (filePath: string) => {
    const raw = fs.readFileSync(filePath, 'utf-8');
    const data = JSON.parse(raw);
    return data;
}

export const writeJson = (filePath: string, data: any) => {
    fs.writeFileSync(filePath, JSON.stringify(data, null, 2), 'utf-8');
}
