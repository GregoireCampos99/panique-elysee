const fs = require('node:fs')
const vm = require('node:vm')
const assert = require('node:assert/strict')

const context = {
 assert, document:{addEventListener(){},getElementById(){}},
 localStorage:{getItem(){return null}},
 locale(){}, L:(fr,en)=>en
}
const source = ['regions.js','arcade/career-questions.js','arcade/career.js']
 .map(file=>fs.readFileSync(file,'utf8')).join('\n')
vm.runInNewContext(source+`
assert(careerBank.questions.length>=400)
for(const [id,question] of careerBank.questions.entries()){
 assert.equal(question.id,id)
 assert.equal(question.answers.length,3)
 for(const answer of question.answers){
  assert(answer.text.every(text=>text.length>10))
  assert.equal(answer.effects.length,careerBank.factions.length)
 }
}
assert.equal(new Set(careerBank.questions.map(question=>question.prompt[0])).size,careerBank.questions.length)
assert.equal(parties[2].name[0],'Écologistes')
const state = startCareer('Camille',0,0,8,2000,2)
assert.equal(state.lean[1],6)
assert.equal(state.party,0)
changeParty(state,2)
assert.equal(state.party,2)
const preVote = voteSnapshot(state)
const preApproval = approvalBreakdown(state)
const beforeDeadline = Date.now()
assert.equal(preVote[0],4)
answerPolicy(state,0)
assert.equal(state.impactNotices.length,1)
assert.equal(state.turn,0)
assert.equal(state.answers[0].voteBefore.join(),preVote.join())
assert.equal(state.answers[0].voteAfter.join(),voteSnapshot(state).join())
assert(yearlyPanel(state).includes('2/3'))
assert(state.impactNotices[0].expires>=beforeDeadline+5000 && state.impactNotices[0].expires<=Date.now()+5000)
assert.equal(JSON.stringify(state.answers[0].impact),JSON.stringify(
 approvalBreakdown(state).map((group,index)=>group.map((value,row)=>value-preApproval[index][row]))
))
assert(impactPopup(state.answers[0]).includes('International recognition'))
assert(impactPopup(state.answers[0]).includes('Political inclination'))
assert(impactPopup(state.answers[0],'0:0').includes('data-dismiss-impact="0:0"'))
const recognitionSeries = careerSeries(state,'metric:recognition')
assert.equal(recognitionSeries.map(point=>point.value).join(),'6,7')
assert(lineChart(recognitionSeries,false).includes('<polyline'))
const regionKey = pollKey(0,[state.region,-1,-1,-1])
const regionSeries = careerSeries(state,regionKey)
assert.equal(regionSeries.at(-1).value,pollNumbers(state,[state.region,-1,-1,-1])[0])
assert.equal(careerSeries(state,'skills:2').length,2)
assert.equal(seriesReading({approval:46,recognition:6},pollKey(3,[state.region,-1,-1,-1]),[4,8],state.region),8)
assert(!yearlyPanel(state).includes('Simulated vote intention'))
assert(!yearlyPanel(state).includes('Vote intention before the decision'))
assert.equal(approvalTone(44),'approval-low')
assert.equal(approvalTone(45),'approval-mid')
assert.equal(approvalTone(55),'approval-high')
const livestream = careerBank.questions.find(question=>question.title[0]==='Le direct de Squeezie')
assert(livestream.answers[0].text[0].includes('18 à 16 ans'))
assert(livestream.answers[1].text[0].includes('amendements au budget'))
assert(livestream.answers[2].text[0].includes('force de loi'))
const municipalForecast = debateForecast(state,'municipal')
assert.equal(municipalForecast.kind,'local')
assert.equal(municipalForecast.player+municipalForecast.rival,100)
const runoffForecast = debateForecast(state,'runoff')
assert.equal(runoffForecast.player+runoffForecast.rival,100)
const firstForecast = debateForecast(state,'president')
assert(firstForecast.player+firstForecast.rival<100)
const coolingFixture=startCareer('Camille',0,0,8,2010,0)
coolingFixture.office=2
coolingFixture.approval=75
finishYear(coolingFixture)
assert.equal(coolingFixture.history[0].cooling,6)
assert.equal(coolingFixture.approval,69)
assert.equal(coolingFixture.history[0].end.approval,69)
for(let seed=0;seed<100;seed++){
 const favorite = startCareer('Camille',0,0,seed,2001,0)
 favorite.approval = 96
 favorite.home = 21
 openDebate(favorite,'municipal')
 const forecast = debateForecast(favorite,'municipal')
 assert.equal(forecast.player,90)
 assert.equal(forecast.rival,10)
 const topic=careerBank.questions[favorite.debate.question]
 const reserved=topic.answers.indexOf(opponentAnswer(topic,favorite.debate.rival))
 const replies=debateChoices(favorite)
 assert.equal(replies.length,2)
 assert(!replies.some(({index})=>index===reserved))
 assert.equal(opponentSupport(favorite,'municipal',favorite.debate.rival).projected,10)
 finishDebate(favorite,reserved)
 assert(favorite.debate)
 finishDebate(favorite,replies[0].index)
 assert.equal(favorite.reveal.text,'win')
 assert(favorite.reveal.votes.player>=82)
 assert.equal(favorite.reveal.votes.player+favorite.reveal.votes.rival,100)
 assert(!revealPanel(favorite).includes('Why this result?'))
}
const races = new Set()
const results = new Set()
const historical = new Set()
for(let seed=0;seed<80;seed++){
 const run = startCareer('Camille',0,0,seed,2000,2)
 changeParty(run,2)
 for(let year=2000;year<=2027;year++){
  assert.equal(run.startYear+run.turn,year)
  for(let category=0;category<3;category++){
   const question = policyQuestion(run,category)
   assert.equal(question.category,category)
   assert.equal(question.role,run.office)
   if(question.year) historical.add(question.year)
   answerPolicy(run,(seed+category)%3)
  }
  if(run.answers.length===0) continue
  const race = yearlyRace(run)
  races.add(race)
  if(race==='cabinet'){
   run.office=3
   finishYear(run,'cabinet')
   continue
  }
  openDebate(run,race)
  assert.equal(careerBank.questions[run.debate.question].role,4)
  let choices=debateChoices(run)
  finishDebate(run,choices[seed%choices.length].index)
  results.add(run.reveal.text)
  if(run.presidential?.result==='runoff'){
   openDebate(run,'runoff')
   choices=debateChoices(run)
   finishDebate(run,choices[(seed+1)%choices.length].index)
   results.add(run.reveal.text)
  }
 }
 assert.equal(run.history.length,27)
 assert.equal(run.answers.length,3)
}
for(const race of ['municipal','assembly','defend','president']) assert(races.has(race))
for(const result of ['win','loss','runoff','won']) assert(results.has(result),result)
const presidentialUnderdog = startCareer('Camille',0,0,7,2027,0)
presidentialUnderdog.approval = 20
presidentialUnderdog.presidential = {result:'runoff',first:22,rival:4}
openDebate(presidentialUnderdog,'runoff')
assert.equal(presidentialUnderdog.debate.rival,4)
finishDebate(presidentialUnderdog,debateChoices(presidentialUnderdog)[0].index)
assert.equal(presidentialUnderdog.presidential.result,'lost')
assert(presidentialUnderdog.reveal.votes.player<presidentialUnderdog.reveal.votes.rival)
assert.equal(historical.size,7)

const crisisRuns = [0,1,2].map(choice=>{
 const run = startCareer('Camille',0,0,8,2008,2)
 run.office = 1
 answerPolicy(run,0)
 answerPolicy(run,0)
 const before = [...run.trust]
 answerPolicy(run,choice)
 assert.equal(run.turn,1)
 assert.equal(run.impactNotices[0].turn,0)
 assert.equal(run.impactNotices[0].index,2)
 assert.equal(run.crisis.policy,choice)
 assert.equal(run.crisis.followedUp,true)
 assert.equal(run.history[0].answers.length,3)
 assert.equal(run.history[0].start.approval,46)
 assert.equal(run.history[0].answers[2].before.trust[1],before[1])
 const followupTrust = [...run.trust]
 crisisFollowup(run)
 assert.equal(run.trust.join(),followupTrust.join())
 for(let year=2009;year<=2012;year++){
  for(let answer=0;answer<3;answer++){
   answerPolicy(run,0)
  }
 }
 assert.equal(yearlyRace(run),'assembly')
 openDebate(run,'assembly')
 assert.equal(run.debate.crisis,true)
 assert(debatePanel(run).includes('Your 2008 decision'))
 assert(debatePanel(run).includes('Vote intention'))
 const forecast = debateForecast(run,'assembly')
 finishDebate(run,0)
 assert.equal(run.crisis.debated,true)
 assert.equal(run.history.at(-1).election.votes,run.reveal.votes)
 assert(revealPanel(run).includes('Vote results'))
 return {run,forecast}
})
assert.equal(crisisRuns[0].run.crisis.effects.join(),'0,1,6,-3')
assert.equal(crisisRuns[1].run.crisis.effects.join(),'0,-3,3,6')
assert.equal(crisisRuns[2].run.crisis.effects.join(),'1,7,-2,-3')
assert.equal(crisisRuns[0].run.crisis.followupEffects.join(),'0,1,2,-4')
assert.equal(crisisRuns[1].run.crisis.followupEffects.join(),'0,-2,1,3')
assert.equal(crisisRuns[2].run.crisis.followupEffects.join(),'0,3,-2,-1')
assert(new Set(crisisRuns.map(({forecast})=>forecast.player)).size>1)
`,context)
const markdown = fs.readFileSync('LE_POSTE_QUESTIONS.md','utf8')
assert.equal((markdown.match(/^## /gm)??[]).length,450)
console.log('Question bank, party alignment, annual decisions, historical events and election outcomes passed')
