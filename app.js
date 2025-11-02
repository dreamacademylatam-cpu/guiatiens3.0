
// Toggle and state
let showPublic = false;
const $ = s => document.querySelector(s);
const prodGrid = $("#prodGrid");
const tratGrid = $("#tratGrid");
const categorySel = $("#category");
const conditionSel = $("#condition");
const q = $("#q");

// Products (fixed viokalLecitina conditions)
const products = {
  viokal:{name:"VIOKAL",codigo:"A01",category:"suplementos",priceAfiliado:73.50,pricePublico:96.00,puntos:16,benefits:["95-98% de absorción","Fortalece huesos","Coagulación","Colágeno","Sueño","Impulsos nerviosos","Frecuencia cardiaca"],dosage:"1 sachet/día post-desayuno",precautions:"No exceder dosis",ingredients:"Calcio + Vit D3",presentation:"Caja x 10 sachets",conditions:["osteoporosis","embarazo"]},
  cordyceps:{name:"CORDYCEPS",codigo:"A06",category:"suplementos",priceAfiliado:156.00,pricePublico:202.00,puntos:34,benefits:["Inmunidad","Asma/bronquitis","Energía","Libido","Deporte","Hígado/riñón","Glucosa"],dosage:"2 cáps c/8h",precautions:"Evitar con anticoagulantes",ingredients:"Cordyceps micelio",presentation:"Frasco x 100 cápsulas",conditions:["inmunidad","respiratorio","energia"]},
  chitosan:{name:"CHITOSA",codigo:"A07",category:"suplementos",priceAfiliado:158.50,pricePublico:208.00,puntos:34.5,benefits:["Reduce grasa","Baja glucosa","Bajar de peso","Gastritis"],dosage:"2 cáps 30 min antes de comer",precautions:"Alergia a mariscos",ingredients:"Chitosan",presentation:"Frasco x 100 cápsulas",conditions:["peso","gastritis"]},
  espirulina:{name:"ESPIRULINA",codigo:"A08",category:"suplementos",priceAfiliado:108.00,pricePublico:140.00,puntos:23.5,benefits:["Proteína vegetal","Anemia","Energía","Inmunidad"],dosage:"3-6 comp/día",precautions:"Consultar en embarazo",ingredients:"Spirulina",presentation:"Frasco x 100 comp",conditions:["energia","anemia","niños"]},
  jiaogulan:{name:"JIAOGULAN PLUS",codigo:"A10",category:"suplementos",priceAfiliado:140.00,pricePublico:182.00,puntos:30.5,benefits:["Glucosa/lípidos","Hígado","VPH","Antioxidante","Presión","Estrés"],dosage:"2-3 cáps 2/día",precautions:"Control PA",ingredients:"Gynostemma + C + Té",presentation:"Frasco x 150 cápsulas",conditions:["diabetes","vph","higado"]},
  zinc:{name:"ZINC",codigo:"A13",category:"suplementos",priceAfiliado:50.50,pricePublico:65.65,puntos:11,benefits:["Inmunidad","Piel/uñas","Cicatrización","Fertilidad"],dosage:"1-3 cáps noche",precautions:"No junto a antibióticos",ingredients:"Bisglicinato de zinc",presentation:"Frasco x 60 cápsulas",conditions:["inmunidad","piel","niños"]},
  selenio:{name:"SELENIO PLUS",codigo:"A73",category:"suplementos",priceAfiliado:87.00,pricePublico:113.10,puntos:19,benefits:["VPH","Antioxidante","Tiroides"],dosage:"2+2 al día",precautions:"No exceder dosis",ingredients:"Selenio orgánico",presentation:"Frasco x 100 cápsulas",conditions:["vph","inmunidad"]},
  teTianshi:{name:"TÉ TIANSHI",codigo:"A05",category:"bebidas",priceAfiliado:73.50,pricePublico:95.55,puntos:16,benefits:["Detox","Diurético","Riñones"],dosage:"1 sobre en 1L/día",precautions:"No después 6pm",ingredients:"Hierbas chinas",presentation:"Caja x 40 sobres",conditions:["detox","riñones"]},
  viokalPlus:{name:"VIOKAL PLUS",codigo:"A03",category:"suplementos",priceAfiliado:73.50,pricePublico:95.55,puntos:16,benefits:["Fórmula mejorada","Alta absorción","Niños"],dosage:"1 sachet/día",precautions:"Seguro +2 años",ingredients:"Calcio + minerales",presentation:"Caja x 10 sachets",conditions:["osteoporosis","niños"]},
  viokalLecitina:{name:"VIOKAL CON LECITINA",codigo:"A50",category:"suplementos",priceAfiliado:46.00,pricePublico:60.00,puntos:10,benefits:["Con lecitina","Absorción","Cardio"],dosage:"Según indicación",precautions:"-",ingredients:"Calcio + Lecitina",presentation:"Frasco x 30 cápsulas",conditions:["memoria","migraña","higado"]},
  totalFlex:{name:"TOTAL FLEX TIENS",codigo:"A51",category:"suplementos",priceAfiliado:88.00,pricePublico:114.00,puntos:17,benefits:["Glucosamina+Condroitina","Regenera cartílago","Dolor articular"],dosage:"3 cáps 2/día",precautions:"Evitar mariscos",ingredients:"Glucosamina, Condroitina, Colágeno",presentation:"Frasco x 60 cápsulas",conditions:["articulaciones","osteoporosis"]},
  extractoUva:{name:"EXTRACTO DE UVA TIANSHI",codigo:"A09",category:"suplementos",priceAfiliado:174.50,pricePublico:227.00,puntos:38,benefits:["Antioxidante","Cardioprotector","Circulación"],dosage:"1-2 cáps/día",precautions:"Consultar con anticoagulantes",ingredients:"Semilla de uva, resveratrol",presentation:"Frasco x 60 cápsulas",conditions:["cardiovascular","antioxidante"]},
  fos:{name:"FOS SYRUP",codigo:"A74",category:"suplementos",priceAfiliado:29.50,pricePublico:39.00,puntos:5,benefits:["Prebiótico","Flora intestinal","Apto diabéticos"],dosage:"1-2 sobres/día",precautions:"No exceder consumo",ingredients:"FOS",presentation:"Caja x 6 sachets",conditions:["digestion","diabetes","niños"]},
  tiensEnergy:{name:"TIENS ENERGY",codigo:"A92",category:"bebidas",priceAfiliado:123.00,pricePublico:160.00,puntos:20,benefits:["Energía","Resistencia","Recuperación"],dosage:"1 sobre antes de actividad",precautions:"Máx 2/día",ingredients:"Vit C + CitriSlim",presentation:"Caja x 15 sobres",conditions:["energia","deportistas"]},
  colageno:{name:"COLÁGENO FORTE + GINSENG",codigo:"A93",category:"suplementos",priceAfiliado:117.00,pricePublico:152.00,puntos:17,benefits:["Piel/articulaciones","Anti-envejecimiento","Energía"],dosage:"1 sobre/día",precautions:"Alergia a pescado/bovino",ingredients:"Colágeno + Ginseng",presentation:"Caja x 15 sachets",conditions:["piel","articulaciones","osteoporosis"]},
  feFolic:{name:"TIENS FE FOLIC",codigo:"A94",category:"suplementos",priceAfiliado:83.00,pricePublico:108.00,puntos:14,benefits:["Anemia","Embarazo","Energía"],dosage:"1-2 cáps/día con comidas",precautions:"—",ingredients:"Hierro + Ácido fólico",presentation:"Frasco x 60 cápsulas",conditions:["anemia","embarazo"]},
  toallasAiriz:{name:"SET TOALLAS AIRIZ",codigo:"F17",category:"cuidadoPersonal",priceAfiliado:66.00,pricePublico:86.00,puntos:8,benefits:["Aniones","Previene infecciones","Hipoalergénicas"],dosage:"Cambiar c/4-6h",precautions:"—",ingredients:"Aniones y Oxígeno Activo",presentation:"Set completo",conditions:["quistes","infecciones"]},
  fibraPrebiotica:{name:"BEBIDA FIBRA PREBIÓTICA",codigo:"A89",category:"suplementos",priceAfiliado:165.00,pricePublico:215.00,puntos:24,benefits:["Estreñimiento","Flora","Saciedad"],dosage:"1-2 sobres/día",precautions:"2L agua",ingredients:"Inulina, GOS, MOS, Xilitol, Beta-glucano",presentation:"Caja x 30 sobres",conditions:["digestion","estreñimiento","peso"]},
  aceiteShaji:{name:"ACEITE DE SEMILLA DE SHAJI",codigo:"A32",category:"suplementos",priceAfiliado:200.00,pricePublico:260.00,puntos:34,benefits:["Omega 3-6-7-9","Gastritis/úlceras","Cardio"],dosage:"1 cáps almuerzo y cena",precautions:"—",ingredients:"Hippophae rhamnoides",presentation:"Frasco x 60 cápsulas",conditions:["gastritis","cardiovascular","piel"]},
  cordycafe:{name:"CORDYCAFE",codigo:"A75",category:"bebidas",priceAfiliado:53.00,pricePublico:69.00,puntos:9,benefits:["Energía suave","Concentración","Defensas"],dosage:"1 sachet por la mañana",precautions:"Cafeína",ingredients:"Café + Cordyceps",presentation:"Caja x 12 sachets",conditions:["energia","concentracion","inmunidad"]},
  teMillenario:{name:"TÉ MILENARIO TIANSHI",codigo:"A39",category:"bebidas",priceAfiliado:73.50,pricePublico:95.55,puntos:16,benefits:["Detox","Peso","Antioxidante"],dosage:"1 sobre en 1L",precautions:"Evitar anticoagulantes",ingredients:"Mezcla de tés",presentation:"Caja x 40 sobres",conditions:["peso","detox","riñones"]}
};

