export function createAudioRecorder(stream, Recorder, preferMp4=false){
 if(preferMp4&&Recorder.isTypeSupported?.('audio/mp4')){
  try{return new Recorder(stream,{mimeType:'audio/mp4'});}catch{/* use the browser default */}
 }
 return new Recorder(stream);
}
export function captureUsable({ticket,current,connected,hidden}){
 return ticket===current&&connected&&!hidden;
}
export function audioFileAllowed(file){
 return !!file&&file.size>0&&file.size<=20*1024*1024&&(!file.type||file.type.startsWith('audio/')||/\.(m4a|aac|mp3|wav|ogg|webm|mp4)$/i.test(file.name||''));
}

// Safari may resolve the permission while its sheet is still dismissing.
export function waitCaptureVisible(doc, current, maxMs=2500){
 if(!doc.hidden||!current())return Promise.resolve(current()&&!doc.hidden);
 return new Promise(resolve=>{
  let timer;
  const changed=()=>{if(!doc.hidden||!current())finish();};
  const finish=()=>{
   clearTimeout(timer);
   doc.removeEventListener('visibilitychange',changed);
   resolve(current()&&!doc.hidden);
  };
  doc.addEventListener('visibilitychange',changed);
  timer=setTimeout(finish,maxMs);
  changed();
 });
}

export function microphoneIssue(error,stage){
 const name=error?.name;
 if(stage==='support'||name==='SecurityError')return 'browser';
 if(name==='NotAllowedError'||name==='PermissionDeniedError')return 'permission';
 if(name==='NotReadableError'||name==='AbortError'||name==='TrackStartError')return 'busy';
 if(name==='NotFoundError'||name==='DevicesNotFoundError')return 'device';
 return 'record';
}

export function startAudioRecorder(stream,Recorder,preferMp4,configure){
 const format=preferMp4?'audio/mp4':'audio/webm;codecs=opus';
 const modes=Recorder.isTypeSupported?.(format)?[{mimeType:format},undefined]:[undefined];
 let error;
 for(const mode of modes){
  let recorder;
  try{
   recorder=mode?new Recorder(stream,mode):new Recorder(stream);
   configure(recorder);
   recorder.start();
   return recorder;
  }catch(e){
   error=e;
   if(recorder)recorder.ondataavailable=recorder.onstop=recorder.onerror=null;
  }
 }
 throw error;
}
