// Steps written for this site, for sessions in the course plan that have no lecture PDF.
// Then the final step order, the course plan and the exam practice.
Object.assign(RAW, {
'p-abc': ['El alfabeto', 'The alphabet, by letter name', `
a | A
be | B
ce | C
de | D
e | E
efe | F
ge | G
hache | H
i | I
jota | J
ka | K
ele | L
eme | M
ene | N
eñe | Ñ
o | O
pe | P
cu | Q
erre | R
ese | S
te | T
u | U
uve | V
uve doble | W
equis | X
ye / i griega | Y
zeta | Z`],
'p-clase': ['Frases para la clase', 'First phrases for class', `
¿Cómo se dice... en español? | How do you say... in Spanish?
¿Qué significa...? | What does... mean?
¿Cómo se escribe? | How do you spell it?
No entiendo. | I don't understand.
No sé. | I don't know.
Más despacio, por favor. | More slowly, please.
¿Puede repetir, por favor? | Can you repeat, please?
Tengo una pregunta. | I have a question. | 🙋
Perdón. | Sorry. Excuse me.
¿Habla inglés? | Do you speak English?`],
'p-art': ['Los artículos', 'Articles', `
el | the (one, masculine)
la | the (one, feminine)
los | the (several, masculine)
las | the (several, feminine)
un | a (masculine)
una | a (feminine)
unos | some (masculine)
unas | some (feminine)`],
'p-super': ['En el supermercado', 'In the supermarket', `
¿Cuánto cuesta? | How much does it cost? | 🏷️
¿Dónde está la leche? | Where is the milk? | 🥛
¿Tiene pan? | Do you have bread? | 🍞
un kilo de tomates | a kilo of tomatoes | 🍅
una botella de agua | a bottle of water | 💧
una docena de huevos | a dozen eggs | 🥚
la bolsa | bag | 🛍️
el carrito | shopping cart | 🛒
la caja | checkout, till
el recibo | receipt | 🧾
Es muy caro. | It's very expensive.
¿Algo más? No, eso es todo. | Anything else? No, that's all.`],
'p-cuerpo': ['El cuerpo', 'Parts of the body', `
la cabeza | head
la cara | face | 🙂
el pelo | hair
los ojos | eyes | 👀
la nariz | nose | 👃
la boca | mouth | 👄
la oreja | ear | 👂
los dientes | teeth | 🦷
el cuello | neck
el hombro | shoulder
el brazo | arm | 💪
la mano | hand | ✋
el dedo | finger | ☝️
la espalda | back
el estómago | stomach
la pierna | leg | 🦵
la rodilla | knee
el pie | foot | 🦶`],
'p-emoc': ['Las emociones', 'Emotions and states', `
feliz | happy | 😀
contento/a | pleased | 😊
triste | sad | 😢
cansado/a | tired | 🥱
enojado/a | angry | 😠
nervioso/a | nervous | 😬
tranquilo/a | calm | 😌
preocupado/a | worried | 😟
sorprendido/a | surprised | 😲
emocionado/a | excited | 🤩
aburrido/a | bored | 😑
enfermo/a | sick | 🤒`],
'p-desc': ['Describir a alguien', 'Describing someone', `
el pelo largo | long hair
el pelo corto | short hair
los ojos verdes | green eyes
los ojos marrones | brown eyes
la barba | beard | 🧔
las gafas | glasses | 👓
simpático/a | friendly, nice
amable | kind
serio/a | serious
divertido/a | fun
joven | young
llevar | to wear`],
'p-preg': ['Palabras interrogativas', 'Question words', `
¿qué? | what?
¿quién? | who?
¿dónde? | where?
¿adónde? | where to?
¿cuándo? | when?
¿cómo? | how?
¿cuánto? | how much?
¿cuántos? | how many?
¿cuál? | which?
¿por qué? | why?
porque | because`],
'p-dir': ['Las direcciones', 'Directions', `
todo recto | straight ahead | ⬆️
a la derecha | to the right | ➡️
a la izquierda | to the left | ⬅️
girar | to turn
seguir | to continue
cruzar | to cross
tomar | to take
la calle | street
la esquina | corner
el semáforo | traffic light | 🚦
la primera calle | the first street
la segunda calle | the second street
al final de la calle | at the end of the street
cerca | near
lejos | far
a pie | on foot | 🚶
el mapa | map | 🗺️`],
'p-gusta': ['Gustar', 'Saying what people like', `
me gusta | I like (one thing)
me gustan | I like (several things)
te gusta | you like (one thing)
le gusta | he/she likes (one thing)
nos gusta | we like (one thing)
os gusta | you all like (one thing)
les gusta | they like (one thing)
no me gusta | I don't like
me gusta mucho | I like it a lot
me encanta | I love it
a mí también | me too
a mí tampoco | me neither`],
'p-act': ['Los pasatiempos', 'Hobbies', `
viajar | to travel | ✈️
leer libros | to read books | 📚
escuchar música | to listen to music | 🎧
ver películas | to watch films | 🎬
cocinar | to cook | 🍳
bailar | to dance | 💃
jugar al fútbol | to play football | ⚽
salir con amigos | to go out with friends
hacer deporte | to do sport | 🏃
tomar fotos | to take photos | 📷`],
'p-stem': ['Verbos que cambian', 'Stem-changing verbs', `
querer | to want
preferir | to prefer
pensar | to think | 💭
empezar | to start
cerrar | to close
entender | to understand
poder | to be able to, can
dormir | to sleep | 😴
volver | to return
almorzar | to have lunch
costar | to cost
jugar | to play | ⚽
pedir | to ask for, to order
servir | to serve
repetir | to repeat`],
});

