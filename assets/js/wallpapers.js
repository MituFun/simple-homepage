const { mkdir, rename, writeFile } = require('node:fs/promises');
const { join } = require('node:path');
const selection = require('../json/wallpaper-selection.json');

const commons = 'https://commons.wikimedia.org';
const userAgent = 'MituFun homepage wallpaper updater (https://github.com/MituFun/hhhhomepage)';
const archive = join(__dirname, '../json/wallpapers.js');
const pictureDirectory = join(__dirname, '../img/wallpapers');

async function request(url) {
    const result = await fetch(url, {
        headers: { 'User-Agent': userAgent },
        signal: AbortSignal.timeout(20000)
    });
    if (!result.ok) throw new Error(`HTTP ${result.status} fetching ${url}`);
    return result;
}

async function replaceFile(path, data) {
    const temporary = path + '.tmp';
    await writeFile(temporary, data);
    await rename(temporary, path);
}

async function updateWallpapers() {
    const api = new URL('/w/api.php', commons);
    api.search = new URLSearchParams({
        action: 'query',
        format: 'json',
        formatversion: '2',
        prop: 'imageinfo',
        iiprop: 'url|extmetadata',
        iiextmetadatafilter: 'LicenseShortName|LicenseUrl',
        iiurlwidth: '1280',
        titles: selection.map(image => 'File:' + image.file).join('|')
    });
    const payload = await (await request(api)).json();
    const pages = new Map(payload.query?.pages?.map(page => [page.title, page]));

    const photos = [];
    for (const entry of selection) {
        const info = pages.get('File:' + entry.file)?.imageinfo?.[0];
        const license = info?.extmetadata?.LicenseShortName?.value;
        const licenseUrl = info?.extmetadata?.LicenseUrl?.value;
        if (license !== entry.license || !licenseUrl ||
            !/^https:\/\/(?:thumb|upload)\.wikimedia\.org\//.test(info?.thumburl) ||
            !info.descriptionurl.startsWith(commons + '/wiki/File:')) {
            throw new Error(`Review the file and license on Commons: ${entry.file}`);
        }

        const result = await request(info.thumburl);
        if (!result.headers.get('content-type')?.startsWith('image/jpeg')) {
            throw new Error(`Expected a JPEG thumbnail for ${entry.file}`);
        }
        photos.push({
            data: Buffer.from(await result.arrayBuffer()),
            info: {
                id: entry.id,
                title: entry.title,
                description: entry.description,
                author: entry.author,
                source: info.descriptionurl,
                license,
                licenseUrl: licenseUrl.replace(/^http:/, 'https:')
            }
        });
    }

    await mkdir(pictureDirectory, { recursive: true });
    for (const photo of photos) {
        await replaceFile(join(pictureDirectory, photo.info.id + '.jpg'), photo.data);
    }
    await replaceFile(archive, `window.WALLPAPERS = ${JSON.stringify(photos.map(photo => photo.info), null, 4)};\n`);
    console.log(`Updated ${photos.length} wallpapers from Wikimedia Commons.`);
}

updateWallpapers().catch(error => {
    console.error(error);
    process.exitCode = 1;
});
