# Open Academy Toolkit

A small, self-contained toolkit for educators and independent course creators to build scored learner diagnostics. It was inspired by the need to guide prospective learners toward practical next steps without relying on paid quiz builders or collecting personal information.

**Status:** Initial prototype (v0.1.0). Feedback and contributions are welcome. No claims of existing adoption are made.

## What it does

- Create and edit questions, answer scores, and result profiles.
- Preview a learner's experience before sharing.
- Import or export the editable quiz as versioned JSON.
- Download a standalone HTML quiz that can be shared or hosted on any static website.
- Work locally without an account, database, API keys, or network calls.

## Quick start

Download the project or clone it, then open `index.html` in a recent browser. The editor works offline. Alternatively, serve the repository directory with:

```sh
python3 -m http.server 8000
```

Open http://localhost:8000. Customize the example, select **Refresh** to preview after editing, and click **Download learner quiz**. The resulting HTML file works independently of the editor. Keep an editable JSON backup to make future changes.

## Scoring

Each answer has an integer score between 0 and 10. The toolkit normalizes the sum relative to the minimum and maximum possible scores across the quiz. It rounds to a percentage from 0 to 100 and chooses the result profile with the highest threshold not exceeding that percentage. Thresholds must be unique and include 0. At least one question must offer different scores.

These scores are an educational routing aid, not validated psychological, medical, or professional assessments.

## Privacy and limitations

There are no analytics, accounts, payment features, personal data fields or server requests. A draft can be stored in the editor browser's local storage. Exported quizzes do not collect or persist learner answers. Local storage is not encrypted and is not appropriate for sensitive data. The toolkit is not a secure assessment or access-control system: anyone with an exported HTML file can inspect its scoring rules. If embedding in another service, review that service's privacy and security practices independently.

## Development

The project uses plain JavaScript, HTML and CSS. No dependencies or build step are needed.

Run the unit tests with Node.js 18 or later:

```sh
node --test quiz-core.test.cjs
```

## Contributing

Open an issue with a reproducible problem or a feature proposal, or submit a pull request with a concise explanation and appropriate tests. Please do not include private learner data, credentials or copyrighted course content in issues or pull requests.

Potential next steps: translations, keyboard-accessibility review, a JSON schema, and more automated browser tests.

## License

Released under the [MIT License](LICENSE). This prototype does not contain private course materials or existing academy code.
