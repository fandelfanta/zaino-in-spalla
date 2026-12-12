/* Zaino in Spalla · vocabolario di inglese.
   Ogni riga: inglese|italiano|immagine|livello
   immagine: emoji (fino a Unicode 13), "#rrggbb" = colore, testo breve (numeri); vuota = solo parola.
   livello: 1 facile (3ª-4ª elementare), 2 medio (5ª e 1ª media), 3 difficile (2ª-3ª media). */
window.INGLESE={t:[
{id:'colori',n:'Colori',ico:'🎨',w:`red|rosso|#e53935|1
blue|blu|#1e63d6|1
green|verde|#2fa84f|1
yellow|giallo|#ffd600|1
orange|arancione|#ff8a00|1
pink|rosa (colore)|#ff7eb6|1
purple|viola|#8e44ad|1
black|nero|#111111|1
white|bianco|#ffffff|1
brown|marrone|#8d5a2b|1
grey|grigio|#9e9e9e|2
light blue|azzurro|#7cc8ff|2
gold|oro|#d4af37|2
silver|argento|#c0c0c0|2
colour|colore||2
dark blue|blu scuro|#0d2a6b|3
dark green|verde scuro|#1b5e20|3
light green|verde chiaro|#9be57a|3
turquoise|turchese|#1ec8c8|3
colourful|colorato||3`},
{id:'numeri',n:'Numeri',ico:'🔢',w:`one|uno|1|1
two|due|2|1
three|tre|3|1
four|quattro|4|1
five|cinque|5|1
six|sei|6|1
seven|sette|7|1
eight|otto|8|1
nine|nove|9|1
ten|dieci|10|1
eleven|undici|11|2
twelve|dodici|12|2
thirteen|tredici|13|2
fourteen|quattordici|14|2
fifteen|quindici|15|2
sixteen|sedici|16|2
seventeen|diciassette|17|2
eighteen|diciotto|18|2
nineteen|diciannove|19|2
twenty|venti|20|2
thirty|trenta|30|2
forty|quaranta|40|2
fifty|cinquanta|50|2
sixty|sessanta|60|3
seventy|settanta|70|3
eighty|ottanta|80|3
ninety|novanta|90|3
a hundred|cento|100|2
a thousand|mille|1000|3
a million|un milione|1.000.000|3
first|primo|1°|3
second|secondo|2°|3
third|terzo|3°|3
fourth|quarto|4°|3
fifth|quinto|5°|3
number|numero||2`},
{id:'animali',n:'Animali di casa e della fattoria',ico:'🐶',w:`dog|cane|🐶|1
cat|gatto|🐱|1
fish|pesce|🐟|1
bird|uccello|🐦|1
rabbit|coniglio|🐰|1
mouse|topo|🐭|1
horse|cavallo|🐴|1
cow|mucca|🐮|1
pig|maiale|🐷|1
sheep|pecora|🐑|1
duck|anatra|🦆|1
turtle|tartaruga|🐢|1
frog|rana|🐸|1
hen|gallina|🐔|2
chick|pulcino|🐤|2
goat|capra|🐐|2
hamster|criceto|🐹|2
bee|ape|🐝|2
butterfly|farfalla|🦋|2
snail|lumaca|🐌|2
spider|ragno|🕷️|2
ant|formica|🐜|2
ladybird|coccinella|🐞|2
cockerel|gallo|🐓|3
turkey|tacchino|🦃|3
mosquito|zanzara|🦟|3
caterpillar|bruco|🐛|3
animal|animale||1
pet|animale domestico||2`},
{id:'selvatici',n:'Animali selvatici e del mare',ico:'🦁',w:`lion|leone|🦁|1
tiger|tigre|🐯|1
elephant|elefante|🐘|1
giraffe|giraffa|🦒|1
monkey|scimmia|🐒|1
zebra|zebra|🦓|1
bear|orso|🐻|1
snake|serpente|🐍|1
crocodile|coccodrillo|🐊|1
panda|panda|🐼|1
penguin|pinguino|🐧|1
dinosaur|dinosauro|🦕|1
whale|balena|🐳|1
dolphin|delfino|🐬|1
shark|squalo|🦈|1
octopus|polpo|🐙|1
wolf|lupo|🐺|2
fox|volpe|🦊|2
kangaroo|canguro|🦘|2
koala|koala|🐨|2
hippo|ippopotamo|🦛|2
camel|cammello|🐫|2
deer|cervo|🦌|2
squirrel|scoiattolo|🐿️|2
owl|gufo|🦉|2
parrot|pappagallo|🦜|2
gorilla|gorilla|🦍|2
crab|granchio|🦀|2
shell|conchiglia|🐚|2
rhino|rinoceronte|🦏|3
hedgehog|riccio|🦔|3
eagle|aquila|🦅|3
bat|pipistrello|🦇|3
lizard|lucertola|🦎|3
leopard|leopardo|🐆|3
swan|cigno|🦢|3
flamingo|fenicottero|🦩|3
peacock|pavone|🦚|3
sloth|bradipo|🦥|3
otter|lontra|🦦|3
raccoon|procione|🦝|3
shrimp|gambero|🦐|3
lobster|aragosta|🦞|3
squid|calamaro|🦑|3
puffer fish|pesce palla|🐡|3`},
{id:'frutta',n:'Frutta e verdura',ico:'🍎',w:`apple|mela|🍎|1
banana|banana|🍌|1
orange|arancia|🍊|1
pear|pera|🍐|1
strawberry|fragola|🍓|1
grapes|uva|🍇|1
cherry|ciliegia|🍒|1
lemon|limone|🍋|1
tomato|pomodoro|🍅|1
potato|patata|🥔|1
carrot|carota|🥕|1
fruit|frutta||1
watermelon|anguria|🍉|2
peach|pesca|🍑|2
pineapple|ananas|🍍|2
melon|melone|🍈|2
kiwi|kiwi|🥝|2
corn|mais|🌽|2
mushroom|fungo|🍄|2
onion|cipolla|🧅|2
broccoli|broccoli|🥦|2
vegetables|verdura||2
coconut|noce di cocco|🥥|3
mango|mango|🥭|3
garlic|aglio|🧄|3
cucumber|cetriolo|🥒|3
lettuce|lattuga|🥬|3
aubergine|melanzana|🍆|3
chilli|peperoncino|🌶️|3
avocado|avocado|🥑|3
peanut|arachide|🥜|3
chestnut|castagna|🌰|3`},
{id:'cibo',n:'Cibo e bevande',ico:'🍕',w:`bread|pane|🍞|1
cheese|formaggio|🧀|1
egg|uovo|🥚|1
milk|latte|🥛|1
water|acqua|💧|1
pizza|pizza|🍕|1
pasta|pasta|🍝|1
sandwich|panino|🥪|1
cake|torta|🍰|1
biscuit|biscotto|🍪|1
ice cream|gelato|🍦|1
chocolate|cioccolato|🍫|1
hamburger|hamburger|🍔|1
juice|succo|🧃|2
rice|riso|🍚|2
meat|carne|🍖|2
chicken|pollo|🍗|2
sweets|caramelle|🍬|2
honey|miele|🍯|2
soup|zuppa|🍲|2
salad|insalata|🥗|2
chips|patatine fritte|🍟|2
popcorn|popcorn|🍿|2
tea|tè|🍵|2
coffee|caffè|☕|2
hot dog|hot dog|🌭|2
croissant|cornetto|🥐|2
breakfast|colazione||2
lunch|pranzo||2
dinner|cena||2
food|cibo||2
butter|burro|🧈|3
salt|sale|🧂|3
pancakes|frittelle|🥞|3
knife|coltello|🔪|3
spoon|cucchiaio|🥄|3
bowl|ciotola|🥣|3
snack|merenda||3
sugar|zucchero||3
oil|olio||3`},
{id:'famiglia',n:'Famiglia e persone',ico:'👪',w:`family|famiglia|👪|1
mum|mamma||1
dad|papà||1
sister|sorella||1
brother|fratello||1
baby|neonato|👶|1
grandmother|nonna|👵|1
grandfather|nonno|👴|1
man|uomo|👨|1
woman|donna|👩|1
boy|ragazzo|👦|1
girl|ragazza|👧|1
friend|amico, amica||1
name|nome||1
child|bambino, bambina|🧒|2
mother|madre||2
father|padre||2
aunt|zia||2
uncle|zio||2
cousin|cugino, cugina||2
son|figlio||2
daughter|figlia||2
parents|genitori||2
husband|marito||3
wife|moglie||3
children|bambini||3
people|persone||3
surname|cognome||3`},
{id:'corpo',n:'Il corpo',ico:'🧍',w:`eye|occhio|👁️|1
ear|orecchio|👂|1
nose|naso|👃|1
mouth|bocca|👄|1
hand|mano|✋|1
heart|cuore|❤️|1
head|testa||1
hair|capelli||1
face|faccia||1
tooth|dente|🦷|2
tongue|lingua|👅|2
foot|piede|🦶|2
leg|gamba|🦵|2
arm|braccio|💪|2
finger|dito|☝️|2
neck|collo||2
stomach|pancia||2
body|corpo||2
teeth|denti||2
feet|piedi||2
brain|cervello|🧠|3
bone|osso|🦴|3
thumb|pollice|👍|3
beard|barba|🧔|3
blood|sangue|🩸|3
knee|ginocchio||3
shoulder|spalla||3
back|schiena||3
skin|pelle||3`},
{id:'vestiti',n:'Vestiti',ico:'👕',w:`T-shirt|maglietta|👕|1
trousers|pantaloni|👖|1
dress|vestito|👗|1
shoes|scarpe|👞|1
socks|calzini|🧦|1
hat|cappello|👒|1
backpack|zaino|🎒|1
skirt|gonna||1
trainers|scarpe da ginnastica|👟|2
boots|stivali|👢|2
cap|berretto|🧢|2
scarf|sciarpa|🧣|2
gloves|guanti|🧤|2
coat|cappotto|🧥|2
shorts|pantaloncini|🩳|2
swimsuit|costume da bagno|🩱|2
shirt|camicia|👔|2
glasses|occhiali|👓|2
sunglasses|occhiali da sole|🕶️|2
bag|borsa|👜|2
crown|corona|👑|2
umbrella|ombrello|☂️|2
jumper|maglione||2
jacket|giacca||2
pyjamas|pigiama||2
clothes|vestiti||2
sandals|sandali|👡|3
ring|anello|💍|3
top hat|cilindro|🎩|3
purse|borsellino|👛|3
tie|cravatta||3
belt|cintura||3
uniform|divisa||3`},
{id:'casa',n:'La casa',ico:'🏠',w:`house|casa|🏠|1
door|porta|🚪|1
bed|letto|🛏️|1
chair|sedia|🪑|1
key|chiave|🔑|1
window|finestra||1
table|tavolo||1
kitchen|cucina||1
bathroom|bagno||1
garden|giardino||1
sofa|divano|🛋️|2
bath|vasca da bagno|🛁|2
shower|doccia|🚿|2
toilet|gabinetto|🚽|2
clock|orologio da muro|🕰️|2
bedroom|camera da letto||2
living room|soggiorno||2
room|stanza||2
fridge|frigorifero||2
stairs|scale||2
mirror|specchio||2
broom|scopa|🧹|3
basket|cesto|🧺|3
soap|sapone|🧼|3
roof|tetto||3
wall|muro||3
floor|pavimento||3
flat|appartamento||3
towel|asciugamano||3
wardrobe|armadio||3
oven|forno||3`},
{id:'scuola',n:'La scuola',ico:'🏫',w:`school|scuola|🏫|1
book|libro|📕|1
pen|penna|🖊️|1
pencil|matita|✏️|1
ruler|righello|📏|1
scissors|forbici|✂️|1
notebook|quaderno|📓|1
teacher|maestro, maestra|👩‍🏫|1
rubber|gomma||1
English|inglese||1
Italian|italiano||1
crayon|pastello|🖍️|2
student|studente|👨‍🎓|2
map|cartina|🗺️|2
art|arte|🎨|2
music|musica|🎵|2
bell|campanella|🔔|2
glue|colla||2
pencil case|astuccio||2
classroom|aula||2
desk|banco||2
board|lavagna||2
homework|compiti||2
lesson|lezione||2
maths|matematica||2
science|scienze||2
history|storia||2
geography|geografia||2
playtime|ricreazione||2
schoolbag|cartella||2
paper|carta|📄|3
abacus|abaco|🧮|3
PE|educazione fisica||3
exam|esame||3
dictionary|dizionario||3
calculator|calcolatrice||3
question|domanda||3
answer|risposta||3`},
{id:'sport',n:'Sport e giochi',ico:'⚽',w:`football|calcio|⚽|1
basketball|pallacanestro|🏀|1
tennis|tennis|🎾|1
volleyball|pallavolo|🏐|1
swimming|nuoto|🏊|1
toy|giocattolo|🧸|1
video game|videogioco|🎮|1
game|gioco||1
ball|palla||1
doll|bambola||1
running|corsa|🏃|2
cycling|ciclismo|🚴|2
skiing|sci|⛷️|2
ice skating|pattinaggio|⛸️|2
dancing|danza|💃|2
gymnastics|ginnastica|🤸|2
baseball|baseball|⚾|2
rugby|rugby|🏉|2
golf|golf|⛳|2
table tennis|ping pong|🏓|2
karate|karate|🥋|2
kite|aquilone|🪁|2
puzzle|puzzle|🧩|2
dice|dadi|🎲|2
skateboard|skateboard|🛹|2
trophy|coppa|🏆|2
medal|medaglia|🏅|2
team|squadra||2
match|partita||2
player|giocatore||2
playground|parco giochi||2
horse riding|equitazione|🏇|3
boxing|pugilato|🥊|3
surfing|surf|🏄|3
climbing|arrampicata|🧗|3
fishing|pesca sportiva|🎣|3
chess|scacchi|♟️|3
cards|carte da gioco|🃏|3
yo-yo|yo-yo|🪀|3`},
{id:'meteo',n:'Tempo e stagioni',ico:'⛅',w:`sun|sole|☀️|1
rain|pioggia|🌧️|1
snow|neve|❄️|1
cloud|nuvola|☁️|1
rainbow|arcobaleno|🌈|1
hot|caldo|🥵|1
cold|freddo|🥶|1
spring|primavera|🌸|1
summer|estate|🏖️|1
autumn|autunno|🍂|1
winter|inverno|⛄|1
wind|vento|🌬️|2
storm|temporale|⛈️|2
snowman|pupazzo di neve|☃️|2
ice|ghiaccio|🧊|2
weather|tempo (meteo)||2
sunny|soleggiato||2
rainy|piovoso||2
cloudy|nuvoloso||2
windy|ventoso||2
season|stagione||2
sky|cielo||2
fog|nebbia|🌫️|3
lightning|fulmine|⚡|3
temperature|temperatura|🌡️|3
tornado|tornado|🌪️|3
thunder|tuono||3
snowy|nevoso||3
warm|tiepido||3`},
{id:'calendario',n:'Giorni, mesi e ore',ico:'📅',w:`Monday|lunedì||1
Tuesday|martedì||1
Wednesday|mercoledì||1
Thursday|giovedì||1
Friday|venerdì||1
Saturday|sabato||1
Sunday|domenica||1
today|oggi||1
day|giorno||1
night|notte|🌃|1
January|gennaio||2
February|febbraio||2
March|marzo||2
April|aprile||2
May|maggio||2
June|giugno||2
July|luglio||2
August|agosto||2
September|settembre||2
October|ottobre||2
November|novembre||2
December|dicembre||2
tomorrow|domani||2
yesterday|ieri||2
week|settimana||2
month|mese||2
year|anno||2
weekend|fine settimana||2
morning|mattina|🌅|2
afternoon|pomeriggio||2
evening|sera|🌆|2
calendar|calendario|📅|2
now|adesso||2
hour|ora||3
minute|minuto||3
date|data||3
always|sempre||3
never|mai||3
sometimes|a volte||3
often|spesso||3
early|presto||3
late|tardi||3`},
{id:'lavori',n:'Lavori',ico:'👩‍🚒',w:`doctor|dottore|👨‍⚕️|1
police officer|poliziotto|👮|1
firefighter|pompiere|👨‍🚒|1
chef|cuoco|👨‍🍳|1
astronaut|astronauta|👨‍🚀|1
superhero|supereroe|🦸|1
prince|principe|🤴|1
princess|principessa|👸|1
king|re||1
queen|regina||1
farmer|contadino|👨‍🌾|2
pilot|pilota|👨‍✈️|2
scientist|scienziato|👨‍🔬|2
artist|artista|👨‍🎨|2
singer|cantante|👨‍🎤|2
mechanic|meccanico|👨‍🔧|2
builder|muratore|👷|2
nurse|infermiere, infermiera||2
vet|veterinario||2
dentist|dentista||2
waiter|cameriere||2
postman|postino||2
footballer|calciatore||2
actor|attore||2
job|lavoro||2
judge|giudice|👨‍⚖️|3
detective|investigatore|🕵️|3
office worker|impiegato|👨‍💼|3
shop assistant|commesso||3
hairdresser|parrucchiere||3
writer|scrittore||3
engineer|ingegnere||3
lawyer|avvocato||3
baker|fornaio||3
driver|autista||3
soldier|soldato||3`},
{id:'citta',n:'La città',ico:'🏙️',w:`city|città|🏙️|1
shop|negozio|🏪|1
hospital|ospedale|🏥|1
castle|castello|🏰|1
street|strada||1
park|parco||1
zoo|zoo||1
supermarket|supermercato|🛒|2
bank|banca|🏦|2
church|chiesa|⛪|2
restaurant|ristorante|🍽️|2
hotel|albergo|🏨|2
museum|museo|🏛️|2
station|stazione|🚉|2
cinema|cinema|🎦|2
bridge|ponte|🌉|2
stadium|stadio|🏟️|2
traffic lights|semaforo|🚦|2
library|biblioteca||2
airport|aeroporto||2
square|piazza||2
swimming pool|piscina||2
post office|ufficio postale|🏤|3
factory|fabbrica|🏭|3
fountain|fontana|⛲|3
building|edificio||3
skyscraper|grattacielo||3
village|paese||3
chemist's|farmacia||3
bakery|panetteria||3
town|cittadina||3`},
{id:'trasporti',n:'Trasporti e viaggi',ico:'🚗',w:`car|macchina|🚗|1
bus|autobus|🚌|1
train|treno|🚆|1
plane|aereo|✈️|1
boat|barca|⛵|1
bike|bicicletta|🚲|1
taxi|taxi|🚕|1
rocket|razzo|🚀|1
ship|nave|🚢|2
motorbike|moto|🏍️|2
lorry|camion|🚚|2
helicopter|elicottero|🚁|2
tram|tram|🚊|2
scooter|monopattino|🛴|2
ambulance|ambulanza|🚑|2
police car|auto della polizia|🚓|2
tractor|trattore|🚜|2
ticket|biglietto|🎫|2
suitcase|valigia|🧳|2
tent|tenda|⛺|2
holiday|vacanza||2
underground|metropolitana|🚇|3
fire engine|camion dei pompieri|🚒|3
van|furgone|🚐|3
canoe|canoa|🛶|3
parachute|paracadute|🪂|3
flying saucer|disco volante|🛸|3
compass|bussola|🧭|3
journey|viaggio||3
passport|passaporto||3
wheel|ruota||3`},
{id:'natura',n:'Natura',ico:'🌳',w:`tree|albero|🌳|1
flower|fiore|🌷|1
mountain|montagna|⛰️|1
sea|mare|🌊|1
star|stella|⭐|1
moon|luna|🌙|1
fire|fuoco|🔥|1
river|fiume||1
beach|spiaggia||1
leaf|foglia|🍃|2
plant|pianta|🌱|2
volcano|vulcano|🌋|2
island|isola|🏝️|2
desert|deserto|🏜️|2
forest|foresta|🌲|2
earth|Terra|🌍|2
cactus|cactus|🌵|2
sunflower|girasole|🌻|2
rose|rosa (fiore)|🌹|2
palm tree|palma|🌴|2
lake|lago||2
grass|erba||2
nature|natura||2
world|mondo||2
planet|pianeta|🪐|3
comet|cometa|☄️|3
rock|roccia||3
sand|sabbia||3
field|campo||3
hill|collina||3
wood|bosco||3
cave|grotta||3
waterfall|cascata||3
wave|onda||3
seed|seme||3`},
{id:'emozioni',n:'Emozioni e carattere',ico:'😊',w:`happy|felice|😀|1
sad|triste|😢|1
angry|arrabbiato|😠|1
tired|stanco|😴|1
hungry|affamato||1
scared|spaventato|😨|2
surprised|sorpreso|😮|2
bored|annoiato|😑|2
ill|malato|🤒|2
funny|divertente|😂|2
thirsty|assetato||2
worried|preoccupato|😟|3
excited|emozionato|🤩|3
crazy|pazzo|🤪|3
nervous|nervoso||3
calm|calmo||3
proud|orgoglioso||3
shy|timido||3
kind|gentile||3
friendly|simpatico||3
polite|educato||3`},
{id:'aggettivi',n:'Aggettivi',ico:'📏',w:`big|grande||1
small|piccolo||1
tall|alto||1
short|basso, corto||1
old|vecchio||1
new|nuovo||1
beautiful|bello||1
good|buono||1
nice|carino||1
long|lungo||2
fat|grasso||2
thin|magro||2
young|giovane||2
ugly|brutto||2
fast|veloce||2
slow|lento||2
clean|pulito||2
dirty|sporco||2
easy|facile||2
difficult|difficile||2
bad|cattivo||2
strong|forte||2
great|fantastico||2
sweet|dolce||2
weak|debole||3
heavy|pesante||3
light|leggero||3
rich|ricco||3
poor|povero||3
full|pieno||3
empty|vuoto||3
quiet|silenzioso||3
noisy|rumoroso||3
cheap|economico||3
expensive|caro||3
dangerous|pericoloso||3
safe|sicuro||3
right|giusto||3
wrong|sbagliato||3
wet|bagnato||3
dry|asciutto||3
hard|duro||3
soft|morbido||3`},
{id:'verbi',n:'Verbi',ico:'🏃',w:`be|essere||1
have|avere||1
go|andare||1
eat|mangiare||1
drink|bere||1
sleep|dormire||1
play|giocare||1
read|leggere||1
write|scrivere||1
swim|nuotare||1
run|correre||1
jump|saltare||1
sing|cantare||1
dance|ballare||1
draw|disegnare||1
like|piacere||1
love|amare||1
walk|camminare||1
fly|volare||1
open|aprire||1
close|chiudere||1
listen|ascoltare||1
look|guardare||1
come|venire||2
cook|cucinare||2
speak|parlare||2
watch TV|guardare la TV||2
see|vedere||2
want|volere||2
know|sapere||2
think|pensare||2
buy|comprare||2
help|aiutare||2
give|dare||2
take|prendere||2
make|costruire, preparare||2
do|fare||2
wash|lavare||2
wake up|svegliarsi||2
get up|alzarsi||2
go to bed|andare a letto||2
study|studiare||2
learn|imparare||2
ride|andare (in bici, a cavallo)||2
climb|arrampicarsi||2
smile|sorridere||2
laugh|ridere||2
cry|piangere||2
live|vivere, abitare||2
work|lavorare||2
stop|fermarsi||2
start|cominciare||2
finish|finire||2
win|vincere||2
lose|perdere||2
throw|lanciare||2
kick|calciare||2
sit down|sedersi||2
stand up|alzarsi in piedi||2
sell|vendere||3
find|trovare||3
forget|dimenticare||3
remember|ricordare||3
understand|capire||3
travel|viaggiare||3
visit|visitare||3
wait|aspettare||3
carry|portare||3
send|inviare||3
pay|pagare||3
meet|incontrare||3
choose|scegliere||3
explain|spiegare||3
build|costruire (un edificio)||3
break|rompere||3
believe|credere||3
feel|sentirsi||3
hear|sentire||3
try|provare||3
use|usare||3
tell|raccontare||3
ask|chiedere||3
grow|crescere||3
hide|nascondere||3
fall|cadere||3
leave|partire||3
arrive|arrivare||3
hope|sperare||3
change|cambiare||3
call|chiamare||3
push|spingere||3
pull|tirare||3`},
{id:'feste',n:'Feste, fantasia e musica',ico:'🎉',w:`party|festa|🎉|1
birthday|compleanno|🎂|1
present|regalo|🎁|1
balloon|palloncino|🎈|1
Christmas|Natale|🎄|1
Halloween|Halloween|🎃|1
ghost|fantasma|👻|1
dragon|drago|🐉|1
unicorn|unicorno|🦄|1
guitar|chitarra|🎸|1
piano|pianoforte|🎹|1
drum|tamburo|🥁|1
Easter|Pasqua||2
candle|candela|🕯️|2
fireworks|fuochi d'artificio|🎆|2
witch|strega|🧙‍♀️|2
monster|mostro|👾|2
alien|alieno|👽|2
fairy|fata|🧚|2
pirate|pirata|🏴‍☠️|2
treasure|tesoro|💎|2
mask|maschera|🎭|2
clown|pagliaccio|🤡|2
violin|violino|🎻|2
trumpet|tromba|🎺|2
microphone|microfono|🎤|2
headphones|cuffie|🎧|2
song|canzone|🎶|2
vampire|vampiro|🧛|3
mermaid|sirena|🧜‍♀️|3
saxophone|sassofono|🎷|3
banjo|banjo|🪕|3
magic|magia||3
concert|concerto||3
band|gruppo musicale||3
greeting card|biglietto d'auguri||3`},
{id:'tecnologia',n:'Tecnologia',ico:'💻',w:`computer|computer|💻|1
phone|telefono|📱|1
TV|televisione|📺|1
robot|robot|🤖|1
tablet|tablet||1
photo|foto||1
camera|macchina fotografica|📷|2
battery|batteria (pila)|🔋|2
internet|internet|🌐|2
email|email|📧|2
picture|quadro|🖼️|2
radio|radio|📻|2
watch|orologio da polso|⌚|2
alarm clock|sveglia|⏰|2
keyboard|tastiera|⌨️|3
printer|stampante|🖨️|3
satellite|satellite|🛰️|3
torch|torcia|🔦|3
magnet|calamita|🧲|3
light bulb|lampadina|💡|3
telescope|telescopio|🔭|3
microscope|microscopio|🔬|3
screen|schermo||3
website|sito web||3`}
]};