const conditionsList=[
  {id:'',name:'Todas'},
  {id:'inmunidad',name:'🛡️ Inmunidad'},
  {id:'peso',name:'⚖️ Peso'},
  {id:'gastritis',name:'🫃 Gastritis'},
  {id:'vph',name:'🦠 VPH'},
  {id:'diabetes',name:'🩸 Diabetes'},
  {id:'osteoporosis',name:'🦴 Huesos'},
  {id:'riñones',name:'🚰 Riñones'},
  {id:'energia',name:'⚡ Energía'}
];

const treatments=[
  {name:"Niños Saludables (crecimiento y defensas)",icon:"🧒",products:["viokalPlus","espirulina","zinc","fos"],costAfiliado:261.5,costPublico:340.2,protocol:"Viokal Plus 1/día • Espirulina 2-3 • Zinc 1 noche • FOS 1/día",duration:"8-12 semanas",schedule:["8:00 Viokal Plus","13:00 Espirulina 1-2","19:00 Espirulina 1 + Zinc 1","FOS 1 vez/día"],tips:"Hidratación, sueño y frutas"},
  {name:"VPH (inmunidad y reparación)",icon:"🦠",products:["jiaogulan","selenio","zinc","toallasAiriz","teTianshi"],costAfiliado:417.0,costPublico:542.3,protocol:"Jiaogulan 2-0-2 • Selenio 2-2 • Zinc 1 noche • Té 1L • Airiz según ciclo",duration:"3-6 meses",schedule:["Desayuno: Jiaogulan 2 + Selenio 2","Tarde: Té Tianshi continuo","Cena: Selenio 2","Noche: Zinc 1"],tips:"Evitar tabaco y alcohol; control médico"},
  {name:"Respiratorias (asma/bronquitis)",icon:"🌬️",products:["cordyceps","zinc","espirulina","teMillenario"],costAfiliado:388.0,costPublico:503.2,protocol:"Cordyceps 2 c/8h • Zinc 1 noche • Espirulina 2-3 • Té 1L",duration:"6-8 semanas",schedule:["6:00 Cordyceps 2","14:00 Cordyceps 2","22:00 Cordyceps 2 + Zinc 1","Día: Espirulina + Té"],tips:"Evitar alérgenos, ejercicios respiratorios"},
  {name:"Riñón & Vías Urinarias",icon:"🫘",products:["teTianshi","cordyceps","viokal","zinc"],costAfiliado:353.5,costPublico:459.2,protocol:"Té 1L/día • Cordyceps 2-0-2 • Viokal 1 día • Zinc 1 noche",duration:"8-12 semanas",schedule:["Mañana: Viokal 1","Mañana/Tarde: Cordyceps 2-0-2","Día: Té 1L","Noche: Zinc 1"],tips:"2L agua/día, baja sal"},
  {name:"Estrés & Ansiedad",icon:"🧘",products:["jiaogulan","colageno","cordyceps","cordycafe"],costAfiliado:466.0,costPublico:605.0,protocol:"Jiaogulan 2-0-2 • Colágeno 1/día • Cordyceps 2 mañana • CordyCafe 1 mediodía",duration:"6-8 semanas",schedule:["Mañana: Colágeno 1 + Jiaogulan 2","Mediodía: CordyCafe 1","Tarde: Jiaogulan 2","Mañana: Cordyceps 2"],tips:"Higiene del sueño, respiración 4-7-8"},
  {name:"Migraña (neurovascular)",icon:"💥",products:["viokalLecitina","extractoUva","jiaogulan","teTianshi"],costAfiliado:434.0,costPublico:564.55,protocol:"Lecitina 1/día • Uva 1-2/día • Jiaogulan 2-0-2 • Té 0.5-1L",duration:"8-12 semanas",schedule:["Desayuno: Lecitina 1","Almuerzo: Uva 1","Cena: Uva 1","Mañana y tarde: Jiaogulan 2-2","Día: Té"],tips:"Hidratación; evitar gatillos"},
  {name:"Osteoporosis Avanzado",icon:"🦴",products:["viokal","colageno","totalFlex","teTianshi"],costAfiliado:352.0,costPublico:457.6,protocol:"Viokal 1/día + Colágeno 1/día + Total Flex 6/día + Té 1L",duration:"6-12 meses",schedule:["Ayunas: Colágeno 1","Post-desayuno: Viokal + TotalFlex 3","Cena: TotalFlex 3","Día: Té 1L"],tips:"Sol 15 min/día + ejercicio"}
];

