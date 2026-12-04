/* ---------- પાત્રો (દરેક prompt માં આપમેળે જોડાશે) ---------- */
const STYLE = "cinematic anime, soft moody lighting, emotional, warm lamp light, vertical 9:16";
const CHAR = {
  aarav: "25yo Indian young man, short black hair, wet jacket, kind tired eyes",
  elder: "elderly Indian man, white hair, thin face, warm gentle smile, old cotton kurta, slightly translucent ghostly glow",
  boy:   "small Indian boy about 6 years old, big smile, short hair, school shorts"
};
const Q = (who, action) => who.map(w => CHAR[w]).join("; ") + (who.length ? "; " : "") + action + "; " + STYLE;

const STORY = {
  title: "રાહ",
  tag: "SHORT STORY",
  sub: "એક વરસાદી રાત. એક જૂનું ઘર.",
  end: "“કોઈની રાહ જોવામાં આખી જિંદગી ન વિતાવતો.”",
  music: "",   // દા.ત. "assets/music.mp3" (પછી ઉમેરી શકાય)
  scenes: [

  // ---------- સીન 1 : અજાણ્યું ઘર ----------
  {ch:"અજાણ્યું ઘર", time:"11:00 PM", img:"assets/s01.jpg", shot:Q([],"night, heavy rain on a lonely road, an old small house in the distance with dark windows"), text:"રાતના લગભગ 11 વાગ્યા હતા. બહાર મુશળધાર વરસાદ.", cam:"zoomIn", fx:["rain","dark"]},
  {img:"assets/s02.jpg", shot:Q(["aarav"],"running through rain toward an old house, hands over head"), text:"આરવ વરસાદથી બચવા રસ્તા પરના એક જૂના ઘરમાં દોડી ગયો.", cam:"panR", fx:["rain","dark"]},
  {img:"assets/s03.jpg", shot:Q(["aarav"],"pushing open creaky wooden door of dusty old house, cobwebs"), text:"ઘર વર્ષોથી બંધ હોય એવું લાગતું હતું.", cam:"zoomIn", fx:["dark"]},
  {img:"assets/s04.jpg", shot:Q([],"inside old room, dusty furniture, old table lamp, wall clock stopped, dust floating in air"), text:"ધૂળથી ભરેલું ફર્નિચર… જૂનો ટેબલ લેમ્પ… અને દિવાલ પર લટકતી એક ઘડિયાળ.", cam:"panL", fx:["dark"]},
  {img:"assets/s05.jpg", shot:Q(["aarav"],"sitting on old sofa, wet, shivering, looking around the room"), text:"આરવ ભીનો થઈને રૂમમાં બેસી ગયો.", cam:"zoomOut", fx:["dark"]},
  {img:"assets/s06.jpg", shot:Q([],"close up of old wall clock, hands suddenly starting to move, glowing slightly"), text:"અચાનક… ઘડિયાળ ચાલવા લાગી.   ટિક… ટિક… ટિક…", cam:"zoomIn", fx:["flash","beat"], sfx:"assets/tick.mp3"},
  {img:"assets/s07.jpg", shot:Q(["aarav"],"shocked face looking at the clock, eyes wide"), text:"આરવ આશ્ચર્યથી ઘડિયાળ સામે જોઈ રહ્યો.", cam:"zoomIn", fx:["dark","beat"]},

  // ---------- સીન 2 : કોઈ તો છે! ----------
  {ch:"કોઈ તો છે!", time:"11:20 PM", img:"assets/s08.jpg", shot:Q([],"dark hallway of old house, empty, door to next room slightly open"), text:"બીજા રૂમમાંથી કોઈના ચાલવાનો અવાજ આવ્યો.", cam:"zoomIn", fx:["dark","beat"]},
  {img:"assets/s09.jpg", shot:Q(["aarav"],"walking slowly toward a doorway with nervous face, shadows"), text:"તે ધીમે ધીમે દરવાજા પાસે ગયો.", cam:"panR", fx:["dark"]},
  {img:"assets/s10.jpg", shot:Q(["aarav"],"standing at the doorway of an empty room, nobody inside, dusty moonlight"), text:"રૂમ ખાલી હતો.", cam:"zoomOut", fx:["dark"]},
  {img:"assets/s11.jpg", shot:Q([],"old yellowed letter lying on a wooden table, lamp light on it"), text:"પણ ટેબલ પર એક જૂનો કાગળ પડેલો હતો.", cam:"zoomIn", fx:["dark"]},
  {img:"assets/s12.jpg", shot:Q(["aarav"],"unfolding an old letter, reading, tense face"), text:"તેણે કાગળ ખોલ્યો…", cam:"zoomIn", fx:["dark"]},
  {img:"assets/s13.jpg", shot:Q([],"close up of letter with handwritten text, warm light"), text:"“જો તું અહીં આવ્યો છે, તો આજે રાતે થોડો સમય મારી સાથે વિતાવજે.”", cam:"zoomIn", fx:["dark"]},
  {img:"assets/s14.jpg", shot:Q(["aarav"],"scared, backing away, letter trembling in his hand"), text:"આરવ ગભરાઈ ગયો.", cam:"zoomIn", fx:["dark","beat"]},
  {img:"assets/s15.jpg", shot:Q([],"an old wooden chair behind, slowly rocking by itself, dim light"), text:"એ જ સમયે પાછળની ખુરશી ધીમેથી હલવા લાગી.", cam:"zoomIn", fx:["glitch","dark","beat"]},

  // ---------- સીન 3 : જૂની યાદો ----------
  {ch:"જૂની યાદો", time:"11:45 PM", img:"assets/s16.jpg", shot:Q(["aarav"],"picking up an old framed photograph from the table, soft warm lamp"), text:"ટેબલ પર એક જૂનો ફોટો હતો.", cam:"zoomIn", fx:["dark"]},
  {img:"assets/s17.jpg", shot:Q(["elder","boy"],"old photograph, the elderly man and small boy laughing together"), text:"ફોટામાં એક વૃદ્ધ માણસ અને નાનું બાળક સાથે હસતા હતા.", cam:"zoomIn", fx:[]},
  {img:"assets/s18.jpg", shot:Q([],"back of photograph with handwritten note, warm light"), text:"ફોટાની પાછળ લખ્યું હતું: “મારા નાના મિત્ર માટે.”", cam:"zoomIn", fx:["dark"]},
  {img:"assets/s19.jpg", shot:Q(["aarav"],"opening an old worn diary beside the lamp, reading"), text:"બાજુમાં એક જૂની ડાયરી પણ હતી.", cam:"panL", fx:["dark"]},
  {img:"assets/s20.jpg", shot:Q(["elder"],"flashback, sepia tone, old man sitting alone on porch every evening looking at the road, waiting"), text:"આ ઘરનો માલિક એક વૃદ્ધ માણસ હતો, જે દરરોજ પોતાના પૌત્રની રાહ જોતો હતો.", cam:"zoomOut", fx:[]},
  {img:"assets/s21.jpg", shot:Q(["elder"],"flashback, sepia tone, old man looking at the empty road at dusk, lonely"), text:"પણ તેનો પૌત્ર ક્યારેય પાછો આવ્યો નહીં.", cam:"zoomOut", fx:["dark"]},
  {img:"assets/s22.jpg", shot:Q(["aarav"],"reading diary quietly, sad calm face, lamp glow"), text:"આરવ શાંતિથી ડાયરી વાંચતો રહ્યો.", cam:"zoomIn", fx:["dark"]},
  {img:"assets/s23.jpg", shot:Q(["aarav","elder"],"Aarav looks up, a faint blurry translucent figure of the old man standing beside him"), text:"અચાનક તેની બાજુમાં એક વૃદ્ધ માણસની ધૂંધળી આકૃતિ દેખાઈ.", cam:"zoomIn", fx:["glitch","flash","beat"]},
  {img:"assets/s24.jpg", shot:Q(["aarav"],"stepping back in fear, hand against wall"), text:"આરવ ડરીને પાછળ હટી ગયો.", cam:"panR", fx:["dark","beat"]},
  {img:"assets/s25.jpg", shot:Q(["elder"],"ghostly old man looking at the photo with a soft gentle smile"), text:"વૃદ્ધ માણસ કંઈ બોલ્યો નહીં. માત્ર ફોટા તરફ જોઈને હળવું સ્મિત કર્યું.", cam:"zoomIn", fx:[]},

  // ---------- સીન 4 : સાચું રહસ્ય ----------
  {ch:"સાચું રહસ્ય", time:"12:15 AM", img:"assets/s26.jpg", shot:Q(["aarav","elder"],"Aarav bravely facing the ghostly old man, rain on window behind"), text:"આરવે હિંમત કરીને પૂછ્યું, “તમે કોણ છો?”", cam:"zoomIn", fx:[]},
  {img:"assets/s27.jpg", shot:Q(["elder"],"close up of old man, soft sad eyes, gentle expression"), text:"“હું કોઈને ડરાવવા નથી આવ્યો… બસ કોઈ મારી વાત સાંભળે એવી ઈચ્છા હતી.”", cam:"zoomIn", fx:[]},
  {img:"assets/s28.jpg", shot:Q(["aarav"],"looking again at the photo, realization on face"), text:"ફોટામાં રહેલો નાનો બાળક એ વૃદ્ધનો પૌત્ર હતો.", cam:"zoomIn", fx:[]},
  {img:"assets/s29.jpg", shot:Q(["elder"],"old man looking out of window at the dark road, longing"), text:"“મને હંમેશાં લાગતું હતું કે એક દિવસ એ પાછો આવશે. પણ રાહ જોવામાં જ આખી જિંદગી વીતી ગઈ.”", cam:"panR", fx:["dark"]},
  {img:"assets/s30.jpg", shot:Q(["aarav"],"standing quietly, eyes soft, thinking"), text:"આરવ થોડી ક્ષણ શાંત રહ્યો.", cam:"zoomOut", fx:[]},
  {img:"assets/s31.jpg", shot:Q(["aarav","elder"],"Aarav gently speaking to the old man, warm lamp light between them"), text:"“ક્યારેક કોઈ પાછું ન આવે, તો પણ એની યાદો આપણી સાથે રહે છે.”", cam:"zoomIn", fx:[]},
  {img:"assets/s32.jpg", shot:Q(["elder"],"old man's face turning peaceful, tears of relief, soft glow"), text:"વૃદ્ધ માણસના ચહેરા પર શાંતિ ફેલાઈ ગઈ.", cam:"zoomIn", fx:[]},

  // ---------- સીન 5 : છેલ્લી ભેટ ----------
  {ch:"છેલ્લી ભેટ", time:"4:30 AM", img:"assets/s33.jpg", shot:Q([],"window view, rain stopped, first faint blue light of dawn, wet leaves"), text:"બહાર વરસાદ બંધ થઈ ગયો હતો.", cam:"zoomOut", fx:[]},
  {img:"assets/s34.jpg", shot:Q(["aarav","elder"],"Aarav standing up to leave, old man handing him a small folded paper"), text:"આરવ જવા માટે ઊભો થયો. વૃદ્ધ માણસે તેને એક નાનો કાગળ આપ્યો.", cam:"panL", fx:[]},
  {img:"assets/s35.jpg", shot:Q([],"close up of small note in old handwriting, warm light"), text:"“કોઈની રાહ જોવામાં આખી જિંદગી ન વિતાવતો. જે લોકો તારી સાથે છે, એમની સાથે ખુશ રહેવાનું શીખજે.”", cam:"zoomIn", fx:[]},
  {img:"assets/s36.jpg", shot:Q(["aarav"],"smiling gently holding the note"), text:"આરવ હસીને બોલ્યો, “આ વાત હું યાદ રાખીશ.”", cam:"zoomIn", fx:[]},
  {img:"assets/s37.jpg", shot:Q(["aarav"],"opening the old door and stepping out into soft morning light"), text:"તે દરવાજો ખોલીને બહાર નીકળ્યો.", cam:"zoomOut", fx:[]},
  {img:"assets/s38.jpg", shot:Q(["aarav"],"turning back to look at the house, house now empty and quiet, dawn light"), text:"થોડી વાર પછી પાછળ ફરીને જોયું… ઘર ખાલી હતું. વૃદ્ધ માણસ ક્યાંય નહોતો.", cam:"zoomIn", fx:[]},
  {img:"assets/s39.jpg", shot:Q(["elder","boy"],"the photograph on the table changed, old man and grown-up grandson smiling happily together, warm glow"), text:"ટેબલ પરનો ફોટો બદલાઈ ગયો હતો. વૃદ્ધ માણસ હવે પોતાના પૌત્ર સાથે ખુશીથી હસતો હતો.", cam:"zoomIn", fx:["flash"]},
  {img:"assets/s40.jpg", shot:Q(["aarav"],"walking away on a road in golden sunrise, small smile, wide shot, back view"), text:"સવારનો સૂર્ય ઊગ્યો. આરવ રસ્તા પર ચાલતો ગયો, ચહેરા પર એક નાનું સ્મિત લઈને.", cam:"panR", fx:["fade"]}

  ]
};