const byKey = {}; STEPS.forEach(s => { s.key = s.n; byKey[s.key] = s; });
[
{ key: 'abc', t: 'Read and say Spanish', es: 'El alfabeto y las primeras frases', can: 'spell your name and read any Spanish word aloud', need: [], ses: [1],
  learn: [
    { h: 'Five vowels that never change', p: 'Spanish is said the way it is written. Each vowel has one short, clear sound.', t: { head: ['Vowel', 'Sounds like', 'Example', 'English'], es: 2, rows: [['a', 'ah, as in father', 'casa', 'house'], ['e', 'eh, as in bed', 'mesa', 'table'], ['i', 'ee, as in see', 'libro', 'book'], ['o', 'oh, as in more', 'ojo', 'eye'], ['u', 'oo, as in moon', 'uno', 'one']] } },
    { h: 'Letters that surprise beginners', t: { head: ['Letter', 'Sound', 'Example', 'English'], es: 2, rows: [['h', 'always silent', 'hola', 'hello'], ['j', 'a strong h', 'jamón', 'ham'], ['ll', 'like y in yes', 'llave', 'key'], ['ñ', 'ny, as in canyon', 'niño', 'boy'], ['rr', 'a rolled r', 'perro', 'dog'], ['v', 'almost like b', 'vino', 'wine'], ['qu', 'k, the u is silent', 'queso', 'cheese'], ['c before e, i', 's, or th in most of Spain', 'cena', 'dinner'], ['g before e, i', 'a strong h', 'gente', 'people']] } },
    { h: 'Where to put the stress', p: 'Words ending in a vowel, n or s: stress the second-last syllable. All others: stress the last. A written accent beats both rules.', ex: [['zapatos', 'shoes: za-PA-tos'], ['hotel', 'hotel: o-TEL'], ['avión', 'plane: a-VION']] },
    { h: 'Spanish is spoken in many places', p: 'It is an official language in about 20 countries. Accents and some words differ: Spain uses vosotros and zumo, Latin America mostly uses ustedes and jugo. Everyone will understand you.' }],
  words: ['p-abc', 'p-clase'],
  ex: [{ id: 'a', type: 'tr', own: true, qes: true, title: 'Listen to the letters and write the word', items: `
ce, a, ese, a | casa
ge, a, te, o | gato
hache, o, te, e, ele | hotel
eme, e, ese, a | mesa
jota, u, ge, o | jugo
ele, i, be, erre, o | libro
ene, i, eñe, a | niña
cu, u, e, ese, o | queso` }, { id: 'b', type: 'mc', own: true, title: 'How does it sound?', items: `
The h in "hotel" | *silent | like h in hot | like j in jam
The j in "jamón" (ham) | *like a strong h | like j in jam | like y in yes
The ll in "llave" (key) | *like y in yes | like l in love | like k in key
The qu in "queso" (cheese) | *like k in kite | like qu in queen | like ch in chair
The ñ in "España" (Spain) | *like ny in canyon | like n in no | like m in man
The v in "vino" (wine) | *almost like b | like w in wine | like f in fine` }], extra: [] },
{ key: 'art', t: 'Build a sentence with el, la, un, una', es: 'Los artículos', can: 'use the right word for "the" and "a", and put a sentence together', need: [2, 3], ses: [6],
  learn: [
    { h: 'Four ways to say "the", four to say "a"', p: 'The article copies the gender and number of the noun, just as adjectives do.', t: { head: ['', 'The', 'English', 'A, some', 'English'], es: [1, 3], rows: [['One, masculine', 'el libro', 'the book', 'un libro', 'a book'], ['One, feminine', 'la casa', 'the house', 'una casa', 'a house'], ['Several, masculine', 'los libros', 'the books', 'unos libros', 'some books'], ['Several, feminine', 'las casas', 'the houses', 'unas casas', 'some houses']] } },
    { h: 'Guess the gender from the ending', t: { head: ['Ending', 'Usually', 'Example', 'English'], es: 2, rows: [['-o', 'masculine', 'el gato', 'the cat'], ['-a', 'feminine', 'la mesa', 'the table'], ['-ción, -dad', 'feminine', 'la ciudad', 'the city'], ['-ma', 'often masculine', 'el problema', 'the problem']] }, tip: 'Learn the exceptions with their article: el día (the day), la mano (the hand), el mapa (the map).' },
    { h: 'The order of a sentence', p: 'Person, verb, then the rest. For a negative, put no straight before the verb.', ex: [['María tiene un perro.', 'María has a dog.'], ['María no tiene un gato.', 'María does not have a cat.'], ['¿Tiene María un perro?', 'Does María have a dog?']] }],
  words: ['p-art'],
  ex: [{ id: 'a', type: 'gap', own: true, title: 'El, la, los or las?', items: `
___ casa | la | the house
___ libro | el | the book
___ niñas | las | the girls
___ coches | los | the cars
___ profesor | el | the teacher
___ ciudad | la | the city
___ problema | el | the problem
___ mano | la | the hand
___ días | los | the days
___ mesas | las | the tables` }, { id: 'b', type: 'gap', own: true, title: 'Un, una, unos or unas?', items: `
Tengo ___ perro. | un | I have a dog
Hay ___ mesa en la cocina. | una | There is a table in the kitchen
Ella tiene ___ amigos en Madrid. | unos | She has some friends in Madrid
Compro ___ flores. | unas | I buy some flowers
Es ___ ciudad muy bonita. | una | It is a very pretty city
Necesito ___ minutos más. | unos | I need a few more minutes` }, { id: 'c', type: 'tr', own: true, title: 'Put the words in order', items: `
I have a book: libro / tengo / un | [Yo] tengo un libro
The house is big: casa / la / grande / es | La casa es grande
My brother is not a doctor: no / mi / es / hermano / médico | Mi hermano no es médico
María studies Spanish: estudia / María / español | María estudia español
The children are at school: en / los / están / niños / escuela / la | Los niños están en la escuela
Pedro has a black car: coche / un / tiene / negro / Pedro | Pedro tiene un coche negro` }], extra: [] },
{ key: 'body', t: 'Describe how someone looks and feels', es: 'El cuerpo, la ropa y las emociones', can: 'describe a person\'s looks, clothes and mood', need: [4, 6, 9], ses: [18, 19],
  learn: [
    { h: 'Four verbs, four jobs', t: { head: ['To describe', 'Verb', 'Example', 'English'], es: 2, rows: [['Looks and character', 'ser', 'Ella es alta y simpática.', 'She is tall and friendly.'], ['Features', 'tener', 'Él tiene los ojos verdes.', 'He has green eyes.'], ['Clothes', 'llevar', 'Lleva una camisa azul.', 'He is wearing a blue shirt.'], ['Mood today', 'estar', 'Estoy un poco nervioso.', 'I am a bit nervous.']] } },
    { h: 'Spanish says "the" eyes, not "my" eyes', ex: [['Tengo los ojos marrones.', 'I have brown eyes.'], ['Mi abuela tiene el pelo blanco.', 'My grandmother has white hair.']] },
    { h: 'When something hurts', p: 'Use me duele for one thing and me duelen for several.', ex: [['Me duele la cabeza.', 'My head hurts.'], ['Me duelen los pies.', 'My feet hurt.']] }],
  words: ['p-cuerpo', 'p-emoc', 'p-desc', 'ropa'],
  ex: [{ id: 'a', type: 'gap', own: true, title: 'Ser, tener, estar or llevar?', items: `
Ella ___ alta y delgada. | es | She is tall and thin
Mi hermano ___ los ojos marrones. | tiene | My brother has brown eyes
Hoy yo ___ muy cansado. | estoy | Today I am very tired
Carlos ___ una camisa blanca. | lleva | Carlos is wearing a white shirt
Nosotros ___ nerviosos por el examen. | estamos | We are nervous about the exam
Mis abuelos ___ el pelo blanco. | tienen | My grandparents have white hair
Tú ___ muy simpático. | eres | You are very friendly
Las chicas ___ botas negras. | llevan | The girls are wearing black boots` }, { id: 'b', type: 'tr', own: true, title: 'Describe them in Spanish', items: `
I have brown eyes. | [Yo] tengo [los] ojos marrones
She has long hair. | [Ella] tiene el pelo largo
He is sad today. | {[Él] está triste hoy/Hoy [él] está triste}
We are happy. | [{Nosotros/Nosotras}] estamos {felices/contentos/contentas}
My teacher is wearing a red dress. | Mi profesora lleva un vestido rojo
My head hurts. | Me duele la cabeza
They are wearing white shoes. | [{Ellos/Ellas}] llevan zapatos blancos
You are very kind. (tú) | [Tú] eres muy {amable/simpático/simpática}` }],
  write: { id: 'quien', title: 'Guess who', own: true, p: 'Describe a classmate or a celebrity in five sentences without the name. Read it aloud and let someone guess.', bank: ['Es alto/a y...', 'Tiene el pelo...', 'Tiene los ojos...', 'Hoy lleva...', 'Siempre está...'] }, extra: [] },
{ key: 'ask', t: 'Ask questions about a city', es: 'Mi ciudad y las preguntas', can: 'ask who, what, where, when and why, and say where you are going', need: [9, 13], ses: [20],
  learn: [
    { h: 'Question words always carry an accent', p: 'Questions also open with an upside-down mark: ¿ ... ?', ex: [['¿Dónde está el banco?', 'Where is the bank?'], ['¿Qué hay en tu ciudad?', 'What is there in your city?'], ['¿Cuánto cuesta el billete?', 'How much is the ticket?'], ['¿Por qué estudias español?', 'Why do you study Spanish?']] },
    { h: 'Ir: to go', p: 'Ir is irregular, so learn it as it is. A means "to", and a + el becomes al.', t: { head: ['Person', 'Spanish', 'English'], es: 1, rows: [['I', 'Yo voy', 'I go'], ['You', 'Tú vas', 'You go'], ['He, she, you (formal)', 'Él va, ella va, usted va', 'He goes, she goes, you go'], ['We', 'Nosotros vamos', 'We go'], ['You all', 'Vosotros vais', 'You all go'], ['They, you all (formal)', 'Ellos van, ustedes van', 'They go, you all go']] } },
    { h: 'Going places', ex: [['Voy al museo.', 'I am going to the museum.'], ['Vamos a la estación.', 'We are going to the station.'], ['Mi ciudad es grande y tiene muchos parques.', 'My city is big and has many parks.']] }],
  words: ['p-preg', 'lugares'],
  ex: [{ id: 'a', type: 'gap', own: true, title: 'Choose the question word', items: `
¿___ te llamas? | cómo | What is your name?
¿De ___ eres? | dónde | Where are you from?
¿___ años tienes? | cuántos | How old are you?
¿___ es tu color favorito? | cuál | What is your favourite colour?
¿___ es tu cumpleaños? | cuándo | When is your birthday?
¿___ es él? Es mi hermano. | quién | Who is he? He is my brother
¿___ comes los domingos? | qué | What do you eat on Sundays?
¿___ cuesta el billete? | cuánto | How much is the ticket?
¿___ estudias español? Porque viajo mucho. | por qué | Why do you study Spanish? Because I travel a lot` }, { id: 'b', type: 'tr', own: true, title: 'Around the city', items: `
I am going to the library. | [Yo] voy a la biblioteca
We are going to the airport. | [{Nosotros/Nosotras}] vamos al aeropuerto
Where is the bank? | Dónde está el banco
Is there a pharmacy near here? | Hay una farmacia cerca [de aquí]
She goes to the market on Sundays. | {[Ella] va al mercado los domingos/Los domingos [ella] va al mercado}
They go to the cinema on Fridays. | {[{Ellos/Ellas}] van al cine los viernes/Los viernes [{ellos/ellas}] van al cine}
In my city there are many restaurants. | En mi ciudad hay muchos restaurantes` }],
  write: { id: 'ciudad', title: 'Write a short guide to your city', own: true, p: 'Say what there is, where it is and what it is like.', bank: ['Mi ciudad es...', 'Hay muchos...', 'El museo está...', 'Los domingos voy a...'] }, extra: [] },
{ key: 'dir', t: 'Understand and give directions', es: 'Las direcciones', can: 'ask the way, follow the answer and help someone else', need: ['ask', 9], ses: [21],
  learn: [
    { h: 'Ask the way', ex: [['Disculpe, ¿dónde está la estación?', 'Excuse me, where is the station?'], ['¿Cómo llego al museo?', 'How do I get to the museum?'], ['¿Está lejos de aquí?', 'Is it far from here?']] },
    { h: 'Give the way', p: 'Use the first form with friends and the second with strangers.', t: { head: ['English', 'To a friend', 'To a stranger'], es: [1, 2], rows: [['Go straight ahead', 'Sigue todo recto', 'Siga todo recto'], ['Turn right', 'Gira a la derecha', 'Gire a la derecha'], ['Turn left', 'Gira a la izquierda', 'Gire a la izquierda'], ['Cross the street', 'Cruza la calle', 'Cruce la calle'], ['Take the second street', 'Toma la segunda calle', 'Tome la segunda calle']] } },
    { h: 'Say where it is', p: 'You already have the prepositions for this.', ex: [['Está al final de la calle.', 'It is at the end of the street.'], ['Está al lado de la farmacia.', 'It is next to the pharmacy.']] }],
  words: ['p-dir'],
  read: [{ id: 'museo', title: 'A tourist looks for the museum', own: true, lines: [['Turista', 'Disculpe, ¿dónde está el museo?', 'Excuse me, where is the museum?'], ['Señora', 'Está cerca. Siga todo recto y gire a la derecha.', 'It is near. Go straight ahead and turn right.'], ['Turista', '¿En la primera calle?', 'At the first street?'], ['Señora', 'No, en la segunda. El museo está al lado de la biblioteca, delante del parque.', 'No, at the second. The museum is next to the library, in front of the park.'], ['Turista', '¿Puedo ir a pie?', 'Can I go on foot?'], ['Señora', 'Sí, son diez minutos. También hay un autobús. La parada está enfrente del banco.', 'Yes, it is ten minutes. There is also a bus. The stop is opposite the bank.'], ['Turista', '¡Muchas gracias!', 'Thank you very much!'], ['Señora', 'De nada. ¡Buen viaje!', "You're welcome. Have a good trip!"]] }],
  ex: [{ id: 'a', type: 'mc', own: true, title: 'Did you find the museum?', items: `
¿Dónde gira el turista? (Where does the tourist turn?) | *en la segunda calle | en la primera calle | en el semáforo
¿Qué hay al lado del museo? (What is next to the museum?) | *la biblioteca | el banco | la estación
¿Dónde está el parque? (Where is the park?) | *enfrente del museo | detrás del banco | lejos del museo
¿Cuántos minutos son a pie? (How many minutes on foot?) | *diez | dos | veinte` }, { id: 'b', type: 'tr', own: true, title: 'Give the directions', items: `
Go straight ahead. | {Sigue/Siga} todo recto
Turn left. | {Gira/Gire} a la izquierda
Turn right at the corner. | {Gira/Gire} a la derecha en la esquina
Cross the street. | {Cruza/Cruce} la calle
Take the second street on the left. | {Toma/Tome} la segunda calle a la izquierda
The station is at the end of the street. | La estación está al final de la calle
The museum is far from here. | El museo está lejos de aquí
The bank is next to the pharmacy. | El banco está al lado de la farmacia` }], extra: ['senales'] },
{ key: 'gus', t: 'Say what you like', es: 'El verbo gustar', can: 'talk about likes, dislikes and hobbies', need: [13], ses: [23],
  learn: [
    { h: 'In Spanish, things please you', p: 'Me gusta el café means "coffee pleases me". So the verb matches the thing, not the person: gusta for one thing or an action, gustan for several.', ex: [['Me gusta el café.', 'I like coffee.'], ['Me gustan los churros.', 'I like churros.'], ['Me gusta bailar y cantar.', 'I like dancing and singing.']] },
    { h: 'Only the small word changes with the person', t: { head: ['Who', 'Spanish', 'English'], es: 1, rows: [['I', 'A mí me gusta', 'I like'], ['You', 'A ti te gusta', 'You like'], ['He, she, you (formal)', 'A él le gusta', 'He likes'], ['We', 'A nosotros nos gusta', 'We like'], ['You all', 'A vosotros os gusta', 'You all like'], ['They, you all (formal)', 'A ellos les gusta', 'They like']] }, tip: 'The part with "a" is optional. Use it to make clear who you mean, or to add emphasis.' },
    { h: 'Agree and disagree', ex: [['No me gusta la cerveza.', "I don't like beer."], ['A mí también.', 'Me too.'], ['A mí tampoco.', 'Me neither.'], ['Me encanta viajar.', 'I love travelling.']] }],
  words: ['p-gusta', 'p-act'],
  read: [{ id: 'churros', title: 'Laura and Diego talk about churros', own: true, lines: [['Laura', '¿Te gustan los churros?', 'Do you like churros?'], ['Diego', 'Sí, me gustan mucho, sobre todo con chocolate.', 'Yes, I like them a lot, especially with chocolate.'], ['Laura', 'A mí también. ¿Te gusta el café?', 'Me too. Do you like coffee?'], ['Diego', 'No, no me gusta. Prefiero el té.', "No, I don't like it. I prefer tea."], ['Laura', 'A mi hermana no le gusta el chocolate.', "My sister doesn't like chocolate."], ['Diego', '¿De verdad? ¡A todos nos gusta el chocolate!', 'Really? We all like chocolate!']] }],
  ex: [{ id: 'a', type: 'gap', own: true, title: 'Gusta or gustan?', items: `
Me ___ el chocolate. | gusta | I like chocolate
Me ___ los trenes. | gustan | I like trains
¿Te ___ bailar? | gusta | Do you like dancing?
Nos ___ las películas. | gustan | We like films
A Ana le ___ el café. | gusta | Ana likes coffee
No les ___ las verduras. | gustan | They don't like vegetables
Me ___ viajar y leer. | gusta | I like travelling and reading
¿Os ___ la clase? | gusta | Do you all like the class?` }, { id: 'b', type: 'gap', own: true, title: 'Me, te, le, nos, os or les?', items: `
A mí ___ gusta nadar. | me | I like swimming
A ti ___ gusta el vino. | te | You like wine
A Juan ___ gustan los gatos. | le | Juan likes cats
A nosotros ___ gusta viajar. | nos | We like travelling
A vosotros ___ gustan las frutas. | os | You all like fruit
A mis padres ___ gusta caminar. | les | My parents like walking` }, { id: 'c', type: 'tr', own: true, title: 'Translate the likes and dislikes', items: `
I like coffee. | [A mí] me gusta el café
I don't like beer. | [A mí] no me gusta la cerveza
I really like travelling. | Me gusta mucho viajar
She likes cats. | [A ella] le gustan los gatos
We like dancing. | [A {nosotros/nosotras}] nos gusta bailar
Do you like Spanish? (tú) | [A ti] te gusta el español
They like churros. | [A {ellos/ellas}] les gustan los churros
Me too. | A mí también` }],
  write: { id: 'encuesta', title: 'Run a likes survey', own: true, p: 'Ask three friends what they like, then write one sentence about each.', bank: ['¿Te gusta...?', '¿Te gustan...?', 'A Priya le gusta...', 'A Rahul no le gustan...', 'A todos nos gusta...'] }, extra: [] },
{ key: 'stem', t: 'Use verbs that change in the middle', es: 'Verbos con cambio de raíz', can: 'say I want, I can, I sleep, I ask for', need: [13, 'gus'], ses: [24],
  learn: [
    { h: 'Same endings, new vowel', p: 'The vowel in the stem changes for every person except nosotros and vosotros.', t: { head: ['Person', 'e to ie: querer (to want)', 'o to ue: poder (can)', 'e to i: pedir (to ask for)'], es: [1, 2, 3], rows: [['Yo', 'quiero', 'puedo', 'pido'], ['Tú', 'quieres', 'puedes', 'pides'], ['Él, ella, usted', 'quiere', 'puede', 'pide'], ['Nosotros', 'queremos', 'podemos', 'pedimos'], ['Vosotros', 'queréis', 'podéis', 'pedís'], ['Ellos, ellas, ustedes', 'quieren', 'pueden', 'piden']] } },
    { h: 'Which verbs do this?', t: { head: ['Change', 'Verbs', 'Example', 'English'], es: 2, rows: [['e to ie', 'querer, preferir, pensar, empezar, cerrar, entender', 'La clase empieza a las nueve.', 'The class starts at nine.'], ['o to ue', 'poder, dormir, volver, almorzar, costar', 'Duermo ocho horas.', 'I sleep eight hours.'], ['e to i', 'pedir, servir, repetir', 'Pedimos la cuenta.', 'We ask for the bill.'], ['u to ue', 'only jugar', 'Juego al fútbol.', 'I play football.']] } },
    { h: 'Querer and poder take a second verb', p: 'The second verb stays in its full form.', ex: [['Quiero comer churros.', 'I want to eat churros.'], ['¿Puedo pagar con tarjeta?', 'Can I pay by card?']] }],
  words: ['p-stem'],
  ex: [{ id: 'a', type: 'gap', own: true, title: 'Conjugate the changing verb', items: `
Yo ___ agua, por favor. (querer) | quiero | I want water, please
Tú ___ muy bien. (dormir) | duermes | You sleep very well
Nosotros ___ ir al cine. (poder) | podemos | We can go to the cinema
Ella ___ la cuenta. (pedir) | pide | She asks for the bill
Ellos ___ a las dos. (almorzar) | almuerzan | They have lunch at two
La clase ___ a las nueve. (empezar) | empieza | The class starts at nine
¿Cuánto ___ los churros? (costar) | cuestan | How much are the churros?
Vosotros ___ viajar en tren. (preferir) | preferís | You all prefer to travel by train
Yo no ___. (entender) | entiendo | I don't understand
El camarero ___ la comida. (servir) | sirve | The waiter serves the food
Mis amigos ___ mañana. (volver) | vuelven | My friends come back tomorrow
Usted ___ la puerta. (cerrar) | cierra | You close the door` }, { id: 'b', type: 'tr', own: true, title: 'Translate with a changing verb', items: `
I want to eat churros. | [Yo] quiero comer churros
Can you repeat it? (tú) | {[Tú] puedes repetirlo/Lo puedes repetir}
We prefer tea. | [{Nosotros/Nosotras}] preferimos [el] té
She sleeps eight hours. | [Ella] duerme ocho horas
They ask for the bill. | [{Ellos/Ellas}] piden la cuenta
How much does it cost? | Cuánto cuesta` }], extra: [] },
].forEach(s => { byKey[s.key] = s; });

