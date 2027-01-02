const assert = require('node:assert/strict')
const fs = require('node:fs')
const vm = require('node:vm')
const path = require('node:path')
const read = file => fs.readFileSync(path.join(__dirname, '../arcade', file), 'utf8')
const launch = read('library.js').match(/ballot\.html\?game=trivia&v=\d+/)[0]

for (const lang of ['fr','en']) {
  const handlers = {}
  const board = {
    addEventListener(type, fn) { handlers[type] = fn },
    querySelector() { return {} }
  }
  const ctx = vm.createContext({
    location: new URL(launch+'&lang='+lang, 'https://example.org/'),
    URLSearchParams, navigator: {language:'en'}, localStorage:{},
    document: {
      addEventListener(){}, documentElement:{}, querySelectorAll:()=>[], querySelector:()=>null,
      getElementById:id=>id==='ballot'?board:{focus(){}}
    }
  })
  const run = code => vm.runInContext(code,ctx)
  for (const [,file] of read('ballot.html').matchAll(/<script src="([^?"]+)/g)) run(read(file))
  const click = (id, dataset={}) => handlers.click({target:{closest:()=>({id,dataset})}})
  const seen = new Set()
  assert.equal(run('quiz.deck.length'),200)
  for (let i=0;i<200;i++) {
    const [prompt,...answers] = run('quiz.deck[quiz.index].question[L(0,1)]')
    assert.ok(prompt && board.innerHTML.includes(prompt))
    assert.equal(answers.length,4)
    assert.equal(new Set(answers).size,4)
    assert.ok(answers.every(answer=>answer && board.innerHTML.includes(answer)))
    seen.add(prompt)
    assert.doesNotMatch(board.innerHTML,/Question \d+|\/200/)
    click('answer-0',{answer:'0'})
    click('next-question')
  }
  assert.equal(seen.size,200)
  assert.equal(run('quiz.score'),200)
  assert.match(board.innerHTML,/reset-quiz/)
  assert.doesNotMatch(board.innerHTML,/\/200/)
  click('reset-quiz')
  for(let i=0;i<3;i++){
    click('answer-1',{answer:'1'})
    click('next-question')
  }
  assert.match(board.innerHTML,/reset-quiz/)
  assert.doesNotMatch(board.innerHTML,/\/200/)
}
