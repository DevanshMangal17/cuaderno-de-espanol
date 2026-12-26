// Beginner roadmap, built from the ten lecture PDFs. Word lists join RAW, so every study mode works on them.
// Answer keys: {a/b} means either is right, [x] means optional. In gap lines, ; separates several blanks.
const DOCS = { ser: 'Ser, adjectives and professions', tener: 'El verbo Tener', fam: 'Family practice', col: 'Los colores', casa: 'Mi casa', casax: 'Mi casa exercises', verb: 'Spanish verbs, present tense', time: 'Tell time in Spanish', food: 'Food culture in Spain', order: 'How to order food' };
const STAGES = [
  { name: 'Introduce yourself', color: '#ffb81c', steps: [1, 2, 3, 4, 5] },
  { name: 'Your family and what you have', color: '#3fc1c9', steps: [6, 7] },
  { name: 'Your home and where things are', color: '#ff8a3c', steps: [8, 9, 10, 11] },
  { name: 'What you do', color: '#b9e06a', steps: [12, 13, 14] },
  { name: 'A day out in Spanish', color: '#8fd3f4', steps: [15, 16, 17, 18] },
];
Object.assign(RAW, {
'l-num1': ['Números 0 a 30', 'Numbers 0 to 30', `
cero | 0
uno | 1
dos | 2
tres | 3
cuatro | 4
cinco | 5
seis | 6
siete | 7
ocho | 8
nueve | 9
diez | 10
once | 11
doce | 12
trece | 13
catorce | 14
quince | 15
dieciséis | 16
diecisiete | 17
dieciocho | 18
diecinueve | 19
veinte | 20
veintiuno | 21
veintidós | 22
veintitrés | 23
veinticuatro | 24
veinticinco | 25
veintiséis | 26
veintisiete | 27
veintiocho | 28
veintinueve | 29
treinta | 30`],
'l-num2': ['Números 31 a un millón', 'Numbers 31 to a million', `
treinta y uno | 31
cuarenta | 40
cuarenta y cuatro | 44
cincuenta | 50
sesenta | 60
sesenta y tres | 63
setenta | 70
setenta y siete | 77
ochenta | 80
ochenta y cinco | 85
noventa | 90
noventa y dos | 92
cien | 100
ciento uno | 101
doscientos | 200
trescientos | 300
cuatrocientos | 400
quinientos | 500
seiscientos | 600
setecientos | 700
ochocientos | 800
novecientos | 900
mil | 1000
dos mil | 2000
diez mil | 10000
cien mil | 100000
un millón | 1000000`],
'l-pron': ['Los pronombres', 'Subject pronouns', `
yo | I
tú | you (informal)
él | he
ella | she
usted | you (formal)
nosotros | we
vosotros | you all (informal)
ellos | they (masculine)
ellas | they (feminine)
ustedes | you all (formal)`],
'l-tener': ['Tener', 'To have', `
yo tengo | I have
tú tienes | you have
él/ella tiene | he/she has
usted tiene | you have (formal)
nosotros tenemos | we have
vosotros tenéis | you all have
ellos/ellas tienen | they have
ustedes tienen | you all have (formal)`],
'l-tenerx': ['Expresiones con tener', 'Expressions with tener', `
tener hambre | to be hungry | 🍽️
tener sed | to be thirsty | 🥤
tener frío | to be cold | 🥶
tener calor | to be hot | 🥵
tener miedo | to be afraid | 😨
tener sueño | to be sleepy | 😴
tener razón | to be right | ✅
tener éxito | to be successful | 🏆
tener ganas de | to feel like
tener suerte | to be lucky | 🍀`],
'l-fam2': ['Más familia', 'More family words', `
el marido | the husband
la mujer | the wife
la pareja | the couple
los sobrinos | the nephews
los nietos | the grandchildren
el hermano mayor | the older brother
el yerno | the son-in-law
la nuera | the daughter-in-law
vivir cerca | to live nearby
a menudo | often`],
'l-casa': ['Mi casa', 'Rooms and furniture', `
la habitación | bedroom | 🛏️
el salón | living room | 🛋️
la cocina | kitchen | 🍳
el cuarto de baño | bathroom | 🛁
el comedor | dining room
el jardín | garden | 🌷
la oficina | office
el suelo | floor
el techo | ceiling
la puerta | door | 🚪
la ventana | window | 🪟
las cortinas | curtains
la mesa | table
la silla | chair | 🪑
el sillón | armchair
el escritorio | desk
la lámpara | lamp | 💡
la alfombrilla | rug
la cama | bed | 🛏️
la almohada | pillow
la sábana | sheet
la mesita de noche | bedside table
el armario | wardrobe
el espejo | mirror | 🪞
la pintura | painting | 🖼️
la maceta | plant pot | 🪴
el portátil | laptop | 💻
la televisión | television | 📺`],
'l-estar': ['Estar', 'To be: place and condition', `
yo estoy | I am
tú estás | you are
él está | he is
ella está | she is
usted está | you are (formal)
nosotros estamos | we are
vosotros estáis | you all are
ellos están | they are (masculine)
ellas están | they are (feminine)
ustedes están | you all are (formal)`],
'l-prep': ['¿Dónde está?', 'Place prepositions', `
sobre | on
dentro de | inside
encima de | over, above
debajo de | under
delante de/enfrente de | in front of
detrás de | behind
al lado de | next to
entre | between, among
a la izquierda de | to the left of | ⬅️
a la derecha de | to the right of | ➡️`],
'l-cocina': ['La cocina y el baño', 'Kitchen and bathroom things', `
la nevera | fridge
el horno | oven
el microondas | microwave | | was: la microonda
la vitrocerámica | ceramic hob | | was: un vitro
el fregadero | kitchen sink
los gabinetes | cabinets
el lavabo | washbasin
el inodoro | toilet | 🚽
la bañera | bathtub | 🛁 | was: la banera
la ducha | shower | 🚿
la toalla | towel
el champú | shampoo | 🧴
los libros | books | 📚
el sofá | sofa | 🛋️
la planta | plant | 🪴
las flores | flowers | 💐`],
'l-ar': ['Verbos en -AR', '-AR verbs', `
hablar | to speak | 🗣️
bailar | to dance | 💃
escuchar | to listen | 👂
comprar | to buy | 🛍️
cantar | to sing | 🎤
trabajar | to work | 💼
viajar | to travel | ✈️
nadar | to swim | 🏊
buscar | to search | 🔍
caminar | to walk | 🚶
cenar | to have dinner
desayunar | to have breakfast | 🍳
estudiar | to study | 📚
enseñar | to teach
practicar | to practice`],
'l-ar2': ['Más verbos en -AR', 'More -AR verbs from the exercises', `
lavar | to wash
necesitar | to need
mandar | to send
pasar | to pass, to spend time
pintar | to paint | 🎨
dibujar | to draw | ✏️
admirar | to admire
ganar | to earn, to win | 🏆
celebrar | to celebrate | 🎉
firmar | to sign | ✍️
fumar | to smoke
tomar | to take, to drink
cocinar | to cook | 🍳`],
'l-er': ['Verbos en -ER', '-ER verbs', `
comer | to eat | 🍽️
beber | to drink | 🥤
correr | to run | 🏃
barrer | to sweep | 🧹
comprender | to understand
aprender | to learn | 🎓
leer | to read | 📖
ver | to see, to watch | 👀
responder | to answer`],
'l-ir': ['Verbos en -IR', '-IR verbs', `
vivir | to live | 🏠
escribir | to write | ✍️
abrir | to open
recibir | to receive | 🎁
describir | to describe
imprimir | to print | 🖨️
salir | to go out
subir | to go up
cubrir | to cover
permitir | to allow
interrumpir | to interrupt
aplaudir | to applaud | 👏
asistir | to attend`],
'l-ger': ['Ahora mismo', '-ing forms', `
hablando | speaking
trabajando | working
caminando | walking
nadando | swimming
estudiando | studying
cantando | singing
viajando | travelling
comiendo | eating
bebiendo | drinking
corriendo | running
aprendiendo | learning
escribiendo | writing
viviendo | living`],
'l-dias': ['Hoy, ayer, mañana', 'Days, weeks and parts of the day', `
hoy | today
ayer | yesterday
anteayer | the day before yesterday
mañana | tomorrow
pasado mañana | the day after tomorrow
esta noche | tonight
anoche | last night
el día siguiente | the next day | | was: al próximo día
la próxima semana | next week
la semana pasada | last week
el próximo mes | next month
el mes pasado | last month
el próximo año | next year
el año pasado | last year
los fines de semana | at weekends
la madrugada | early morning | 🌌
la mañana | morning | 🌅
el mediodía | midday | ☀️
la tarde | afternoon | 🌇
la noche | night | 🌙
la medianoche | midnight | 🕛
por la mañana | in the morning
temprano | early
tarde | late
la hora | hour, time | 🕒
media hora | half an hour
el minuto | minute
el segundo | second`],
'l-horas': ['Preguntar la hora', 'Asking the time', `
¿Qué hora es? | What time is it? | 🕒
Disculpe, ¿qué hora es? | Excuse me, what time is it?
¿Me podría decir la hora? | Could you tell me the time? | | was: Me podrias decir la hora?
Es la una | It's one o'clock | 🕐
Son las dos | It's two o'clock | 🕑
Son las cinco | It's five o'clock | 🕔
Son las once | It's eleven o'clock | 🕚
Son las tres y media | It's 3:30 | 🕞
Son las cinco y cuarto | It's 5:15
Son las tres menos cuarto | It's 2:45
Son las once menos veinte | It's 10:40
Es la una menos veinticinco | It's 12:35`],
'l-frec': ['¿Con qué frecuencia?', 'How often', `
siempre | always
casi siempre | almost always
constantemente | constantly
a menudo | often
frecuentemente / con frecuencia | frequently
muchas veces | many times
todos los días | every day
a diario | daily, every day
a veces | sometimes
ocasionalmente | occasionally
de vez en cuando | from time to time
pocas veces | few times, seldom
rara vez | hardly ever
casi nunca | almost never, rarely
apenas | scarcely
nunca / jamás | never
nunca jamás | never ever
semanalmente | weekly
mensualmente | monthly
anualmente | annually
normalmente | normally
generalmente | generally
regularmente | regularly
usualmente | usually`],
'l-comidas': ['Las comidas del día', 'Meals of the day', `
el desayuno | breakfast | 🍳
el almuerzo | lunch, the midday meal | 🥪
la merienda | snack | 🥨
la cena | dinner, the evening meal | 🍝
la bebida | drink | 🥤
los entrantes | appetizers | 🧀
el primer plato | first course | 🥗
el segundo plato | second course | 🍛
el postre | dessert | 🍮
el pan | bread | 🍞
¡Buen provecho! | Enjoy your meal!
¡Salud! | Cheers! | 🥂`],
'l-desayuno': ['El desayuno', 'Breakfast foods', `
el café con leche | coffee with milk | ☕
la leche con chocolate | chocolate milk | 🥛
el té verde | green tea | 🍵
el té negro | black tea | 🫖
el jugo de naranja | orange juice | 🍊
la leche de cúrcuma | turmeric milk
las tostadas | toast | 🍞
las frutas | fruit | 🍓
el yogur | yogurt
los cereales | cereal | 🥣
los huevos revueltos | scrambled eggs | 🍳
los panqueques | pancakes | 🥞
las medialunas | croissants | 🥐
los batidos | smoothies | 🥤
el bocadillo | sandwich | 🥪
las galletas | cookies | 🍪
el tocino y el huevo frito | bacon and fried egg | 🥓
el pastel | cake | 🍰
la mermelada | jam
el pincho de tortilla | slice of potato omelette`],
'l-carta': ['La carta', 'Drinks and street food', `
el agua con gas | sparkling water
el agua sin gas | still water | 💧
la leche | milk | 🥛
el té | tea | 🍵
el café solo | black coffee | ☕
el refresco | soft drink | 🥤
la cerveza | beer | 🍺
el vino | wine | 🍷
el bocadillo de jamón | ham sandwich | 🥪
el bocadillo de queso | cheese sandwich | 🧀
la rosquilla | doughnut | 🍩
el gofre | waffle | 🧇
la hamburguesa | hamburger | 🍔
el helado | ice cream | 🍨
las patatas fritas | french fries | 🍟`],
'l-rest': ['En el restaurante', 'Restaurant words', `
el restaurante | restaurant | 🍽️
la cuenta | the bill | 🧾
la propina | tip | 🪙
los cubiertos | cutlery | 🍴
los antojitos | snacks
los aperitivos / las entradas | starters
el plato principal | main dish
las sopas y ensaladas | soups and salads | 🥗
los postres | desserts | 🍰
el menú de desayuno | breakfast menu
el menú del día | menu of the day
con | with
sin | without
para llevar | to take away | 🥡
solo efectivo | cash only | 💵`],
'l-pedir': ['Lo que dices tú', 'What you say', `
Una mesa para dos, por favor. | A table for two, please.
¿Puedo ver el menú? | Can I see the menu?
¿Qué recomienda? | What do you recommend?
Quiero... | I want...
Me gustaría... | I would like...
¿Tiene...? | Do you have...?
Para mí, la ensalada. | For me, the salad.
Necesitamos unos minutos más. | We need a few more minutes.
Estamos listos. | We are ready.
¿Me puede traer..., por favor? | Could you bring me..., please?
Una copa de vino tinto, por favor. | A glass of red wine, please. | 🍷
Prefiero una limonada. | I prefer a lemonade. | 🍋
Sin hielo, gracias. | Without ice, thank you. | 🧊
¿Puede repetirlo, por favor? | Can you repeat that, please?
¿Puede hablar más despacio, por favor? | Can you speak more slowly, please?
Todo bien, gracias. | Everything is fine, thank you.
¿Puedo ver el menú de postres? | Can I see the dessert menu?
La cuenta, por favor. | The bill, please. | 🧾
¿Puedo pagar con tarjeta? | Can I pay by card? | 💳
Tengo una reservación a nombre de... | I have a reservation under...`],
'l-camarero': ['Lo que dice el camarero', 'What the waiter says', `
¿Está listo para ordenar? | Are you ready to order?
¿Le traigo algo de beber? | Can I bring you something to drink?
¿Quiere ver el menú? | Would you like to see the menu?
Le recomiendo... | I recommend...
¿Algo más? | Anything else?
Aquí tiene su comida. | Here is your food.
¿Todo está bien? | Is everything okay?
Gracias, que disfrute su comida. | Thank you, enjoy your meal.
¿A nombre de quién? | Under what name?
Un momento, por favor. | One moment, please.
¿Desea un café o té? | Would you like a coffee or tea?
Aquí tiene su bebida. | Here is your drink.`],
'l-ingred': ['Preguntar por la comida', 'Asking about ingredients', `
¿Lleva queso? | Does it have cheese? | 🧀
¿Lleva carne? | Does it have meat? | 🥩
¿Lleva nueces? | Does it have nuts? | 🥜
¿Es picante? | Is it spicy? | 🌶️
¿Pica mucho? | Is it very spicy?
¿Cuál pica menos? | Which is less spicy?
¿Lo pueden hacer sin chile? | Can you make it without chilli?
¿Tiene otra opción sin chile? | Do you have another option without chilli?`],
});

