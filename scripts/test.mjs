import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {mkdtemp,readFile,writeFile,rm,symlink,mkdir} from 'node:fs/promises';
import path from 'node:path';
import {tmpdir} from 'node:os';
import {OPENAPI} from '../src/api-contract.mjs';
import {SCHEMA_VERSION} from '../src/platforms.mjs';
import {dayRange,localInstant,validateInstant} from '../src/time.mjs';
import {planCreate} from '../src/plan.mjs';
import {installSkill} from '../src/cli.mjs';
import {Profiles,DEFAULT_ORIGIN,canonicalOrigin} from '../src/profiles.mjs';

async function verifyContractSnapshot(){
  const read=name=>readFile(new URL('../'+name,import.meta.url));
  const hash=bytes=>createHash('sha256').update(bytes).digest('hex');
  const spec='skills/nambli/references/openapi.json';
  const files=['src/time.mjs','src/time.d.mts','src/plan.mjs','src/plan.d.mts','src/platforms.mjs','src/platforms.d.mts','src/api-contract.mjs',spec];
  const receipt=JSON.parse(await read('contracts/source.json'));
  assert.equal(receipt.sourceRepository,'Tor-Production/tor-event-calendar');
  assert.match(receipt.sourceCommit,/^[0-9a-f]{40}$/);
  assert.equal(receipt.sourceDirty,false);
  assert.equal(receipt.schemaVersion,SCHEMA_VERSION);
  assert.equal(OPENAPI['x-schema-version'],SCHEMA_VERSION);
  assert.deepEqual(Object.keys(receipt.files).sort(),files.sort());
  for(const name of files)assert.equal(hash(await read(name)),receipt.files[name],name+' differs from the contract receipt');
  assert.equal(hash(JSON.stringify(OPENAPI,null,2)+'\n'),receipt.files[spec],'OpenAPI differs from the generated schema');

  // Range queries use offsets. All-events queries reject from/to and use an opaque cursor.
  for(const route of ['/api/calendar-entries','/api/events']){
    const operation=OPENAPI.paths[route].get;
    const query=Object.fromEntries(operation.parameters.filter(p=>p.in==='query').map(p=>[p.name,p]));
    assert.ok(operation.parameters.every(p=>!p.required),route+' must support view=all without dates');
    for(const key of ['from','to'])assert.equal(query[key].schema.format,'date-time');
    assert.equal(query.offset.schema.type,'integer');
    assert.equal(query.view.schema.const,'all');
    assert.equal(query.cursor.schema.type,'string');
    assert.equal(operation.responses[200].content['application/json'].schema.$ref,'#/components/schemas/EventList');
  }
  const list=OPENAPI.components.schemas.EventList;
  assert.deepEqual(list.required,['events','truncated']);
  assert.deepEqual(list.oneOf,[{required:['limit','offset','nextOffset']},{required:['nextCursor']}]);
  assert.deepEqual(list.properties.nextOffset.type,['integer','null']);
  assert.deepEqual(list.properties.nextCursor.type,['string','null']);
}

