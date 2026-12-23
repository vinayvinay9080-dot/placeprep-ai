# PlacePrep AI API

Base URL: `http://localhost:5000/api`

| Method | Endpoint | Auth | Purpose |
|---|---|---:|---|
| GET | `/health` | No | Backend, AI and database status |
| POST | `/auth/register` | No | Create account |
| POST | `/auth/login` | No | Login |
| GET | `/auth/me` | Yes | Current user |
| PUT | `/profile` | Yes | Update profile |
| GET | `/dashboard` | Yes | Real user statistics and weekly activity |
| POST | `/interview/start` | Yes | Generate interview questions |
| POST | `/interview/evaluate` | Yes | Evaluate answers and save interview |
| GET | `/aptitude/questions` | Yes | Aptitude MCQs without answers |
| POST | `/aptitude/submit` | Yes | Score and save aptitude attempt |
| GET | `/technical?search=python` | Yes | Search technical questions |
| POST | `/technical/follow-up` | Yes | AI/fallback follow-up question |
| GET | `/coding` | Yes | Coding problems and completion state |
| POST | `/coding/:id/complete` | Yes | Mark coding problem complete |
| POST | `/resume/analyze` | Yes | Analyze PDF resume or pasted text |
| POST | `/planner` | Yes | Generate and save study plan |
| GET | `/planner` | Yes | Latest study plan |
| POST | `/planner/task` | Yes | Mark a plan task done/not done |
| GET | `/companies` | Yes | Company preparation guidance |
| GET | `/history` | Yes | Interviews, tests, resumes and activities |

Protected routes require:

```http
Authorization: Bearer <JWT>
```
