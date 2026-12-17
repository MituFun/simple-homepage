const photoDirectory = new URL('../assets/img/wallpapers/', document.currentScript.src);

function showWallpaper(photos) {
    const panel = document.getElementById('panel');
    const caption = document.querySelector('.wallpaper-caption details');
    if (!panel || !caption || !Array.isArray(photos) || !photos.length) return;

    const storageKey = 'selected-wallpaper';
    const isErrorPage = document.body.classList.contains('not-found');
    let previous;
    try {
        previous = sessionStorage.getItem(storageKey);
    } catch {
        // Random images still work when session storage is disabled.
    }

    const lastPhoto = photos.find(photo => photo.id === previous);
    const pool = photos.filter(photo => photo !== lastPhoto);
    const photo = (isErrorPage && lastPhoto) || pool[Math.floor(Math.random() * pool.length)] || photos[0];
    const url = new URL(photo.id + '.jpg', photoDirectory);
    const wallpaper = new Image();
    wallpaper.alt = photo.title;
    wallpaper.fetchPriority = 'high';

    wallpaper.addEventListener('load', () => {
        panel.append(wallpaper);
        caption.querySelector('.wallpaper-title').textContent = photo.title;
        const description = caption.querySelector('.wallpaper-description');
        description.textContent = photo.description || '';
        description.hidden = !description.textContent;
        caption.querySelector('.wallpaper-author').textContent = photo.author;
        const source = caption.querySelector('.wallpaper-source');
        source.href = url.href;
        source.setAttribute('aria-label', '查看图片：' + photo.title);
        const license = caption.querySelector('.wallpaper-license');
        license.textContent = photo.license;
        license.href = photo.licenseUrl;
        caption.hidden = false;

        try {
            sessionStorage.setItem(storageKey, photo.id);
        } catch {
            // The photo is already visible.
        }
    }, { once: true });
    const ready = new Promise(resolve => {
        wallpaper.addEventListener('load', resolve, { once: true });
        wallpaper.addEventListener('error', resolve, { once: true });
    });
    wallpaper.src = url.href;
    return ready;
}

window.initialWallpaperReady = showWallpaper(window.WALLPAPERS);
