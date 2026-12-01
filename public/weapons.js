(function(root){'use strict';
const list=[];
function add(id,name,kind,damage,mag,delay,range,spread,style,extra={}){list.push(Object.freeze({id,name,kind,damage,mag,delay,range,spread,style,reload:kind==='melee'?0:kind==='pistol'?1050:kind==='shotgun'?1600:1550,...extra}));}
add('awp','AWP','sniper',100,5,1150,200,0,'awp',{reload:1800,scope:true});
// Arcade game parameters, intentionally unrelated to real-world weapon specifications.
const pistols=[['glock17','Glock-17','poly'],['glock18c','Glock-18 Custom','poly'],['glock22','Glock-22','poly'],['deagle','Desert Eagle','heavy'],['fnx45','FN FNX45','tall'],['m1911','M1911','classic'],['glock20','Glock-20','heavy'],['glock19gen4','Glock-19 Gen 4','compact'],['browning','Browning','classic']];
pistols.forEach(([id,n,s],i)=>add(id,n,'pistol',id==='deagle'?65:34+i%3*4,id==='deagle'?6:12,id==='glock18c'?175:id==='deagle'?650:340,85,.018,s));
add('pmxfm','Beretta PMX','smg',24,24,155,100,.037,'pmx');add('mac10','MAC-10','smg',21,28,125,75,.055,'mac');
[['mk47fm','Mk47 Mutant','mutant'],['m6ic','LWRC M6IC','modern'],['scarsc','Scar SC','scar'],['m4','M4A1 Carbine','m4'],['ak47','AK-47','ak'],['ak74','AK-74','ak74'],['aks74','AKS-74','fold'],['groza','OTs-14 Groza','bullpup']].forEach(([id,n,s],i)=>add(id,n,'rifle',i===0?48:40,18+i%3*3,245+i%3*35,150,.021,s));
add('beanbag','Bean Bag','shotgun',40,4,850,42,.11,'pump',{pellets:5,stun:true});
const melees=[['combatknife','Combat Knife','knife',3.3,430],['crowbar','Crowbar','bar',4.0,650],['dagger','Dagger','knife',3.1,390],['fireaxe','Fire Axe','axe',4.6,850],['hammer','Hammer','hammer',3.6,600],['katana','Katana','sword',5.0,690],['kitchenknife','Kitchen Knife','knife',3.0,420],['kunai','Kunai','knife',3.2,380],['machete','Machete','sword',4.3,560],['medievalmace','Medieval Mace','mace',4.5,780],['medievalwarhammer','Medieval Warhammer','hammer',4.8,900],['nailbat','Nail Bat','bat',4.7,680],['policebaton','Police Baton','bat',4.0,530],['rustypipe','Rusty Pipe','bar',4.1,550],['sledgehammer','Sledgehammer','hammer',5.1,1050],['spade','Spade','spade',5.2,820],['spear','Spear','spear',6.5,750],['tireiron','Tire Iron','bar',3.8,550],['tomahawk','Tomahawk','axe',4.0,570],['tomahawkmodern','Modern Tomahawk','axe',4.1,550],['twohandedaxe','Two-Handed Axe','axe',5.4,990],['shiv','Shiv','knife',2.9,360],['karambit','Karambit','hook',3.0,360],['keyboard','Keyboard','keyboard',3.9,680]];
melees.forEach(([id,n,s,r,d],i)=>add(id,n,'melee',d>=750?100:75,0,d,r,0,s,{asset:i<21}));
const byId=Object.fromEntries(list.map(w=>[w.id,w]));const get=id=>byId[id]||list[0];const random=(previous)=>{let options=list.filter(w=>w.id!==previous);return options[Math.floor(Math.random()*options.length)];};
const api={list,get,random,interval:30000};if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.Weapons=api;
})(typeof window!=='undefined'?window:globalThis);
