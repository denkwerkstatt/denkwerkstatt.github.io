// Fixed palette and run-length encoding shared by Wassermalerei and Trickfilmstudio.
window.waterFrames=(()=>{
 const inks=["dff4f4","153664","315fd0","049baf","27c5aa","ffc743","ff803e","ed4867","ba3682","764dbc","452f77","fbdbbc","fffdf3"];
 const rgb=inks.map(s=>s.match(/../g).map(x=>parseInt(x,16)));
 const palette=new Uint32Array(Uint8Array.from(rgb.flatMap(c=>c.concat(255))).buffer);
 const length=800*500;
 function encode(field){
  let s="",chunk=[];
  for(let i=0;i<length;){
   const start=i,color=field[i++];
   while(i<length&&field[i]===color&&i-start<4095)i++;
   const n=i-start;
   chunk.push(n>>4,(n&15)*16+color);
   if(chunk.length>=8192){s+=String.fromCharCode(...chunk);chunk=[]}
  }
  return btoa(s+String.fromCharCode(...chunk));
 }
 function decode(data,out,colors){
  if(typeof data!=="string"||data.length>1066668)throw Error("Error");
  const s=atob(data);
  if(s.length%2)throw Error("Error");
  let offset=0;
  for(let i=0;i<s.length;i+=2){
   const v=s.charCodeAt(i+1),n=s.charCodeAt(i)*16+(v>>4),color=v&15;
   if(!n||color>=inks.length||offset+n>length)throw Error("Error");
   if(out)out.fill(colors?palette[color]:color,offset,offset+n);
   offset+=n;
  }
  if(offset!==length)throw Error("Error");
 }
 let surface,g,image,previous;
 function render(data){
  if(!surface){
   surface=document.createElement("canvas");surface.width=800;surface.height=500;
   g=surface.getContext("2d");image=g.createImageData(800,500);
  }
  if(previous!==data){
   decode(data,new Uint32Array(image.data.buffer),true);
   g.putImageData(image,0,0);previous=data;
  }
  return surface;
 }
 return {inks,rgb,palette,encode,decode,render};
})();