function fillConditions(){
  conditionSel.innerHTML = conditionsList.map(c=>`<option value="${c.id}">${c.name}</option>`).join("");
}
fillConditions();

function priceFmt(p){ return showPublic ? `S/ ${Math.round(Number(p.pricePublico))}` : `S/ ${Number(p.priceAfiliado).toFixed(2)}`; }

function renderProducts(){
  const cat = categorySel.value; const cond = conditionSel.value; const term = q.value.trim().toLowerCase();
  const items = Object.entries(products).filter(([k,p])=>{
    const okCat = (cat==='todos') || p.category===cat;
    const okCond = !cond || (p.conditions||[]).includes(cond);
    const inText = (p.name + ' ' + p.codigo + ' ' + (p.ingredients||'') + ' ' + (p.benefits||[]).join(' ')).toLowerCase().includes(term);
    return okCat && okCond && inText;
  });
  prodGrid.innerHTML = items.map(([k,p])=>`
    <article class="card">
      <div class="row" style="justify-content:space-between">
        <div>
          <div class="pill">${p.codigo}</div>
          <div class="pill" style="background:#f3e8ff;color:#6d28d9">${p.puntos} pts</div>
          <h3 class="green" style="margin:6px 0 2px 0">${p.name}</h3>
          <div class="price">${priceFmt(p)}</div>
          <div class="muted">${p.presentation||""}</div>
        </div>
      </div>
      <div class="chips">${(p.benefits||[]).slice(0,2).map(b=>`<span>✓ ${b}</span>`).join("")}</div>
      <div class="row">
        <button class="btn" style="background:#10b981;color:#fff" onclick="shareProduct('${k}')">WhatsApp</button>
        <button class="btn" style="background:#3b82f6;color:#fff" onclick="showDetails('${k}')">Ver más</button>
      </div>
    </article>
  `).join("");
}

