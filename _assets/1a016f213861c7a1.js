(globalThis["webpackChunk_canva_web"] = globalThis["webpackChunk_canva_web"] || []).push([[77828],{

/***/ 145903:
(function(_,__,__webpack_require__){__webpack_require__.n_x=__webpack_require__.n;const __web_req__=__webpack_require__;__web_req__(646335);__web_req__(409191);globalThis._5f74ec40302898c5a55451c9fbd04240=globalThis._5f74ec40302898c5a55451c9fbd04240||{};(function(__c){var oke,pke,qke;oke=async function(a,b,c){var d=__c.y(a.$f.context);a=await (await a.fetch(b.url,{signal:c})).arrayBuffer();return d.decodeAudioData(a)};
pke=function(a,b,c,d){if(d&&!d.aborted){var e=a.cache.get(b);e||(e={buffer:c,uU:new Map},c.catch(()=>{a.cache.delete(b)}),a.cache.set(b,e));if(!e.uU.has(d)){var f=()=>{e?.uU.delete(d);e&&e.uU.size===0&&a.cache.get(b)===e&&(clearTimeout(e.CWb),a.cache.delete(b));e=void 0};e.uU.set(d,()=>d.removeEventListener("abort",f));d.addEventListener("abort",f,{once:!0})}}};
qke=function(a,b,c){a.BWb!=null&&a.cache.get(b)===c&&(clearTimeout(c.CWb),c.CWb=setTimeout(()=>{a.cache.get(b)===c&&a.cache.delete(b);c.uU.forEach(d=>d());c.uU.clear()},a.BWb))};
__c.oWa=class{async ud(a,b,c,d){__c.v(b.startUs>=0&&b.durationUs>=0);var e=await this.Gi.nlb(a,c);if(e){var f=this.cache.get(a)?.buffer;d?.setAttribute("cache_hit",!!f);e=f||oke(this,e,c);pke(this,a,e,c);f=this.cache.get(a);c=await e;f&&qke(this,a,f);a=b.durationUs-c.duration*1E6;if(b.startUs===0&&(a>=0||Math.abs(a)<=100))return d?.setAttribute("served_as","whole_buffer"),c;a=b.durationUs/1E6*c.sampleRate;if(a<=0)return d?.setAttribute("served_as","whole_buffer"),c;d?.setAttribute("served_as","sliced_range");
d=new AudioBuffer({length:a,numberOfChannels:c.numberOfChannels,sampleRate:c.sampleRate});b=Math.floor(c.sampleRate*b.startUs/1E6);for(e=0;e<c.numberOfChannels;e++)f=c.getChannelData(e).subarray(b,b+a),d.copyToChannel(f,e);return d}}constructor(a,b,c,d=__c.cge){this.$f=a;this.Gi=b;this.BWb=c;this.fetch=d;this.cache=new Map}};
}).call(globalThis,globalThis._5f74ec40302898c5a55451c9fbd04240);})

}])
//# sourceMappingURL=sourcemaps/1a016f213861c7a1.js.map