# Penbound

A web game for Grade 6 English classes. Students climb a mountain in five short chapters, learn environment words and **must / have to**, and finish by writing their own plan to help the mountain.

*6. sınıf İngilizce dersi için tasarlanmış, tarayıcıda çalışan bir yazma ve kelime oyunu. Kurulum veya hesap gerekmez.*

**Play / Oyna:** https://aceutmost.github.io/penbound/

- **Curriculum:** Türkiye Yüzyılı Maarif Modeli, Grade 6, Theme 7: Life in Nature & Global Problems
- **Main outcome:** ENG.6.7.W4 (writing)
- **Chapters:** Base Camp, The Polluted River, The Withering Forest, The Ashen Pass, The Summit

## Project documents / Proje belgeleri

| Document | PDF | Word |
| --- | --- | --- |
| 1. Design document | [PDF](docs/1-design-document.pdf) | [Word](docs/1-design-document.docx) |
| 2. Prototype | [PDF](docs/2-prototype.pdf) | [Word](docs/2-prototype.docx) |
| 3. Test log | [PDF](docs/3-test-log.pdf) | [Word](docs/3-test-log.docx) |
| 4. Evidence and limits | [PDF](docs/4-evidence-and-limits.pdf) | [Word](docs/4-evidence-and-limits.docx) |
| 5. Ethics | [PDF](docs/5-ethics.pdf) | [Word](docs/5-ethics.docx) |
| 6. Pitch | [PDF](docs/6-pitch.pdf) | [Word](docs/6-pitch.docx) |

## Privacy

There is no sign-in, and the game does not send students' answers anywhere. Progress is saved only in the browser on that device.

## Source code

The files in this repository are the finished, built site. The editable TypeScript source is in [source/penbound-source.zip](source/penbound-source.zip).

To run it, install [Node.js](https://nodejs.org), unzip the source, open a terminal in that folder and run:

```
npm ci
npm run dev
```

To publish a change, run `npm test` and `npm run build`, then upload the contents of the `dist` folder to this repository.
