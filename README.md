# Fight Method Normalizer

A dependency-free JavaScript function for normalizing mixed martial arts bout result labels. It accepts a string and returns a standardized label or `null` for unrecognized labels, status-only labels, and non-string values.

## Usage

Requires Node.js 22 or later. Run this from an ES module in the repository:

```js
import { normalizeFightMethod } from './index.js';

normalizeFightMethod('TKO (Punches)'); // 'KO/TKO'
normalizeFightMethod('Decision (Split)'); // 'Decision - Split'
normalizeFightMethod('Majority Draw'); // 'Draw'
normalizeFightMethod('Scheduled'); // null
```

Supported results are KO/TKO, Submission, DQ, Draw, No Contest, and Decision (with unanimous, split, or majority variants when recognized).

Run `npm test` from the repository root. No dependency installation is required.

Distributed under the [MIT License](./LICENSE).
