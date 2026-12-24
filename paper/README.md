# Working paper source

Aadi Joshi · December 21, 2026

Edit [main.tex](main.tex) for the title, abstract and contents. The manuscript continues in [question.tex](question.tex), [data.tex](data.tex), [methods.tex](methods.tex), [results.tex](results.tex) and [discussion.tex](discussion.tex). The [references](references.tex) and [appendices](appendices.tex) follow. The four files ending in `-table.tex` supply the regression rows.

The available sources were the October 4 Overleaf project and the November 7 PDF. The editable November project was unavailable. This edition uses the November manuscript as the record of the research, including the assistance disclosure. It adapts the earlier LaTeX sources and bibliography. All four figures match the October project. In the repository, the source uses the existing PNGs in `../public/figures/`. The portable edition includes them in `figures/`.

## Build

From the folder containing `main.tex`, run the following with Tectonic 0.17 or a compatible version.

```sh
mkdir -p build
tectonic -o build main.tex
```

For Overleaf, upload all 12 `.tex` files and copy the four images from [public/figures](../public/figures/) into a folder named `figures` beside `main.tex`. Select `main.tex` as the main document and XeLaTeX as the compiler. Compile twice if references need a second pass. The PDF metadata can change when the document is recompiled. Check the result before replacing the public PDF or updating its SHA-256 value.

## Source records

The supplied panel is `data/interim/research_panel.csv` in the repository. The estimate check is `scripts/research/check_estimates.py`. Appendix F explains what can be checked. The November manuscript also names these historical outputs. The names below preserve those references and do not imply all files are available.

| Paper | Original output |
| --- | --- |
| Table 1 | `output/tables/table_primary_estimates.csv` |
| A1 and A2 | `output/tables/table_sample_flow.csv`, `data/interim/bds_flagged_cells.csv` |
| B1 and B2 | `output/tables/table_variable_definitions.csv`, `output/tables/table_summary_statistics.csv` |
| C1 and C2 | `output/tables/model_results_main.csv`, `output/tables/table_robustness_estimates.csv` |
| D1 and D2 | `output/tables/model_results_posthoc_diagnostics.csv`, `output/tables/model_results_audit_additions.csv` |

The current scripts name the audit additions `model_results_additional_models.csv`. The historical file names and the current source paths refer to different releases.
