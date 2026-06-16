import { useState, useEffect, useRef, useCallback } from "react";

const C = {
  bg:"#FAFAF8",lav:"#7C6B9E",lavL:"#E8E4F0",lavM:"#B5A8D0",
  peach:"#F5C5B8",peachL:"#FDF0EC",gold:"#D4A853",goldL:"#FBF3E0",
  navy:"#1A1A2E",navyM:"#2D2D4E",text:"#1A1A2E",textM:"#5A5A7A",textL:"#9B9BB5",
  green:"#6BBF87",greenL:"#EAF7EF",blue:"#5B8DD9",blueL:"#E8F0FC",border:"#EBEBF0",
};

function useDB(key, init) {
  const [state, setState] = useState(() => {
    try { const s = localStorage.getItem("livia_"+key); return s ? JSON.parse(s) : (typeof init==="function"?init():init); }
    catch { return typeof init==="function"?init():init; }
  });
  const set = useCallback(u => setState(p => {
    const n = typeof u==="function"?u(p):u;
    try { localStorage.setItem("livia_"+key, JSON.stringify(n)); } catch {}
    return n;
  }), [key]);
  return [state, set];
}

const VERSES = [
  {text:"Porque eu sei os planos que tenho para vocês, diz o Senhor, planos de fazê-los prosperar e não de causar dano, planos de dar-lhes esperança e um futuro.",ref:"Jeremias 29:11"},
  {text:"Posso tudo naquele que me fortalece.",ref:"Filipenses 4:13"},
  {text:"Confia no Senhor de todo o seu coração e não se apoie em seu próprio entendimento.",ref:"Provérbios 3:5"},
  {text:"Mas os que esperam no Senhor renovam as suas forças. Voam alto como águias.",ref:"Isaías 40:31"},
  {text:"Não se turbe o vosso coração. Credes em Deus, crede também em mim.",ref:"João 14:1"},
  {text:"O Senhor é o meu pastor e nada me faltará.",ref:"Salmos 23:1"},
  {text:"Sede fortes e corajosos. Não temais, pois o Senhor, vosso Deus, é quem anda convosco.",ref:"Deuteronômio 31:6"},
];
const MSGS = [
  "Deus está cuidando de cada detalhe da sua vida. 🌿",
  "Você é mais forte do que imagina. Continue firme.",
  "Cada passo dado hoje é semente para amanhã. 🌸",
  "Estou orgulhoso de você. Você não desistiu.",
  "Sua fidelidade em pequenas coisas prepara você para o grande.",
  "Descanse no Senhor. Você não está sozinha nessa jornada. ✨",
  "Você está construindo algo lindo, dia após dia.",
  "Deus vê o seu esforço. Cada dia acordada cedo, cada devocional, cada treino. 💜",
];
const DAYS=["Dom","Seg","Ter","Qua","Qui","Sex","Sáb"];
const MONTHS=["Janeiro","Fevereiro","Março","Abril","Maio","Junho","Julho","Agosto","Setembro","Outubro","Novembro","Dezembro"];
const ROUTINE={
  1:[{id:1,time:"05:30",label:"Acordar",icon:"☀️",cat:"morning"},{id:2,time:"06:20",label:"Saída para o trabalho",icon:"🚌",cat:"work"},{id:3,time:"07:50",label:"Trabalho",icon:"💼",end:"14:00",cat:"work"},{id:4,time:"16:00",label:"Chegada em casa",icon:"🏠",cat:"home"},{id:5,time:"16:00",label:"Banho e lanche",icon:"🍵",end:"16:30",cat:"home"},{id:6,time:"16:30",label:"Devocional",icon:"📖",end:"17:00",cat:"spiritual"},{id:7,time:"17:00",label:"Academia",icon:"🏋️‍♀️",end:"18:00",cat:"health"},{id:8,time:"18:00",label:"Preparação para escola",icon:"🎒",end:"18:30",cat:"study"},{id:9,time:"19:00",label:"Escola",icon:"📚",end:"23:00",cat:"study"},{id:10,time:"23:30",label:"Dormir",icon:"🌙",cat:"rest"}],
  2:[{id:1,time:"06:30",label:"Acordar",icon:"☀️",cat:"morning"},{id:2,time:"07:40",label:"Jovem Aprendiz",icon:"🌟",end:"13:50",cat:"work"},{id:3,time:"16:00",label:"Chegada em casa",icon:"🏠",cat:"home"},{id:4,time:"16:00",label:"Banho e lanche",icon:"🍵",end:"16:30",cat:"home"},{id:5,time:"16:30",label:"Devocional",icon:"📖",end:"17:00",cat:"spiritual"},{id:6,time:"17:00",label:"Estudos Vestibular",icon:"📝",end:"18:00",cat:"study"},{id:7,time:"18:00",label:"Preparação para escola",icon:"🎒",end:"18:30",cat:"study"},{id:8,time:"19:00",label:"Escola",icon:"📚",end:"23:00",cat:"study"},{id:9,time:"23:30",label:"Dormir",icon:"🌙",cat:"rest"}],
  3:[{id:1,time:"05:30",label:"Acordar",icon:"☀️",cat:"morning"},{id:2,time:"06:20",label:"Saída para o trabalho",icon:"🚌",cat:"work"},{id:3,time:"07:40",label:"Trabalho",icon:"💼",end:"14:00",cat:"work"},{id:4,time:"16:00",label:"Chegada em casa",icon:"🏠",cat:"home"},{id:5,time:"16:00",label:"Banho e lanche",icon:"🍵",end:"16:30",cat:"home"},{id:6,time:"16:30",label:"Devocional",icon:"📖",end:"17:00",cat:"spiritual"},{id:7,time:"17:00",label:"Academia",icon:"🏋️‍♀️",end:"18:00",cat:"health"},{id:8,time:"18:00",label:"Preparação para escola",icon:"🎒",end:"18:30",cat:"study"},{id:9,time:"19:00",label:"Escola",icon:"📚",end:"23:00",cat:"study"},{id:10,time:"23:30",label:"Dormir",icon:"🌙",cat:"rest"}],
  4:[{id:1,time:"05:30",label:"Acordar",icon:"☀️",cat:"morning"},{id:2,time:"06:20",label:"Saída para o trabalho",icon:"🚌",cat:"work"},{id:3,time:"07:40",label:"Trabalho",icon:"💼",end:"14:00",cat:"work"},{id:4,time:"16:00",label:"Chegada em casa",icon:"🏠",cat:"home"},{id:5,time:"16:00",label:"Banho e lanche",icon:"🍵",end:"16:30",cat:"home"},{id:6,time:"16:30",label:"Devocional",icon:"📖",end:"17:00",cat:"spiritual"},{id:7,time:"17:00",label:"Estudos Vestibular",icon:"📝",end:"18:00",cat:"study"},{id:8,time:"18:00",label:"Preparação para escola",icon:"🎒",end:"18:30",cat:"study"},{id:9,time:"19:00",label:"Escola",icon:"📚",end:"23:00",cat:"study"},{id:10,time:"23:30",label:"Dormir",icon:"🌙",cat:"rest"}],
  5:[{id:1,time:"05:30",label:"Acordar",icon:"☀️",cat:"morning"},{id:2,time:"06:20",label:"Saída para o trabalho",icon:"🚌",cat:"work"},{id:3,time:"07:40",label:"Trabalho",icon:"💼",end:"14:00",cat:"work"},{id:4,time:"16:00",label:"Chegada em casa",icon:"🏠",cat:"home"},{id:5,time:"16:00",label:"Banho e lanche",icon:"🍵",end:"16:30",cat:"home"},{id:6,time:"16:30",label:"Devocional",icon:"📖",end:"17:00",cat:"spiritual"},{id:7,time:"17:00",label:"Academia",icon:"🏋️‍♀️",end:"18:00",cat:"health"},{id:8,time:"18:00",label:"Autocuidado",icon:"💅",end:"19:30",cat:"home"},{id:9,time:"19:00",label:"Escola",icon:"📚",end:"23:00",cat:"study"},{id:10,time:"23:30",label:"Dormir",icon:"🌙",cat:"rest"}],
  6:[{id:1,time:"08:00",label:"Inglês",icon:"🌍",end:"10:30",cat:"study"},{id:2,time:"10:30",label:"Arrumar quarto",icon:"🧹",end:"11:00",cat:"home"},{id:3,time:"11:00",label:"Academia",icon:"🏋️‍♀️",end:"12:00",cat:"health"},{id:4,time:"14:00",label:"Estudos Vestibular",icon:"📝",end:"15:00",cat:"study"},{id:5,time:"15:00",label:"Devocional",icon:"📖",end:"15:30",cat:"spiritual"},{id:6,time:"Tarde",label:"Tempo Livre 🌸",icon:"🌸",cat:"rest"}],
  0:[{id:1,time:"Manhã",label:"Igreja",icon:"⛪",cat:"spiritual"},{id:2,time:"Tarde",label:"Descanso",icon:"☁️",cat:"rest"},{id:3,time:"17:00",label:"Planejamento Semanal",icon:"📅",end:"18:00",cat:"study"},{id:4,time:"18:00",label:"Devocional",icon:"📖",end:"18:30",cat:"spiritual"},{id:5,time:"Noite",label:"Descanso",icon:"🌙",cat:"rest"}],
};
const HABITS=[
  {id:"devocional",label:"Devocional",icon:"📖",color:"#D4A853",light:"#FBF3E0"},
  {id:"academia",label:"Academia",icon:"🏋️‍♀️",color:"#6BBF87",light:"#EAF7EF"},
  {id:"vestibular",label:"Estudos Vestibular",icon:"📝",color:"#7C6B9E",light:"#E8E4F0"},
  {id:"sono",label:"Dormir no horário",icon:"🌙",color:"#5B8DD9",light:"#E8F0FC"},
  {id:"quarto",label:"Organizar o quarto",icon:"🧹",color:"#F5A89A",light:"#FDF0EC"},
  {id:"planejamento",label:"Planejamento semanal",icon:"📅",color:"#E8A0BF",light:"#FDE8F3"},
];
const SUBJECTS=[
  {id:"port",label:"Português",icon:"📘",color:"#7C6B9E",goal:8},
  {id:"mat",label:"Matemática",icon:"📐",color:"#D4A853",goal:10},
  {id:"bio",label:"Biologia",icon:"🌿",color:"#6BBF87",goal:6},
  {id:"hist",label:"História",icon:"🏛️",color:"#F5A89A",goal:5},
  {id:"geo",label:"Geografia",icon:"🌍",color:"#5B8DD9",goal:5},
  {id:"quim",label:"Química",icon:"⚗️",color:"#E8A0BF",goal:6},
  {id:"fis",label:"Física",icon:"⚡",color:"#FFB347",goal:6},
  {id:"ing",label:"Inglês",icon:"🇺🇸",color:"#87CEEB",goal:4},
];
const CAT={morning:{c:"#D4A853",b:"#FBF3E0"},work:{c:"#5B8DD9",b:"#E8F0FC"},home:{c:"#F5A89A",b:"#FDF0EC"},spiritual:{c:"#D4A853",b:"#FBF3E0"},health:{c:"#6BBF87",b:"#EAF7EF"},study:{c:"#7C6B9E",b:"#E8E4F0"},rest:{c:"#9B9BB5",b:"#F0F0F5"}};

