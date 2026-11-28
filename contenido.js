/* Contenido de entrenamiento, nutrición y horarios en ES / EN / PT.
   Grupos musculares con los valores de free-exercise-db (Unlicense):
   primaryMuscles / secondaryMuscles. Cada grupo apunta a sus regiones
   del dibujo @emmorts/body-muscles (js/mapa-cuerpo.js). */
var MUSCLES = {
  cuadriceps: { es: "Cuádriceps", en: "Quadriceps", pt: "Quadríceps", regions: ["quads-left", "quads-right"] },
  gluteos: { es: "Glúteos", en: "Glutes", pt: "Glúteos", regions: ["gluteus-medius-left", "gluteus-maximus-left", "gluteus-medius-right", "gluteus-maximus-right"] },
  isquiotibiales: { es: "Isquiotibiales", en: "Hamstrings", pt: "Posteriores da coxa", short: { es: "Isquiotibiales", en: "Hamstrings", pt: "Posteriores" }, regions: ["hamstrings-medial-left", "hamstrings-lateral-left", "hamstrings-medial-right", "hamstrings-lateral-right"] },
  lumbares: { es: "Lumbares (erectores)", en: "Lower back (erectors)", pt: "Lombar (eretores)", short: { es: "Lumbares", en: "Lower back", pt: "Lombar" }, regions: ["lower-back-erectors-left", "lower-back-ql-left", "lower-back-erectors-right", "lower-back-ql-right"] },
  abdomen: { es: "Abdomen", en: "Abs", pt: "Abdômen", regions: ["abs-upper-left", "abs-upper-right", "abs-lower-left", "abs-lower-right"] },
  aductores: { es: "Aductores", en: "Adductors", pt: "Adutores", regions: ["adductors-left", "adductors-right"] },
  pecho: { es: "Pecho", en: "Chest", pt: "Peito", regions: ["chest-upper-left", "chest-lower-left", "chest-upper-right", "chest-lower-right"] },
  hombros: { es: "Hombros", en: "Shoulders", pt: "Ombros", regions: ["shoulder-front-left", "shoulder-side-left", "shoulder-front-right", "shoulder-side-right", "deltoid-rear-left", "deltoid-rear-right"] },
  triceps: { es: "Tríceps", en: "Triceps", pt: "Tríceps", regions: ["triceps-long-left", "triceps-lateral-left", "triceps-long-right", "triceps-lateral-right"] },
  espalda: { es: "Espalda (dorsales)", en: "Back (lats)", pt: "Costas (dorsais)", short: { es: "Dorsales", en: "Lats", pt: "Dorsais" }, regions: ["lats-upper-left", "lats-mid-left", "lats-lower-left", "lats-upper-right", "lats-mid-right", "lats-lower-right"] },
  biceps: { es: "Bíceps", en: "Biceps", pt: "Bíceps", regions: ["biceps-left", "biceps-right"] },
  trapecio: { es: "Trapecio", en: "Trapezius", pt: "Trapézio", regions: ["neck-left", "neck-right", "nape", "traps-upper-left", "traps-mid-left", "traps-lower-left", "traps-upper-right", "traps-mid-right", "traps-lower-right"] },
  gemelos: { es: "Gemelos", en: "Calves", pt: "Panturrilhas", regions: ["calves-gastroc-medial-left", "calves-gastroc-lateral-left", "calves-soleus-left", "calves-gastroc-medial-right", "calves-gastroc-lateral-right", "calves-soleus-right"] },
  antebrazos: { es: "Antebrazos", en: "Forearms", pt: "Antebraços", regions: ["forearm-left", "forearm-right", "forearm-flexors-left", "forearm-extensors-left", "forearm-flexors-right", "forearm-extensors-right"] }
};

