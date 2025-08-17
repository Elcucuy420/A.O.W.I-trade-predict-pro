function analyze(){
  const hud=document.getElementById('hud');
  hud.innerHTML='';
  const sessions=[
    {time:"08:00–10:00",dir:"LONG",entry:2334.5,tp1:2342,tp2:2350,stop:2329},
    {time:"10:30–11:00",dir:"SHORT",entry:2348,tp1:2340,tp2:2332,stop:2353},
    {time:"13:30–15:00",dir:"LONG",entry:2355,tp1:2362,tp2:2375,stop:2346},
    {time:"16:00–17:00",dir:"SHORT",entry:2370,tp1:2360,tp2:2350,stop:2378},
    {time:"20:00–22:00",dir:"LONG",entry:2340,tp1:2348,tp2:2355,stop:2332},
    {time:"02:00–03:00",dir:"SHORT",entry:2328,tp1:2320,tp2:2315,stop:2335}
  ];
  sessions.forEach(s=>{
    hud.innerHTML+=`
    <div class="card">
      <div class="time">${s.time} → <b>${s.dir}</b></div>
      <div class="entry">Entry: ${s.entry}</div>
      <div class="tp">TP1: ${s.tp1} | TP2: ${s.tp2}</div>
      <div class="stop">Stop: ${s.stop}</div>
    </div>`;
  });
}