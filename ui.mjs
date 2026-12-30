import {buildWorkflow} from './workflow.mjs';
const $=id=>document.getElementById(id);
let current='';
const examples={
 product:{goal:'Create a five-letter word puzzle for the web',audience:'English-speaking casual players',requirements:'Six attempts, color clues, accessible on-screen keyboard, reset button.',constraints:'Mobile-first; no accounts, payments or server-side data.'},
 content:{goal:'Explain AI prompting in a short tutorial',audience:'AI beginners',requirements:'Include one practical example, common mistakes and a recap.',constraints:'Use plain English. Verify claims. No private customer examples.'},
 automation:{goal:'Organize simulated feedback into a review queue',audience:'A small product team',requirements:'Deduplicate synthetic feedback, assign themes, prepare a human review list.',constraints:'Do not send messages or modify external systems. Use fictional sample records.'}
};
$('example').onclick=()=>{for(const [k,v] of Object.entries(examples[$('type').value]))$(k).value=v;$('status').textContent='Example loaded. Edit it before generating.'};
$('brief').onsubmit=e=>{
 e.preventDefault();const result=buildWorkflow(Object.fromEntries(['type','goal','audience','requirements','constraints'].map(k=>[k,$(k).value])));
 if(!result.ok){$('status').textContent=result.error;return;}
 current=result.prompt;$('output').textContent=current;$('steps').replaceChildren();for(const s of result.steps){const li=document.createElement('li'),strong=document.createElement('strong'),p=document.createElement('p');strong.textContent=s.title;p.textContent=s.description;li.append(strong,p);$('steps').append(li)}
 $('copy').disabled=$('save').disabled=false;$('status').textContent='Brief ready to review.';
};
$('copy').onclick=async()=>{try{await navigator.clipboard.writeText(current);$('status').textContent='Copied.'}catch{$('status').textContent='Clipboard unavailable; select and copy the prompt manually.'}};
$('save').onclick=()=>{const blob=new Blob([current],{type:'text/markdown;charset=utf-8'}),url=URL.createObjectURL(blob),link=document.createElement('a');link.href=url;link.download='workflow-brief.md';link.click();setTimeout(()=>URL.revokeObjectURL(url),1000);$('status').textContent='Markdown download prepared.'};
