(function(root){
'use strict';
const nouns=[['tel','私','僕','わたし'],['loc','あなた','君'],['ces','彼','彼女','彼ら'],['zál','私たち','僕たち'],['sakil','リンゴ','りんご'],['xoq','本'],['lacat','小説'],['sod','家','自宅'],['kosax','学校'],['kosdes','大学'],['loqis','車'],['fit','これ'],['qut','あれ'],['dat','犬'],['nayef','花'],['zas','人'],['fêd','ここ'],['pâd','どこ'],['pas','誰'],['pet','何'],['qilxaléh','シャレイア語'],['tazît','昨日'],['saq','今日'],['lon','夜'],['yéf','妻'],['fay','娘'],['litéz','傘']];
// v02-extension: independently encoded vocabulary and grammar rules.
nouns.push(
['tacál','明日','あした'],['zéc','朝'],['refet','友達','友人'],['yaf','妹'],['nîl','兄'],['qelad','弟'],['hinof','姉'],['tirmal','ジュース'],['gisol','お金','金'],['sokiq','時計','腕時計'],['qinat','絵','絵画'],['kosxoq','図書館'],['dev','ペン'],['téd','扉','ドア'],['qelar','声'],['qixov','パソコン','コンピューター'],['likok','コップ'],['levkit','ガラス'],['naflat','公園'],['sòlaq','携帯電話','スマホ'],['zeqil','机'],['amerikas','アメリカ'],['jêmanis','ドイツ'],['cit','それ'],['dezet','椅子','いす'],['kèc','コーヒー'],['takul','箱'],['sokul','部屋'],['cosrasál','医者'],['cossác','教師','先生'],['zef','赤色'],['bak','青色'],['nev','黄色'],['pil','どんなこと']);
const adjectives=[['abik','青い','青くない'],['avaf','大きい','大きくない'],['axodol','高価な','高価ではない'],['asafey','愛想の良い','愛想が良くない']];
const demos=[['afik','この'],['acik','その'],['aquk','あの']];
const phrases=[['ya','はい'],['du','いいえ'],['dibe','ごめんなさい','すみません'],['hafe','ありがとう','ありがとうございます'],['dilfe','よろしくお願いします']];
const verbs=[
{stem:'sôd',ja:'食べる',forms:['食べる','食べた','食べている','食べない','食べなかった','食べます','食べました','食べません','食べませんでした'],roles:['e']},
{stem:'lîd',ja:'読む',forms:['読む','読んだ','読んでいる','読まない','読まなかった','読みます','読みました','読みません','読みませんでした'],roles:['e']},
{stem:'lan',ja:'行く',forms:['行く','行った','行っている','行かない','行かなかった','行きます','行きました','行きません','行きませんでした'],roles:['ca','zi']},
{stem:'cák',ja:'来る',forms:['来る','来た','来ている','来ない','来なかった','来ます','来ました','来ません','来ませんでした'],roles:['ca','zi']},
{stem:'qolet',ja:'売る',forms:['売る','売った','売っている','売らない','売らなかった','売ります','売りました','売りません','売りませんでした'],roles:['e']},
{stem:'sâf',ja:'好きだ',forms:['好きだ','好きだった','好きでいる','好きではない','好きではなかった','好きです','好きでした','好きではありません','好きではありませんでした'],roles:['e'],state:true},
{stem:'sal',ja:'である',forms:['である','だった','であり続ける','ではない','ではなかった','です','でした','ではありません','ではありませんでした'],roles:['e'],state:true}
];
verbs.push(
{stem:'ter',ja:'飲む',forms:['飲む','飲んだ','飲んでいる','飲まない','飲まなかった','飲みます','飲みました','飲みません','飲みませんでした'],roles:['e']},
{stem:'câs',ja:'会う',forms:['会う','会った','会っている','会わない','会わなかった','会います','会いました','会いません','会いませんでした'],roles:['e'],eParticle:'に'},
{stem:'séq',ja:'あげる',forms:['あげる','あげた','あげている','あげない','あげなかった','あげます','あげました','あげません','あげませんでした'],roles:['e','ca'],required:['e','ca'],caParticle:'に'},
{stem:'lôq',ja:'貸す',forms:['貸す','貸した','貸している','貸さない','貸さなかった','貸します','貸しました','貸しません','貸しませんでした'],roles:['e','ca'],required:['e','ca'],caParticle:'に'},
{stem:'qet',ja:'いる',forms:['いる','いた','いている','いない','いなかった','います','いました','いません','いませんでした','ある','あった','あっている','ない','なかった','あります','ありました','ありません','ありませんでした'],roles:['vo','ca'],state:true},
{stem:'kav',ja:'持っている',forms:['持っている','持っていた','所有している','持っていない','持っていなかった','持っています','持っていました','持っていません','持っていませんでした'],roles:['e'],state:true},
{stem:'két',ja:'置く',forms:['置く','置いた','置いている','置かない','置かなかった','置きます','置きました','置きません','置きませんでした'],roles:['e','ca'],required:['e','ca'],caParticle:'に'},
{stem:'qerit',ja:'聞く',forms:['聞く','聞いた','聞いている','聞かない','聞かなかった','聞きます','聞きました','聞きません','聞きませんでした'],roles:['e']},
{stem:'kotik',ja:'見つける',forms:['見つける','見つけた','見つけている','見つけない','見つけなかった','見つけます','見つけました','見つけません','見つけませんでした'],roles:['e','ca'],caParticle:'で'},
{stem:'deliv',ja:'落ちる',forms:['落ちる','落ちた','落ちている','落ちない','落ちなかった','落ちます','落ちました','落ちません','落ちませんでした'],roles:['zi']},
{stem:'qoras',ja:'旅行する',forms:['旅行する','旅行した','旅行している','旅行しない','旅行しなかった','旅行します','旅行しました','旅行しません','旅行しませんでした'],roles:['ca','zi']},
{stem:'les',ja:'する',forms:['する','した','している','しない','しなかった','します','しました','しません','しませんでした'],roles:['e']},
{stem:'har',ja:'楽しむ',forms:['楽しむ','楽しんだ','楽しんでいる','楽しまない','楽しまなかった','楽しみます','楽しみました','楽しみません','楽しみませんでした'],roles:[],state:true},
{stem:'dod',ja:'悲しむ',forms:['悲しむ','悲しんだ','悲しんでいる','悲しまない','悲しまなかった','悲しみます','悲しみました','悲しみません','悲しみませんでした'],roles:[],state:true});
const ts={a:'現在',e:'過去',i:'未来',o:'通時'},as={f:'開始',c:'経過',k:'完了',t:'継続',s:'無相',v:'開始・補助態',q:'経過・補助態',g:'完了・補助態',d:'継続・補助態',z:'無相・補助態'};
const roles={a:'主語',e:'対象',ca:'到達先',zi:'出発点',te:'時間',vo:'場所',qi:'手段',vade:'理由',i:'所有'};
const jn=new Map(nouns.flatMap(n=>n.slice(1).map(j=>[j,n[0]]))), sn=new Map(nouns.map(n=>[n[0],n[1]]));
const normalize=s=>s.normalize('NFC').trim();
function fail(message){return {ok:false,message}}
function generate(stem,tense,aspect,negative=false){return (negative?'du':'')+stem+tense+aspect}
function result(output,parts,note=''){return {ok:true,output,parts,note}}
const adjJa=new Map(adjectives.flatMap(([w,j,n])=>[[j,w],[n,w.slice(0,1)+'du'+w.slice(1)]]));
const adjSh=new Map([...adjJa].map(([j,w])=>[w,j]));
const phraseJa=new Map(phrases.flatMap(([w,...j])=>j.map(x=>[x,w])));
const phraseSh=new Map(phrases.map(([w,j])=>[w,j]));
function nounJP(s,depth=0){
 if(depth>3)return null;
 if(jn.has(s))return jn.get(s);if(s.startsWith('大きな')){let n=nounJP(s.slice(3),depth+1);if(n)return n+' avaf';}
 for(const [w,j] of demos)if(s.startsWith(j)){let n=nounJP(s.slice(j.length),depth+1);if(n)return n+' '+w;}
 for(const [w,j] of adjectives)if(s.startsWith(j)){let n=nounJP(s.slice(j.length),depth+1);if(n)return n+' '+w;}
 for(let i=s.indexOf('の');i>=0;i=s.indexOf('の',i+1)){let a=nounJP(s.slice(0,i),depth+1),b=nounJP(s.slice(i+1),depth+1);if(a&&b)return b+' i '+a;}
 return null;
}
function nounSH(s){
 let toks=s.split(' '),base=toks.shift(),j=sn.get(base);
 if(!j)return adjSh.get(s)||null;
 let front='';
 while(toks.length){let x=toks.shift();if(x==='i'){let owner=nounSH(toks.join(' '));return owner?owner+'の'+front+j:null;}
 let d=demos.find(y=>y[0]===x),a=adjSh.get(x);if(!d&&!a)return null;front+=(d?d[1]:a);}
 return front+j;
}
function jp(input,defaultTense='i'){
let s=normalize(input).replace(/\s+/g,'').replace(/[、,]/g,'');
const question=/[?？]$/.test(s)||/か[。]?$/.test(s);
s=s.replace(/[。.!！?？]+$/,'');if(question&&s.endsWith('か'))s=s.slice(0,-1);if(question&&s.endsWith('のです'))s=s.slice(0,-3);
if(!s)return fail('文章を入力してください。');
if(phraseJa.has(s))return result(phraseJa.get(s)+'.',[[s,'間投詞',phraseJa.get(s)]]);
if(nounJP(s)&&!question)return result(nounJP(s),[[s,'名詞句',nounJP(s)]]);
if(adjJa.has(s)&&!question)return result(adjJa.get(s),[[s,'形容詞',adjJa.get(s)]]);
let adjPred=s.match(/^(.+?)[はが](.+?)(?:です)?$/);
if(adjPred&&nounJP(adjPred[1])&&adjJa.has(adjPred[2])){
 let a=nounJP(adjPred[1]),e=adjJa.get(adjPred[2]),o=(question?'pa ':'')+'salat a '+a+' e '+e;
 return result(o+(question?'?':'.'),[['salat','動詞','である / 現在 / 継続'],['a '+a,'主語',adjPred[1]],['e '+e,'性質',adjPred[2]]]);}

if(verbs.some(v=>v.ja===s)&&!question)return result(verbs.find(v=>v.ja===s).stem,[[s,'語幹',verbs.find(v=>v.ja===s).stem]],'辞書形です。');
let hit;for(const v of verbs)for(let i=0;i<v.forms.length;i++){let f=v.forms[i];if(s.endsWith(f)&&(!hit||f.length>hit.f.length))hit={v,i,f};}
if(!hit)return fail('対応する動詞・文末を認識できません。辞書・例文で対応語を確認してください。');
const {v,f}=hit;let i=hit.i%9;let pre=s.slice(0,-f.length);
let tense=[1,4,6,8].includes(i)?'e':i===2||v.state?'a':defaultTense;
let aspect=v.state?'t':i===2?'c':'s',negative=[3,4,7,8].includes(i), args={};
if(v.stem==='sal'&&pre&&!/[はが]$/.test(pre)){ // predicate without を
const m=pre.match(/^(.+?)[はが](.+)$/);if(m&&nounJP(m[1])&&nounJP(m[2])){args.a=nounJP(m[1]);args.e=nounJP(m[2]);pre='';}
}
while(pre){
 let found=false;
 const adverbs=[['いつ','te','pet'],['どうして','vade','pil'],['なぜ','vade','pil'],['どうやって','qi','pil'],['昨日','te','tazît'],['今日','te','saq'],['明日','te','tacál'],['朝','te','zéc'],['夜','te','lon']];
 for(const [j,r,n] of adverbs){if(pre.startsWith(j)&&!/[のはがをにへで]/.test(pre.slice(j.length,j.length+1))){if(args[r])return fail('同じ役割が重複しています。');args[r]=n;pre=pre.slice(j.length);found=true;break;}}
 if(found)continue;
 for(let k=pre.length-1;k>0;k--){
  let n=nounJP(pre.slice(0,k));if(!n)continue;
  let rest=pre.slice(k),p=['から','は','が','を','に','へ','で'].find(x=>rest.startsWith(x));if(!p)continue;
  let role=({'から':'zi','は':'a','が':v.stem==='sâf'&&args.a?'e':'a','を':'e','に':v.stem==='câs'?'e':v.stem==='qet'?'vo':'ca','へ':'ca','で':v.stem==='kotik'?'ca':'vo'})[p];
  if(args[role])return fail('同じ役割の語が複数あります。');
  args[role]=n;pre=rest.slice(p.length);found=true;break;
 }
 if(!found)return fail('未対応の語句：'+pre+'。訳を推測せず停止しました。');
}
if(Object.keys(args).some(r=>!['a','te','vo','qi','vade'].includes(r)&&!v.roles.includes(r)))return fail('この動詞に対応していない助詞です。');
if(!args.a)return fail('主語を明示してください（例：私は）。');if(v.stem==='les'&&args.e!=='pil')return fail('「する」はコトを表す疑問詞にのみ対応しています。');
if((v.required||v.roles.filter(r=>r==='e')).some(r=>!args[r]))return fail('必要な対象・受取先を明示してください。');
if(args.te==='tacál'){if(tense==='e')return fail('「明日」と過去時制が矛盾します。');tense='i';}if(args.te==='tazît'&&tense!=='e')return fail('「昨日」と動詞の時制が一致しません。');
if(args.te==='saq'&&tense==='o')return fail('「今日」と通時時制の組み合わせは未対応です。');
if((Object.values(args).some(x=>['pas','pet','pâd','pil'].some(y=>x.split(' ').includes(y))))&&!question)return fail('疑問詞を含む文は疑問文にしてください。');
const form=generate(v.stem,tense,aspect,negative), parts=[[form,'動詞',v.ja+' / '+ts[tense]+' / '+as[aspect]+(negative?' / 否定':'')]];
let out=(question?'pa ':'')+form;
for(const r of ['a','e','zi','ca','vo','te','qi','vade'])if(args[r]){out+=' '+r+' '+args[r];parts.push([r+' '+args[r],roles[r],nounSH(args[r])]);}
return result(out+(question?'?':'.'),parts,(!v.state&&i===2&&['lan','cák'].includes(v.stem)?'経過中の移動として解釈しています。':'限定文型による変換候補。非過去は設定した時制を使用します。'));
}
function sh(input){
let s=normalize(input).toLowerCase(),question=s.endsWith('?');s=s.replace(/[.!?]+$/,'').trim();
if(!s)return fail('文章を入力してください。');
if(phraseSh.has(s))return result(phraseSh.get(s)+'。',[[s,'間投詞',phraseSh.get(s)]]);if(nounSH(s)&&!question)return result(nounSH(s),[[s,'名詞句',nounSH(s)]]);
if(verbs.some(v=>v.stem===s))return result(verbs.find(v=>v.stem===s).ja,[[s,'語幹',verbs.find(v=>v.stem===s).ja]]);
let tokens=s.split(/\s+/),pa=tokens[0]==='pa';if(pa)tokens.shift();
if(pa!==question)return fail('疑問機能辞 pa と文末の ? の組み合わせを確認してください。');
let word=tokens.shift()||'', negative=word.startsWith('du'), w=negative?word.slice(2):word;
let v=verbs.find(x=>w.slice(0,-2)===x.stem),t=w.slice(-2,-1),a=w.slice(-1);
if(!v||!ts[t]||!as[a])return fail('未対応の動詞または活用形：'+word);
if(!'fckts'.includes(a))return fail('補助態は活用表で確認できますが、文章翻訳には未対応です。');
let args={},parts=[[word,'動詞',v.ja+' / '+ts[t]+' / '+as[a]+(negative?' / 否定':'')]];
while(tokens.length){
 let r=tokens.shift();if(!['a','e','ca','zi','vo','te','qi','vade'].includes(r)||args[r])return fail('未対応の助詞：'+r);
 let words=[];while(tokens.length&&!['a','e','ca','zi','vo','te','qi','vade'].includes(tokens[0]))words.push(tokens.shift());
 let n=words.join(' '),j=nounSH(n);if(!j)return fail('未対応の名詞句：'+n);
 args[r]=n;parts.push([r+' '+n,roles[r],j]);}
if(v.stem==='les'&&args.e!=='pil')return fail('les のコト名詞・節は未対応です。');if(!args.a||(v.required||v.roles.filter(r=>r==='e')).some(r=>!args[r]))return fail('必要な助詞句がありません。');
if(Object.keys(args).some(r=>!['a','te','vo','qi','vade'].includes(r)&&!v.roles.includes(r)))return fail('この動詞の助詞句は未対応です。');
let j='',f=v.forms;
if(args.te)j+=(args.te==='pet'?'いつ':nounSH(args.te))+'、';if(args.vade)j+=(args.vade==='pil'?'なぜ':nounSH(args.vade)+'のため')+'、';if(args.qi)j+=(args.qi==='pil'?'どうやって':nounSH(args.qi)+'で');
if(args.a)j+=nounSH(args.a)+'は';
if(args.zi)j+=nounSH(args.zi)+'から';
if(args.ca)j+=nounSH(args.ca)+(v.caParticle||'へ');if(args.vo)j+=nounSH(args.vo)+(v.stem==='qet'?'に':'で');
if(args.e)j+=nounSH(args.e)+(v.stem==='sal'?'':v.stem==='sâf'?'が':v.eParticle||'を');
if(v.stem==='sal'&&adjSh.has(args.e)){let x=adjSh.get(args.e);if(negative||t==='e'||t==='i')return fail('この形容詞述語の時制・否定は未対応です。');return result(j+(question?'ですか？':'。'),parts,'形容詞述語の近似訳');}let ending=negative?(t==='e'?f[4]:f[3]):t==='e'?f[1]:a==='c'?f[2]:f[0];
if(v.stem==='sal'&&ending==='である')ending='だ';if(v.stem==='qet'&&args.a&&!['tel','loc','ces','zál','refet','yaf','nîl','qelad','hinof','zas','dat','cosrasál','cossác','pas','yéf','fay'].includes(args.a.split(' ')[0]))ending=negative?(t==='e'?'なかった':'ない'):(t==='e'?'あった':'ある');
j+=ending+(question?'か？':'。');
let note='時制・相の細かな意味は解析欄を確認してください。';
if(!['s','c','t'].includes(a)||t==='i'||t==='o'||(t==='e'&&a!=='s'&&!v.state))note+=' 日本語では時制・相を完全には区別できないため近似訳です。';
return result(j,parts,note);
}
function addOfficialNouns(rows){
 let candidates=new Map(),byWord=new Map();
 for(const [w,...terms] of rows){if(!byWord.has(w))byWord.set(w,[]);byWord.get(w).push(...terms);for(const j of terms){if(!candidates.has(j))candidates.set(j,new Set());candidates.get(j).add(w)}}
 let added=0;
 for(const [w,terms] of byWord){if(!sn.has(w)){sn.set(w,terms[0]);added++}}
 for(const [j,ws] of candidates)if(ws.size===1&&!jn.has(j)&&j.length<=32&&!/[{}\[\]~～/]/.test(j))jn.set(j,[...ws][0]);
 return added;
}
const api={nouns,verbs,adjectives,phrases,demos,ts,as,jp,sh,generate,addOfficialNouns};
if(typeof module!=='undefined')module.exports=api;else root.Shaleian=api;
})(typeof globalThis!=='undefined'?globalThis:this);