var EXERCISES = [
  {
    id: "sentadilla",
    name: { es: "Sentadilla con barra", en: "Barbell squat", pt: "Agachamento com barra" },
    equip: { es: "Barra, discos y rack", en: "Barbell, plates and rack", pt: "Barra, anilhas e rack" },
    sets: 4, reps: 8, rir: 2, mapView: "front",
    primary: ["cuadriceps", "gluteos"],
    secondary: ["aductores", "isquiotibiales", "lumbares", "abdomen"],
    tech: {
      es: ["Barra sobre el trapecio, pies firmes al ancho de los hombros.", "Baja como si te sentaras, con el pecho abierto y la espalda recta.", "Empuja el suelo con todo el pie hasta extender las piernas.", "Rodillas en la misma línea que las puntas de los pies."],
      en: ["Bar on your upper back (traps), feet firm at shoulder width.", "Sit back and down with your chest up and back flat.", "Push the floor away with your whole foot until your legs extend.", "Keep your knees tracking in line with your toes."],
      pt: ["Barra sobre o trapézio, pés firmes na largura dos ombros.", "Desça como se fosse sentar, com o peito aberto e as costas retas.", "Empurre o chão com o pé inteiro até estender as pernas.", "Joelhos na mesma linha das pontas dos pés."]
    }
  },
  {
    id: "peso-muerto",
    name: { es: "Peso muerto rumano", en: "Romanian deadlift", pt: "Levantamento terra romeno" },
    equip: { es: "Barra o mancuernas", en: "Barbell or dumbbells", pt: "Barra ou halteres" },
    sets: 3, reps: 10, rir: 2, mapView: "back",
    primary: ["isquiotibiales", "gluteos"],
    secondary: ["lumbares", "trapecio", "antebrazos"],
    tech: {
      es: ["Rodillas casi rectas, con una flexión mínima y fija.", "Empuja la cadera hacia atrás y desliza la barra pegada a las piernas.", "Baja hasta sentir el estiramiento detrás de los muslos, sin redondear la espalda.", "Sube apretando los glúteos, sin tirar de la zona lumbar."],
      en: ["Knees nearly straight, with a small, fixed bend.", "Push your hips back and slide the bar close to your legs.", "Lower until you feel the stretch behind your thighs, without rounding your back.", "Stand up by squeezing your glutes, not by pulling with your lower back."],
      pt: ["Joelhos quase retos, com uma flexão mínima e fixa.", "Leve o quadril para trás e deslize a barra rente às pernas.", "Desça até sentir o alongamento atrás das coxas, sem arredondar as costas.", "Suba contraindo os glúteos, sem puxar com a lombar."]
    }
  },
  {
    id: "press-banca",
    name: { es: "Press de banca con mancuernas", en: "Dumbbell bench press", pt: "Supino com halteres" },
    equip: { es: "Mancuernas y banca plana", en: "Dumbbells and flat bench", pt: "Halteres e banco reto" },
    sets: 3, reps: 10, rir: 1, mapView: "front",
    primary: ["pecho"],
    secondary: ["hombros", "triceps"],
    tech: {
      es: ["Pies firmes en el suelo y omóplatos pegados a la banca.", "Baja las mancuernas a la altura del pecho, con los codos a unos 45°.", "Empuja hacia arriba sin chocar las mancuernas.", "Controla la bajada: dos segundos bajando, uno empujando."],
      en: ["Feet firm on the floor and shoulder blades pinned to the bench.", "Lower the dumbbells to chest height, elbows at about 45°.", "Press up without clashing the dumbbells together.", "Control the way down: two seconds down, one pressing up."],
      pt: ["Pés firmes no chão e escápulas encostadas no banco.", "Desça os halteres até a altura do peito, com os cotovelos a uns 45°.", "Empurre para cima sem bater os halteres.", "Controle a descida: dois segundos descendo, um empurrando."]
    }
  },
  {
    id: "remo",
    name: { es: "Remo con mancuerna a una mano", en: "One-arm dumbbell row", pt: "Remada unilateral com halter" },
    equip: { es: "Mancuerna y banca", en: "Dumbbell and bench", pt: "Halter e banco" },
    sets: 3, reps: 12, rir: 2, mapView: "back", perSide: true,
    primary: ["espalda"],
    secondary: ["biceps", "hombros", "trapecio"],
    tech: {
      es: ["Una rodilla y una mano apoyadas en la banca, espalda plana como una mesa.", "Tira de la mancuerna hacia la cadera, no hacia el pecho.", "Aprieta la espalda un segundo arriba.", "Baja despacio hasta estirar el brazo del todo."],
      en: ["One knee and one hand on the bench, back flat like a table.", "Pull the dumbbell toward your hip, not your chest.", "Squeeze your back for a second at the top.", "Lower slowly until your arm is fully stretched."],
      pt: ["Um joelho e uma mão apoiados no banco, costas retas como uma mesa.", "Puxe o halter em direção ao quadril, não ao peito.", "Contraia as costas por um segundo lá em cima.", "Desça devagar até esticar o braço por completo."]
    }
  },
  {
    id: "plancha",
    name: { es: "Plancha", en: "Plank", pt: "Prancha" },
    equip: { es: "Sin equipo · colchoneta", en: "No equipment · mat", pt: "Sem equipamento · colchonete" },
    sets: 3, reps: 40, rir: 0, mapView: "front", timed: true,
    primary: ["abdomen"],
    secondary: ["gluteos", "hombros"],
    tech: {
      es: ["Antebrazos en el suelo, codos debajo de los hombros.", "Cuerpo en línea recta de la cabeza a los talones.", "Aprieta abdomen y glúteos todo el tiempo.", "Respira sin dejar caer la cadera."],
      en: ["Forearms on the floor, elbows under your shoulders.", "Body in one straight line from head to heels.", "Brace your abs and glutes the whole time.", "Breathe without letting your hips drop."],
      pt: ["Antebraços no chão, cotovelos embaixo dos ombros.", "Corpo em linha reta da cabeça aos calcanhares.", "Contraia abdômen e glúteos o tempo todo.", "Respire sem deixar o quadril cair."]
    }
  }
];