// Small changes to the PDF steps so the new order holds together
Object.assign(byKey[1], { need: ['abc'], ses: [2, 7] }); Object.assign(byKey[2], { ses: [2, 4] }); Object.assign(byKey[3], { ses: [3, 4] }); Object.assign(byKey[5], { need: [2, 3], ses: [3, 5] });
Object.assign(byKey[4], { need: [2, 'art'], ses: [7] }); Object.assign(byKey[6], { ses: [9, 10] }); Object.assign(byKey[7], { ses: [8, 11] }); Object.assign(byKey[8], { ses: [13] }); Object.assign(byKey[9], { ses: [13, 15], extra: [] });
Object.assign(byKey[10], { ses: [15] }); Object.assign(byKey[11], { ses: [14] }); Object.assign(byKey[12], { ses: [17], extra: [] }); Object.assign(byKey[13], { ses: [18] }); Object.assign(byKey[15], { ses: [22] }); Object.assign(byKey[17], { need: [13], ses: [16] });
Object.assign(byKey[18], { need: [12, 17], ses: [17], can: 'handle a whole restaurant visit, and shop in a supermarket' }); byKey[18].words.push('p-super');
byKey[18].learn.push({ h: 'In the supermarket', p: 'The same polite phrases work in a shop. "A las nueve" in a booking means "at nine". Telling the time has its own step later.', ex: [['¿Cuánto cuesta un kilo de tomates?', 'How much is a kilo of tomatoes?'], ['Quiero una docena de huevos, por favor.', "I'd like a dozen eggs, please."]] });
const ORDER = ['abc', 1, 2, 3, 5, 'art', 4, 6, 7, 8, 9, 10, 11, 12, 13, 14, 17, 18, 'body', 'ask', 'dir', 15, 16, 'gus', 'stem'];
STEPS.splice(0, STEPS.length, ...ORDER.map(k => byKey[k])); STEPS.forEach((s, i) => s.n = i + 1); STEPS.forEach(s => s.need = s.need.map(k => byKey[k].n).sort((a, b) => a - b));
STAGES.splice(0, STAGES.length, ...[
  ['Introduce yourself', 'Introduce yourself', '#ffb81c', 7], ['Your family and what you have', 'Family', '#3fc1c9', 2], ['Your home and where things are', 'Your home', '#ff8a3c', 4], ['What you do', 'What you do', '#b9e06a', 3],
  ['Food and shopping', 'Food', '#ff9ac2', 2], ['People and the city', 'People and city', '#8fd3f4', 3], ['Time, likes and wants', 'Time, likes and wants', '#cdbbff', 4]].map(([name, short, color, len], i, a) => { const from = a.slice(0, i).reduce((t, x) => t + x[3], 0); return { name, short, color, steps: Array.from({ length: len }, (_, k) => from + k + 1) }; }));

