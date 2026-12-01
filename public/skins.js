'use strict';
(function(root){
const rgb=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)/255);
const make=(id,name,colors)=>({id,name,hex:colors,colors:colors.map(rgb)});
const weapon=[
make('classic','Klasszikus AWP',['#455436','#212622','#333836','#335c61']),
make('gold','Arany sárkány',['#e8b842','#493019','#aa7625','#ffdc78']),
make('ice','Jégvihar',['#b5e9ff','#183c65','#5199c6','#83f4ff']),
make('lava','Láva',['#e13a16','#241b20','#91341b','#ffca38']),
make('neon','Neon cyber',['#a43df0','#1b2036','#33d6cf','#79ffec']),
make('camo','Dzsungel camo',['#75804b','#283d27','#a4a272','#c8bc79']),
make('desert','Sivatagi camo',['#c6a575','#50402f','#e1c79d','#cce6ef']),
make('crimson','Karmazsin',['#b41943','#25232d','#e35b76','#ff7e99']),
make('ghost','Szellem',['#e1e4ea','#30363f','#8491a2','#c0e8ef'])];
const bird=[
make('gull','Klasszikus sirály',['#dbddd1','#ebead9','#a6adab','#4c5252','#d48f24']),
make('raven','Holló',['#252a39','#181c28','#41495c','#10141d','#555968']),
make('phoenix','Főnix',['#d52f17','#ffc041','#ed751d','#f2ca40','#ffd24e']),
make('eagle','Sas',['#745035','#f1e8ce','#926541','#3a2a27','#e2a330']),
make('parrot','Papagáj',['#de273d','#fa6637','#30b76e','#2764d4','#f2d074']),
make('icebird','Jégmadár',['#43b9e8','#d1f6ff','#689ae5','#2a56ac','#ef9c49']),
make('toxic','Mérgező madár',['#73ca29','#bdff50','#496b36','#183a2c','#f5e73c']),
make('galaxy','Galaxis',['#493080','#d17bfa','#5369c7','#bb3fb3','#75eef5']),
make('goldbird','Aranymadár',['#c99529','#ffe099','#e7ba44','#8d581d','#fff3b1'])];
const human=[
make('skeleton','Eredeti csontváz',['#c2b891','#454a40']),
make('specter','Szellemlovas',['#81e3ed','#29445c']),
make('inferno','Pokoli csontváz',['#ec6838','#502229']),
make('royal','Arany csontváz',['#e7c05b','#5b3e20']),
make('shadow','Árnyék',['#929aaa','#252734'])];
const themes=[["Obszidián", "141622,343b48,727d91,d2d9e8"], ["Rubin", "a91032,380d25,e64b62,ffd5ce"], ["Smaragd", "137e4d,12372d,4fe29b,c8ffe6"], ["Zafír", "1649a0,14233d,4f91f5,b6e6ff"], ["Ametiszt", "742ca7,332044,c88af9,f4d1ff"], ["Réz", "b66b3e,422a21,e9a372,ffd5a5"], ["Bronz", "94703c,382e20,cba869,f4db9e"], ["Titán", "7d8c99,293441,c7d4da,82b8e3"], ["Króm", "d3dae0,394656,9bafbf,ffffff"], ["Rozsda", "a6512b,392e27,e4a060,73432c"], ["Márvány", "e5e3d8,777a83,bcb4a8,474a52"], ["Gránit", "746b69,312d33,c2b0a7,e1d6cb"], ["Homokkő", "d6aa73,775436,f0d2a4,ffead0"], ["Óceán", "126b88,133b5e,36bfc9,b4f9ee"], ["Korall", "e76d6c,883b59,ffae85,ffe7b3"], ["Naplemente", "f7883b,73265b,fdc44b,f7a7a5"], ["Éjféli ég", "202a58,10152b,5b77c7,e1dbff"], ["Északi fény", "116c83,2e2358,6af1ab,e1a4ff"], ["Villám", "3249b8,1d2256,fcf05e,e7fbff"], ["Vihar", "4b5a75,202a3a,94a8c7,d0e8ff"], ["Hóvihar", "e7f2ff,8093b3,b3cfe8,ffffff"], ["Fagyott erdő", "376f70,233e49,aad5cc,e0f7ff"], ["Bambusz", "769b44,394e2b,c9d96e,f2e5ad"], ["Moha", "4a6234,27351d,91ad5b,d5c77e"], ["Tigris", "e58c28,30231c,f6c16a,fff0c8"], ["Zebra", "e7e5df,22252d,acb0b5,ffffff"], ["Leopárd", "b98a4a,412820,ead09b,755330"], ["Kígyó", "637d47,283e2e,b7bc68,e2d99c"], ["Koi", "f8efe2,cb3c26,eb8a30,222b34"], ["Flamingó", "ee8aa8,91284e,ffc2cf,fff1c8"], ["Páva", "247f7d,162d6b,4baa4a,d1b345"], ["Méhecske", "efb52a,292322,f5d771,fff5bd"], ["Cukorka", "e56fb6,7453b5,86dfdf,fff1f7"], ["Rágógumi", "f384c7,533c8b,8eb5ff,ffd3f1"], ["Pixel", "4e8594,1f394c,a7cf6f,e4e5ac"], ["Digitális sivatag", "c1a77b,6c5744,e4cf9f,f7e4c4"], ["Hologram", "70c2e9,64359c,f29cd9,9dffdc"], ["Szénszál", "3d4249,16191d,697078,a7b9cc"], ["Graffiti", "e24769,24254b,27c6ac,f9da53"], ["Olajfolt", "573a8f,1e2c47,55b99b,f1b56c"], ["Plazma", "c13cd1,37205b,fb7a5a,7cf7ff"]];
const patterns=['marble','stripes','spots','scales','digital','carbon','brush','waves','speckle','crackle'];
for(let i=0;i<themes.length;i++){const [name,hex]=themes[i],c=hex.split(',').map(x=>'#'+x),pattern=1+i%patterns.length;weapon.push({...make('w'+(i+10),name,c),pattern});bird.push({...make('b'+(i+10),name+' madár',[c[0],c[2],c[1],c[3],c[2]]),pattern});human.push({...make('h'+(i+6),name+' csontváz',[c[0],c[1]]),pattern});}
for(let i=0;i<4;i++){const s=bird[i+1];human.push({...make('h'+(i+47),s.name+' csontváz',[s.hex[1],s.hex[3]]),pattern:i+1});}
const catalog={weapon,bird,human};
const get=(type,id)=>catalog[type].find(s=>s.id===id)||catalog[type][0];
const sanitize=(type,id)=>get(type,id).id;
const random=type=>catalog[type][Math.floor(Math.random()*catalog[type].length)].id;
const api={...catalog,get,sanitize,random};if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.Skins=api;
})(typeof window==='undefined'?globalThis:window);
