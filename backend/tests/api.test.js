import test from 'node:test';
import assert from 'node:assert/strict';
import app from '../src/app.js';

test('PlacePrep AI core flow', async (t) => {
  const server = app.listen(0);
  const base = `http://127.0.0.1:${server.address().port}/api`;
  t.after(() => server.close());
  const call = async (path, options={}) => {
    const res = await fetch(base+path, { ...options, headers:{'Content-Type':'application/json',...(options.headers||{})}, body:options.body?JSON.stringify(options.body):undefined });
    return { status:res.status, data:await res.json() };
  };
  assert.equal((await call('/health')).data.ok, true);
  const reg = await call('/auth/register',{method:'POST',body:{name:'Vinay',email:'vinay@test.dev',password:'secret123'}});
  assert.equal(reg.status,201);
  const auth={Authorization:`Bearer ${reg.data.token}`};
  const interview=await call('/interview/evaluate',{method:'POST',headers:auth,body:{category:'HR',answers:[{question:'Tell me about yourself',answer:'I am a CSE student. For example, I built PlacePrep AI because I enjoy solving student problems with technology and teamwork.'}]}});
  assert.ok(interview.data.interview.score>0);
  const aptitude=await call('/aptitude/submit',{method:'POST',headers:auth,body:{answers:{apt1:2,apt3:2}}});
  assert.equal(aptitude.data.attempt.accuracy,100);
  const resume=await call('/resume/analyze',{method:'POST',headers:auth,body:{text:'Education B.Tech CSE. Projects: PlacePrep AI using React Node.js MongoDB. Skills Python JavaScript SQL Git HTML CSS. Experience internship in web development.'}});
  assert.ok(resume.data.analysis.atsEstimate>0);
  const plan=await call('/planner',{method:'POST',headers:auth,body:{language:'Python',hours:2,target:'TCS'}});
  assert.equal(plan.data.plan.schedule.length,7);
  const dashboard=await call('/dashboard',{headers:auth});
  assert.equal(dashboard.data.stats.mockInterviews,1);
  assert.equal(dashboard.data.stats.aptitudeAccuracy,100);
});
