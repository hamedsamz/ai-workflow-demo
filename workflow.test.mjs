import test from 'node:test';
import assert from 'node:assert/strict';
import {buildWorkflow,workflowTypes} from './workflow.mjs';
test('goal and audience are required',()=>{assert.equal(buildWorkflow({goal:'Ship a game',audience:'  '}).ok,false)});
test('each workflow includes goals and safety constraints',()=>{for(const type of workflowTypes){const r=buildWorkflow({type,goal:'Test a demo',audience:'Beginners'});assert.equal(r.ok,true);assert.match(r.prompt,/Test a demo/);assert.match(r.prompt,/Never request, expose/);assert.equal(r.steps.length,4)}});
test('unsupported types fall back to product workflow',()=>assert.match(buildWorkflow({type:'unknown',goal:'A',audience:'B'}).prompt,/product brief/i));
test('user input is bounded and kept as context',()=>{const r=buildWorkflow({goal:'X'.repeat(1900),audience:'Users',requirements:'<script>test</script>'});assert.equal(r.ok,true);assert(r.prompt.includes('X'.repeat(1500)));assert(!r.prompt.includes('X'.repeat(1501)));assert.match(r.prompt,/user-provided context/)});
