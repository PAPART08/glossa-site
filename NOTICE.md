# Third-party texts, data and software

Glossa's own code is under the MIT License (`LICENSE`, in the top folder). That license doesn't cover
anything listed below.

Glossa includes the following, each used under its own license. Where a CC BY-SA text was converted
or reformatted for this app (into JSON, or into the SQLite files in `data/`), that adapted version is under the
same CC BY-SA 4.0 license.

## Bibles

| Work | License | Source |
|---|---|---|
| Berean Standard Bible (BSB) text, notes (`data/bsb_usfm.zip`) and translation tables | Public domain (dedicated April 30, 2023) | https://berean.bible |
| King James Version (1769) | Public domain | https://ebible.org/kjv/ |
| *Ang Pulong sa Dios* (APSD), Biblica Open Cebuano | CC BY-SA 4.0 | https://ebible.org/find/details.php?id=cebocb |
| *Balaan nga Bibliya*, Cebuano Unlocked Literal Bible (CebULB), Door43 | CC BY-SA 4.0 | https://ebible.org |

## Greek, Hebrew and Bible data

| Work | License | Source |
|---|---|---|
| STEPBible Data, Tyndale House, Cambridge: TAHOT, TAGNT, TBESH, TBESG, TEHMC, TEGMC, TIPNR (in `data/original.db` and `data/bibledata.db`) | CC BY 4.0 | https://github.com/STEPBible/STEPBible-Data |
| Open Scriptures Hebrew Lexicon. The Brown-Driver-Briggs and Strong's text itself is public domain. Credit: the Open Scriptures Hebrew Bible Project | CC BY 4.0 | https://github.com/openscriptures/HebrewLexicon |
| Theographic Bible Metadata, Robert Rouse | CC BY-SA 4.0 | https://github.com/robertrouse/theographic-bible-metadata |
| OpenBible.info Bible Geocoding Data | CC BY 4.0 | https://github.com/openbibleinfo/Bible-Geocoding-Data |
| OpenBible.info Cross References (`data/cross-references.zip`) | CC BY | https://www.openbible.info/labs/cross-references/ |
| UBS Dictionary of the Greek New Testament and Semantic Dictionary of Biblical Hebrew, © United Bible Societies (`sense` in `data/original.db`) | CC BY-SA 4.0 | https://github.com/ubsicap/ubs-open-license |
| MACULA Greek Linguistic Datasets, © Biblica, Inc. — "MACULA Greek Linguistic Datasets, available at https://github.com/Clear-Bible/macula-greek/" (`word_sense`, `referent` in `data/original.db`) | CC BY 4.0 | https://github.com/Clear-Bible/macula-greek/ |
| MACULA Hebrew Linguistic Datasets, © Biblica, Inc. — "MACULA Hebrew Linguistic Datasets, available at https://github.com/Clear-Bible/macula-hebrew/" (`word_sense`, `referent` in `data/original.db`) | CC BY 4.0 | https://github.com/Clear-Bible/macula-hebrew/ |
| Bisaya interlinear (`ceb_tok`, `ceb_link` in `data/original.db`): each Greek/Hebrew word linked to the Cebuano ULB word(s) that translate it, made by Glossa's machine word alignment of the CebULB text and the STEPBible data above | CC BY-SA 4.0 | made by Glossa |

STEPBible asks that copies of its source files not be posted elsewhere, so that people always get the latest
corrections. This app ships only the databases built from them. Get the files from the link above.

## Dictionaries (CrossWire SWORD modules, `data/sources/crosswire/`)

Easton's Bible Dictionary, Smith's Bible Dictionary, International Standard Bible Encyclopedia (1915), Nave's
Topical Bible, Torrey's New Topical Textbook. All are public domain. https://crosswire.org

## Free Books (downloaded on request, not included)

The Free Books screen lists public-domain books published in 1930 or earlier (Wigglesworth, McPherson,
Woodworth-Etter, Bartleman, A. B. Simpson, R. A. Torrey, Andrew Murray, A. J. Gordon, Carrie Judd Montgomery,
John Wesley, Phoebe Palmer). Glossa ships only that list (`crlib/freebooks.py`). Each book is downloaded when
the user asks, from the Internet Archive (https://archive.org), the Christian Classics Ethereal Library
(https://ccel.org) or Project Gutenberg (https://www.gutenberg.org), and saved in the user's own data folder.
Project Gutenberg texts are used under its license (https://www.gutenberg.org/policy/license.html).

## Software and fonts

| Component | License |
|---|---|
| Python 3.14 (python-build-standalone build; in the Mac app and the Windows package) and the libraries it includes, such as OpenSSL, SQLite, libffi and zlib | PSF License and the licenses of those libraries, in full in the Python folder's `LICENSE.txt` |
| Plus Jakarta Sans font (`web/fonts/`) | SIL Open Font License 1.1 (`LICENSES/OFL.txt`) |
| Harper grammar checker, harper.js 3.2.0 by Automattic (`web/vendor/harper/`) | Apache-2.0 (`web/vendor/harper/LICENSE`) |
| anthropic (Anthropic Python SDK) | Apache-2.0 |
| httpx2, httpcore2, idna | BSD-3-Clause |
| pypdf (PDF import) | BSD-3-Clause |
| pydantic, pydantic-core, anyio, h11, jiter, truststore, annotated-types, typing-inspection, docstring-parser | MIT |
| sniffio | MIT or Apache-2.0 |
| opentelemetry-api | Apache-2.0 |
| typing-extensions | PSF-2.0 |

The full license text of each Python package is in its folder under `vendor/*.dist-info/`.

## License texts

- CC BY 4.0: https://creativecommons.org/licenses/by/4.0/legalcode
- CC BY-SA 4.0: `LICENSES/CC-BY-SA-4.0.txt` and https://creativecommons.org/licenses/by-sa/4.0/legalcode
- SIL OFL 1.1: `LICENSES/OFL.txt`
