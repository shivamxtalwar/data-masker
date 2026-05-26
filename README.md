# data-masker 🛡️

a zero-config CLI tool that instantly syncs your prod database to your local machine while masking all PII.

### the problem
testing code locally requires realistic data. but downloading a prod database dump is basically illegal now because of GDPR, HIPAA, and a bunch of other acronyms. your legal team will literally kill you if they find real user emails on your laptop.

### the solution
instead of writing complex java masking pipelines that take 3 months to configure, just use data-masker. it streams the data directly from prod to local. it intercepts columns with sensitive names (like `email` or `phone`) and uses `faker.js` to replace them with fake data on the fly.

### usage
```bash
npx data-masker sync \
  --source "postgres://prod-url" \
  --destination "postgres://local-url"
```

### features
- **streaming architecture:** it never runs out of RAM, even on 50GB databases because it streams row by row.
- **smart heuristics:** automatically detects PII without needing some massive config file.
- **beautiful UI:** honestly the terminal progress bar just looks sick.

mit license.
