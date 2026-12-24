"""Refit M2 and A4 from the supplied panel without writing any files."""

import csv
from math import isclose

import numpy as np

from common import INTERIM


def read_rows(name):
    with (INTERIM / name).open(encoding="utf-8-sig", newline="") as handle:
        return list(csv.DictReader(handle))


def check(panel, spec, extra_lag, table):
    # Shift within the complete panel before dropping suppressed outcomes.
    # The supplied branch and control columns already have a one-year lag.
    sample = [
        (row, panel[fips, year - extra_lag])
        for (fips, year), row in panel.items()
        if (fips, year - extra_lag) in panel and row["startup_rate"]
    ]
    y = np.array([float(row["startup_rate"]) for row, _ in sample])
    names = ["branch_density_lag", "unemployment_rate_lag", "log_population_lag", "log_pcpi_lag"]
    x = np.array([[float(lag[name]) for name in names] for _, lag in sample])
    counties, groups = np.unique([row["fips"] for row, _ in sample], return_inverse=True)
    years = sorted({year for _, year in panel})
    times = [years.index(int(row["year"])) for row, _ in sample]
    n, g = len(y), len(counties)
    # As in C(year), set the reference year (2014) before dropping missing
    # values. A4 then loses 2014 but keeps all nine other year columns.
    # pinv handles the redundancy. CR1 counts columns, not matrix rank.
    design = np.column_stack((x, np.eye(g)[groups], np.eye(len(years))[times, 1:]))
    inverse = np.linalg.pinv(design)
    coefficients = inverse @ y
    residuals = y - design @ coefficients

    # CR1 for the branch coefficient, with the same finite-sample correction
    # as fit_ols in model_utils.py. Inference uses 100 county clusters.
    if g != 100 or n != (995 if spec == "M2" else 895):
        raise ValueError(f"Unexpected sample for {spec}")
    scores = np.bincount(groups, weights=inverse[0] * residuals)
    correction = g / (g - 1) * (n - 1) / (n - design.shape[1])
    se = np.sqrt(correction * (scores @ scores))
    margin = 1.9842169515086827 * se  # 97.5th percentile of Student t with 99 df
    beta = coefficients[0]
    result = dict(estimate=beta, std_error=se, ci_low=beta - margin, ci_high=beta + margin,
                  n_obs=n, clusters=g)
    saved = next(row for row in read_rows(table) if row["spec_id"] == spec)
    for key, value in result.items():
        if not isclose(value, float(saved[key]), abs_tol=1e-8, rel_tol=0):
            raise ValueError(f"{spec} {key} differs from the saved table")
    print(f"{spec}  N={n}  slope={beta:.6f}  SE={se:.6f}  95% CI [{beta-margin:.6f}, {beta+margin:.6f}]")


if __name__ == "__main__":
    rows = read_rows("research_panel.csv")
    panel = {(row["fips"], int(row["year"])): row for row in rows}
    if len(rows) != 1000 or len(panel) != len(rows):
        raise ValueError("Expected 1,000 distinct county-years")
    check(panel, "M2", 0, "model_results_main.csv")
    check(panel, "A4", 1, "model_results_additional_models.csv")
