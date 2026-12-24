# Aadi Joshi — Research Portfolio

I’m a high school student in North Carolina. I study how local banking relates to business formation and how companies make financial decisions.

## Banking & Startup Atlas

I studied whether changes in bank branch density were associated with employer startup rates across North Carolina’s 100 counties from 2014 to 2023.

North Carolina lost 556 full-service branches between 2013 and 2022. The estimated association was negative in the main regression and positive when I used earlier branch counts and dropped 2014. Both confidence intervals include zero. The results can’t establish what a branch closure caused.

I revised the [working paper](public/downloads/working_paper.pdf) on December 21, 2026. The [LaTeX source](paper) includes the tables and appendices. The [policy brief](public/downloads/nc_policy_brief.pdf) and data release date to October 4, 2026.

## Project PDFs

The Carolina briefs distinguish announced plans from confirmed outcomes. The [valuation models](public/downloads/valuation-models) use August 5, 2026 prices and assumptions.

| Collection | Project PDFs |
| --- | --- |
| Banking & Startup Atlas | [Working paper](public/downloads/working_paper.pdf) |
| Corporate Autopsies | [Arthur Andersen](public/downloads/articles/arthur-andersen.pdf), [Silicon Valley Bank](public/downloads/articles/silicon-valley-bank.pdf), [Boeing](public/downloads/articles/boeing.pdf) |
| Carolina Economic Developments | [AvidXchange](public/downloads/articles/avidxchange-goes-private.pdf), [Genentech](public/downloads/articles/genentech-holly-springs.pdf), [JetZero](public/downloads/articles/jetzero-greensboro.pdf), [The River District](public/downloads/articles/river-district.pdf), [Jabil](public/downloads/articles/jabil-rowan-county-ai-supply-chain.pdf) |
| Financial Analysis | [Copart](public/downloads/valuation-reports/Copart_Investment_Report.pdf), [CAVA](public/downloads/valuation-reports/CAVA_Investment_Report.pdf), [ADP](public/downloads/valuation-reports/ADP_Investment_Report.pdf) |

To rebuild the eight [article](site/lib/editorial-projects.ts) PDFs, run `python3 scripts/build_article_pdfs.py` with Node.js 22.13 or newer and ReportLab 4.4.9. Review the PDFs before updating their [checksums](scripts/validate-github-pages.mjs).

## Reproducing the results

### Check the two estimates

Tested with Python 3.12 and NumPy 2.3.5.

```sh
python3 scripts/research/check_estimates.py
```

The check reads the [research panel](data/interim/research_panel.csv) and compares the estimates, standard errors, intervals and sample sizes with the saved [main](data/interim/model_results_main.csv) and [additional](data/interim/model_results_additional_models.csv) results. It writes no files.

| Model | County-years | Estimate | Standard error | 95% confidence interval |
| --- | ---: | ---: | ---: | ---: |
| M2 | 995 | −1.822803 | 1.809045 | [−5.412341, 1.766735] |
| A4 | 895 | +2.027805 | 1.719083 | [−1.383228, 5.438838] |

I counted establishments at new employer firms per 1,000 establishments active the year before. I used county fixed effects to compare each county with itself and year fixed effects to account for changes shared across counties. Both models control for unemployment, log population and log income per person. I clustered standard errors by county because observations from the same county can be related over time. I left five suppressed startup counts blank.

M2 uses the June branch count that falls within the March-to-March startup period. A4 shifts branch density and controls back one more year within each county before excluding missing outcomes. That removes 2014. The original model sets 2014 as the reference year before dropping rows. The check keeps that coding because the CR1 correction uses the number of design columns.

### Reproduce all 31 estimates

The scripts reproduced all 31 estimates at the precision shown in the paper using Python 3.12. The tables in Appendices C and D report 26 estimates. Five more regressions each leave out one large county.

Run these commands in a separate copy with a fresh Python environment. They use the supplied panel and write results to `output/tables/`. They do not download new data.