const greet=h=>h<12?"Bom dia":h<18?"Boa tarde":"Boa noite";
const fmtT=s=>`${String(Math.floor(s/3600)).padStart(2,"0")}:${String(Math.floor((s%3600)/60)).padStart(2,"0")}:${String(s%60).padStart(2,"0")}`;

function CP({value,size=110,stroke=8,color=C.lav,bg=C.lavL,children}){
  const r=(size-stroke)/2,circ=2*Math.PI*r;
  return(<div style={{position:"relative",width:size,height:size,display:"inline-flex",alignItems:"center",justifyContent:"center"}}>
    <svg width={size} height={size} style={{transform:"rotate(-90deg)",position:"absolute"}}>
      <circle cx={size/2} cy={size/2} r={r} fill="none" stroke={bg} strokeWidth={stroke}/>
      <circle cx={size/2} cy={size/2} r={r} fill="none" stroke={color} strokeWidth={stroke} strokeDasharray={circ} strokeDashoffset={circ-(value/100)*circ} strokeLinecap="round" style={{transition:"stroke-dashoffset 1.2s ease"}}/>
    </svg>
    <div style={{position:"relative",zIndex:1}}>{children}</div>
  </div>);
}
function Bar({value,color=C.lav,bg=C.lavL}){return(<div style={{height:6,borderRadius:99,background:bg,overflow:"hidden"}}><div style={{height:"100%",width:`${Math.min(value,100)}%`,background:color,borderRadius:99,transition:"width 1s ease"}}/></div>);}
function Card({children,style={},onClick}){return(<div onClick={onClick} style={{background:"#fff",borderRadius:20,padding:"18px 20px",boxShadow:"0 1px 3px rgba(26,26,46,.06),0 4px 16px rgba(26,26,46,.04)",...style}}>{children}</div>);}
function Head({title,sub}){return(<div style={{paddingTop:60,paddingBottom:16}}><div style={{fontSize:26,fontWeight:700,color:C.text}}>{title}</div>{sub&&<div style={{fontSize:13,color:C.textL,marginTop:3}}>{sub}</div>}</div>);}
function Empty({icon,text}){return(<div style={{textAlign:"center",padding:"36px 20px",color:C.textL}}><div style={{fontSize:30,marginBottom:7}}>{icon}</div><div style={{fontSize:14}}>{text}</div></div>);}