var MACROS = [
  { v: "1.420", l: { es: "Calorías · meta 1.850 kcal", en: "Calories · goal 1,850 kcal", pt: "Calorias · meta 1.850 kcal" }, pct: 77, green: false },
  { v: "118 g", l: { es: "Proteína · meta 130 g", en: "Protein · goal 130 g", pt: "Proteína · meta 130 g" }, pct: 91, green: true },
  { v: "152 g", l: { es: "Carbohidratos · meta 200 g", en: "Carbs · goal 200 g", pt: "Carboidratos · meta 200 g" }, pct: 76, green: false },
  { v: "44 g", l: { es: "Grasa · meta 60 g", en: "Fat · goal 60 g", pt: "Gordura · meta 60 g" }, pct: 73, green: true }
];
var MEALS = [
  { n: { es: "Desayuno", en: "Breakfast", pt: "Café da manhã" }, d: { es: "Huevos revueltos, avena y fruta", en: "Scrambled eggs, oats and fruit", pt: "Ovos mexidos, aveia e fruta" }, k: "420 kcal" },
  { n: { es: "Almuerzo", en: "Lunch", pt: "Almoço" }, d: { es: "Pollo a la plancha, arroz y ensalada", en: "Grilled chicken, rice and salad", pt: "Frango grelhado, arroz e salada" }, k: "610 kcal" },
  { n: { es: "Merienda", en: "Snack", pt: "Lanche" }, d: { es: "Yogur griego con nueces", en: "Greek yogurt with walnuts", pt: "Iogurte grego com nozes" }, k: "210 kcal" },
  { n: { es: "Cena", en: "Dinner", pt: "Jantar" }, d: { es: "Por registrar", en: "Not logged yet", pt: "Ainda não registrado" }, k: "—" }
];

/* Bloques de dos horas que se pueden ofrecer. La profesional elige en
   su panel cuáles ofrece y qué días atiende. */
var SLOTS = [
  { id: "08-10", es: "8:00–10:00 a. m.", en: "8:00–10:00 AM", pt: "8h–10h" },
  { id: "10-12", es: "10:00 a. m.–12:00 p. m.", en: "10:00 AM–12:00 PM", pt: "10h–12h" },
  { id: "12-14", es: "12:00–2:00 p. m.", en: "12:00–2:00 PM", pt: "12h–14h" },
  { id: "14-16", es: "2:00–4:00 p. m.", en: "2:00–4:00 PM", pt: "14h–16h" },
  { id: "16-18", es: "4:00–6:00 p. m.", en: "4:00–6:00 PM", pt: "16h–18h" },
  { id: "18-20", es: "6:00–8:00 p. m.", en: "6:00–8:00 PM", pt: "18h–20h" }
];

