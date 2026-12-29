import test from "node:test";
import assert from "node:assert/strict";
import {stations,filterStations} from "../site/stations.js";
test("station identifiers are unique; all URLs are HTTPS",()=>{
  assert.equal(new Set(stations.map(s=>s.id)).size,stations.length);
  for(const station of stations) assert.equal(new URL(station.url).protocol,"https:");
});
test("search is case insensitive and trims input",()=>{
  assert.equal(filterStations(stations,"  MANGO  ","all",[])[0].id,"mango");
  assert.equal(filterStations(stations,"", "all",[]).length,stations.length);
});
test("geographic filters work",()=>{
  assert(filterStations(stations,"","kerala",[]).every(s=>s.region==="kerala"));
  assert.equal(filterStations(stations,"","gulf",[]).length,2);
  assert.equal(filterStations(stations,"","canada",[]).length,1);
});
test("favorites and search compose",()=>{
  assert.deepEqual(filterStations(stations,"","favorites",["suno"]).map(s=>s.id),["suno"]);
  assert.equal(filterStations(stations,"mango","favorites",["suno"]).length,0);
});

test("embedded players use known HTTPS providers or the original broadcaster URL",()=>{
  const playable=stations.filter(s=>s.player);
  assert(playable.length>0);
  for(const station of playable){
    const url=new URL(station.player.url);
    assert.equal(url.protocol,"https:");
    if(station.player.provider==="tunein"){
      assert.equal(url.hostname,"tunein.com");
      assert.match(url.pathname,/^\/embed\/player\/s[0-9]+\/$/);
    }else{
      assert.equal(station.player.provider,"broadcaster");
      assert.equal(station.player.url,station.url);
    }
  }
});