function Dashboard({habits,setHabits,completedRoutine,setCompletedRoutine,onNav}){
  const now=new Date(),h=now.getHours(),day=now.getDay(),todayKey=now.toDateString();
  const verse=VERSES[day%VERSES.length];
  const [msgIdx]=useState(()=>Math.floor(Math.random()*MSGS.length));
  const [msgOn,setMsgOn]=useState(false),[msgOut,setMsgOut]=useState(false);
  useEffect(()=>{const t=setTimeout(()=>setMsgOn(true),600);return()=>clearTimeout(t);},[]);
  const doneH=HABITS.filter(x=>habits[x.id]?.[todayKey]).length;
  const habPct=Math.round((doneH/HABITS.length)*100);
  const todayR=ROUTINE[day]||[];
  const doneR=todayR.filter(r=>completedRoutine[`${todayKey}-${r.id}`]).length;
  const routPct=todayR.length>0?Math.round((doneR/todayR.length)*100):0;
  const totalPct=Math.round((habPct+routPct)/2);
  const timeNow=h*60+now.getMinutes();
  const next=todayR.find(r=>{if(!r.time?.includes(":"))return false;const[hh,mm]=r.time.split(":").map(Number);return hh*60+mm>timeNow;});
  const weekPct=(()=>{let tot=0;for(let i=0;i<7;i++){const d=new Date();d.setDate(d.getDate()-d.getDay()+i);HABITS.forEach(hb=>{if(habits[hb.id]?.[d.toDateString()])tot++;});}return Math.round((tot/(HABITS.length*7))*100);})();
  return(
    <div style={{padding:"0 20px 100px",maxWidth:440,margin:"0 auto"}}>
      <div style={{paddingTop:60,paddingBottom:6}}>
        <div style={{fontSize:12,color:C.textL,fontWeight:500}}>{DAYS[day]}, {now.getDate()} de {MONTHS[now.getMonth()]}</div>
        <div style={{fontSize:28,fontWeight:700,color:C.text,marginTop:4}}>{greet(h)}, Lívia ✨</div>
      </div>
      {msgOn&&!msgOut&&(
        <div style={{margin:"14px 0 0",background:`linear-gradient(135deg,${C.lav},#5B4F8A)`,borderRadius:20,padding:"16px 18px",color:"#fff",position:"relative",animation:"fadeUp .5s ease"}}>
          <div style={{fontSize:10,fontWeight:700,letterSpacing:".08em",opacity:.65,textTransform:"uppercase",marginBottom:5}}>Mensagem do dia</div>
          <div style={{fontSize:14,lineHeight:1.55,fontWeight:500}}>{MSGS[msgIdx]}</div>
          <button onClick={()=>setMsgOut(true)} style={{position:"absolute",top:10,right:12,background:"rgba(255,255,255,.2)",border:"none",color:"#fff",width:22,height:22,borderRadius:"50%",cursor:"pointer",fontSize:13,display:"flex",alignItems:"center",justifyContent:"center"}}>×</button>
        </div>
      )}
      <Card style={{marginTop:14,background:`linear-gradient(135deg,${C.goldL},#FFF8E8)`,border:`1px solid ${C.gold}22`}}>
        <div style={{fontSize:10,fontWeight:700,color:C.gold,letterSpacing:".1em",textTransform:"uppercase",marginBottom:7}}>✨ Versículo do dia</div>
        <div style={{fontSize:13,color:C.navyM,lineHeight:1.6,fontStyle:"italic",marginBottom:5}}>"{verse.text}"</div>
        <div style={{fontSize:11,color:C.gold,fontWeight:600}}>— {verse.ref}</div>
      </Card>
      <Card style={{marginTop:12,display:"flex",alignItems:"center",gap:18}}>
        <CP value={totalPct}><div style={{textAlign:"center"}}><div style={{fontSize:22,fontWeight:700,color:C.lav}}>{totalPct}%</div><div style={{fontSize:9,color:C.textL,fontWeight:600}}>do dia</div></div></CP>
        <div style={{flex:1}}>
          <div style={{fontWeight:700,fontSize:15,color:C.text,marginBottom:12}}>Progresso de hoje</div>
          <div style={{marginBottom:9}}>
            <div style={{display:"flex",justifyContent:"space-between",marginBottom:4}}><span style={{fontSize:12,color:C.textM}}>Hábitos</span><span style={{fontSize:12,fontWeight:600,color:C.lav}}>{doneH}/{HABITS.length}</span></div>
            <Bar value={habPct}/>
          </div>
          <div>
            <div style={{display:"flex",justifyContent:"space-between",marginBottom:4}}><span style={{fontSize:12,color:C.textM}}>Rotina</span><span style={{fontSize:12,fontWeight:600,color:C.green}}>{doneR}/{todayR.length}</span></div>
            <Bar value={routPct} color={C.green} bg={C.greenL}/>
          </div>
        </div>
      </Card>
      {next&&(
        <Card style={{marginTop:12,borderLeft:`4px solid ${C.lav}`,borderRadius:"4px 20px 20px 4px"}}>
          <div style={{fontSize:10,fontWeight:700,color:C.textL,letterSpacing:".08em",textTransform:"uppercase",marginBottom:5}}>Próxima atividade</div>
          <div style={{display:"flex",alignItems:"center",gap:10}}>
            <div style={{fontSize:28}}>{next.icon}</div>
            <div><div style={{fontWeight:700,fontSize:15,color:C.text}}>{next.label}</div><div style={{fontSize:12,color:C.lav,fontWeight:600}}>às {next.time}{next.end?` – ${next.end}`:""}</div></div>
          </div>
        </Card>
      )}
      <div style={{marginTop:16}}>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:10}}>
          <div style={{fontWeight:700,fontSize:15,color:C.text}}>Hábitos de hoje</div>
          <button onClick={()=>onNav("habits")} style={{fontSize:12,color:C.lav,background:"none",border:"none",cursor:"pointer",fontWeight:600}}>Ver todos →</button>
        </div>
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:9}}>
          {HABITS.map(hb=>{
            const done=habits[hb.id]?.[todayKey];
            return(<div key={hb.id} onClick={()=>setHabits(p=>({...p,[hb.id]:{...p[hb.id],[todayKey]:!done}}))} style={{background:done?hb.light:"#fff",border:`1.5px solid ${done?hb.color:C.border}`,borderRadius:16,padding:"13px",cursor:"pointer",boxShadow:done?`0 2px 8px ${hb.color}22`:"none",transition:"all .2s"}}>
              <div style={{fontSize:22,marginBottom:5}}>{hb.icon}</div>
              <div style={{fontSize:12,fontWeight:600,color:done?hb.color:C.textM,lineHeight:1.3}}>{hb.label}</div>
              {done&&<div style={{fontSize:10,color:hb.color,fontWeight:700,marginTop:3}}>✓ Concluído</div>}
            </div>);
          })}
        </div>
      </div>
      <Card style={{marginTop:16}}>
        <div style={{fontWeight:700,fontSize:14,color:C.text,marginBottom:10}}>Resumo da semana</div>
        <div style={{display:"flex",gap:7,marginBottom:10}}>
          {DAYS.map((d,i)=>{
            const date=new Date();date.setDate(date.getDate()-date.getDay()+i);
            const cnt=HABITS.filter(hb=>habits[hb.id]?.[date.toDateString()]).length;
            const pct=cnt/HABITS.length,isTdy=i===day;
            return(<div key={d} style={{flex:1,textAlign:"center"}}>
              <div style={{fontSize:9,fontWeight:600,color:isTdy?C.lav:C.textL,marginBottom:5}}>{d}</div>
              <div style={{height:38,background:C.lavL,borderRadius:6,border:isTdy?`2px solid ${C.lav}`:"none",position:"relative",overflow:"hidden"}}>
                <div style={{position:"absolute",bottom:0,left:0,right:0,height:`${pct*100}%`,background:`linear-gradient(to top,${C.lav},${C.lavM})`,transition:"height 1s ease"}}/>
              </div>
              <div style={{fontSize:9,color:C.textL,marginTop:3}}>{cnt}/{HABITS.length}</div>
            </div>);
          })}
        </div>
        <div style={{background:C.lavL,borderRadius:12,padding:"10px 14px",display:"flex",justifyContent:"space-between",alignItems:"center"}}>
          <span style={{fontSize:13,color:C.textM}}>Consistência semanal</span>
          <span style={{fontSize:18,fontWeight:800,color:C.lav}}>{weekPct}%</span>
        </div>
      </Card>
    </div>
  );
}