function renderTreatments(){
  tratGrid.innerHTML = treatments.map((t,i)=>`
    <article class="card">
      <div class="row" style="justify-content:space-between">
        <h3 class="green" style="margin:0">${t.icon} ${t.name}</h3>
        <div class="price" style="color:#047857">S/ ${ showPublic? Math.round(t.costPublico) : Number(t.costAfiliado).toFixed(2)} <span class="muted">/mes</span></div>
      </div>
      <div class="muted"><strong>Productos:</strong> ${t.products.map(k=>products[k].codigo).join(", ")}</div>
      <div class="muted"><strong>Protocolo:</strong> ${t.protocol}</div>
      <div class="muted"><strong>Horarios:</strong> ${t.schedule.join(" • ")}</div>
      <div class="row">
        <button class="btn" style="background:#10b981;color:#fff" onclick="shareTreatment(${i})">WhatsApp</button>
        <button class="btn" style="background:#3b82f6;color:#fff" onclick="pdfTreatment(${i})">PDF</button>
      </div>
    </article>
  `).join("");
}

function showDetails(key){
  const p=products[key];
  const html = `
    <div class="seg sticky">
      <div class="row" style="justify-content:space-between">
        <div>
          <span class="pill">${p.codigo}</span>
          <h2 class="green" style="margin:6px 0">${p.name}</h2>
          <div class="price">${priceFmt(p)}</div>
          <div class="muted">${p.presentation||""}</div>
        </div>
        <button class="btn" onclick="this.closest('.seg').remove()">Cerrar</button>
      </div>
      <div class="seg" style="padding:10px;margin-top:10px">
        <h4>Ingredientes</h4>
        <div class="muted">${p.ingredients||""}</div>
      </div>
      <div class="seg" style="padding:10px">
        <h4>Beneficios</h4>
        <ul>${(p.benefits||[]).map(b=>`<li>✓ ${b}</li>`).join("")}</ul>
      </div>
      <div class="seg" style="padding:10px">
        <h4>Dosificación</h4>
        <div class="muted">${p.dosage||""}</div>
      </div>
      <div class="seg" style="padding:10px">
        <h4>Precauciones</h4>
        <div class="muted">${p.precautions||""}</div>
      </div>
      <div class="row">
        <button class="btn" style="background:#10b981;color:#fff" onclick="shareProduct('${key}')">WhatsApp</button>
        <button class="btn" style="background:#3b82f6;color:#fff" onclick="pdfProduct('${key}')">PDF</button>
      </div>
    </div>`;
  const seg = document.getElementById('productosSeg');
  seg.insertAdjacentHTML('afterbegin', html);
  window.scrollTo({top: seg.offsetTop - 10, behavior:'smooth'});
}