/* Figuras dibujadas a mano, de lado, en la posición de cada ejercicio.
   {{s:músculo}} = trazo, {{f:músculo}} = relleno; se pintan en rojo
   (principal) o naranja (secundario). viewBox 0 0 200 150. */
var POSES = {
  "sentadilla":
    '<line x1="8" y1="140" x2="192" y2="140" class="pose-ground"/>' +
    '<polyline points="106,138 90,108 124,92" class="pl" style="stroke-width:7;opacity:.4"/>' +
    '<polyline points="98,138 80,106 116,90" class="pl" style="stroke-width:8"/>' +
    '<line x1="84" y1="101" x2="112" y2="87" class="pm {{s:cuadriceps}}" style="stroke-width:10"/>' +
    '<line x1="88" y1="112" x2="118" y2="97" class="pm {{s:isquiotibiales}}" style="stroke-width:6"/>' +
    '<circle cx="117" cy="90" r="8.5" class="pmf {{f:gluteos}}"/>' +
    '<line x1="116" y1="90" x2="94" y2="50" class="pl" style="stroke-width:11"/>' +
    '<line x1="121" y1="84" x2="100" y2="48" class="pm {{s:lumbares}}" style="stroke-width:6"/>' +
    '<line x1="110" y1="86" x2="90" y2="54" class="pm {{s:abdomen}}" style="stroke-width:5"/>' +
    '<circle cx="97" cy="49" r="12" class="pose-plate"/>' +
    '<circle cx="97" cy="49" r="4" class="pose-hole"/>' +
    '<line x1="94" y1="50" x2="103" y2="42" class="pl" style="stroke-width:6"/>' +
    '<circle cx="84" cy="37" r="9" class="pose-head"/>' +
    '<line x1="98" y1="138" x2="114" y2="138" class="pl" style="stroke-width:5"/>',
  "peso-muerto":
    '<line x1="8" y1="140" x2="192" y2="140" class="pose-ground"/>' +
    '<polyline points="106,138 102,98 126,80" class="pl" style="stroke-width:8"/>' +
    '<line x1="130" y1="86" x2="108" y2="102" class="pm {{s:isquiotibiales}}" style="stroke-width:10"/>' +
    '<circle cx="127" cy="79" r="8.5" class="pmf {{f:gluteos}}"/>' +
    '<line x1="126" y1="80" x2="76" y2="46" class="pl" style="stroke-width:11"/>' +
    '<line x1="122" y1="72" x2="78" y2="40" class="pm {{s:lumbares}}" style="stroke-width:6"/>' +
    '<line x1="84" y1="42" x2="71" y2="38" class="pm {{s:trapecio}}" style="stroke-width:6"/>' +
    '<circle cx="60" cy="35" r="9" class="pose-head"/>' +
    '<line x1="76" y1="46" x2="88" y2="94" class="pl" style="stroke-width:6"/>' +
    '<line x1="83" y1="72" x2="88" y2="94" class="pm {{s:antebrazos}}" style="stroke-width:5"/>' +
    '<line x1="88" y1="84" x2="88" y2="112" class="pose-bar"/>' +
    '<circle cx="88" cy="100" r="12" class="pose-plate"/>' +
    '<circle cx="88" cy="100" r="4" class="pose-hole"/>' +
    '<line x1="106" y1="138" x2="121" y2="138" class="pl" style="stroke-width:5"/>',
  "press-banca":
    '<line x1="8" y1="140" x2="192" y2="140" class="pose-ground"/>' +
    '<line x1="42" y1="104" x2="42" y2="140" class="pose-bench" style="stroke-width:3"/>' +
    '<line x1="140" y1="104" x2="140" y2="140" class="pose-bench" style="stroke-width:3"/>' +
    '<line x1="26" y1="104" x2="152" y2="104" class="pose-bench"/>' +
    '<line x1="108" y1="95" x2="58" y2="95" class="pl" style="stroke-width:12"/>' +
    '<circle cx="40" cy="95" r="9" class="pose-head"/>' +
    '<polyline points="108,95 126,112 128,136" class="pl" style="stroke-width:8"/>' +
    '<line x1="128" y1="138" x2="143" y2="138" class="pl" style="stroke-width:5"/>' +
    '<ellipse cx="67" cy="90" rx="10" ry="6.5" class="pmf {{f:pecho}}"/>' +
    '<polyline points="56,95 54,70 56,52" class="pl" style="stroke-width:7"/>' +
    '<line x1="59" y1="92" x2="58" y2="72" class="pm {{s:triceps}}" style="stroke-width:5"/>' +
    '<circle cx="55" cy="90" r="6" class="pmf {{f:hombros}}"/>' +
    '<line x1="43" y1="48" x2="69" y2="48" class="pose-db"/>' +
    '<rect x="40" y="39" width="6" height="17" rx="2" class="pose-plate"/>' +
    '<rect x="66" y="39" width="6" height="17" rx="2" class="pose-plate"/>',
  "remo":
    '<line x1="8" y1="140" x2="192" y2="140" class="pose-ground"/>' +
    '<line x1="70" y1="106" x2="70" y2="140" class="pose-bench" style="stroke-width:3"/>' +
    '<line x1="158" y1="106" x2="158" y2="140" class="pose-bench" style="stroke-width:3"/>' +
    '<line x1="56" y1="106" x2="170" y2="106" class="pose-bench"/>' +
    '<polyline points="122,74 133,105 135,136" class="pl" style="stroke-width:8"/>' +
    '<line x1="135" y1="138" x2="150" y2="138" class="pl" style="stroke-width:5"/>' +
    '<polyline points="122,74 127,101 153,102" class="pl" style="stroke-width:8"/>' +
    '<line x1="122" y1="74" x2="74" y2="76" class="pl" style="stroke-width:11"/>' +
    '<ellipse cx="99" cy="68" rx="17" ry="6" class="pmf {{f:espalda}}"/>' +
    '<line x1="88" y1="66" x2="72" y2="68" class="pm {{s:trapecio}}" style="stroke-width:5"/>' +
    '<circle cx="59" cy="75" r="9" class="pose-head"/>' +
    '<line x1="76" y1="77" x2="78" y2="104" class="pl" style="stroke-width:6"/>' +
    '<line x1="86" y1="78" x2="86" y2="108" class="pl" style="stroke-width:7"/>' +
    '<line x1="82" y1="80" x2="82" y2="95" class="pm {{s:biceps}}" style="stroke-width:5"/>' +
    '<circle cx="84" cy="76" r="5.5" class="pmf {{f:hombros}}"/>' +
    '<line x1="79" y1="115" x2="93" y2="115" class="pose-db"/>' +
    '<rect x="72" y="107" width="6" height="16" rx="2" class="pose-plate"/>' +
    '<rect x="94" y="107" width="6" height="16" rx="2" class="pose-plate"/>',
  "plancha":
    '<line x1="8" y1="140" x2="192" y2="140" class="pose-ground"/>' +
    '<line x1="56" y1="135" x2="86" y2="135" class="pl" style="stroke-width:7"/>' +
    '<line x1="57" y1="135" x2="61" y2="107" class="pl" style="stroke-width:7"/>' +
    '<line x1="61" y1="106" x2="117" y2="112" class="pl" style="stroke-width:11"/>' +
    '<line x1="117" y1="112" x2="167" y2="131" class="pl" style="stroke-width:9"/>' +
    '<line x1="66" y1="115" x2="112" y2="120" class="pm {{s:abdomen}}" style="stroke-width:7"/>' +
    '<circle cx="117" cy="111" r="7.5" class="pmf {{f:gluteos}}"/>' +
    '<circle cx="61" cy="106" r="6" class="pmf {{f:hombros}}"/>' +
    '<line x1="52" y1="102" x2="61" y2="106" class="pl" style="stroke-width:6"/>' +
    '<circle cx="44" cy="99" r="9" class="pose-head"/>' +
    '<line x1="167" y1="131" x2="172" y2="139" class="pl" style="stroke-width:5"/>'
};
