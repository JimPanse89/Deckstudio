// Variables used by Scriptable.
// icon-color: orange; icon-glyph: stethoscope;
// Deckstudio · Starttest ohne Netzwerk, Deckdaten oder Zusatzdateien.
async function say(title,body){
  const alert=new Alert()
  alert.title=title
  alert.message=body
  alert.addAction("Weiter")
  await alert.presentAlert()
}
async function probe(){
  await say("T1 · Scriptable läuft","Als Nächstes sollte eine grüne Seite mit T3 erscheinen. Schließe sie danach mit „Fertig“.")
  let step="T2"
  try{
    const v=new WebView()
    let timer
    try{
      await Promise.race([
        v.loadHTML('<!doctype html><meta name="viewport" content="width=device-width,initial-scale=1"><body style="background:#103b32;color:white;font:18px -apple-system,sans-serif;padding:26px"><h1 style="color:#ffb266">T2 · HTML sichtbar</h1><p id="status">JavaScript wartet</p><script>document.getElementById("status").textContent="T3 · JavaScript läuft. Jetzt mit „Fertig“ schließen."</script>'),
        new Promise((_,reject)=>{timer=Timer.schedule(8000,false,()=>reject(Error("T2")))})
      ])
    }finally{if(timer)timer.invalidate()}
    step="T3"
    await v.present(false)
    await say("Test beendet","Melde bitte den letzten sichtbaren Code T1, T2 oder T3. Bei schwarzem Fenster nach T1 genügt „T1, danach schwarz“.")
  }catch(e){await say("Testfehler "+step,"Bitte diesen Code melden.")}
}
await probe()
Script.complete()