function shareProduct(key){
  const p=products[key];
  const price = priceFmt(p);
  let msg = `🌟 *PRODUCTO TIENS PERÚ* 🌟\n\n*${p.name}*\n📝 Código: ${p.codigo}\n💰 Precio: ${price}\n⭐ Puntos: ${p.puntos}\n📦 Presentación: ${p.presentation||""}\n\n✨ *BENEFICIOS:*\n`;
  (p.benefits||[]).forEach(b=> msg += `• ${b}\n`);
  msg += `\n💊 *DOSIFICACIÓN:*\n${p.dosage||""}\n\n⚠️ *PRECAUCIONES:*\n${p.precautions||""}\n\n✅ *TIENS PERÚ*`;
  window.open(`https://wa.me/?text=${encodeURIComponent(msg)}`,'_blank');
}

function shareTreatment(i){
  const t=treatments[i];
  const price = showPublic? Math.round(t.costPublico) : Number(t.costAfiliado).toFixed(2);
  let msg = `🌟 *TRATAMIENTO TIENS PERÚ* 🌟\n\n${t.icon} *${t.name}*\n\n💰 *Precio:* S/ ${price}/mes\n⏱️ *Duración:* ${t.duration}\n\n📦 *PRODUCTOS:*\n`;
  t.products.forEach(k=>{ const p=products[k]; const pr= showPublic? Math.round(p.pricePublico): Number(p.priceAfiliado).toFixed(2); msg+=`• ${p.name} (${p.codigo}) - S/ ${pr}\n`; });
  msg += `\n📋 *PROTOCOLO:*\n${t.protocol}\n\n⏰ *HORARIOS:*\n${t.schedule.map(s=>'• '+s).join('\n')}\n\n💡 *CONSEJOS:*\n${t.tips}\n\n✅ *TIENS PERÚ*`;
  window.open(`https://wa.me/?text=${encodeURIComponent(msg)}`,'_blank');
}