/* ---------- course plan: 27 sessions ---------- */
const PLAN = [['Introduction, the alphabet and first phrases', ['abc']], ['Greetings and subject pronouns', [1, 2]], ['Countries, nationalities and professions', [3, 5]], ['Introduce yourself with ser', [2, 3]], ['Ser with more vocabulary', [5]], ['Parts of a sentence, and articles', ['art']], ['Adjectives, gender and number, numbers 1 to 100', [4, 1]], ['My family', [7]], ['Tener: to have', [6]], ['Tener for age and idioms', [6]], ['Describe your family members', [7]], ['Listening comprehension', [], 'exam'], ['My house, hay and place prepositions', [8, 9]], ['Describe a picture', [11]], ['Estar, and ser or estar', [9, 10]], ['Food', [17]], ['Restaurant and supermarket phrases, and -AR verbs', [18, 12]], ['Describing others, the body, and -ER and -IR verbs', ['body', 13]], ['Clothing and emotions', ['body']], ['My city and question words', ['ask']], ['Understand and give directions', ['dir']], ['Reading comprehension and telling the time', [15], 'exam'], ['Likes and dislikes with gustar', ['gus']], ['Stem-changing verbs', ['stem']], ['Evaluation 1: reading, and grammar revision', [], 'exam'], ['Evaluation 2: writing and listening, and vocabulary revision', [], 'exam'], ['Evaluation 3: speaking', [], 'exam']];
const EVAL = [['Reading', 30], ['Listening', 20], ['Speaking', 20], ['Writing', 20], ['Class participation', 10]];
const EXAM = { n: 'exam', key: 'exam', words: [], ex: [
{ id: 'read', type: 'mc', own: true, title: 'Reading: questions on the course texts', items: `
¿De dónde es Franz? (Where is Franz from?) | *Es francés. | Es alemán. | Es italiano.
¿Dónde vive Ana? (Where does Ana live?) | *en Miami | en Madrid | en Nueva York
¿En qué trabaja el esposo de Ana? (What is Ana's husband's job?) | *Es mecánico. | Es profesor. | Es abogado.
¿Cuántos años tiene Sangeeta? (How old is Sangeeta?) | *once | nueve | quince
¿Quiénes viven también con Sangeeta? (Who else lives with Sangeeta?) | *sus abuelos | sus primos | sus tíos
¿Dónde está el jardín de la casa? (Where is the garden of the house?) | *detrás del comedor | al lado de la cocina | dentro del salón
¿Dónde trabaja Amanda? (Where does Amanda work?) | *en una tienda | en una escuela | en un hospital
¿Por qué no viaja Pedro en tren? (Why doesn't Pedro travel by train?) | *Los trenes son lentos. | Los trenes son caros. | No hay trenes.
¿Qué bebe siempre Isabel con la comida? (What does Isabel always drink with her meal?) | *vino | agua | té verde` },
{ id: 'hear', type: 'tr', own: true, dict: true, title: 'Listening: write what you hear', items: `
My name is Ana and I am from Spain. | Me llamo Ana y soy de España
I am twenty-five years old. | Tengo veinticinco años
My sister is a teacher. | Mi hermana es profesora
There are two beds in the bedroom. | Hay dos camas en la habitación
It is half past three in the afternoon. | Son las tres y media de la tarde
A table for two, please. | Una mesa para dos, por favor
The museum is next to the park. | El museo está al lado del parque
I like churros with chocolate. | Me gustan los churros con chocolate` }] };
const SPEAK = [['Preséntate.', 'Introduce yourself: name, age, where you are from, what you do.', 'Hola, me llamo Ana. Tengo veinticinco años. Soy de India y soy ingeniera.', 'Hi, my name is Ana. I am 25. I am from India and I am an engineer.'], ['Describe a tu familia.', 'Describe your family.', 'Mi familia es grande. Tengo dos hermanos. Mi madre es profesora y es muy amable.', 'My family is big. I have two brothers. My mother is a teacher and she is very kind.'], ['¿Cómo es tu casa?', 'What is your home like?', 'Mi casa es pequeña pero bonita. Hay dos habitaciones. La cocina está al lado del salón.', 'My home is small but pretty. There are two bedrooms. The kitchen is next to the living room.'], ['Pide comida en un restaurante.', 'Order food in a restaurant.', 'Buenas noches. Para mí, la sopa y un agua sin gas, por favor. ¿Puedo pagar con tarjeta?', 'Good evening. For me, the soup and a still water, please. Can I pay by card?'], ['¿Cómo llego a la estación?', 'Tell someone how to get to the station.', 'Siga todo recto y gire a la izquierda. La estación está al final de la calle.', 'Go straight ahead and turn left. The station is at the end of the street.'], ['¿Qué te gusta hacer los fines de semana?', 'What do you like doing at weekends?', 'Me gusta salir con amigos y ver películas. Los domingos como con mi familia.', 'I like going out with friends and watching films. On Sundays I eat with my family.']];
UNITS.forEach((u, i) => u.en = ['Hello, Spanish', 'At the airport and in the city', 'In the restaurant and the supermarket', 'Booking a hotel or an Airbnb', 'My family and I', 'Shopping and money', 'Weather and health'][i]);
