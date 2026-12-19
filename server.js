import express from 'express';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = Number(process.env.PORT) || 3000;
const HOST = '0.0.0.0';

// Maps exported Stitch page directories to the original route paths referenced in HTML/JS links.
const PAGE_ROUTES = [
  { dir: 'pc_13', aliasDir: 'home-desktop', aliasFile: 'HomeDesktop.html' },
  { dir: 'pc_15', aliasDir: 'explore-desktop', aliasFile: 'ExploreDesktop.html' },
  { dir: 'pc_12', aliasDir: 'exhibitions-desktop', aliasFile: 'ExhibitionsDesktop.html' },
  { dir: 'pc_2', aliasDir: 'exhibition-detail-desktop', aliasFile: 'ExhibitionDetailDesktop.html' },
  { dir: 'pc_4', aliasDir: 'exhibition-editor-desktop', aliasFile: 'ExhibitionEditorDesktop.html' },
  { dir: 'pc_7', aliasDir: 'artwork-detail-desktop', aliasFile: 'ArtworkDetailDesktop.html' },
  { dir: 'pc_3', aliasDir: 'photographer-profile-desktop', aliasFile: 'PhotographerProfileDesktop.html' },
  { dir: '3d_pc', aliasDir: 'museum-3d-desktop', aliasFile: 'Museum3DDesktop.html' },
  { dir: 'pc_8', aliasDir: 'upload-desktop', aliasFile: 'UploadDesktop.html' },
  { dir: 'pc_14', aliasDir: 'upload-batch-desktop', aliasFile: 'UploadBatchDesktop.html' },
  { dir: 'pc_9', aliasDir: 'print-shop-desktop', aliasFile: 'PrintShopDesktop.html' },
  { dir: 'pc_10', aliasDir: 'community-desktop', aliasFile: 'CommunityDesktop.html' },
  { dir: 'pc_1', aliasDir: 'collections-desktop', aliasFile: 'CollectionsDesktop.html' },
  { dir: 'pc_11', aliasDir: 'auth-desktop', aliasFile: 'AuthDesktop.html' },
  { dir: 'pc_5', aliasDir: 'settings-desktop', aliasFile: 'SettingsDesktop.html' },
  { dir: 'pc_6', aliasDir: 'legal-help-desktop', aliasFile: 'LegalHelpDesktop.html' },
  { dir: '404_pc', aliasDir: '404-desktop', aliasFile: '404Desktop.html' },
  { dir: 'mobile_5', aliasDir: 'home-mobile', aliasFile: 'HomeMobile.html' },
  { dir: 'mobile_2', aliasDir: 'explore-mobile', aliasFile: 'ExploreMobile.html' },
  { dir: 'mobile_3', aliasDir: 'artwork-detail-mobile', aliasFile: 'ArtworkDetailMobile.html' },
  { dir: 'mobile_4', aliasDir: 'photographer-profile-mobile', aliasFile: 'PhotographerProfileMobile.html' },
  { dir: 'mobile_1', aliasDir: 'upload-mobile', aliasFile: 'UploadMobile.html' },
  { dir: '3d_mobile', aliasDir: 'museum-3d-mobile', aliasFile: 'Museum3DMobile.html' },
];

app.get('/', (req, res) => {
  const qsIndex = req.originalUrl.indexOf('?');
  const qs = qsIndex >= 0 ? req.originalUrl.slice(qsIndex) : '';
  res.redirect(302, `/home-desktop/HomeDesktop.html${qs}`);
});

for (const { dir, aliasDir, aliasFile } of PAGE_ROUTES) {
  const pageDir = path.join(__dirname, dir);
  const htmlPath = path.join(pageDir, 'code.html');
  const imagesDir = path.join(pageDir, 'images');

  if (fs.existsSync(imagesDir)) {
    app.use(`/${aliasDir}/images`, express.static(imagesDir));
  }

  app.get([`/${aliasDir}`, `/${aliasDir}/`], (req, res) => {
    const qsIndex = req.originalUrl.indexOf('?');
    const qs = qsIndex >= 0 ? req.originalUrl.slice(qsIndex) : '';
    res.redirect(302, `/${aliasDir}/${aliasFile}${qs}`);
  });

  app.get(`/${aliasDir}/${aliasFile}`, (_req, res) => {
    res.sendFile(htmlPath);
  });

  app.use(`/${dir}`, express.static(pageDir));
  app.get([`/${dir}`, `/${dir}/`], (req, res) => {
    const qsIndex = req.originalUrl.indexOf('?');
    const qs = qsIndex >= 0 ? req.originalUrl.slice(qsIndex) : '';
    res.redirect(302, `/${dir}/code.html${qs}`);
  });
}

const notFoundHtmlPath = path.join(__dirname, '404_pc', 'code.html');
const notFoundHtml = fs.existsSync(notFoundHtmlPath)
  ? fs.readFileSync(notFoundHtmlPath, 'utf-8').replaceAll('href="../', 'href="/')
  : null;

app.use((req, res) => {
  if (req.accepts('html') && notFoundHtml) {
    return res.status(404).type('html').send(notFoundHtml);
  }
  return res.status(404).json({ error: 'Not Found' });
});

app.listen(PORT, HOST, () => {
  console.log(`GENBI SHAHAKU server listening at http://${HOST}:${PORT}`);
});