function pdfProduct(key){
  const p=products[key];
  const price = priceFmt(p);
  const priceType = showPublic? 'Público' : 'Afiliado';
  const html = `<!DOCTYPE html><html><head><meta charset="utf-8"><title>${p.name}</title>
  <style>body{font-family:Arial;margin:40px;line-height:1.6}.header{background:linear-gradient(135deg,#10b981,#3b82f6);color:#fff;padding:24px;border-radius:12px;margin-bottom:18px}.precio{color:#7c3aed;font-size:28px;font-weight:800}</style>
  </head><body>
  <div class="header"><h1>${p.name}</h1><div>${p.codigo}</div></div>
  <div class="precio">Precio ${priceType}: ${price}</div>
  <p>⭐ ${p.puntos} puntos • ${p.presentation||""}</p>
  <h3>Beneficios</h3><ul>${(p.benefits||[]).map(b=>'<li>'+b+'</li>').join('')}</ul>
  <h3>Dosificación</h3><p>${p.dosage||""}</p>
  <h3>Ingredientes</h3><p>${p.ingredients||""}</p>
  <h3>Precauciones</h3><p>${p.precautions||""}</p>
  </body></html>`;
  const w=window.open('','_blank'); w.document.write(html); w.document.close(); w.print();
}

function pdfTreatment(i){
  const t=treatments[i];
  const price = showPublic? Math.round(t.costPublico) : Number(t.costAfiliado).toFixed(2);
  const html = `<!DOCTYPE html><html><head><meta charset="utf-8"><title>${t.name}</title>
  <style>body{font-family:Arial;margin:40px;line-height:1.6}.header{background:linear-gradient(135deg,#10b981,#3b82f6);color:#fff;padding:24px;border-radius:12px;margin-bottom:18px}.precio{color:#7c3aed;font-size:26px;font-weight:800}.item{background:#eef;padding:8px;border-radius:8px;margin:4px 0;display:flex;justify-content:space-between}</style>
  </head><body>
  <div class="header"><h1>${t.icon} ${t.name}</h1></div>
  <div class="precio">Precio: S/ ${price} /mes</div>
  <h3>Productos</h3>
  ${(t.products||[]).map(k=>{const p=products[k]; const pr= showPublic? Math.round(p.pricePublico) : Number(p.priceAfiliado).toFixed(2); return '<div class="item"><b>'+p.name+' ('+p.codigo+')</b><span>S/ '+pr+'</span></div>';}).join('')}
  <h3>Protocolo</h3><p>${t.protocol}</p>
  <h3>Horarios</h3><ul>${t.schedule.map(s=>'<li>'+s+'</li>').join('')}</ul>
  <h3>Consejos</h3><p>${t.tips}</p>
  </body></html>`;
  const w=window.open('','_blank'); w.document.write(html); w.document.close(); w.print();
}

// Button events
$("#af").addEventListener('click', ()=>{ showPublic=false; $("#af").classList.add('on'); $("#pub").classList.remove('on'); renderProducts(); renderTreatments(); });
$("#pub").addEventListener('click', ()=>{ showPublic=true; $("#pub").classList.add('on'); $("#af").classList.remove('on'); renderProducts(); renderTreatments(); });
$("#tabProd").addEventListener('click', ()=>{ $("#tabProd").classList.add('on'); $("#tabTrat").classList.remove('on'); $("#productosSeg").style.display='block'; $("#tratSeg").style.display='none'; });
$("#tabTrat").addEventListener('click', ()=>{ $("#tabTrat").classList.add('on'); $("#tabProd").classList.remove('on'); $("#productosSeg").style.display='none'; $("#tratSeg").style.display='block'; });

[categorySel, conditionSel, q].forEach(el=> el.addEventListener('input', renderProducts));

function init(){
  conditionSel.innerHTML = conditionsList.map(c=>`<option value="${c.id}">${c.name}</option>`).join("");
  renderProducts(); renderTreatments();
}
init();
