# grade-calculator-tw

Weighted grade average, Taiwan-style letter grades (優/甲/乙/丙/丁),
and "what do I need on the rest to reach my target?" planning.
No network, no dependencies.

```js
import { weightedAverage, letterGrade, neededScore } from 'grade-calculator-tw';
weightedAverage([{ score: 90, credits: 3 }, { score: 80, credits: 2 }]); // 86
letterGrade(86); // { letter: 'B', zh: '甲', gpa: 3.0, pass: true }
neededScore({ earnedPoints: 800, earnedCredits: 10, remainingCredits: 10, target: 85 });
// { needed: 90, possible: true, alreadySecured: false }
```

Grade bands: 90+ 優/A, 80+ 甲/B, 70+ 乙/C, 60+ 丙/D, below 60 丁/F.
Schools may define bands differently; check your school's rules.

## Test

```bash
npm test
```

## License

MIT
