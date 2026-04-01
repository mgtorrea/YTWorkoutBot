import { JWT } from "google-auth-library";
import { GoogleSpreadsheet } from "google-spreadsheet";
import moment from "moment";
import { config } from "../config";

type YTWorkoutEntry = {
    link: string,
    date: string,
    tags?: string[],
    emojis?: string[]
}

function isValidHttpUrl(str: string) {
    const pattern = new RegExp(
        '^(https?:\\/\\/)?' + // protocolo
        '((([a-z\\d]([a-z\\d-]*[a-z\\d])*)\\.)+[a-z]{2,}|' + // nombre de dominio
        '((\\d{1,3}\\.){3}\\d{1,3}))' + // o dirección IP (v4)
        '(\\:\\d+)?(\\/[-a-z\\d%_.~+]*)*' + // puerto y ruta
        '(\\?[;&a-z\\d%_.~+=-]*)?' + // cadena de consulta
        '(\\#[-a-z\\d_]*)?$', // localizador de fragmento
        'i'
    );
    return pattern.test(str);
}

export const getEntryFromMessage = (message: string) => {
    const tokens = message.split(' ');
    const urls = tokens.filter(isValidHttpUrl)
    const hashtags = tokens.filter((token: string) => {
        return token.startsWith("#")
    });
    const emojis = tokens.filter((token: string) => {
        return token.length === 2;
    })
    const [link] = urls;
    const entry: YTWorkoutEntry = {
        link: link || '',
        date: moment().format('YYYY-MM-DD'),
        tags: hashtags,
        emojis
    }
    return entry;
}

export const processMessage = async (message: string) => {
    const entry = getEntryFromMessage(message);
    const email = config.GOOGLE_SERVICE_ACCOUNT_EMAIL;
    const key = config.GOOGLE_PRIVATE_KEY.replace(/\\n/g, '\n');
    const serviceAccountAuth = new JWT({
        email,
        key,
        scopes: ['https://www.googleapis.com/auth/spreadsheets',
            'https://www.googleapis.com/auth/drive.file'],
    });

    const doc = new GoogleSpreadsheet(config.GOOGLE_SPREADSHEET_ID, serviceAccountAuth);
    await doc.loadInfo(); // loads document properties and worksheets
    const sheet = doc.sheetsByIndex[0];
    await sheet?.addRow({
        date: entry.date,
        link: entry.link,
        emojis: entry.emojis?.join(',') || '',
        tags: entry.tags?.join(',') || '',
    });
}