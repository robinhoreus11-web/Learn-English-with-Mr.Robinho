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
