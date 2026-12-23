const GEMINI_URL = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent';

export async function askAI(prompt) {
  const key = process.env.GEMINI_API_KEY;
  if (!key) return null;
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 20000);
  try {
    const res = await fetch(`${GEMINI_URL}?key=${key}`, {
      method: 'POST', signal: controller.signal,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }], generationConfig: { temperature: 0.6, maxOutputTokens: 900 } })
    });
    if (!res.ok) return null;
    const json = await res.json();
    return json.candidates?.[0]?.content?.parts?.map(p => p.text).join('') || null;
  } catch { return null; } finally { clearTimeout(timer); }
}

export function fallbackEvaluation(question, answer) {
  const words = answer.trim().split(/\s+/).filter(Boolean).length;
  const hasExample = /example|project|for instance|because/i.test(answer);
  const score = Math.min(92, 35 + Math.min(35, words) + (hasExample ? 15 : 0));
  return {
    source: 'fallback', score,
    strengths: [words > 40 ? 'Detailed answer' : 'Attempted the question', hasExample ? 'Used an example/reasoning' : 'Clear basic structure'],
    weaknesses: [words < 50 ? 'Answer is short; add structure and examples' : 'Add measurable results where possible'],
    feedback: `Fallback evaluation (add GEMINI_API_KEY for AI feedback): Use STAR format, explain your thinking, and connect the answer to a project or real example. Question: ${question}`
  };
}

export function fallbackResume(text) {
  const skills = ['Python','Java','C++','JavaScript','React','Node.js','SQL','MongoDB','Git','HTML','CSS','DSA','Machine Learning'];
  const found = skills.filter(s => new RegExp(s.replace('+','\\+'), 'i').test(text));
  const missing = skills.filter(s => !found.includes(s)).slice(0, 6);
  const sections = ['education','project','skill','experience','internship'].filter(s => new RegExp(s,'i').test(text));
  const score = Math.min(94, 35 + found.length * 6 + sections.length * 6);
  return {
    source: 'fallback', atsEstimate: score, skills: found, missingSkills: missing,
    strengths: found.length ? [`Technical skills detected: ${found.join(', ')}`] : ['Resume text was readable'],
    weaknesses: missing.length ? [`Consider adding evidence for: ${missing.slice(0,3).join(', ')}`] : ['Add measurable project impact'],
    suggestions: ['Add GitHub and LinkedIn links','Use action verbs and numbers in project bullets','Keep formatting simple for ATS parsing','Add skills only if you can explain them in interviews'],
    improvedSummary: `Motivated engineering student skilled in ${found.slice(0,4).join(', ') || 'programming'} with hands-on project experience and a strong interest in software development, AI and cybersecurity.`,
    disclaimer: 'Approximate fallback assessment, not a guaranteed ATS score. Add GEMINI_API_KEY for AI analysis.'
  };
}

export function fallbackPlan(input) {
  const days = ['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday'];
  const focus = ['Aptitude + Arrays','Technical core + Strings','Coding practice','DBMS/SQL + Aptitude','OOP/OS/CN revision','Mock interview + Resume','Revision + Weekly test'];
  return {
    source: 'fallback', input,
    weeklyGoals: [`Master ${input.language || 'Python'} basics`, 'Solve 15 coding problems', 'Complete 3 aptitude tests', 'Finish 1 mock interview'],
    schedule: days.map((day, i) => ({ day, focus: focus[i], tasks: [
      { id: `${day}-1`, title: `${focus[i]} session`, minutes: Math.max(30, Math.round((Number(input.hours)||2) * 30)), done: false },
      { id: `${day}-2`, title: i % 2 ? 'Revise notes and mistakes' : 'Practice 5 interview questions', minutes: 30, done: false }
    ]}))
  };
}
