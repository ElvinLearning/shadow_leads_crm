# Python Lead Finder

Local folder for Kace's Python lead-finder scraper.

Expected script usage once the scraper file is added:

```bash
python <script>.py "<city or business niche description>" <number_of_leads>
```

Examples:

```bash
python main.py "barbershops in Chicago IL" 25
python lead_finder.py "med spas in Dallas TX" 50
```

## Setup

```bash
python3 -m venv .venv
source .venv/bin/activate
python -m pip install -U pip
python -m pip install -r requirements.txt
```

## Safety / quality notes

- Run a tiny test first, e.g. 3 leads.
- Treat scraped emails as unverified.
- Inspect CSV/XLSX output before importing into life-os or sending outreach.
- Do not send raw scraper output directly; clean/validate first, then use the `lead-row-email-personalizer` skill for drafts.

## Folder convention

- Put the actual scraper script in this folder when available.
- Keep generated files under `outputs/` if the script allows choosing an output path.