```sh
python3 -m pip install -r scripts/research/requirements.txt
cp data/interim/research_panel.csv data/processed/nc_bank_startup_panel.csv
python3 scripts/research/08_main_models.py
python3 scripts/research/09_robustness.py
python3 scripts/research/09b_posthoc_diagnostics.py
python3 scripts/research/09c_additional_models.py
```

### Rebuild the Atlas display

```sh
npm run data
```

[The display script](scripts/build_atlas_data.py) uses Python’s standard library. It reads the research panel, state trends and three model tables in [data/interim](data/interim). It rewrites the two CSVs in [data/processed](data/processed) and [public/downloads](public/downloads), [atlas.json](public/data/atlas.json) and [research-summary.ts](site/lib/research-summary.ts). It does not fit models. The county map uses [separate geometry](public/data/nc_counties.json).

The [county CSV](public/downloads/atlas_county_year.csv) contains map values for 1,000 county-years. The [benchmarks](public/downloads/state_group_benchmarks.csv) contain 30 annual rows for the state, metro counties and nonmetro counties. Use the research panel for regression controls and full precision.

To rebuild the map, run `npm ci` and unzip the [county boundaries](data/raw/cb_2023_us_county_500k.zip). Run `node scripts/build_map_data.mjs path/to/folder` with the folder containing the extracted `.shp` and `.dbf` files.

### Original source files

Only the [county boundaries](data/raw/cb_2023_us_county_500k.zip) are available in raw form. I can’t verify the full data collection process because the original API responses are missing.

The FDIC and BLS entries in the [source manifest](SOURCE_MANIFEST.csv) refer to `docs/raw_checksums.sha256`. That file, the original quality control report, the full model audit and the independent results table are unavailable. Agencies may have revised their data since I collected it.

To download current agency data, use a separate copy and a fresh Python environment.

```sh
python3 -m pip install -r scripts/research/requirements.txt
python3 scripts/research/00_download_data.py
```

The downloader saves inputs under `data/raw/` and writes a new manifest and checksums under `docs/`. Compare them with the [original manifest](SOURCE_MANIFEST.csv). A new checksum documents only the file retrieved in that run.

Run the [numbered scripts](scripts/research) in order. Steps 01–05 clean the sources, 06 merges the panel, 07 summarizes it, 08 and 09 fit models, 09b and 09c add checks, and 10 prepares tables and figures.

| Generated file | Supplied display input |
| --- | --- |
| `data/processed/nc_bank_startup_panel.csv` | `data/interim/research_panel.csv` |
| `data/processed/bds_state_trends.csv` | `data/interim/bds_state_trends.csv` |
| `output/tables/model_results_{main,robustness,additional_models}.csv` | Same filenames in `data/interim/` |

Compare these files before replacing any supplied inputs. The website displays saved results.

## Running the website

Use Node.js 22.13 or newer. Run these commands from the repository root.

```sh
npm ci
npm test
npm start
```

Open [the local preview](http://127.0.0.1:3000/). The test command builds the static site in `out/`, checks routes and downloads, then runs the tests. Run these checks before publishing.

```sh
npm run typecheck
npm run lint
GITHUB_PAGES_BASE_PATH=/aadi-joshi-research npm test
```

For a preview of that build, use `GITHUB_PAGES_BASE_PATH=/aadi-joshi-research npm start` and open the URL it prints.

### GitHub Pages

The [workflow](.github/workflows/pages.yml) builds the site for `https://aadijoshi-eng.github.io/aadi-joshi-research/`. With GitHub Actions selected as the Pages source, a push to `main` checks the two Atlas estimates and runs the website tests, type checks and lint checks. If they pass, the workflow publishes only `out/`.

## Files and sources

[app](app) contains the pages and styles. [site/components](site/components) contains the interactive charts and map. [site/lib](site/lib) holds the articles, valuation reports and display settings.

The Atlas uses Census Business Dynamics Statistics and county boundaries, FDIC Summary of Deposits, BEA population and income, BLS unemployment and USDA Rural-Urban Continuum Codes. The [downloadable manifest](public/downloads/SOURCE_MANIFEST.csv) lists sources and coverage.
