const assert=require('node:assert/strict'),E=require('./engine.js');
const cases=[
['私は明日ジュースを飲む。','teris a tel e tirmal te tacál.'],
['私は友達に会った。','câses a tel e refet.'],
['私はあなたにペンを貸した。','lôqes a tel e dev ca loc.'],
['私の兄は図書館にいる。','qetat a nîl i tel vo kosxoq.'],
['この花は青い。','salat a nayef afik e abik.'],
['この花は青くない。','salat a nayef afik e adubik.'],
['私は大きな箱を見つけた。','kotikes a tel e takul avaf.'],
['あなたはいつ学校へ行ったのですか？','pa lanes a loc ca kosax te pet?'],
['ありがとう','hafe.'],
['私は友達の本を読んだ。','lîdes a tel e xoq i refet.'],
['私は公園でコーヒーを飲んだ。','teres a tel e kèc vo naflat.'],
['あなたは何を読んだか？','pa lîdes a loc e pet?'],
['あなたはどこにいる？','pa qetat a loc vo pâd?'],
['私は机にスマホを置いた。','kétes a tel e sòlaq ca zeqil.'],
['私は本を持っています。','kavat a tel e xoq.'],
['私の本','xoq i tel'],
['私はなぜ本を売ったか？','pa qoletes a tel e xoq vade pil?'],
['私は彼に本をあげた。','séqes a tel e xoq ca ces.']];
for(const [j,s] of cases){const r=E.jp(j);assert.equal(r.output,s,JSON.stringify(r));assert.equal(E.sh(s).ok,true,s)}
for(const j of ['私は宇宙船に乗った。','私はペンを貸した。','私は明日学校へ行った。','私は何を読んだ。'])assert.equal(E.jp(j).ok,false,j)
assert.equal(E.sh('qetat a xoq vo sod.').output,'本は家にある。');assert.equal(E.sh('qetat a nîl i tel vo kosxoq.').output,'私の兄は図書館にいる。');
console.log('PASS 42 extension assertions; vocabulary='+[E.nouns,E.verbs,E.adjectives,E.phrases,E.demos].reduce((n,a)=>n+a.length,0));