function RoutineScreen({completedRoutine,setCompletedRoutine}){
  const now=new Date();
  const [selDay,setSelDay]=useState(now.getDay());
  const items=ROUTINE[selDay]||[];
  const done=items.filter(r=>completedRoutine[`${now.toDateString()}-${r.id}`]).length;
  return(
    <div style={{padding:"0 20px 100px",maxWidth:440,margin:"0 auto"}}>
      <Head title="Minha Rotina" sub={`${done} de ${items.length} atividades concluídas`}/>
      <div style={{display:"flex",gap:5,marginBottom:20,overflowX:"auto",paddingBottom:3}}>
        {DAYS.map((d,i)=>{const isTdy=i===now.getDay(),isSel=i===selDay;return(<button key={d} onClick={()=>setSelDay(i)} style={{flex:"none",padding:"7px 13px",borderRadius:99,border:"none",background:isSel?C.lav:isTdy?C.lavL:"transparent",color:isSel?"#fff":isTdy?C.lav:C.textL,fontWeight:isSel||isTdy?700:500,fontSize:13,cursor:"pointer"}}>{d}</button>);})}
      </div>
      <div style={{marginBottom:18}}><Bar value={items.length>0?(done/items.length)*100:0}/></div>
      {items.map((item,idx)=>{
        const key=`${now.toDateString()}-${item.id}`,isDone=completedRoutine[key];
        const cat=CAT[item.cat]||CAT.rest;
        return(
          <div key={item.id} style={{display:"flex",gap:12,marginBottom:0}}>
            <div style={{display:"flex",flexDirection:"column",alignItems:"center",width:38}}>
              <div style={{fontSize:9,color:C.textL,fontWeight:600,textAlign:"center",marginBottom:6,marginTop:13}}>{item.time}</div>
              <div style={{width:11,height:11,borderRadius:"50%",background:isDone?C.lav:C.border,flexShrink:0,transition:"all .2s"}}/>
              {idx<items.length-1&&<div style={{width:2,flex:1,background:C.border,minHeight:28}}/>}
            </div>
            <div onClick={()=>setCompletedRoutine(p=>({...p,[key]:!isDone}))} style={{flex:1,background:isDone?cat.b:"#fff",border:`1.5px solid ${isDone?cat.c+"44":C.border}`,borderRadius:16,padding:"13px 15px",marginBottom:9,cursor:"pointer",opacity:isDone?.82:1,transition:"all .2s"}}>
              <div style={{display:"flex",alignItems:"center",justifyContent:"space-between"}}>
                <div style={{display:"flex",alignItems:"center",gap:9}}>
                  <div style={{fontSize:19}}>{item.icon}</div>
                  <div>
                    <div style={{fontWeight:600,fontSize:13,color:isDone?C.textL:C.text,textDecoration:isDone?"line-through":"none"}}>{item.label}</div>
                    {item.end&&<div style={{fontSize:10,color:cat.c,fontWeight:500}}>até {item.end}</div>}
                  </div>
                </div>
                <div style={{width:22,height:22,borderRadius:"50%",background:isDone?C.lav:C.border,display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0,transition:"all .2s"}}>
                  {isDone&&<span style={{color:"#fff",fontSize:11,fontWeight:700}}>✓</span>}
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

function HabitsScreen({habits,setHabits}){
  const now=new Date();
  const last7=Array.from({length:7},(_,i)=>{const d=new Date();d.setDate(d.getDate()-6+i);return d;});
  return(
    <div style={{padding:"0 20px 100px",maxWidth:440,margin:"0 auto"}}>
      <Head title="Hábitos" sub="Sua constância constrói seu futuro"/>
      {HABITS.map(hb=>{
        let streak=0;for(let i=0;i<60;i++){const d=new Date();d.setDate(d.getDate()-i);if(habits[hb.id]?.[d.toDateString()])streak++;else break;}
        const l7=last7.filter(d=>habits[hb.id]?.[d.toDateString()]).length;
        const pct=Math.round((l7/7)*100);
        return(
          <Card key={hb.id} style={{marginBottom:12}}>
            <div style={{display:"flex",alignItems:"flex-start",justifyContent:"space-between",marginBottom:10}}>
              <div style={{display:"flex",alignItems:"center",gap:9}}>
                <div style={{fontSize:24}}>{hb.icon}</div>
                <div>
                  <div style={{fontWeight:700,fontSize:14,color:C.text}}>{hb.label}</div>
                  <div style={{fontSize:11,color:C.textL,marginTop:1}}>{streak>0?`🔥 ${streak} dia${streak!==1?"s":""} seguidos`:"Comece hoje!"}</div>
                </div>
              </div>
              <div style={{textAlign:"right"}}><div style={{fontSize:19,fontWeight:800,color:hb.color}}>{pct}%</div><div style={{fontSize:9,color:C.textL}}>esta semana</div></div>
            </div>
            <div style={{display:"flex",gap:5,marginBottom:10}}>
              {last7.map((d,i)=>{
                const done=habits[hb.id]?.[d.toDateString()],isTdy=d.toDateString()===now.toDateString();
                return(<div key={i} onClick={isTdy?()=>setHabits(p=>({...p,[hb.id]:{...p[hb.id],[d.toDateString()]:!done}})):undefined} style={{flex:1,textAlign:"center",cursor:isTdy?"pointer":"default"}}>
                  <div style={{fontSize:9,color:isTdy?hb.color:C.textL,fontWeight:isTdy?700:400,marginBottom:3}}>{DAYS[d.getDay()]}</div>
                  <div style={{width:"100%",aspectRatio:"1",borderRadius:7,background:done?hb.color:hb.light,border:isTdy?`2px solid ${hb.color}`:"none",display:"flex",alignItems:"center",justifyContent:"center",transition:"all .2s"}}>
                    {done&&<span style={{color:"#fff",fontSize:9,fontWeight:700}}>✓</span>}
                  </div>
                </div>);
              })}
            </div>
            <Bar value={pct} color={hb.color} bg={hb.light}/>
          </Card>
        );
      })}
    </div>
  );
}

function StudyScreen({studyHours,setStudyHours}){
  const [active,setActive]=useState(null),[elapsed,setElapsed]=useState(0),[running,setRunning]=useState(false);
  const ref=useRef(null);
  useEffect(()=>{if(running){ref.current=setInterval(()=>setElapsed(e=>e+1),1000);}else{clearInterval(ref.current);}return()=>clearInterval(ref.current);},[running]);
  const start=id=>{setActive(id);setElapsed(0);setRunning(true);};
  const stop=()=>{if(active)setStudyHours(p=>({...p,[active]:(p[active]||0)+elapsed/3600}));setRunning(false);setActive(null);setElapsed(0);};
  const total=Object.values(studyHours).reduce((a,b)=>a+b,0);
  return(
    <div style={{padding:"0 20px 100px",maxWidth:440,margin:"0 auto"}}>
      <Head title="Estudos" sub="Vestibular · Escola · Inglês"/>
      <Card style={{marginBottom:18,background:`linear-gradient(135deg,${C.lav},#5B4F8A)`,color:"#fff"}}>
        <div style={{fontSize:10,fontWeight:600,letterSpacing:".08em",opacity:.7,textTransform:"uppercase",marginBottom:6}}>Total esta semana</div>
        <div style={{fontSize:38,fontWeight:800,marginBottom:2}}>{total.toFixed(1)}h</div>
        <div style={{fontSize:12,opacity:.8}}>de estudo registrado</div>
      </Card>
      {running&&active&&(
        <Card style={{marginBottom:18,border:`2px solid ${C.lav}`,textAlign:"center"}}>
          <div style={{fontSize:10,fontWeight:700,color:C.textL,letterSpacing:".08em",textTransform:"uppercase",marginBottom:6}}>Estudando: {SUBJECTS.find(s=>s.id===active)?.label}</div>
          <div style={{fontSize:42,fontWeight:800,color:C.lav,marginBottom:14,fontFamily:"monospace",fontVariantNumeric:"tabular-nums"}}>{fmtT(elapsed)}</div>
          <button onClick={stop} style={{background:C.lav,color:"#fff",border:"none",borderRadius:99,padding:"11px 30px",fontSize:14,fontWeight:700,cursor:"pointer"}}>⏹ Finalizar sessão</button>
        </Card>
      )}
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10}}>
        {SUBJECTS.map(s=>{
          const hrs=studyHours[s.id]||0,pct=Math.min((hrs/s.goal)*100,100),isAct=active===s.id;
          return(<Card key={s.id} style={{cursor:running?"default":"pointer",border:isAct?`2px solid ${s.color}`:"1.5px solid transparent"}} onClick={()=>!running&&start(s.id)}>
            <div style={{fontSize:22,marginBottom:7}}>{s.icon}</div>
            <div style={{fontWeight:700,fontSize:13,color:C.text,marginBottom:3}}>{s.label}</div>
            <div style={{fontSize:11,color:C.textL,marginBottom:7}}>{hrs.toFixed(1)}h / {s.goal}h</div>
            <Bar value={pct} color={s.color} bg={`${s.color}22`}/>
            {!running&&<div style={{fontSize:10,color:s.color,fontWeight:600,marginTop:7}}>▶ Iniciar</div>}
          </Card>);
        })}
      </div>
    </div>
  );
}

function SpiritualScreen({habits,prayerReqs,setPrayerReqs,gratitudes,setGratitudes,reflections,setReflections,favVerses,setFavVerses}){
  const [tab,setTab]=useState("devo"),[inp,setInp]=useState({});
  const streak=(()=>{let s=0;for(let i=0;i<90;i++){const d=new Date();d.setDate(d.getDate()-i);if(habits["devocional"]?.[d.toDateString()])s++;else break;}return s;})();
  const TABS=[{id:"devo",label:"Devocional",icon:"📖"},{id:"prayer",label:"Oração",icon:"🙏"},{id:"gratitude",label:"Gratidão",icon:"🌸"},{id:"reflect",label:"Reflexões",icon:"✍️"},{id:"verses",label:"Versículos",icon:"📜"}];
  const u=(k,v)=>setInp(p=>({...p,[k]:v}));
  return(
    <div style={{padding:"0 20px 100px",maxWidth:440,margin:"0 auto"}}>
      <Head title="Vida Espiritual" sub="Seu relacionamento com Deus"/>
      <Card style={{marginBottom:18,background:`linear-gradient(135deg,${C.goldL},#FFF8E8)`,display:"flex",alignItems:"center",gap:14}}>
        <div style={{fontSize:40}}>🔥</div>
        <div>
          <div style={{fontSize:26,fontWeight:800,color:C.gold}}>{streak} dias</div>
          <div style={{fontSize:13,color:C.navyM,fontWeight:500}}>de devocional seguidos</div>
          {streak>=7&&<div style={{fontSize:11,color:C.gold,fontWeight:600,marginTop:2}}>🌟 Incrível consistência!</div>}
        </div>
      </Card>
      <div style={{display:"flex",gap:5,marginBottom:18,overflowX:"auto",paddingBottom:2}}>
        {TABS.map(t=><button key={t.id} onClick={()=>setTab(t.id)} style={{flex:"none",padding:"7px 13px",borderRadius:99,border:"none",background:tab===t.id?C.gold:C.goldL,color:tab===t.id?"#fff":C.gold,fontWeight:600,fontSize:12,cursor:"pointer",display:"flex",alignItems:"center",gap:4}}><span>{t.icon}</span><span>{t.label}</span></button>)}
      </div>
      {tab==="devo"&&<div>{VERSES.map((v,i)=><Card key={i} style={{marginBottom:10,borderLeft:`4px solid ${C.gold}`,borderRadius:"4px 16px 16px 4px"}}><div style={{fontSize:13,color:C.navyM,lineHeight:1.6,fontStyle:"italic",marginBottom:5}}>"{v.text}"</div><div style={{fontSize:11,color:C.gold,fontWeight:600}}>— {v.ref}</div></Card>)}</div>}
      {tab==="prayer"&&<div>
        <div style={{display:"flex",gap:7,marginBottom:14}}>
          <input value={inp.p||""} onChange={e=>u("p",e.target.value)} placeholder="Novo pedido de oração..." style={{flex:1,padding:"11px 14px",borderRadius:12,border:`1.5px solid ${C.border}`,fontSize:14,outline:"none",color:C.text,background:"#fff"}}/>
          <button onClick={()=>{if((inp.p||"").trim()){setPrayerReqs(x=>[{id:Date.now(),text:inp.p,answered:false},...x]);u("p","");}}} style={{background:C.gold,color:"#fff",border:"none",borderRadius:12,padding:"0 15px",cursor:"pointer",fontWeight:700,fontSize:18}}>+</button>
        </div>
        {prayerReqs.map(p=><Card key={p.id} style={{marginBottom:9,opacity:p.answered?.8:1}}>
          <div style={{display:"flex",alignItems:"center",gap:9}}>
            <div onClick={()=>setPrayerReqs(x=>x.map(r=>r.id===p.id?{...r,answered:!r.answered}:r))} style={{width:20,height:20,borderRadius:"50%",border:`2px solid ${p.answered?C.green:C.gold}`,background:p.answered?C.green:"transparent",cursor:"pointer",flexShrink:0,display:"flex",alignItems:"center",justifyContent:"center"}}>{p.answered&&<span style={{color:"#fff",fontSize:10,fontWeight:700}}>✓</span>}</div>
            <div style={{flex:1,fontSize:14,color:C.text,textDecoration:p.answered?"line-through":"none"}}>{p.text}</div>
            {p.answered&&<span style={{fontSize:10,fontWeight:600,color:C.green,background:C.greenL,padding:"2px 7px",borderRadius:99}}>Respondido</span>}
          </div>
        </Card>)}
        {!prayerReqs.length&&<Empty icon="🙏" text="Adicione seus pedidos de oração"/>}
      </div>}
      {tab==="gratitude"&&<div>
        <div style={{display:"flex",gap:7,marginBottom:14}}>
          <input value={inp.g||""} onChange={e=>u("g",e.target.value)} placeholder="Pelo que você é grata hoje?" style={{flex:1,padding:"11px 14px",borderRadius:12,border:`1.5px solid ${C.border}`,fontSize:14,outline:"none",color:C.text,background:"#fff"}}/>
          <button onClick={()=>{if((inp.g||"").trim()){setGratitudes(x=>[{id:Date.now(),text:inp.g,date:new Date().toLocaleDateString("pt-BR")},...x]);u("g","");}}} style={{background:C.gold,color:"#fff",border:"none",borderRadius:12,padding:"0 15px",cursor:"pointer",fontWeight:700,fontSize:18}}>+</button>
        </div>
        {gratitudes.map(g=><Card key={g.id} style={{marginBottom:9}}><div style={{fontSize:9,color:C.textL,marginBottom:3}}>{g.date}</div><div style={{fontSize:14,color:C.text}}>🌸 {g.text}</div></Card>)}
        {!gratitudes.length&&<Empty icon="🌸" text="Registre pelo que você é grata"/>}
      </div>}
      {tab==="reflect"&&<div>
        <textarea value={inp.r||""} onChange={e=>u("r",e.target.value)} placeholder="Escreva sua reflexão de hoje..." rows={4} style={{width:"100%",padding:"13px 15px",borderRadius:16,border:`1.5px solid ${C.border}`,fontSize:14,outline:"none",color:C.text,resize:"none",fontFamily:"inherit",boxSizing:"border-box",marginBottom:7}}/>
        <button onClick={()=>{if((inp.r||"").trim()){setReflections(x=>[{id:Date.now(),text:inp.r,date:new Date().toLocaleDateString("pt-BR")},...x]);u("r","");}}} style={{width:"100%",background:C.gold,color:"#fff",border:"none",borderRadius:12,padding:"13px",cursor:"pointer",fontWeight:700,fontSize:14,marginBottom:14}}>Salvar reflexão</button>
        {reflections.map(r=><Card key={r.id} style={{marginBottom:9}}><div style={{fontSize:9,color:C.textL,marginBottom:4}}>✍️ {r.date}</div><div style={{fontSize:14,color:C.text,lineHeight:1.6}}>{r.text}</div></Card>)}
      </div>}
      {tab==="verses"&&<div>
        <Card style={{marginBottom:14,background:C.goldL}}>
          <div style={{fontSize:11,fontWeight:700,color:C.gold,marginBottom:7}}>📜 Adicionar versículo favorito</div>
          <textarea value={inp.vt||""} onChange={e=>u("vt",e.target.value)} placeholder="Texto do versículo..." rows={3} style={{width:"100%",padding:"9px 11px",borderRadius:10,border:`1.5px solid ${C.gold}44`,fontSize:13,outline:"none",resize:"none",fontFamily:"inherit",boxSizing:"border-box",marginBottom:7,background:"#fff"}}/>
          <input value={inp.vr||""} onChange={e=>u("vr",e.target.value)} placeholder="Referência (ex: João 3:16)" style={{width:"100%",padding:"9px 11px",borderRadius:10,border:`1.5px solid ${C.gold}44`,fontSize:13,outline:"none",boxSizing:"border-box",marginBottom:7,background:"#fff"}}/>
          <button onClick={()=>{if((inp.vt||"").trim()&&(inp.vr||"").trim()){setFavVerses(x=>[{id:Date.now(),text:inp.vt,ref:inp.vr},...x]);u("vt","");u("vr","");}}} style={{width:"100%",background:C.gold,color:"#fff",border:"none",borderRadius:10,padding:"11px",cursor:"pointer",fontWeight:700,fontSize:13}}>Salvar versículo</button>
        </Card>
        {favVerses.map(v=><Card key={v.id} style={{marginBottom:9,borderLeft:`4px solid ${C.gold}`,borderRadius:"4px 16px 16px 4px"}}><div style={{fontSize:13,color:C.navyM,lineHeight:1.6,fontStyle:"italic",marginBottom:5}}>"{v.text}"</div><div style={{fontSize:11,color:C.gold,fontWeight:600}}>— {v.ref}</div></Card>)}
        {!favVerses.length&&<Empty icon="📜" text="Salve seus versículos favoritos"/>}
      </div>}
    </div>
  );
}

function WeeklyScreen({weekPlan,setWeekPlan}){
  const now=new Date(),[tab,setTab]=useState("priorities"),[inp,setInp]=useState("");
  const SECS={priorities:{label:"Prioridades",icon:"⭐",ph:"Qual sua prioridade esta semana?",color:C.lav},goals:{label:"Metas",icon:"🎯",ph:"Uma meta para a semana...",color:C.blue},learnings:{label:"Aprendizados",icon:"💡",ph:"O que você aprendeu?",color:C.gold},intentions:{label:"Intenções",icon:"🌱",ph:"Como você quer se sentir esta semana?",color:C.green}};
  const wk=`w${now.getFullYear()}-${Math.floor((now-new Date(now.getFullYear(),0,1))/(7*864e5))}`;
  const data=weekPlan[wk]||{},sec=SECS[tab],items=data[tab]||[];
  const add=()=>{if(!inp.trim())return;setWeekPlan(p=>({...p,[wk]:{...data,[tab]:[...items,{id:Date.now(),text:inp,done:false}]}}));setInp("");};
  const toggle=id=>setWeekPlan(p=>({...p,[wk]:{...data,[tab]:items.map(i=>i.id===id?{...i,done:!i.done}:i)}}));
  const mon=new Date(now);mon.setDate(now.getDate()-(now.getDay()===0?6:now.getDay()-1));
  const sun=new Date(mon);sun.setDate(mon.getDate()+6);
  return(
    <div style={{padding:"0 20px 100px",maxWidth:440,margin:"0 auto"}}>
      <Head title="Planejamento" sub={`${mon.getDate()}/${mon.getMonth()+1} – ${sun.getDate()}/${sun.getMonth()+1}`}/>
      <Card style={{marginBottom:18,background:`linear-gradient(135deg,${C.lavL},#EDE8F5)`}}>
        <div style={{fontWeight:700,fontSize:13,color:C.lav,marginBottom:9}}>📊 Progresso da semana</div>
        <div style={{display:"flex",gap:7}}>
          {Object.entries(SECS).map(([k,s])=>{const tot=(data[k]||[]).length,done=(data[k]||[]).filter(i=>i.done).length;return(<div key={k} style={{flex:1,textAlign:"center"}}><div style={{fontSize:17,marginBottom:3}}>{s.icon}</div><div style={{fontSize:13,fontWeight:700,color:C.lav}}>{tot>0?Math.round((done/tot)*100):0}%</div><div style={{fontSize:9,color:C.textL}}>{done}/{tot}</div></div>);})}
        </div>
      </Card>
      <div style={{display:"flex",gap:5,marginBottom:16}}>
        {Object.entries(SECS).map(([k,s])=><button key={k} onClick={()=>setTab(k)} style={{flex:1,padding:"9px 3px",borderRadius:12,border:"none",background:tab===k?s.color:`${s.color}18`,color:tab===k?"#fff":s.color,fontWeight:600,fontSize:10,cursor:"pointer",display:"flex",flexDirection:"column",alignItems:"center",gap:2}}><span style={{fontSize:15}}>{s.icon}</span><span>{s.label}</span></button>)}
      </div>
      <div style={{display:"flex",gap:7,marginBottom:14}}>
        <input value={inp} onChange={e=>setInp(e.target.value)} onKeyDown={e=>e.key==="Enter"&&add()} placeholder={sec.ph} style={{flex:1,padding:"11px 14px",borderRadius:12,border:`1.5px solid ${sec.color}44`,fontSize:14,outline:"none",color:C.text,background:"#fff"}}/>
        <button onClick={add} style={{background:sec.color,color:"#fff",border:"none",borderRadius:12,padding:"0 15px",cursor:"pointer",fontWeight:700,fontSize:18}}>+</button>
      </div>
      {items.map(item=><Card key={item.id} style={{marginBottom:9}} onClick={()=>toggle(item.id)}>
        <div style={{display:"flex",alignItems:"center",gap:10}}>
          <div style={{width:21,height:21,borderRadius:"50%",border:`2px solid ${item.done?sec.color:C.border}`,background:item.done?sec.color:"transparent",flexShrink:0,display:"flex",alignItems:"center",justifyContent:"center",cursor:"pointer"}}>{item.done&&<span style={{color:"#fff",fontSize:10,fontWeight:700}}>✓</span>}</div>
          <div style={{fontSize:14,color:C.text,textDecoration:item.done?"line-through":"none",flex:1}}>{item.text}</div>
        </div>
      </Card>)}
      {!items.length&&<Empty icon={sec.icon} text={`Adicione suas ${sec.label.toLowerCase()}`}/>}
    </div>
  );
}

function InstallBanner({onDismiss}){
  return(
    <div style={{position:"fixed",bottom:88,left:12,right:12,zIndex:200,background:`linear-gradient(135deg,${C.lav},#5B4F8A)`,borderRadius:20,padding:"16px 18px",color:"#fff",boxShadow:"0 8px 32px rgba(124,107,158,.4)",animation:"fadeUp .4s ease"}}>
      <div style={{display:"flex",alignItems:"flex-start",gap:12}}>
        <div style={{fontSize:30}}>📲</div>
        <div style={{flex:1}}>
          <div style={{fontWeight:700,fontSize:14,marginBottom:4}}>Adicionar à tela inicial</div>
          <div style={{fontSize:12,opacity:.85,lineHeight:1.5}}>No Safari: toque em <strong>Compartilhar ↑</strong> → <strong>"Adicionar à Tela de Início"</strong> para instalar o LifeOS como app!</div>
        </div>
        <button onClick={onDismiss} style={{background:"rgba(255,255,255,.2)",border:"none",color:"#fff",width:22,height:22,borderRadius:"50%",cursor:"pointer",fontSize:13,flexShrink:0,display:"flex",alignItems:"center",justifyContent:"center"}}>×</button>
      </div>
    </div>
  );
}

export default function App(){
  const [tab,setTab]=useDB("activeTab","dashboard");
  const [habits,setHabits]=useDB("habits",{});
  const [completedRoutine,setCompletedRoutine]=useDB("completedRoutine",{});
  const [studyHours,setStudyHours]=useDB("studyHours",{});
  const [prayerReqs,setPrayerReqs]=useDB("prayerReqs",[{id:1,text:"Sabedoria para os estudos do vestibular",answered:false},{id:2,text:"Proteção no caminho para o trabalho",answered:false}]);
  const [gratitudes,setGratitudes]=useDB("gratitudes",[{id:1,text:"Pela saúde e disposição de trabalhar",date:"hoje"},{id:2,text:"Pela família e pelo lar",date:"hoje"}]);
  const [reflections,setReflections]=useDB("reflections",[]);
  const [favVerses,setFavVerses]=useDB("favVerses",[]);
  const [weekPlan,setWeekPlan]=useDB("weekPlan",{});
  const [showInstall,setShowInstall]=useDB("showInstall",true);

  const TABS=[{id:"dashboard",icon:"⊙",label:"Início"},{id:"routine",icon:"⏱",label:"Rotina"},{id:"habits",icon:"✦",label:"Hábitos"},{id:"study",icon:"📚",label:"Estudos"},{id:"spiritual",icon:"🙏",label:"Fé"},{id:"weekly",icon:"📅",label:"Semana"}];

  return(
    <div style={{minHeight:"100vh",background:C.bg,fontFamily:"-apple-system,BlinkMacSystemFont,'SF Pro Display','Inter',sans-serif",WebkitFontSmoothing:"antialiased",color:C.text,maxWidth:480,margin:"0 auto",position:"relative"}}>
      <style>{`*{box-sizing:border-box;-webkit-tap-highlight-color:transparent}input,textarea,button{font-family:inherit}::-webkit-scrollbar{display:none}*{scrollbar-width:none}@keyframes fadeUp{from{opacity:0;transform:translateY(12px)}to{opacity:1;transform:translateY(0)}}`}</style>
      {tab==="dashboard"&&<Dashboard habits={habits} setHabits={setHabits} completedRoutine={completedRoutine} setCompletedRoutine={setCompletedRoutine} onNav={setTab}/>}
      {tab==="routine"&&<RoutineScreen completedRoutine={completedRoutine} setCompletedRoutine={setCompletedRoutine}/>}
      {tab==="habits"&&<HabitsScreen habits={habits} setHabits={setHabits}/>}
      {tab==="study"&&<StudyScreen studyHours={studyHours} setStudyHours={setStudyHours}/>}
      {tab==="spiritual"&&<SpiritualScreen habits={habits} prayerReqs={prayerReqs} setPrayerReqs={setPrayerReqs} gratitudes={gratitudes} setGratitudes={setGratitudes} reflections={reflections} setReflections={setReflections} favVerses={favVerses} setFavVerses={setFavVerses}/>}
      {tab==="weekly"&&<WeeklyScreen weekPlan={weekPlan} setWeekPlan={setWeekPlan}/>}
      {showInstall&&<InstallBanner onDismiss={()=>setShowInstall(false)}/>}
      <div style={{position:"fixed",bottom:0,left:"50%",transform:"translateX(-50%)",width:"100%",maxWidth:480,background:"rgba(250,250,248,.94)",backdropFilter:"blur(20px)",WebkitBackdropFilter:"blur(20px)",borderTop:`1px solid ${C.border}`,padding:"7px 0 22px",zIndex:100}}>
        <div style={{display:"flex",justifyContent:"space-around",alignItems:"center"}}>
          {TABS.map(t=>{const active=tab===t.id;return(<button key={t.id} onClick={()=>setTab(t.id)} style={{background:"none",border:"none",cursor:"pointer",display:"flex",flexDirection:"column",alignItems:"center",gap:2,padding:"5px 7px"}}>
            <div style={{width:31,height:31,borderRadius:10,background:active?C.lavL:"transparent",display:"flex",alignItems:"center",justifyContent:"center",fontSize:15,transition:"all .2s"}}>{t.icon}</div>
            <div style={{fontSize:10,fontWeight:active?700:400,color:active?C.lav:C.textL,transition:"all .2s"}}>{t.label}</div>
          </button>);})}
        </div>
      </div>
    </div>
  );
}