const STEPS = [
{ n: 1, t: 'Say hello and count', es: 'Saludar y contar', can: 'greet someone and use numbers up to a million', need: [], src: [['tener', '16'], ['time', '4']],
  learn: [
    { h: 'Numbers follow three patterns', p: 'Learn 0 to 15 by heart. After that you only build them.', t: { head: ['Range', 'How to build it', 'Example'], es: 2, rows: [['16 to 19', 'dieci + number, one word', 'dieciocho'], ['21 to 29', 'veinti + number, one word', 'veinticinco'], ['31 to 99', 'ten + y + number, three words', 'cuarenta y cuatro'], ['100', 'cien alone, ciento before more', 'ciento uno'], ['200 to 900', 'number + cientos', 'trescientos']] } },
    { h: 'Three hundreds break the pattern', ex: [['quinientos', '500'], ['setecientos', '700'], ['novecientos', '900']] },
    { h: 'Uno shortens before a noun', p: 'Before a masculine noun, uno becomes un. You will need this for ages.', ex: [['un libro', 'one book'], ['veintiún años', 'twenty-one years']] }],
  words: ['saludos', 'l-num1', 'l-num2'],
  ex: [{ id: 'a', type: 'tr', title: 'Write the number in words', own: true, items: `
14 | catorce
16 | dieciséis
22 | veintidós
35 | treinta y cinco
48 | cuarenta y ocho
67 | sesenta y siete
79 | setenta y nueve
101 | ciento uno
500 | quinientos
2000 | dos mil` }], extra: ['dias'] },
{ n: 2, t: 'Say who you are with ser', es: 'El verbo ser', can: 'say I am, you are, we are', need: [1], src: [['ser', '2-5']],
  learn: [
    { h: 'Ser means "to be" for things that define you', p: 'Each person has its own form, so Spanish speakers often drop the pronoun: "Soy estudiante" is a full sentence.', t: { head: ['Person', 'Spanish', 'English'], es: 1, rows: [['I', 'Yo soy', 'I am'], ['You (informal)', 'Tú eres', 'You are'], ['He, she', 'Él es, ella es', 'He is, she is'], ['You (formal)', 'Usted es', 'You are'], ['We', 'Nosotros somos', 'We are'], ['You all (informal)', 'Vosotros sois', 'You all are'], ['They', 'Ellos son, ellas son', 'They are'], ['You all (formal)', 'Ustedes son', 'You all are']] } },
    { h: 'Four ways to say "you"', p: 'Tú is for one friend, usted for one person you treat formally. Vosotros is for a group of friends, mostly in Spain. Ustedes is for a formal group. Usted takes the same form as he and she, and ustedes the same form as they.' }],
  words: ['l-pron', 'ser'],
  ex: [{ id: 'a', type: 'gap', title: 'Ejercicio 1: fill in ser', src: ['ser', '4'], items: `
Tú ___ estudiante. | eres
Ellos ___ estudiantes. | son
Yo ___ estudiante. | soy
Nosotros ___ estudiantes. | somos
Usted ___ estudiante. | es
Vosotros ___ estudiantes. | sois
Ella ___ estudiante. | es
Ustedes ___ estudiantes. | son
Él ___ estudiante. | es
Ellas ___ estudiantes. | son` }, { id: 'b', type: 'gap', title: 'Ejercicio 2: ser in real sentences', src: ['ser', '5'], items: `
María ___ muy alta. | es | María is very tall
___ francés. | [él] es | He is French
Mis amigos ___ de Cuba. | son | My friends are from Cuba
Ustedes ___ jóvenes. | son | You all are young
___ sábado. | [hoy] es | It is Saturday
___ muy hermosa. | [ella] es | She is very beautiful
___ viejos. | [ellos] son | They are old
El coche ___ negro. | es | The car is black
Vosotros ___ inteligentes. | sois | You all are intelligent
Mis padres ___ médicos. | son | My parents are doctors` }], extra: [] },
{ n: 3, t: 'Say where you are from', es: '¿De dónde eres?', can: 'give your country and nationality and ask for theirs', need: [2], src: [['ser', '6, 8-10']],
  learn: [
    { h: 'Ser + de + country', p: 'De means "of" or "from".', ex: [['Soy de India.', 'I am from India.'], ['¿De dónde eres?', 'Where are you from?']] },
    { h: 'Ser + nationality', p: 'The nationality matches the person, and it has no capital letter in Spanish.', t: { head: ['One man', 'One woman', 'Group', 'Group of women'], es: [0, 1, 2, 3], rows: [['indio', 'india', 'indios', 'indias'], ['mexicano', 'mexicana', 'mexicanos', 'mexicanas'], ['español', 'española', 'españoles', 'españolas'], ['japonés', 'japonesa', 'japoneses', 'japonesas'], ['alemán', 'alemana', 'alemanes', 'alemanas'], ['francés', 'francesa', 'franceses', 'francesas']] }, tip: 'Words like francés, japonés and alemán lose the accent as soon as they get an ending.' }],
  words: ['paises'],
  read: [{ id: 'franz', title: 'Franz meets Berta', src: ['ser', '6'], lines: [['Franz', '¡Hola! Mi nombre es Franz. ¿Tú eres Berta?', 'Hello! My name is Franz. Are you Berta?'], ['Berta', 'Sí, soy Berta. ¿Eres Franz Dinter?', 'Yes, I am Berta. Are you Franz Dinter?'], ['Franz', 'Sí, soy yo. ¿Tú eres alemana, verdad?', "Yes, that's me. You are German, right?"], ['Berta', 'Sí, soy alemana. ¿Tú también eres alemán, no?', 'Yes, I am German. You are German too, no?'], ['Franz', 'No, yo soy francés. Pero mi nombre es alemán.', 'No, I am French. But my name is German.'], ['Berta', '¿De dónde es tu familia?', 'Where is your family from?'], ['Franz', 'Ellos son de Hamburgo. ¿De dónde es tu familia?', 'They are from Hamburg. Where is your family from?'], ['Berta', 'Todos somos de Frankfurt.', 'We are all from Frankfurt.'], ['Franz', 'Bueno.', 'Good.']] }],
  ex: [{ id: 'a', type: 'gap', title: 'Ejercicio 4: pronoun or verb?', src: ['ser', '8'], items: `
Yo ___ de India. | soy
___ somos de Australia. | {nosotros/nosotras}
Ella ___ de Estados Unidos. | es
___ sois francesas. | vosotras
___ (M) es de Alemania. | él
Ellos ___ italianos. | son
___ son españolas. | {ellas/ustedes}
Tú ___ japonés. | eres` }, { id: 'b', type: 'tr', title: 'Ejercicio 5: translate the country', src: ['ser', '9'], items: `
I am from India. | [Yo] soy de [la] India
He is from the United States of America. | [Él] es de [los] Estados Unidos [de América]
She is from Japan. | [Ella] es de Japón
We are from Russia. | [{Nosotros/Nosotras}] somos de Rusia
They are from Germany. (masculine) | [Ellos] son de Alemania
You are from Spain. (informal) | [Tú] eres de España
You all are from Mexico. (informal) | [{Vosotros/Vosotras}] sois de México
You are from France. (formal) | [Usted] es de Francia
You all are from Argentina. (formal) | [Ustedes] son de [la] Argentina
They are from Italy. (feminine) | [Ellas] son de Italia` }, { id: 'c', type: 'tr', title: 'Ejercicio 6: translate the nationality', src: ['ser', '10'], items: `
He is Indian. | [Él] es indio
I am American. (M) | [Yo] soy {americano/estadounidense}
She is Japanese. | [Ella] es japonesa
We are Russians. | [{Nosotros/Nosotras}] somos {rusos/rusas}
They are Germans. (M) | [Ellos] son alemanes
You are Spanish. (informal, F) | [Tú] eres española
You all are Mexicans. (informal) | [{Vosotros/Vosotras}] sois {mexicanos/mexicanas}
You are French. (formal, M) | [Usted] es francés
You all are Argentinians. (formal) | [Ustedes] son {argentinos/argentinas}
They are Italians. (F) | [Ellas] son italianas` }], extra: ['preguntas', 'dato-personal'] },
{ n: 4, t: 'Describe people and things', es: 'Adjetivos y colores', can: 'say tall girl, new car, my favourite colour is red', need: [2], src: [['ser', '11-12'], ['col', '1']],
  learn: [
    { h: 'Adjectives match the noun and usually follow it', p: 'Nouns in -o are usually masculine and nouns in -a usually feminine, with some exceptions. The adjective copies the gender and the number.', t: { head: ['English', 'Spanish'], es: 1, rows: [['tall boy', 'niño alto'], ['tall girl', 'niña alta'], ['tall boys', 'niños altos'], ['tall girls', 'niñas altas']] } },
    { h: 'Some adjectives only change for plural', ex: [['inteligente, inteligentes', 'intelligent'], ['fácil, fáciles', 'easy'], ['difícil, difíciles', 'difficult']] },
    { h: 'Talk about colours', ex: [['¿Cuál es tu color favorito?', 'Which is your favourite colour?'], ['Mi color favorito es el rojo.', 'My favourite colour is red.'], ['Me gusta el azul.', 'I like blue.'], ['Me gusta mucho el color azul.', 'I really like the colour blue.']] }],
  words: ['adjetivos', 'colores'],
  ex: [{ id: 'a', type: 'tr', title: 'Make the adjective agree', own: true, items: `
short boy (niño) | niño bajo
thin girl (niña) | niña delgada
beautiful house (casa) | casa bonita
new cars (coche) | coches nuevos
old books (libro) | libros viejos
ugly dog (perro) | perro feo
intelligent girls (niña) | niñas inteligentes
easy exercise (ejercicio) | ejercicio fácil
difficult exercises (ejercicio) | ejercicios difíciles
white house (casa) | casa blanca` }], extra: [], fix: ['"Mi color favorito es rojo" and "Me gusta azul" now have "el" before the colour.'] },
{ n: 5, t: 'Say what you do for work', es: 'Las profesiones', can: 'name your job and introduce other people', need: [2, 4], src: [['ser', '7, 13-16'], ['tener', '9']],
  learn: [
    { h: 'No "a" before a job', p: '"A" is un or una in Spanish, as in un coche or una casa. After ser, leave it out when you name a job.', ex: [['Soy estudiante de español.', 'I am a student of Spanish.'], ['Mi amiga es cocinera.', 'My friend is a cook.'], ['Yo quiero hacerme traductora.', 'I want to become a translator.']] },
    { h: 'Most jobs have two forms', p: 'Usually -o for a man and -a for a woman, or an added -a after a consonant: profesor, profesora. Dentista, cantante, policía and contable stay the same.' }],
  words: ['profesiones'],
  read: [{ id: 'carrera', title: 'A reporter interviews the race winner in Kenya', src: ['ser', '7'], lines: [['Reportera', '¡Felicitaciones! ¿Cuál es tu nombre?', 'Congratulations! What is your name?'], ['Ganador', 'Mi nombre es Morani.', 'My name is Morani.'], ['Reportera', '¿Y cuál es tu apodo?', 'And what is your nickname?'], ['Ganador', 'Mi apodo es "tenis de fuego".', 'My nickname is "shoes of fire".'], ['Reportera', '¡Es divertido! Dime, ¿de qué ciudad eres?', 'That is fun! Tell me, which city are you from?'], ['Ganador', 'Soy de Nairobi.', 'I am from Nairobi.'], ['Reportera', '¿Tu primo es quien ganó el segundo lugar?', 'Is your cousin the one who won second place?'], ['Ganador', 'Sí, él es "tenis en llamas".', 'Yes, he is "shoes in flames".'], ['Reportera', 'Ustedes son muy creativos.', 'You are all very creative.']] }],
  ex: [{ id: 'a', type: 'tr', to: 'en', title: 'Translate to English', src: ['ser', '15'], items: `
Isabel es profesora de español. | Isabel is a {Spanish teacher/teacher of Spanish}
Yo soy alumna de la universidad. | I am a {university student/student at the university/student of the university}
Tú eres enfermero. | You are a nurse
Carlos es secretario. | Carlos is a secretary
Mi hermana es peluquera. | My sister is a hairdresser
Mi padre es contable. | My father is an accountant
Mi madre es científica. | My mother is a scientist
Nosotros somos cantantes. | We are singers
Vosotros sois bailarinas. | You [all] are dancers
Usted es actor. | You are an actor
Mi primo es ingeniero. | My cousin is an engineer
Ellas son pintoras. | They are painters
Ustedes son camareros. | You [all] are waiters
Mi amigo y yo somos arquitectos. | My friend and I are architects
Mi prima es actriz. | My cousin is an actress
Ellos son abogados. | They are lawyers` }, { id: 'b', type: 'tr', title: 'Translate to Spanish (the homework page)', src: ['ser', '16'], items: `
My friend is a doctor. | {Mi amigo es médico/Mi amiga es médica}
I am a student of Spanish. | [Yo] soy {estudiante/alumno/alumna} de español
She is an actress. | [Ella] es actriz
We are waiters. | [{Nosotros/Nosotras}] somos {camareros/camareras}
My father is an engineer. | Mi padre es ingeniero
You are a lawyer. | {[Tú] eres/[Usted] es} {abogado/abogada}
You all are singers. | {[Vosotros] sois/[Ustedes] son} cantantes
They are barbers. (F) | [Ellas] son peluqueras
My sister is a dentist. | Mi hermana es dentista
Rohan is my cousin, he is an architect. | Rohan es mi primo, [él] es arquitecto
María is my friend, she is a cook. | María es mi amiga, [ella] es cocinera
My mother is a painter. | Mi madre es pintora
Aamir Khan is an actor. | Aamir Khan es actor` }],
  write: { id: 'chat', title: 'Build your own conversation', src: ['tener', '8-9'], p: 'Put these lines in an order that makes sense, then add two of your own.', bank: ['¡Hola, hermosa! ¿Qué tal?', '¿Cómo puedo ayudarte?', '¿Cómo te llamas? Soy Joey, de Nueva York.', '¿Eres abogada? Soy actor.', 'Sí, soy abogada. Tú eres actor, ¿en serio?', '¿Dónde vives?', 'Aquí, en Nueva York. ¿Y tú?', 'En tu corazón.', 'Vale.', '¡Te quiero!', 'Adiós.'] }, extra: ['ser-frases'] },
{ n: 6, t: 'Say what you have and how old you are', es: 'El verbo tener', can: 'talk about age, possessions and feeling hungry or cold', need: [1, 2], src: [['tener', '2-6, 10-12']],
  learn: [
    { h: 'Tener is "to have"', t: { head: ['Person', 'Spanish', 'English'], es: 1, rows: [['I', 'Yo tengo', 'I have'], ['You', 'Tú tienes', 'You have'], ['He, she, you (formal)', 'Él tiene, ella tiene, usted tiene', 'He has, she has, you have'], ['We', 'Nosotros tenemos', 'We have'], ['You all', 'Vosotros tenéis', 'You all have'], ['They, you all (formal)', 'Ellos tienen, ustedes tienen', 'They have, you all have']] } },
    { h: 'You have your age, you are not your age', p: 'English uses "to be" for age. Spanish uses tener, and you must say años.', ex: [['Yo tengo ocho años.', 'I am 8 years old.'], ['Tú tienes veinte años.', 'You are 20 years old.'], ['Ella tiene tres años.', 'She is 3 years old.']] },
    { h: 'Things and family members', ex: [['Él tiene un libro.', 'He has a book.'], ['Yo tengo un hermano.', 'I have a brother.'], ['Ella tiene tres hermanas.', 'She has three sisters.']] },
    { h: 'Feelings you "have"', p: 'Hunger, thirst, cold and fear all use tener.', ex: [['Yo tengo hambre.', 'I am hungry.'], ['Nosotros tenemos sed.', 'We are thirsty.']] }],
  words: ['l-tener', 'l-tenerx'],
  ex: [{ id: 'a', type: 'gap', title: 'Fill in tener', src: ['tener', '4'], items: `
Yo ___ un perro. | tengo
Tú ___ una hermana. | tienes
Él ___ una bicicleta. | tiene
Nosotros ___ dos gatos. | tenemos
Vosotros ___ hambre. | tenéis
Ustedes ___ sueño. | tienen
Ellas ___ un libro interesante. | tienen` }, { id: 'b', type: 'tr', title: 'Say the age', src: ['tener', '5'], items: `
I am 29 years old. | [Yo] tengo veintinueve años
She is 30 years old. | [Ella] tiene treinta años
We are 18 years old. | [{Nosotros/Nosotras}] tenemos dieciocho años
They are 40 years old. | [{Ellos/Ellas}] tienen cuarenta años
We are 71 years old. | [{Nosotros/Nosotras}] tenemos setenta y un años
You all are 13 years old. | {[Vosotros] tenéis/[Ustedes] tienen} trece años
He is 33 years old. | [Él] tiene treinta y tres años` }, { id: 'c', type: 'gap', title: 'Ejercicio: tener in longer sentences', src: ['tener', '6'], items: `
María y Pedro ___ dos hijos. | tienen | María and Pedro have two sons
Yo ___ diez sillas. | tengo | I have 10 chairs
Tú ___ una idea interesante. | tienes | You have an interesting idea
Los estudiantes ___ muchos libros. | tienen | The students have many books
Usted ___ suerte en el juego. | tiene | You have luck in the game
Nosotros ___ una reunión importante hoy. | tenemos | We have an important meeting today
Ellas ___ tres hermanos. | tienen | They have three brothers
Mi abuela ___ ochenta años. | tiene | My grandmother is 80 years old` }, { id: 'd', type: 'gap', title: 'Nuestro perro viejo: complete the paragraph', src: ['tener', '11'], items: `
Mi familia y yo ___ un perro. | tenemos | My family and I have a dog
Se llama Bruno y ___ 14 años. | tiene | His name is Bruno and he is 14
Yo también ___ 14 años, pero catorce años para un perro son muchos. | tengo | I am 14 too, but 14 is a lot for a dog
Nuestros amigos los Peñas ___ un perro viejo también. | tienen | Our friends the Peñas have an old dog too
Los dos perros ___ el pelo blanco, ¡cuando no están sucios! | tienen | Both dogs have white hair, when they are not dirty!
¿___ tú perro? | tienes | Do you have a dog?` }],
  write: { id: 'frases', title: 'Form sentences with tener', src: ['tener', '12'], p: 'Turn each group of words into a full sentence.', bank: ['Mi madre / perro', 'Yo / hermanos / cinco / tres / abuelos', 'María / 19 / y / 17 / años', 'Ustedes / hambre / vosotros / sed', 'Ellos / grande / bonita / muy / casa'], model: ['Mi madre tiene un perro.', 'Yo tengo cinco hermanos y tres abuelos.', 'María tiene diecinueve años y su hermana tiene diecisiete años.', 'Ustedes tienen hambre y vosotros tenéis sed.', 'Ellos tienen una casa grande y muy bonita.'] }, extra: [], fix: ['"Ellas ... (She has three brothers)" now reads "They have".', '"Tener suerte: to feel lucky" is given as "to be lucky", the usual meaning.'] },
{ n: 7, t: 'Talk about your family', es: 'La familia', can: 'describe your family in several sentences', need: [5, 6], src: [['tener', '7, 13-15'], ['fam', '2-5']],
  learn: [
    { h: 'You already have the grammar', p: 'This step combines ser for who people are, tener for age and relatives, and adjectives that agree. Add mi for one person and mis for several.', ex: [['Mi hermana es dentista y tiene treinta años.', 'My sister is a dentist and is 30 years old.'], ['Mis abuelos son de India.', 'My grandparents are from India.']] },
    { h: 'Two small changes to know', p: 'Y becomes e before an "i" sound. Padres means parents, not only fathers, and hijos can mean sons or children.', ex: [['Ella es bonita e inteligente.', 'She is beautiful and intelligent.'], ['Tenemos cinco hijos.', 'We have five children.']] }],
  words: ['familia', 'l-fam2'],
  read: [{ id: 'gonzalez', title: 'La familia González', src: ['tener', '13'], lines: [['', 'Esta es la familia González. La familia no es muy grande, pero hay más personas que no están en la foto.', 'This is the González family. The family is not very big, but there are more people who are not in the photo.'], ['', 'En la familia hay dos hijos. Fernando y Andrea son una pareja.', 'There are two sons in the family. Fernando and Andrea are a couple.'], ['', 'Andrea es la madre de Miguel y Emilio y la mujer de Fernando.', 'Andrea is the mother of Miguel and Emilio and the wife of Fernando.'], ['', 'Fernando es el padre de Miguel y Emilio y el marido de Andrea.', 'Fernando is the father of Miguel and Emilio and the husband of Andrea.'], ['', 'Angélica es la tía de Miguel y Emilio y la hermana de Andrea. Miguel y Emilio son los sobrinos de Angélica.', 'Angélica is the aunt of Miguel and Emilio and the sister of Andrea. Miguel and Emilio are the nephews of Angélica.'], ['', 'Fernando no tiene hermanos. Angélica todavía no tiene hijos, por eso Miguel y Emilio no tienen primos.', 'Fernando has no siblings. Angélica does not have children yet, so Miguel and Emilio have no cousins.'], ['', 'Los abuelos de Emilio y Miguel no están en la foto, pero a ellos les encantan sus nietos.', 'The grandparents of Emilio and Miguel are not in the photo, but they adore their grandchildren.'], ['', 'Se llaman Pedro y Elisa (los padres de Fernando) y Camilo y Camila (los padres de Andrea).', 'Their names are Pedro and Elisa (the parents of Fernando) and Camilo and Camila (the parents of Andrea).']] },
    { id: 'ana', title: 'Ana, from Miami', src: ['tener', '14'], lines: [['', '¡Hola! Mi nombre es Ana. Tengo veinticinco años.', 'Hello! My name is Ana. I am 25 years old.'], ['', 'Vivo en Miami, Florida, con mi esposo y dos hijos.', 'I live in Miami, Florida, with my husband and two children.'], ['', 'Tengo un hijo en kínder y una hija en primer grado. Ambos van a una escuela pública.', 'I have a son in kindergarten and a daughter in first grade. Both go to a public school.'], ['', 'Mi esposo es mecánico. Los fines de semana, él trabaja en un restaurante lavando platos.', 'My husband is a mechanic. At weekends he works in a restaurant washing dishes.'], ['', 'El restaurante usualmente tiene más clientes los fines de semana, entonces necesitan gente extra para lavar platos.', 'The restaurant usually has more customers at weekends, so they need extra people to wash dishes.']] },
    { id: 'sangeeta', title: 'Sangeeta, from New Delhi', src: ['tener', '15'], lines: [['', 'Mi nombre es Sangeeta. Tengo once años.', 'My name is Sangeeta. I am 11 years old.'], ['', 'Vivo en Nueva Delhi, India, con mi padre, madre, dos hermanos y tres hermanas. Mis abuelos también viven con nosotros.', 'I live in New Delhi, India, with my father, mother, two brothers and three sisters. My grandparents also live with us.'], ['', 'En la India, la familia es muy importante. Es común tener abuelos, tías, tíos y primos viviendo en la misma casa.', 'In India, family is very important. It is common to have grandparents, aunts, uncles and cousins living in the same house.'], ['', 'Mis tías, tíos y primos también viven cerca. Nos vemos a menudo.', 'My aunts, uncles and cousins also live nearby. We see each other often.'], ['', 'Mi hermano mayor es programador de computadoras.', 'My older brother is a computer programmer.']] }],
  ex: [{ id: 'a', type: 'mc', title: 'Did you follow the González family?', own: true, items: `
¿Quién es Angélica? | *la tía de Miguel y Emilio | la madre de Miguel | la abuela de Emilio
¿Cuántos hijos tienen Fernando y Andrea? | *dos | tres | cuatro
¿Por qué no tienen primos Miguel y Emilio? | *Angélica no tiene hijos | Viven muy lejos | Son muy jóvenes
¿Quiénes son Camilo y Camila? | *los padres de Andrea | los padres de Fernando | los hermanos de Andrea` }, { id: 'b', type: 'tr', title: 'Relatives by number', src: ['tener', '7'], items: `
I have 3 sisters | [Yo] tengo tres hermanas
You have 19 cousin sisters | [Tú] tienes diecinueve primas
He has 20 uncles and 16 aunties | [Él] tiene veinte tíos y dieciséis tías
I have 17 brothers and 18 sisters | [Yo] tengo diecisiete hermanos y dieciocho hermanas
You have a grandfather | [Tú] tienes un abuelo
She has 2 grandmothers | [Ella] tiene dos abuelas
He has godparents | [Él] tiene padrinos
You have siblings | [Tú] tienes hermanos
I have parents | [Yo] tengo padres
She has cousins | [Ella] tiene primos
I have 2 brothers and she has 8 sisters | [Yo] tengo dos hermanos y ella tiene ocho hermanas
He has 3 uncles and you have 7 aunties | [Él] tiene tres tíos y tú tienes siete tías` }, { id: 'c', type: 'tr', title: 'Family profiles, part 1', src: ['fam', '2-3'], items: `
I am a footballer from Portugal. | [Yo] soy futbolista de Portugal
I am 39 years old. | [Yo] tengo treinta y nueve años
This is my family. | Esta es mi familia
She is beautiful and intelligent. | [Ella] es {bonita/hermosa/guapa} e inteligente
She is from Argentina. | [Ella] es de [la] Argentina
We have five kids, two boys and three girls. | [Nosotros] tenemos cinco hijos, dos {niños/hijos/chicos} y tres {niñas/hijas/chicas}
I have a beautiful family. | [Yo] tengo una {familia hermosa/familia bonita/hermosa familia/bonita familia}
I have a big family. | [Yo] tengo una {familia grande/gran familia}
We have two sons and one daughter. | [Nosotros] tenemos dos hijos y una hija
We are from Mumbai, India. | [Nosotros] somos de {Mumbai/Bombay}, [la] India
I have one son-in-law. | [Yo] tengo un yerno
I have two daughters-in-law. | [Yo] tengo dos nueras
We are very rich. | [Nosotros] somos muy ricos` }, { id: 'd', type: 'tr', title: 'Family profiles, part 2', src: ['fam', '4-5'], items: `
My husband is an actor. | Mi {esposo/marido} es actor
He is 48 years old. | [Él] tiene cuarenta y ocho años
We have a daughter. | [Nosotros] tenemos una hija
She is 12 years old. | [Ella] tiene doce años
She is very tall and cute. | [Ella] es muy alta y {bonita/linda/guapa/mona}
My father-in-law is a famous actor. | Mi suegro es un actor famoso
My mother-in-law is short and cute. | Mi suegra es baja y {bonita/linda/guapa/mona}
I am a lawyer from Chicago. | [Yo] soy abogada de Chicago
He is tall, handsome and intelligent. | [Él] es alto, guapo e inteligente
We have two beautiful and intelligent daughters. | [Nosotros] tenemos dos hijas {bonitas/hermosas/guapas} e inteligentes
I love my family. | {Amo a/Quiero a/Me encanta} mi familia` }],
  write: { id: 'mia', title: 'Now describe your own family', own: true, p: 'Five sentences: who they are, how old, where from, what they do, what they are like.', bank: ['Mi familia es...', 'Tengo...', 'Mi padre es...', 'Mi hermana tiene ... años.', 'Somos de...'] }, extra: [], fix: ['The four celebrity profiles are practised as plain sentences, without the names.'] },
{ n: 8, t: 'Say what there is', es: 'Hay y mi casa', can: 'say there is, there are, and name the rooms', need: [1, 5], src: [['casa', '2-6, 9']],
  learn: [
    { h: 'Hay is both "there is" and "there are"', p: 'It never changes. As a question it is just ¿Hay?', ex: [['Hay una mesa.', 'There is a table.'], ['Hay muchos camareros en este restaurante.', 'There are many waiters in this restaurant.'], ['¿Hay una playa en Madrid?', 'Is there a beach in Madrid?']] },
    { h: 'Never put el, la, los or las after hay', t: { head: ['After hay', 'Allowed?', 'Example'], es: 2, rows: [['un, una, unos, unas', 'Yes', 'Hay una playa muy hermosa.'], ['a number or muchos', 'Yes', 'Hay diez habitaciones.'], ['el, la, los, las', 'No', '']] } }],
  words: ['l-casa'],
  ex: [{ id: 'a', type: 'tr', title: 'Sentences with hay', src: ['casa', '9'], items: `
There are ten rooms in the house. | Hay diez {habitaciones/cuartos} en la casa
There is a table. | Hay una mesa
Are there five windows in the house? | Hay cinco ventanas en la casa
There are many doctors in the hospital. | Hay muchos {médicos/doctores} en el hospital
Is there an oven in the kitchen? | Hay un horno en la cocina
There are many chairs in the living room. | Hay muchas sillas en {el salón/la sala}
There is an armchair and a bed in the bedroom. | Hay un sillón y una cama en {la habitación/el dormitorio}
There are many teachers in the school. | Hay {muchos profesores/muchas profesoras/muchos maestros} en la escuela` }], extra: ['muebles'] },
{ n: 9, t: 'Say where things are', es: 'Estar y las preposiciones', can: 'say where something is and how you feel', need: [8], src: [['casa', '7-8, 12-16']],
  learn: [
    { h: 'Estar is the other "to be"', p: 'Use it for location and for things that change.', t: { head: ['Person', 'Spanish', 'English'], es: 1, rows: [['I', 'Yo estoy', 'I am'], ['You', 'Tú estás', 'You are'], ['He, she, you (formal)', 'Él está, ella está, usted está', 'He is, she is, you are'], ['We', 'Nosotros estamos', 'We are'], ['You all', 'Vosotros estáis', 'You all are'], ['They, you all (formal)', 'Ellos están, ustedes están', 'They are, you all are']] } },
    { h: 'PLACE tells you when to use estar', t: { head: ['Letter', 'Use', 'Example'], es: 2, rows: [['P', 'Position', 'Nosotros estamos sentados.'], ['L', 'Location', 'La televisión está sobre la mesa.'], ['A', 'Action happening now', 'Yo estoy estudiando para el examen.'], ['C', 'Condition', 'Estoy enfermo.'], ['E', 'Emotion', 'Yo estoy muy contento.']] }, tip: 'Location takes estar even when it is permanent.' },
    { h: 'De + el becomes del, a + el becomes al', ex: [['La ambulancia está delante del hospital.', 'The ambulance is in front of the hospital.'], ['La piscina está detrás del hotel.', 'The swimming pool is behind the hotel.'], ['El banco está debajo del árbol.', 'The bench is under the tree.'], ['El hotel está al lado de la empresa.', 'The hotel is next to the company.'], ['El libro está sobre la mesa.', 'The book is on the table.']] }],
  words: ['l-estar', 'l-prep'],
  ex: [{ id: 'a', type: 'gap', title: 'Place prepositions', src: ['casa', '8'], items: `
___ dos botellas ___ de la mesa. | hay ; encima | There are two bottles on top of the table
___ un perro ___ de la caseta. | hay ; dentro | There is a dog inside the kennel` }, { id: 'b', type: 'gap', title: 'Fill in estar', src: ['casa', '16'], items: `
Yo ___ muy mal. | estoy | I feel very bad
Javier ___ enamorado de ella. | está | Javier is in love with her
Las chicas ___ en la clase. | están | The girls are in the class
¿Qué tal ___? | estás | How are you?
___ bien. | [yo] estoy | I'm fine
Uno de cada ocho niños ___ enfermo. | está | One in eight children is sick
Yo ___ trabajando en la oficina. | estoy | I am working in the office
Ellos ___ con unos amigos. | están | They are with some friends
Yo ___ enfermo. | estoy | I am sick
Karla y Fernanda ___ en el teatro de la esquina. | están | Karla and Fernanda are in the theatre on the corner` }, { id: 'c', type: 'tr', title: 'Translate: where is it?', src: ['casa', '15'], items: `
The book (libro) is on the table (mesa). | El libro está {sobre/encima de/en} la mesa
The chair (silla) is beside the table. | La silla está al lado de la mesa
The waiter (camarero) is in front of the door (puerta). | El camarero está {delante de/enfrente de} la puerta
The cats (gato) are under the tree (árbol). | Los gatos están debajo del árbol
The theatre (teatro) is on the left of the hospital. | El teatro está a la izquierda del hospital
The nurses (enfermeras) are on the right of the doctor (médico). | Las enfermeras están a la derecha del médico
The hospital is behind the house. | El hospital está detrás de la casa
The teachers (profesoras) are in front of the church (iglesia). | Las profesoras están {delante de/enfrente de} la iglesia
The boys (chicos) are behind the trees. | Los chicos están detrás de los árboles` }], extra: ['lugares', 'senales'] },
{ n: 10, t: 'Choose ser, estar or hay', es: '¿Ser, estar o hay?', can: 'pick the right "to be" every time', need: [2, 8, 9], src: [['casa', '11, 17-21']],
  learn: [
    { h: 'Ask one question first', t: { head: ['What are you saying?', 'Use', 'Example'], es: 2, rows: [['That something exists', 'hay', 'Hay un banco a la vuelta.'], ['Where it is, or how it is right now', 'estar', 'El banco está a la vuelta.'], ['What it is, or what it is like', 'ser', 'El banco es muy grande.']] } },
    { h: 'DOCTOR tells you when to use ser', p: 'Description, Occupation, Characteristics, Time, Origin, Relation. Everything in PLACE goes to estar.' },
    { h: 'One adjective, two meanings', p: 'The verb can change what you say.', ex: [['Esta película es aburrida.', 'This film is boring.'], ['Mi hermana está aburrida.', 'My sister is bored.']], tip: 'Events use ser, even for when and where: "El concierto es hoy".' }],
  words: [],
  ex: [{ id: 'a', type: 'gap', title: 'Ser o estar', src: ['casa', '17-18'], items: `
(Yo) ___ tu vecino. | soy | I'm your neighbor
Hoy ___ enferma. | [yo] estoy | I'm sick today
Esta película ___ aburrida. | es | This movie is boring
Mi hermana ___ aburrida. | está | My sister is bored
¿Cómo ___? | estáis | How are you? (vosotros)
___ italianos. | [nosotros] somos | We're Italian
No ___ en la playa. | estamos | We're not at the beach
Mi primo ___ muy guapo. | es | My cousin is very attractive
¿De quién ___ este gato? | es | Whose cat is this?` }, { id: 'b', type: 'gap', title: 'Ser o estar, round 2', src: ['casa', '19'], items: `
Soy de Madrid, pero ___ estudiando en Londres. | estoy
El concierto ___ hoy. | es
Vosotros ___ en la tienda. | estáis
Nosotros ___ de Canadá. | somos
Usted ___ muy amable. | es
Ellas ___ muy cansadas hoy. | están
Mi computadora ___ un Dell. | es
Nosotros ___ esperando. | estamos
Ángela ___ enamorada de su novio. | está
Sus tíos no ___ pobres. | son` }, { id: 'c', type: 'gap', title: 'Ser, estar o hay', src: ['casa', '20'], items: `
En la sala de clase ___ un diccionario. | hay
___ un diccionario de inglés y español. El diccionario ___ en el escritorio. | es ; está
¿___ una cafetería en el hotel? | hay
Sí, la cafetería ___ en el primer piso y ___ muy buena. | está ; es
¿___ una oficina de cambio aquí? | hay
No, no ___ aquí, pero ___ un banco a la vuelta. | hay ; hay
¿El banco que ___ a la vuelta ___ el Banco Nacional? | {está/hay} ; es
No, el banco que ___ a la vuelta ___ el Banco Internacional. | {está/hay} ; es
En la sala de clase ___ un mapa. ___ un mapa de México. | hay ; es
El mapa ___ en la pared. | está
La profesora ___ de Guatemala y ___ en la sala de clase con nosotros. | es ; está
___ muchos estudiantes guatemaltecos en la clase. | hay` }, { id: 'd', type: 'gap', title: 'Ser, estar o hay, round 2', src: ['casa', '21'], items: `
En mi cuarto ___ una lámpara que ___ blanca y verde y ___ en la mesa. | hay ; es ; está
___ muchos deportistas que ___ atléticos y ___ en las Olimpiadas. | hay ; son ; están
___ cuatro niños que ___ en mi clase, y ___ muy molestones. | hay ; están ; son
En el cine ___ una película que ___ de miedo. | hay ; es
En el río ___ una piedra que ___ muy grande y ___ sobre las algas. | hay ; es ; está
La secretaria ___ muy puntual. Ella siempre ___ en su oficina antes de las ocho. | es ; está
¿Dónde ___ los libros de español? | están
___ unos libros en mi oficina. | hay
Yo ___ listo para ir a mi casa, ___ muy cansado. | estoy ; estoy
¿Dónde ___ un escritorio desocupado? | hay` }], extra: [], fix: ['The slide "Uses of ser" opens with "estar also means to be". It means ser.'] },
{ n: 11, t: 'Describe a home', es: 'Describir una casa', can: 'describe any room and view a flat in Spanish', need: [4, 9, 10], src: [['casa', '22-26'], ['casax', '2-15']],
  learn: [
    { h: 'A room in four moves', p: 'Say what it is like, what there is, where things are, then add colours.', t: { head: ['Move', 'Verb', 'Example'], es: 2, rows: [['What it is like', 'ser', 'La habitación es muy bonita.'], ['What there is', 'hay', 'Hay una cama y dos mesitas de noche.'], ['Where things are', 'estar', 'La cama está entre dos mesitas de noche.'], ['Colours and parts', 'ser de color, tener', 'La cama tiene cuatro almohadas de color blanco y azul.']] } }],
  words: ['l-cocina'],
  read: [{ id: 'dorm1', title: 'A modern bedroom', img: 'dormitorio-1', alt: 'Bedroom with a grey headboard, a blue and white bed, dark blue curtains, two lamps and a mirror', src: ['casa', '22-23'], lines: [['', 'La habitación es muy bonita. En la habitación hay una cama, dos mesitas de noche, dos lámparas, dos macetas, un espejo, dos ventanas y cortinas.', 'The bedroom is very pretty. In the bedroom there is a bed, two bedside tables, two lamps, two plant pots, a mirror, two windows and curtains.'], ['', 'La cama tiene cuatro almohadas de color blanco y azul, y la sábana es de color azul.', 'The bed has four white and blue pillows, and the sheet is blue.'], ['', 'Las cortinas son muy largas y de color azul.', 'The curtains are very long and blue.'], ['', 'La mesita de noche es pequeña y es marrón. Las ventanas son grandes y hermosas.', 'The bedside table is small and brown. The windows are big and beautiful.'], ['', 'La alfombrilla de color gris está debajo de la cama. La lámpara está a la izquierda de la maceta.', 'The grey rug is under the bed. The lamp is to the left of the plant pot.'], ['', 'La cama está entre dos mesitas de noche. Las ventanas están detrás de la cama.', 'The bed is between two bedside tables. The windows are behind the bed.'], ['', 'Las cortinas están delante de las ventanas. El portátil está sobre la cama.', 'The curtains are in front of the windows. The laptop is on the bed.']] },
    { id: 'dorm2', title: 'A grand bedroom', img: 'dormitorio-2', alt: 'Dark purple bedroom with a tall white headboard, armchairs by the window, a painting above the bed and a white door', src: ['casa', '25'], lines: [['', 'La habitación es grande y hermosa. Hay una cama, una mesita de noche, dos lámparas, dos pinturas, dos sillones, dos ventanas y cortinas, una mesa, una maceta, luces y una televisión.', 'The bedroom is big and beautiful. There is a bed, a bedside table, two lamps, two paintings, two armchairs, two windows and curtains, a table, a plant pot, lights and a television.'], ['', 'La cama tiene siete almohadas de color marrón y blanco. La sábana de la cama es muy bonita y es blanca.', 'The bed has seven brown and white pillows. The bed sheet is very pretty and it is white.'], ['', 'Las ventanas y las cortinas son muy altas. La puerta de la habitación es blanca.', 'The windows and curtains are very tall. The bedroom door is white.'], ['', 'La pintura está encima de la cama. La mesa y la maceta están entre dos sillones.', 'The painting is above the bed. The table and the plant pot are between two armchairs.'], ['', 'La televisión está enfrente de la puerta. Las ventanas están a la derecha de la mesita de noche.', 'The television is opposite the door. The windows are to the right of the bedside table.']] },
    { id: 'dorm3', title: 'A wooden bedroom', img: 'dormitorio-3', alt: 'Bedroom with a wooden bed, three framed pictures above it, a brown door and a bedside table with a plant', src: ['casax', '12-13'], lines: [['', 'Hay una cama con tres almohadas y la sábana es de color azul.', 'There is a bed with three pillows and the sheet is blue.'], ['', 'Hay tres pinturas encima de la cama.', 'There are three paintings above the bed.'], ['', 'Hay una mesita de noche a la derecha de la cama. La maceta está sobre la mesita de noche.', 'There is a bedside table to the right of the bed. The plant pot is on the bedside table.'], ['', 'La puerta de color marrón está a la izquierda de la cama. Hay una mesita a la izquierda de la puerta.', 'The brown door is to the left of the bed. There is a small table to the left of the door.']] },
    { id: 'agente', title: 'Viewing a house with an agent', src: ['casax', '14-15'], lines: [['Agente', '¡Hola! Bienvenidos a la casa. ¿Cómo está?', 'Hello! Welcome to the house. How are you?'], ['Cliente', 'Increíble, gracias. ¿Hay cinco cuartos en la casa?', 'Great, thank you. Are there five rooms in the house?'], ['Agente', 'No, señor. La casa tiene tres cuartos y dos baños. Aquí está el salón.', 'No, sir. The house has three rooms and two bathrooms. Here is the living room.'], ['Cliente', '¡Oh, es grande! ¿Y la cocina?', 'Oh, it is big! And the kitchen?'], ['Agente', 'La cocina está aquí, al lado del salón. Tiene una vitrocerámica, una nevera, un horno y mucho espacio.', 'The kitchen is here, next to the living room. It has a hob, a fridge, an oven and lots of space.'], ['Cliente', 'Me gusta la cocina. ¿Tiene una mesa?', 'I like the kitchen. Does it have a table?'], ['Agente', 'Sí, hay una mesa pequeña en la cocina. También hay una mesa grande en el comedor.', 'Yes, there is a small table in the kitchen. There is also a big table in the dining room.'], ['Cliente', 'Muy bien. ¿Dónde está el comedor?', 'Very good. Where is the dining room?'], ['Agente', 'El comedor está aquí, a la derecha de la habitación. Es muy luminoso.', 'The dining room is here, to the right of the bedroom. It is very bright.'], ['Cliente', '¡Qué bonito! ¿Y hay un jardín?', 'How lovely! And is there a garden?'], ['Agente', 'Sí, la casa tiene un jardín pequeño. Está por aquí, detrás del comedor.', 'Yes, the house has a small garden. It is this way, behind the dining room.'], ['Cliente', 'Me gusta el jardín. ¿Hay espacio para unas mesas o sillas?', 'I like the garden. Is there space for some tables or chairs?'], ['Agente', 'Sí, hay suficiente espacio.', 'Yes, there is enough space.'], ['Cliente', 'Perfecto. ¿Dónde está la habitación principal?', 'Perfect. Where is the main bedroom?'], ['Agente', 'La habitación principal está entre los otros cuartos. Tiene un baño privado dentro de la habitación y un armario grande.', 'The main bedroom is between the other rooms. It has a private bathroom inside the room and a big wardrobe.'], ['Cliente', '¡Qué bien! ¿Y los otros cuartos son grandes?', 'Great! And are the other rooms big?'], ['Agente', 'Son un poco más pequeños, pero tienen ventanas y armarios.', 'They are a little smaller, but they have windows and wardrobes.'], ['Cliente', '¿Tiene una oficina?', 'Does it have an office?'], ['Agente', 'Sí, hay una habitación extra.', 'Yes, there is an extra room.'], ['Cliente', 'Excelente. Eso es útil. ¿Dónde está la otra habitación?', 'Excellent. That is useful. Where is the other room?'], ['Agente', 'Está aquí, en el primer piso, a la izquierda del baño.', 'It is here, on the first floor, to the left of the bathroom.'], ['Cliente', 'Muy conveniente. La casa es muy bonita y tiene todo. ¡Gracias por la visita!', 'Very convenient. The house is very pretty and has everything. Thank you for the visit!'], ['Agente', '¡De nada! ¡Hasta luego!', "You're welcome! See you later!"]] }],
  ex: [{ id: 'a', type: 'mc', img: 'salon', alt: 'Living room with a grey sofa, a white chair, a low white table with a pink pot of white flowers, a tall plant and a rug', title: 'Ejercicio 1: ¿verdadero o falso?', src: ['casax', '3'], items: `
Hay dos almohadas. | verdadero | *falso
La maceta es de color rosa. | *verdadero | falso
La planta está a la derecha del sofá. | *verdadero | falso
La alfombrilla está encima de la mesa. | verdadero | *falso
Hay una almohada roja. | verdadero | *falso
La silla está enfrente de las cortinas. | *verdadero | falso` }, { id: 'b', type: 'gap', img: 'salon', alt: 'The same living room', title: 'Ejercicio 2: complete the living room', src: ['casax', '4'], items: `
___ tres almohadas. | hay
La silla está ___ del sofá. | a la izquierda | to the left
La ___ está enfrente del sofá. | mesa
Hay dos ___. | {plantas/macetas}
Las flores son de color ___. | blanco
Hay ___ alfombrilla gris. | una
El ___ es marrón. | suelo` }, { id: 'c', type: 'gap', img: 'cocina', alt: 'White kitchen with a grey fridge on the left, an oven under a microwave, two black lamps, a white table with two black stools and a framed animal print', title: 'Ejercicio 3: complete the kitchen', src: ['casax', '6'], items: `
___ son blancos. | [los] gabinetes | the cabinets
La ___ está enfrente de la mesa. | nevera | fridge
Las sillas ___ debajo de la mesa. | están
___ dos lámparas. | hay
El ___ está encima del ___. | microondas ; horno
Hay una ___ a la ___ de los gabinetes. | nevera ; izquierda` }, { id: 'd', type: 'match', img: 'cocina', alt: 'The same kitchen', title: 'Ejercicio 4: match the columns', src: ['casax', '7'], items: `
Las lámparas | están encima de la mesa
El suelo | es marrón
La nevera | es grande y gris
El fregadero | está a la derecha del horno
La pintura | tiene una foto de un animal
El microondas | está entre los gabinetes
El horno | está debajo del microondas
La maceta | está sobre la mesa
El techo | es de color blanco` }, { id: 'e', type: 'mc', img: 'bano', alt: 'Red bathroom with a toilet on the left under a shelf, a tiled shower, two washbasins under two mirrors, a bathrobe, towels and a bathtub on the right under a window', title: 'Ejercicio 5: ¿dónde está?', src: ['casax', '9-10'], items: `
La ventana (derecha) | *encima de la bañera | debajo de la bañera | dentro de la ducha
Los lavabos | *debajo de los espejos | encima de los espejos | detrás de la ducha
El inodoro | *a la izquierda de la ducha | a la derecha de la bañera | entre los espejos
La maceta (centro) | *entre los espejos | debajo del lavabo | sobre el inodoro
La bañera | *debajo de la ventana | a la izquierda del inodoro | dentro de la ducha
La toalla | *encima de la bañera | dentro del inodoro | entre los espejos
La ducha | *entre el inodoro y los lavabos | a la derecha de la bañera | debajo de la ventana
El champú | *dentro de la ducha | sobre el inodoro | debajo de la bañera
Los libros | *encima del inodoro | dentro de la bañera | entre los espejos` }, { id: 'f', type: 'tr', img: 'bano', alt: 'The same bathroom', title: 'Find the error and write it correctly', src: ['casax', '11'], items: `
La maceta debajo del ventana. | La maceta está debajo de la ventana
Las espejos son altas. | Los espejos son altos
Los lavabos estan de color gris. | Los lavabos son de color {gris/blanco}
La ducha está a la izquierda de la inodoro. | La ducha está a la {derecha/izquierda} del inodoro
Hay los champus debajo del ducha. | Hay [unos] {champús/champúes} {debajo de/dentro de/en} la ducha
Las libros son encima del inodoro. | Los libros están encima del inodoro` }],
  write: { id: 'casa', title: 'Describe your own room', own: true, p: 'Use all four moves: ser, hay, estar, colours.', bank: ['Mi habitación es...', 'Hay...', 'La cama está...', 'Las cortinas son de color...'] }, extra: ['tesoro', 'airbnb'], fix: ['"Carpeta" means folder. The rug is "la alfombrilla", as in the other exercises.', '"La mesita es pequeño" is now pequeña, and "la microonda" is el microondas.'] },
{ n: 12, t: 'Say what you do: -AR verbs', es: 'Verbos en -AR', can: 'say I work, you study, we travel', need: [2], src: [['verb', '5-9, 11-13, 15']],
  learn: [
    { h: 'Take off -ar, add the ending', p: 'Every regular -ar verb works like cantar. Learn one and you have hundreds.', t: { head: ['Person', 'Ending', 'Cantar', 'English'], es: 2, rows: [['Yo', '-o', 'Yo canto', 'I sing'], ['Tú', '-as', 'Tú cantas', 'You sing'], ['Él, ella, usted', '-a', 'Ella canta', 'She sings'], ['Nosotros', '-amos', 'Nosotros cantamos', 'We sing'], ['Vosotros', '-áis', 'Vosotros cantáis', 'You all sing'], ['Ellos, ellas, ustedes', '-an', 'Ellos cantan', 'They sing']] } },
    { h: 'In sentences', ex: [['Yo bailo salsa.', 'I dance salsa.'], ['Ella estudia marathi.', 'She studies Marathi.'], ['Nosotros hablamos tres idiomas.', 'We speak three languages.'], ['Vosotros dibujáis bien.', 'You all draw well.'], ['Ellos nadan en la piscina.', 'They swim in the swimming pool.']] }],
  words: ['l-ar', 'l-ar2'],
  read: [{ id: 'amanda', title: 'Talking about work', src: ['verb', '15'], lines: [['Miguel Ángel', 'Hola, Amanda. ¿Cuál es tu trabajo?', 'Hi, Amanda. What is your job?'], ['Amanda', 'Trabajo en una tienda.', 'I work in a shop.'], ['Miguel Ángel', 'Vale. Soy profesor de inglés.', 'Okay. I am an English teacher.'], ['Amanda', '¡Qué bueno! ¿Hablas inglés nativamente?', 'How good! Are you a native English speaker?'], ['Miguel Ángel', 'No, me encanta aprender idiomas.', 'No, I love learning languages.'], ['Amanda', 'Quiero aprender inglés. Donde yo trabajo, siempre hay clientes que quieren hablar conmigo en inglés.', 'I want to learn English. Where I work there are always customers who want to talk to me in English.'], ['Miguel Ángel', 'Sí, entiendo.', 'Yes, I understand.']] }],
  ex: [{ id: 'a', type: 'gap', title: 'Conjugate the verb', src: ['verb', '11'], items: `
Nosotros ___ los periódicos. (comprar) | compramos
Ellas ___ muy bien. (bailar) | bailan
Yo ___ hindi. (hablar) | hablo
Vosotros ___ la ropa. (lavar) | laváis
Ustedes ___ más tiempo. (necesitar) | necesitan
Ella les ___ cartas a sus amigas. (mandar) | manda
Los estudiantes ___ todos los días. (estudiar) | estudian
Mucha gente ___ por aquí. (pasar) | pasa
Pedro y Juan ___ en la universidad. (trabajar) | trabajan
Tú ___ en el museo. (pintar) | pintas` }, { id: 'b', type: 'gap', title: 'Conjugate the verb, round 2', src: ['verb', '12'], items: `
Yo lo ___ mucho. (admirar) | admiro
Mis padres ___ mucho dinero. (ganar) | ganan
No me ___ estas canciones. (gustar) | gustan
¡Vosotros ___ muy bien! (cantar) | cantáis
¿Dónde ___ tu cumpleaños? (celebrar) | celebras
Nosotros ___ por la calle. (caminar) | caminamos
Ellos ___ los documentos. (firmar) | firman
Yo no ___. (fumar) | fumo
Mis abuelos no ___ alcohol. (tomar) | toman` }, { id: 'c', type: 'tr', title: 'Translate the sentence', src: ['verb', '13'], items: `
You speak Hindi and Marathi. | {[Tú] hablas/[Usted] habla} hindi y {marathi/maratí}
You all study Spanish. | {[Vosotros] estudiáis/[Ustedes] estudian} español
They dance in the school. | [{Ellos/Ellas}] bailan en la escuela
On Sundays, my teacher works at the school. | Los domingos, mi {profesor/profesora} trabaja en la escuela
We sing in Spanish class. | [Nosotros] cantamos en [la] clase de español
I buy paintings for my new house. | [Yo] compro {pinturas/cuadros} para mi {casa nueva/nueva casa}
My wife cooks delicious food. | Mi {esposa/mujer} cocina comida {deliciosa/rica}
We travel to Europe in February. | [Nosotros] viajamos a Europa en febrero
My parents walk in the park. | Mis padres caminan {en/por} el parque` }], extra: ['ropa'], links: [['https://studyspanish.com/verbs/random-quiz/justar', '-AR verb quiz on StudySpanish'], ['https://studyspanish.com/verbs/lessons/pireg', 'Regular verbs lesson on StudySpanish']], fix: ['"Yo admiro mucho a él" is now "Yo lo admiro mucho", and "tú cumpleaños" is "tu cumpleaños".'] },
{ n: 13, t: 'Add -ER and -IR verbs', es: 'Verbos en -ER y -IR', can: 'use every regular verb in the present', need: [12], src: [['verb', '19-23, 26-29, 31-32']],
  learn: [
    { h: 'Three families, one table', p: '-ER and -IR share every ending except two: nosotros and vosotros.', t: { head: ['Person', 'hablar', 'beber', 'vivir'], es: [1, 2, 3], rows: [['Yo', 'hablo', 'bebo', 'vivo'], ['Tú', 'hablas', 'bebes', 'vives'], ['Él, ella, usted', 'habla', 'bebe', 'vive'], ['Nosotros', 'hablamos', 'bebemos', 'vivimos'], ['Vosotros', 'habláis', 'bebéis', 'vivís'], ['Ellos, ellas, ustedes', 'hablan', 'beben', 'viven']] } },
    { h: '-ER in sentences', ex: [['Yo como chocolate.', 'I eat chocolate.'], ['Tú bebes leche.', 'You drink milk.'], ['Él corre muy rápido.', 'He runs very fast.'], ['Ella comprende español.', 'She understands Spanish.'], ['Nosotros aprendemos español y hindi.', 'We learn Spanish and Hindi.']] },
    { h: '-IR in sentences', ex: [['Yo vivo en Barcelona.', 'I live in Barcelona.'], ['Ella escribe español.', 'She writes Spanish.'], ['Nosotros abrimos la puerta.', 'We open the door.'], ['Yo recibo muchos regalos.', 'I receive many gifts.'], ['Ellos describen la clase.', 'They describe the class.']] }],
  words: ['l-er', 'l-ir'],
  ex: [{ id: 'a', type: 'gap', title: 'Fill in the -ER verb', src: ['verb', '22'], items: `
Yo ___ pan en el desayuno. (comer) | como
Tú ___ jugo de naranja. (beber) | bebes
Él ___ un libro interesante. (leer) | lee
Nosotros ___ español juntos. (aprender) | aprendemos
Vosotros ___ en el parque todos los días. (correr) | corréis
Ellos ___ la televisión por la noche. (ver) | ven` }, { id: 'b', type: 'tr', title: 'Form a sentence', src: ['verb', '23'], items: `
yo / leer / revista | [Yo] leo {una/la} revista
nosotros / comer / pizza | [Nosotros] comemos pizza
ellos / aprender / rápido | [Ellos] aprenden rápido
tú / beber / café | [Tú] bebes café
ellos / ver / una película en el cine | [Ellos] ven una película en el cine
vosotros / correr / en el parque por la mañana | [Vosotros] corréis en el parque por la mañana
los niños / comprender / la lección del profesor | Los niños comprenden la lección del profesor
tú / responder / las preguntas del examen | [Tú] respondes [a] las preguntas del examen
nosotros / ver / la televisión después de cenar | [Nosotros] vemos la televisión después de cenar` }, { id: 'c', type: 'gap', title: 'Ejercicio 1: -IR verbs', src: ['verb', '27'], items: `
(Tú) ___ la ventana. (abrir) | abres
Yo ___ un mapa de Tijuana. (imprimir) | imprimo
Los empleados ___ información acerca de la compañía. (recibir) | reciben
(Nosotros) ___ todas las noches. (salir) | salimos
Los precios siempre ___. (subir) | suben
Vosotros ___ en Zaragoza. (vivir) | vivís
Ella ___ mensajes a su novio. (escribir) | escribe
(Yo) ___ el sartén con una tapa. (cubrir) | cubro
Ustedes no ___ nunca. (salir) | salen
El niño ___ sus regalos. (abrir) | abre` }, { id: 'd', type: 'gap', title: 'Ejercicio 2: quick conjugations', src: ['verb', '28'], items: `
Ellos no ___. (permitir) | permiten
Vosotros no ___. (interrumpir) | interrumpís
Yo ___. (escribir) | escribo
Usted ___. (cubrir) | cubre
Tú ___. (vivir) | vives
Nosotros ___. (describir) | describimos
Roberto y su esposa ___. (aplaudir) | aplauden
Esos muchachos ___. (asistir) | asisten
Nosotros ___. (abrir) | abrimos` }, { id: 'e', type: 'gap', title: 'Test yourself: all three families', src: ['verb', '31-32'], items: `
yo ___ a España en septiembre. (viajar) | viajo
tú ___ en la fiesta. (cantar) | cantas
ellos ___ café con leche. (beber) | beben
nosotros ___ en Mumbai. (vivir) | vivimos
vosotros ___ en el parque los domingos. (correr) | corréis
yo ___ español en una academia. (aprender) | aprendo
tú ___ muy bien. (bailar) | bailas
ellos ___ pescado. (comer) | comen
nosotros ___ una carta. (escribir) | escribimos
ella ___ mucho. (viajar) | viaja
vosotros ___ la puerta. (abrir) | abrís` }], extra: ['transporte'], links: [['https://studyspanish.com/verbs/random-quiz/juster', '-ER verb quiz on StudySpanish'], ['https://studyspanish.com/verbs/random-quiz/justir', '-IR verb quiz on StudySpanish']], fix: ['The "Test yourself" tables label rows as past and future, but the lesson only covers the present, so all rows use the present here.', 'Left out: "Yo ___ (ocurrir)", because ocurrir is only used for events, and cerrar, which is irregular (cierra).'] },
{ n: 14, t: 'Say what is happening now', es: 'El presente continuo', can: 'say I am working, we are eating', need: [9, 13], src: [['verb', '16-17, 24']],
  learn: [
    { h: 'Estar + -ando or -iendo', p: 'You already know estar. Add the -ing form and you can say what is going on this very moment.', t: { head: ['Verb type', 'Change', 'Example', 'English'], es: 2, rows: [['-AR', '-ar becomes -ando', 'hablar, hablando', 'speaking'], ['-ER and -IR', '-er, -ir become -iendo', 'comer, comiendo', 'eating']] } },
    { h: 'Only estar changes', ex: [['Estoy trabajando.', 'I am working.'], ['Estás trabajando.', 'You are working.'], ['Está comiendo.', 'He is eating, she is eating.'], ['Estamos comiendo.', 'We are eating.'], ['Estáis comiendo.', 'You all are eating.']] },
    { h: 'A look ahead: plans', p: 'The conversation below uses ir a + verb for plans. You only need to recognise it for now.', ex: [['Voy a viajar a Alemania.', 'I am going to travel to Germany.']] }],
  words: ['l-ger'],
  read: [{ id: 'pedro', title: 'Pedro plans a trip', src: ['verb', '16'], lines: [['Pedro', 'Hola, Diana. El mes que viene voy a viajar a Alemania.', 'Hi, Diana. Next month I am going to travel to Germany.'], ['Diana', '¿Cuándo vas a comprar el billete?', 'When are you going to buy the ticket?'], ['Pedro', 'Mañana. También quiero viajar a Italia. Me gusta tomar el sol.', 'Tomorrow. I also want to travel to Italy. I like sunbathing.'], ['Diana', '¿Cuánto tiempo vas a pasar en Europa?', 'How long are you going to spend in Europe?'], ['Pedro', 'Doce días. Quiero pasar un mes, pero no puedo tomarme un mes libre.', "Twelve days. I want to spend a month, but I can't take a month off."], ['Diana', '¿Cómo vas a viajar? ¿En tren?', 'How are you going to travel? By train?'], ['Pedro', 'No. Odio los trenes, son muy lentos.', 'No. I hate trains, they are very slow.'], ['Diana', 'Vale. Prefiero los aviones también.', 'Okay. I prefer planes too.']] }],
  ex: [{ id: 'a', type: 'tr', title: 'Say it is happening now', own: true, items: `
I am working. | [Yo] estoy trabajando
You are speaking. (tú) | [Tú] estás hablando
She is singing. | [Ella] está cantando
We are eating. | [{Nosotros/Nosotras}] estamos comiendo
You all are running. (vosotros) | [Vosotros] estáis corriendo
They are drinking coffee. | [{Ellos/Ellas}] están bebiendo café
I am studying Spanish. | [Yo] estoy estudiando español
He is writing a book. | [Él] está escribiendo un libro
We are walking in the park. | [{Nosotros/Nosotras}] estamos caminando {en/por} el parque` }], extra: ['aeropuerto'] },
{ n: 15, t: 'Tell the time', es: '¿Qué hora es?', can: 'ask for the time and give any time of day', need: [1, 2], src: [['time', '3-14, 18']], clock: true,
  learn: [
    { h: 'Es la una, son las everything else', p: 'Hours are feminine, so you always say la or las.', t: { head: ['Time', 'Pattern', 'Example'], es: 2, rows: [['On the hour', 'son las + hour', 'Son las dos.'], ['1:00 to 1:30', 'es la una', 'Es la una y veinte.'], ['First half hour', 'hour + y + minutes', 'Son las siete y seis.'], ['Second half hour', 'next hour + menos + minutes left', 'Son las once menos veinte.'], ['Quarter past', 'y cuarto', 'Son las cinco y cuarto.'], ['Half past', 'y media', 'Son las tres y media.'], ['Quarter to', 'menos cuarto', 'Son las tres menos cuarto.']] } },
    { h: 'Morning or evening?', p: 'Use de la with an exact time and por la without one. Son las says "it is", a las says "at".', t: { head: ['Hours', 'Add', 'Example'], es: 2, rows: [['12am to 6am', 'de la madrugada', 'Son las tres y siete de la madrugada.'], ['6am to 12pm', 'de la mañana', 'Son las ocho y veinticinco de la mañana.'], ['12pm to 6pm', 'de la tarde', 'Es la una y doce de la tarde.'], ['6pm to 12am', 'de la noche', 'Son las diez y diez de la noche.']] } },
    { h: 'In sentences', ex: [['Pedro llega usualmente a las cinco de la tarde.', 'Pedro usually arrives at five in the afternoon.'], ['El concierto comienza a las ocho y media de la noche.', 'The concert starts at half past eight at night.']] }],
  words: ['l-horas', 'l-dias'],
  ex: [{ id: 'a', type: 'tr', title: 'Write the time in words', src: ['time', '13'], items: `
It is 5:20am | Son las cinco y veinte de la madrugada
It is 12:00am | {Es [la] medianoche/Son las doce de la noche}
At 11:40pm | A las doce menos veinte de la noche
It is 9:13pm | Son las nueve y trece de la noche
It is 3:30pm | Son las tres y media de la tarde
At 8:45am | A las nueve menos cuarto de la mañana
At 1:15pm | A la una y cuarto de la tarde
At 7:50pm | A las ocho menos diez de la noche
It is 1:30am | Es la una y media de la madrugada
At 2:45pm | A las tres menos cuarto de la tarde` }, { id: 'b', type: 'tr', to: 'en', title: 'Write the time in numbers', src: ['time', '14'], hint: 'For example 4:45 am', items: `
Son las cinco menos cuarto de la madrugada | 4:45 [am]
Es la una y media de la tarde | 1:30 [pm]
Son las doce menos veinticinco de la mañana | 11:35 [am]
Son las siete y cuarto de la noche | 7:15 [pm]
Son las nueve menos cuarto de la mañana | 8:45 [am]
Es la una menos cuarto de la madrugada | 12:45 [am]
Es medianoche | {12:00/0:00/00:00/12} [am]
Son las cuatro menos doce de la tarde | 3:48 [pm]
Son las cuatro y cuarto de la madrugada | 4:15 [am]
Son las ocho de la mañana | {8:00/8} [am]` }], extra: ['meses', 'estaciones'], fix: ['"Son las medianoche" is now "Es medianoche".', '"Mañana" alone means tomorrow. "La mañana" is the morning.'] },
{ n: 16, t: 'Say how often', es: 'La frecuencia', can: 'describe your routine with always, sometimes, never', need: [13, 15], src: [['time', '15-17']], scale: true,
  learn: [
    { h: 'Put the frequency word first or after the verb', ex: [['Siempre bebo vino con la comida.', 'I always drink wine with my meal.'], ['A veces como pizza.', 'Sometimes I eat pizza.'], ['Estudio todos los días.', 'I study every day.']] },
    { h: 'Never works two ways', p: 'Put nunca before the verb on its own, or put no before the verb and nunca after it.', ex: [['Nunca fumo.', 'I never smoke.'], ['No fumo nunca.', 'I never smoke.']] },
    { h: 'Count the times', ex: [['una vez a la semana', 'once a week'], ['dos veces a la semana', 'twice a week'], ['los domingos', 'on Sundays']] }],
  words: ['l-frec'],
  ex: [{ id: 'a', type: 'tr', title: 'Your routine in Spanish', own: true, items: `
I always drink coffee. | {[Yo] siempre bebo/[Yo] siempre tomo/Siempre yo bebo/[Yo] bebo siempre} café
Sometimes I eat pizza. | {A veces [yo] como pizza/[Yo] como pizza a veces}
They study every day. | {[Ellos] estudian/[Ellas] estudian} {todos los días/a diario}
We never swim. | {[Nosotros] nunca nadamos/[Nosotros] no nadamos nunca}
She works twice a week. | [Ella] trabaja dos veces a la semana
You often travel. (tú) | {[Tú] viajas a menudo/A menudo [tú] viajas/[Tú] a menudo viajas}
I hardly ever watch television. | {[Yo] rara vez veo [la] televisión/Rara vez [yo] veo [la] televisión/[Yo] casi nunca veo [la] televisión}
On Sundays we eat with the family. | Los domingos [nosotros] comemos con la familia` }],
  write: { id: 'pedro', title: '¿Con qué frecuencia hace Pedro estas actividades?', src: ['time', '17'], p: 'Pair each frequency with an activity and write full sentences. There is no single right answer.', bank: ['hacer yoga', 'comer con la familia', 'cenar con amigos', 'hacer deporte', 'ir a clases de inglés', 'ir al teatro', 'salir con Fernando', 'Casi todos los días...', 'Una vez a la semana...', 'Dos veces a la semana...', 'Los domingos...', 'Normalmente, los viernes...', 'A veces...', 'A menudo...'], model: ['Casi todos los días Pedro hace yoga.', 'Una vez a la semana va al teatro.', 'Dos veces a la semana va a clases de inglés.', 'Los domingos come con la familia.', 'Normalmente, los viernes cena con amigos.', 'A veces sale con Fernando.', 'A menudo hace deporte.'] }, extra: [] },
{ n: 17, t: 'Know the food and the meals', es: 'La comida española', can: 'read a Spanish menu and talk about what you eat', need: [13, 16], src: [['food', '3-17']],
  learn: [
    { h: 'The Spanish eating day', t: { head: ['Meal', 'Spanish', 'What it is like'], es: 1, rows: [['Breakfast', 'el desayuno', 'Small: café con leche, toast, sweet rolls or churros'], ['Lunch', 'la comida, el almuerzo', 'The main meal, early afternoon, several courses'], ['Snack', 'la merienda', 'Between lunch and dinner'], ['Dinner', 'la cena', 'The evening meal']] } },
    { h: 'Lunch comes in courses', t: { head: ['Order', 'Spanish', 'Typical dishes'], es: 1, rows: [['1', 'los entrantes', 'Cheese, Serrano ham, pan con tomate'], ['2', 'el primer plato', 'Salad, soup such as sopa de ajo, vegetables'], ['3', 'el segundo plato', 'Fish, shellfish or meat'], ['4', 'el postre', 'Fruit, flan, ice cream, then coffee']] }, tip: 'Bread, water and wine are usually on the table throughout.' },
    { h: 'Facts from the lecture', p: 'Tortilla in Spain is a potato omelette, not a flatbread. Spain is the world\'s largest olive oil producer. Saffron is a key ingredient of paella. Sherry takes its name from the city of Jerez.' }],
  words: ['l-comidas', 'l-desayuno', 'l-carta'],
  read: [{ id: 'aiko', title: 'Aiko and Luisa plan breakfast', src: ['food', '14'], lines: [['Aiko', 'Desayunamos en mi casa este sábado.', "Let's have breakfast in my home this Saturday."], ['Luisa', 'Me parece bien. ¿Qué desayunan ustedes usualmente?', 'Sounds good. What do you usually eat for breakfast?'], ['Aiko', 'Comemos pescado, arroz y sopa.', 'We eat fish, rice and soup.'], ['Luisa', '¿Pescado para el desayuno?', 'Fish for breakfast?'], ['Aiko', 'Sí, también comemos ensalada.', 'Yes, we eat salad, too.'], ['Luisa', 'Pues yo puedo traer jugo de naranja.', 'Well, I can bring orange juice.'], ['Aiko', 'No te preocupes, nosotros siempre tomamos té verde.', "Don't worry, we always drink green tea."], ['Luisa', 'Está bien, me gusta probar comidas variadas.', 'Okay, I like to try different foods.']] },
    { id: 'luis', title: '¿Dónde comes?', src: ['food', '17'], lines: [['Luis', '¿Dónde comes hoy? ¿En casa o en un restaurante?', 'Where are you eating today? At home or in a restaurant?'], ['Isabel', 'En un restaurante. ¿Comemos juntos entonces?', 'In a restaurant. Shall we eat together then?'], ['Luis', 'Sí, ¿por qué no? ¿Pero dónde?', 'Yes, why not? But where?'], ['Isabel', '¿Ves aquel restaurante al otro lado de la calle? Hay un menú barato y bueno.', 'Do you see that restaurant across the street? There is a cheap, good set menu.'], ['Luis', 'De primero hay ensalada, sopa o paella. Todos los jueves hacen paella.', 'For the first course there is salad, soup or paella. They make paella every Thursday.'], ['Isabel', '¿Qué hay de segundo?', 'What is there for the second course?'], ['Luis', 'Carne, huevos o pescado. Y de postre, fruta y helado.', 'Meat, eggs or fish. And for dessert, fruit and ice cream.'], ['Isabel', 'Bien. Yo tomo paella y después pescado.', "Good. I'll have paella and then fish."], ['Luis', 'Yo también tomo paella y luego chuleta con patatas. ¿Bebemos vino?', "I'll have paella too, and then a chop with potatoes. Shall we drink wine?"], ['Isabel', 'Sí. Yo siempre bebo vino con la comida.', 'Yes. I always drink wine with my meal.'], ['Luis', '¡Camarero, por favor!', 'Waiter, please!']] }],
  ex: [{ id: 'a', type: 'mc', title: 'Did you catch it?', own: true, items: `
What is the main meal of the day in Spain? | *la comida | el desayuno | la cena
What is a tortilla in Spain? | *a potato omelette | a corn flatbread | a sweet roll
Which course do soups and salads belong to? | *el primer plato | el segundo plato | el postre
¿Qué comen Aiko y su familia para el desayuno? | *pescado, arroz y sopa | churros con chocolate | huevos y tocino
¿Qué día hacen paella en el restaurante? | *los jueves | los lunes | los sábados
¿Qué toma Isabel de segundo? | *pescado | chuleta con patatas | huevos
What do you say to people who are eating? | *¡Buen provecho! | ¡Salud! | ¡Felicitaciones!` }], extra: ['comida', 'frutas'] },
{ n: 18, t: 'Order in a restaurant', es: 'Pedir en un restaurante', can: 'handle a whole restaurant visit, from the table to the bill', need: [15, 17], src: [['order', '2-13']],
  learn: [
    { h: 'A visit in seven moments', t: { head: ['Moment', 'You say', 'English'], es: 1, rows: [['Book', 'Quiero hacer una reservación para dos personas el sábado a las nueve, por favor.', "I'd like to make a reservation for two on Saturday at nine, please."], ['Arrive', 'Buenas noches. Una mesa para dos, por favor.', 'Good evening. A table for two, please.'], ['Drink', 'Para mí, un agua sin gas, por favor.', 'For me, a still water, please.'], ['Order', 'Va a ser una hamburguesa para él y para mí la ensalada.', "It's going to be a burger for him and the salad for me."], ['Ask', '¿Lleva queso? ¿Es picante?', 'Does it have cheese? Is it spicy?'], ['Dessert', '¿Qué postres tienen?', 'What desserts do you have?'], ['Pay', 'Disculpa, la cuenta, por favor.', 'Excuse me, the bill, please.']] } },
    { h: 'Con and sin do a lot of work', ex: [['con hielo', 'with ice'], ['sin hielo', 'without ice'], ['¿Lo pueden hacer sin chile?', 'Can you make it without chilli?']] },
    { h: 'Good to know', p: 'Direct phrases like "quiero" are normal in Spanish. Add por favor and you will never sound rude. The menú del día is a set lunch at a good price, usually Monday to Friday.', ex: [['¡Panza llena, corazón contento!', 'A full stomach makes a happy heart!']] }],
  words: ['l-rest', 'l-pedir', 'l-camarero', 'l-ingred'],
  ex: [{ id: 'a', type: 'mc', title: 'Role play: choose your reply', own: true, items: `
Buenas noches. ¿Tiene una reservación? | *Sí, a nombre de García. | Sí, para llevar. | No, solo efectivo.
¿Le traigo algo de beber? | *Un agua sin gas, por favor. | La cuenta, por favor. | Estamos listos.
¿Está listo para ordenar? | *Necesitamos unos minutos más. | Buenas noches. | Con tarjeta.
La sopa lleva chile. | *¿Lo pueden hacer sin chile? | ¿Aceptan tarjetas? | ¿A nombre de quién?
¿Todo está bien? | *Todo bien, gracias. | Una mesa para dos. | Sin hielo, gracias.
¿Algo más? | *¿Puedo ver el menú de postres? | Buenos días. | Es la una y media.
Aquí tiene la cuenta. | *¿Puedo pagar con tarjeta? | ¿Es picante? | ¿Qué recomienda?` }, { id: 'b', type: 'tr', title: 'Say it yourself', src: ['order', '5-12'], items: `
Make a reservation for 8 people on Saturday at 9pm. | {Quiero/Me gustaría} hacer una {reservación/reserva} para ocho personas el sábado a las nueve [de la noche]
A table for two, please. | Una mesa para dos, por favor
Can I see the menu? | Puedo ver {el menú/la carta}
What do you recommend? | Qué {recomienda/recomiendas}
For me, a still water, please. | Para mí, un agua sin gas, por favor
Does it have nuts? | Lleva nueces
Is it spicy? | {Es picante/Pica}
Can I pay by card? | Puedo pagar con tarjeta
The bill, please. | La cuenta, por favor` }],
  write: { id: 'cena', title: 'Write your own restaurant scene', own: true, p: 'Eight to ten lines, from "Buenas noches" to the bill.', bank: ['Camarero: Buenas noches...', 'Tú: Una mesa para...', 'Camarero: ¿Está listo para ordenar?', 'Tú: Para mí...', 'Tú: La cuenta, por favor.'] }, extra: ['cubiertos', 'dinero'], fix: ['"Buenas trades" is buenas tardes, and "porfavor" is two words.', '"¿Hablas más despacio?" is now "¿Puede hablar más despacio?", the polite request.'] },
];