await verifyContractSnapshot();
const directory=await mkdtemp(path.join(tmpdir(),'tor-calendar-consumer-'));
const packageVersion=JSON.parse(await readFile(new URL('../package.json',import.meta.url),'utf8')).version;
try{
  assert.equal(DEFAULT_ORIGIN,'https://nambli.com');
  assert.equal(canonicalOrigin(),'https://nambli.com');
  assert.equal(dayRange('2026-09-06','America/Santiago').hours,23);
  assert.throws(()=>localInstant('2026-11-01','01:30','America/New_York'),{code:'DST_OVERLAP'});
  assert.throws(()=>validateInstant('2026-02-30T12:00:00Z'),{code:'INVALID_DATE'});
  assert.equal(planCreate({title:'Meeting',scheduledAt:'2026-10-12T09:30:00+03:00',timeZone:'Europe/Kyiv'}).ready,true);
  const store=new Map(),profiles=new Profiles({directory:path.join(directory,'connection-state'),store:{async set(k,v){store.set(k,v)},async get(k){return store.get(k)},async delete(k){store.delete(k)}}});
  for(const [accountId,email]of [['CaseSensitiveA','a@example.test'],['CaseSensitiveB','b@example.test']])await profiles.save({accountId,email,origin:'https://calendar.example.test',tokenId:crypto.randomUUID(),scope:'read'},'synthetic-secret');
  await assert.rejects(profiles.resolve(),{code:'ACCOUNT_REQUIRED'});assert.equal((await profiles.resolve('CaseSensitiveA')).accountId,'CaseSensitiveA');
  const former=await profiles.save({accountId:'Migrating',email:'migrate@example.test',origin:'https://eventcalendar.torproduction.com',tokenId:crypto.randomUUID(),scope:'read'},'old-synthetic-secret');
  const migrated=await profiles.save({accountId:'Migrating',email:'migrate@example.test',origin:DEFAULT_ORIGIN,tokenId:crypto.randomUUID(),scope:'read'},'new-synthetic-secret');
  assert.notEqual(former.profile.id,migrated.profile.id,'different origins require separate profiles');
  assert.equal((await profiles.resolve(former.profile.id)).origin,'https://eventcalendar.torproduction.com');
  assert.equal(await profiles.store.get(former.profile.credentialKey),'old-synthetic-secret','new-origin pairing preserves the old credential');
  await assert.rejects(profiles.resolve('migrate@example.test'),{code:'ACCOUNT_REQUIRED'});
  const before=await readFile(profiles.file,'utf8');assert.ok(!before.includes('synthetic-secret'));
  for(const client of ['codex','claude','hermes','gemini','cursor','copilot']){
    const target=path.join(directory,client);const installed=await installSkill(client,{directory:target});
    assert.equal(installed.version,packageVersion,'installed skill version matches package.json');
    const text=await readFile(path.join(target,'skills','nambli','SKILL.md'),'utf8');assert.match(text,/name: nambli/);
    if(['claude','cursor','copilot'].includes(client))assert.match(text,/disable-model-invocation: true/);
    await installSkill(client,{directory:target});await installSkill(client,{directory:target,uninstall:true});
    await assert.rejects(readFile(path.join(target,'skills','nambli','SKILL.md')),{code:'ENOENT'});
  }
  assert.equal(await readFile(profiles.file,'utf8'),before,'upgrade/uninstall never touches connected profiles');
  for(const client of ['codex','claude','hermes','gemini','cursor','copilot']){
    const root=path.join(directory,`legacy-${client}`),legacy=path.join(root,'skills','tor-event-calendar');
    await mkdir(legacy,{recursive:true});
    await writeFile(path.join(legacy,'.tor-calendar-install.json'),JSON.stringify({owner:'tor-event-calendar-ai',client,version:'0.2.4'}));
    await writeFile(path.join(legacy,'SKILL.md'),'legacy skill');
    await writeFile(path.join(legacy,'owner-note.txt'),'preserve these bytes');
    const installed=await installSkill(client,{directory:root});
    assert.equal(path.basename(installed.target),'nambli');
    assert.equal(installed.migratedFrom,'tor-event-calendar');
    assert.equal(path.dirname(installed.legacyBackupPath),path.join(root,'skill-backups'));
    await assert.rejects(readFile(path.join(legacy,'SKILL.md')),{code:'ENOENT'});
    assert.equal(await readFile(path.join(installed.legacyBackupPath,'owner-note.txt'),'utf8'),'preserve these bytes');
    assert.equal(await readFile(path.join(installed.legacyBackupPath,'SKILL.md'),'utf8'),'legacy skill');
    const text=await readFile(path.join(installed.target,'SKILL.md'),'utf8');assert.match(text,/^name: nambli$/m);
    await installSkill(client,{directory:root,uninstall:true});
    assert.equal(await readFile(path.join(installed.legacyBackupPath,'owner-note.txt'),'utf8'),'preserve these bytes');
  }
  const unmanagedRoot=path.join(directory,'unmanaged-legacy'),unmanaged=path.join(unmanagedRoot,'skills','tor-event-calendar');
  await mkdir(unmanaged,{recursive:true});await writeFile(path.join(unmanaged,'SKILL.md'),'owner-managed');
  assert.equal((await installSkill('codex',{directory:unmanagedRoot})).legacySkillPreserved,'unowned');
  assert.equal(await readFile(path.join(unmanaged,'SKILL.md'),'utf8'),'owner-managed');
  const linkRoot=path.join(directory,'linked-legacy'),linkSource=path.join(directory,'owner-source');
  await mkdir(linkSource);await writeFile(path.join(linkSource,'SKILL.md'),'linked owner source');
  await mkdir(path.join(linkRoot,'skills'),{recursive:true});
  await symlink(linkSource,path.join(linkRoot,'skills','tor-event-calendar'),process.platform==='win32'?'junction':'dir');
  assert.equal((await installSkill('codex',{directory:linkRoot})).legacySkillPreserved,'junction');
  assert.equal(await readFile(path.join(linkRoot,'skills','tor-event-calendar','SKILL.md'),'utf8'),'linked owner source');
  const newLinkRoot=path.join(directory,'linked-new');await mkdir(path.join(newLinkRoot,'skills'),{recursive:true});
  await symlink(linkSource,path.join(newLinkRoot,'skills','nambli'),process.platform==='win32'?'junction':'dir');
  await assert.rejects(installSkill('codex',{directory:newLinkRoot}),{code:'EXISTING_JUNCTION'});
  assert.equal(await readFile(path.join(linkSource,'SKILL.md'),'utf8'),'linked owner source');
  assert.equal(await readFile(profiles.file,'utf8'),before,'skill rename preserves all connected profiles');
  const occupied=path.join(directory,'occupied','skills','nambli');await mkdir(occupied,{recursive:true});await writeFile(path.join(occupied,'SKILL.md'),'unowned skill');
  await assert.rejects(installSkill('codex',{directory:path.join(directory,'occupied')}),{code:'UNOWNED_SKILL'});
  console.log(JSON.stringify({result:'PASS',directoryAdapters:6,legacyMigrationAdapters:6,unownedAndJunctionsPreserved:true,isolatedProfiles:4,credentialExposure:false,nativeClientExecution:false,productionRequests:0}));
}finally{await rm(directory,{recursive:true,force:true});}

await import('./test-download.mjs');
