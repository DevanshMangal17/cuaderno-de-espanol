// Course content. One card per line:  Spanish | English | picture | note
// A note starting with "was:" records the wording in the original set before a spelling fix.
const UNITS = [
  { n: 1, name: 'Hola Español', sets: ['profesiones', 'dato-personal', 'preguntas', 'ser', 'saludos', 'paises', 'colores', 'estaciones', 'meses', 'dias', 'adjetivos', 'ser-frases'] },
  { n: 2, name: 'Al aeropuerto y en la ciudad', sets: ['estaciones', 'transporte', 'lugares', 'senales', 'aeropuerto'] },
  { n: 3, name: 'En el restaurante y el supermercado', sets: ['comida', 'frutas', 'cubiertos'] },
  { n: 4, name: 'Reservando en el hotel/Airbnb', sets: ['tesoro', 'airbnb', 'muebles'] },
  { n: 5, name: 'Mi familia y yo', sets: ['familia', 'profesiones', 'adjetivos'] },
  { n: 6, name: 'De compras y dinero', sets: ['ropa', 'dinero'] },
  { n: 7, name: 'El tiempo y la salud', sets: [] },
];
const RAW = {
'profesiones': ['Las profesiones', 'Professions', `
actor / actriz | actor / actress | 🎭
arquitecto/a | architect | 📐
peluquero/a | hairdresser | 💇
bombero/a | fireman | 🧑‍🚒
cocinero/a | cook | 🧑‍🍳
dentista | dentist | 🦷
médico/a | doctor | 🩺
abogado/a | lawyer | ⚖️
enfermero/a | nurse | 💉
pintor/a | painter | 🎨
secretario/a | secretary | 🗂️
cantante | singer | 🎤
estudiante / alumno/a | student | 🎒
profesor/a | teacher | 🧑‍🏫
camarero/a | waiter | 🍽️
trabajador/a | worker | 👷
científico/a | scientist | 🔬
policía | police officer | 👮
hombre / mujer de negocios | businessman / businesswoman | 💼
ingeniero/a | engineer | ⚙️
contable | accountant | 🧮`],
'dato-personal': ['El dato personal', 'Personal data', `
nombre, (primer/segundo) apellido | (first/second) name
señor, señora, señores | Mr., Mrs., gentlemen
firmar | to sign | ✍️
llamarse | to be called
dirección, correo electrónico | address, email | 📧
calle, avenida, paseo, plaza, piso, número, código postal | street, avenue, boulevard, square, floor, number, postal code | 📍
casa, habitación | house, room | 🏠
país, ciudad, pueblo | country, city, town | 🗺️
vivir | to live
número de teléfono | phone number | ☎️
móvil | mobile (phone) | 📱
lugar de nacimiento | place of birth
fecha de nacimiento | date of birth | 🎂
nacionalidad | nationality
extranjero | foreigner
español, alemán, mexicano, japonés, marroquí | Spanish, German, Mexican, Japanese, Moroccan
ser de Laos/de Bali/de Mozambique | to be from Laos/Bali/Mozambique
edad | age
niño, chico, joven, viejo | child, boy, young person, old person
tener (número cardinal)/muchos/pocos años | to be (number)/many/few years old
hombre, mujer | man, woman
niño, niña, chico, chica, señor, señora | boy, girl, gentleman, lady
estado civil | marital status | 💍
soltero, casado, viudo, separado, divorciado | single, married, widowed, separated, divorced
marido, mujer | husband, wife
pasaporte, carné de identidad/de conducir | passport, identity/driver's license | 🛂
tarjeta de estudiante/de la biblioteca | student/library card | 🪪
año, mes | year, month | 🗓️
nuevo, viejo | new, old
tener (número cardinal) meses/años | to be (number) months/years old`],
'preguntas': ['Preguntas comunes', 'Common questions', `
¿Cómo te llamas? / ¿Cómo se llama? | Me llamo (name)
¿Cómo estás? | Estoy bien, ¿y tú? | | was: Estoy bien, y tu?
¿De dónde eres? (Where are you from?) | Soy de... (I am from...)
¿Dónde vives? (Where do you live?) | Vivo en... (I live in...) | | was: ¿Donde vives?
¿Cuántos años tienes? (How old are you) | Tengo quince años.
¿Cuál es tu número de teléfono? | Mi número de teléfono es... | | was: ¿Cúal es…
¿Cuál es tu película favorita? (What is your favourite movie) | Mi película favorita es Back to the Future | | was: ¿Cúal es tu pelicula…
¿Qué día es hoy? | Hoy es...
¿Cuál es tu comida favorita? | Mi comida favorita es pizza. | | was: ¿Cúal es…
¿A qué te dedicas? | Soy profesora de español.
¿Cuándo es tu cumpleaños? (When is your birthday) | Mi cumpleaños es el (number) de (month) | | was: ¿Cuando es…
¿Cuál es tu deporte favorito? (Favourite sport) | Mi deporte favorito es fútbol | | was: ¿Cúal es…`, 'es'],
'ser': ['Ser verb', 'To be', `
Yo soy | I am
Tú eres | You are (informal)
Él es | He is
Ella es | She is
Usted es | You are (formal)
Nosotros somos | We are
Vosotros sois | You all are (informal)
Ellos son | They are (masculine)
Ellas son | They are (feminine)
Ustedes son | You all are (formal)`],
'saludos': ['Saludos y despedidas', 'Greetings and goodbyes', `
Hola | Hello | 👋
Buenos días | Good Morning | 🌅
Buenas tardes | Good Afternoon | ☀️
Buenas noches | Good Night | 🌙
Cómo estás | How are you (informal)
Cómo está usted | How are you (formal)
¿Qué tal? | What's up
Bien, ¿y tú? (Bien, ¿y Ud.?) | Good, and you?
Muy bien | Very Good | 😀
No muy bien | Not very good | 😕
Mal | Bad | 🙁
Muy mal | Very bad | 😫
Más o menos | More or less
Mucho gusto | Nice to meet you | 🤝
Encantado/a | Nice to meet you | 🤝
El gusto es mío | The pleasure is mine
Adiós | Goodbye | 👋
Nos vemos | See you
Hasta luego | See you later
Hasta mañana | See you tomorrow
Hasta pronto | See you soon
Por favor | please | 🙏
Gracias | Thank you
De nada | You're welcome
Cómo te llamas | What is your name
Me llamo | My name is
De dónde eres | Where are you from
Soy de | I'm from
Cuántos años tienes | How old are you
Tengo quince años | I am 15 years old
Es un placer | It's a pleasure | | was: Its a pleasure
Igualmente | Likewise
¿Cuál es tu apellido? | What is your last name?`],
'paises': ['Países y nacionalidades', 'Countries & nationalities', `
India | India | 🇮🇳
indio, india | Indian | 🇮🇳
Estados Unidos (EE.UU.) | United States of America | 🇺🇸
americano/a | American (M/F) | 🇺🇸
Japón | Japan | 🇯🇵
japonés/japonesa | Japanese (M/F) | 🇯🇵 | was: japones/japonesa
Francia | France | 🇫🇷
francés/francesa | French (M/F) | 🇫🇷 | was: frances/francesa
Italia | Italy | 🇮🇹
italiano, italiana | Italian | 🇮🇹
Alemania | Germany | 🇩🇪
alemán, alemana | German | 🇩🇪
Rusia | Russia | 🇷🇺
ruso, rusa | Russian | 🇷🇺
México | Mexico | 🇲🇽
mexicano, mexicana | Mexican | 🇲🇽
Argentina | Argentina | 🇦🇷
argentino, argentina | Argentinian | 🇦🇷
España | Spain | 🇪🇸
español/a | Spanish | 🇪🇸
Inglaterra | England | 🇬🇧
inglés, inglesa | English | 🇬🇧`],
'colores': ['Los colores', 'Colours', `
rojo/a | red | 🟥
azul | blue | 🟦
amarillo, amarilla | yellow (m), yellow (f) | 🟨
rosa | pink | 🌸
negro/a | black (m/f) | ⬛
blanco, blanca | white (m), white (f) | ⬜
marrón | brown | 🟫
gris | grey | 🐘
naranja | orange | 🟧
violeta/morado | violet/purple | 🟪
verde | green | 🟩 | tip: This card was blank in the original set. Green was the missing colour, so it is filled in here.`],
'estaciones': ['Las estaciones', 'Seasons', `
El verano | Summer | ☀️
El invierno | Winter | ❄️
La primavera | Spring | 🌷
La lluvia | Monsoon | 🌧️ | tip: "La lluvia" literally means rain. The season itself is "la temporada de lluvias" or "el monzón".
El otoño | fall, autumn | 🍂`],
'meses': ['Los meses del año', 'Months of the year', `
enero | January | ⛄
febrero | February | ❤️
marzo | March | 🍀
abril | April | ☔
mayo | May | 🌸
junio | June | ☀️
julio | July | 🎆
agosto | August | 🏖️
septiembre | September | 🍂
octubre | October | 🎃
noviembre | November | 🍗
diciembre | December | ❄️`],
'dias': ['Los días de la semana', 'Days of the week', `
lunes | Monday
martes | Tuesday
miércoles | Wednesday
jueves | Thursday
viernes | Friday
sábado | Saturday
domingo | Sunday`],
'adjetivos': ['Los adjetivos', 'Adjectives', `
bajo, baja, bajos, bajas | Short
alto, alta, altos, altas | Tall
gordo, gorda, gordos, gordas | Fat
delgado, delgada, delgados, delgadas | Thin
bonito/bonita | Beautiful
feo/fea | Ugly
guapo/guapa | good-looking
nuevo/nueva | New
viejo/vieja | Old
fácil, fáciles | Easy
difícil | Difficult
tonto/tonta | Silly
inteligente, inteligentes | Intelligent`],
'ser-frases': ['Ser verb + frases', 'Ser verb + sentences', `
Yo soy | I am
Yo soy de (place) | I am from
Tú eres | You are
Usted es | You are (formal)
Él es | He is
Ella es | She is
Nosotros somos | We are
Vosotros sois | You all are
Ellos son, ellas son | They are
Ustedes son | You all are (formal)
Ella es de Argentina. | She is from Argentina. | 🇦🇷
Nosotros somos de México | We are from Mexico | 🇲🇽 | was: …de Mexico
Ellos/Ellas son de India | They are from India | 🇮🇳
Él es de España. | He is from Spain. | 🇪🇸
Tú eres de los Estados Unidos. | You are from the United States. | 🇺🇸
Ella es cantante. | She is a singer | 🎤 | was: She is a a singer
Nosotros somos dentistas | We are dentists. | 🦷
Usted es ingeniero/a | You are (formal) an engineer | ⚙️ | was: Used es ingeniero/a
Vosotros sois contables | You all are accountants | 🧮
Él es bombero | He is a fireman. | 🧑‍🚒
Soy estudiante de español. | I am a Spanish student | 🎒
Mi amigo es peluquero | My friend is a hairdresser | 💇
Mis amigos son médicos | My friends are doctors | 🩺
Harvey es abogado | Harvey is a lawyer | ⚖️
Harvey y Mike son abogados | Harvey and Mike are lawyers | ⚖️
Donna es secretaria | Donna is a secretary | 🗂️
Micheal es gerente | Micheal is a manager | 💼
Amy es policía | Amy is a police officer | 👮
Ted es arquitecto. | Ted is an architect. | 📐
Max es camarera. | Max is a waitress | 🍽️
Joey es actor. | Joey is an actor | 🎭
Monica es cocinera | Monica is a chef | 🧑‍🍳
Jay es hombre de negocios | Jay is a businessman | 💼
Ryan es secretario | Ryan is a secretary | 🗂️`],
'transporte': ['El transporte', 'Transportation', `
el avión | The plane | ✈️
el bote/barco | The boat | ⛵
la bicicleta | The bicycle | 🚲
la motocicleta, moto | The motorcycle | 🏍️
la canoa | The canoe | 🛶
la lancha | The motor boat | 🚤
el camión de bomberos | The fire truck | 🚒
el metro | The subway | 🚇
el autobús/el bus / camioneta | The bus | 🚌
el camión | The truck | 🚚
el automóvil | The car | 🚗
el taxi | The taxi | 🚕
el tren | The train | 🚆
el cohete | The rocket | 🚀
el transporte público | public transportation | 🚏
el transporte | transportation
a pie | by foot | 🚶`],
'lugares': ['Lugares de la ciudad', 'Places in town', `
el aeropuerto | airport | 🛫
el banco | bank | 🏦
la biblioteca | library | 📚
el café | café | ☕
el centro comercial | shopping center | 🛍️ | was: el centro commercial
el cine | movie theater | 🎬
la estación de tren | train station | 🚉
la escuela | school | 🏫
la estación de autobuses | bus station | 🚌
el estadio | stadium | 🏟️
la farmacia | pharmacy | 💊
el mercado | market | 🧺
el hospital | hospital | 🏥
el hotel | hotel | 🏨
la iglesia | church | ⛪
la librería | book store | 📖
la panadería | bakery | 🥖
el museo | museum | 🏛️
el parque | park | 🌳
el restaurante | restaurant | 🍽️
el supermercado | supermarket | 🛒
Yo voy | I go
Tú vas | you go
Él va | he goes
Ella va | She goes
Nosotros vamos | we go
Vosotros vais | you all go | | was: Vosotros váis
Ellos van | they (m) go
Ellas van | they go (f)`],
'senales': ['Señales de la ciudad', 'City signs', `
Salida | Exit | 🚪
Entrada | Entrance
Prohibido estacionar | No parking
Alto / Stop | Stop | 🛑
Calle sin salida | Dead end
Zona peatonal | Pedestrian zone | 🚶
Prohibido el paso | No entry | ⛔
Obras viales | Roadworks | 🚧
Velocidad máxima | Maximum speed
Estacionamiento | Parking | 🅿️
Autopista | Highway | 🛣️
Gasolinera | Gas station | ⛽
Hospital | Hospital | 🏥
Policía | Police station | 🚓
Oficina de turismo | Tourist office | ℹ️
Centro ciudad | City center | 🏙️
Zona escolar | School zone | 🚸
Prohibido fumar | No smoking | 🚭
Metro | Subway / Underground | 🚇
Parada de autobús | Bus stop | 🚏
Taxi libre / ocupado | Taxi free / occupied | 🚕`],
'aeropuerto': ['En el aeropuerto', 'At the airport', `
la aerolínea | airline
el control de seguridad | security checkpoint | 🛃
el equipaje, maleta | luggage, suitcase | 🧳
el mostrador de facturación | the check-in counter/desk
el pasajero | passenger
la puerta de embarque | boarding gate, departure gate
la sala de embarque | departure lounge | 💺
la terminal | terminal (transport)
el vuelo | flight | ✈️
a bordo | aboard, on board
el cinturón de seguridad | seatbelt (security belt)
el asistente de vuelo / La azafata | flight attendant, stewardess
el aterrizaje | landing (plane) | 🛬 | was: to land (plane). El aterrizaje is the noun; the verb is aterrizar.
la aduana | customs | 🛃
pasaporte | the passport | 🛂
el despegue | takeoff (plane) | 🛫 | was: to take off (plane). El despegue is the noun; the verb is despegar.
la tarjeta de embarque | boarding pass
el billete/ el boleto | airplane ticket | 🎫
el retraso | delay | ⏰
la cinta de equipaje | baggage conveyor belt | 🛄
las llegadas | flight arrivals | 🛬
las salidas | departures/exits | 🛫
el carrito de equipaje | luggage cart
cabina, asiento, ventanilla | Cabin, Seat, Window seat | 💺
el vuelo directo | direct flight
el vuelo con escala | flight with stop-overs
el viaje de ida y vuelta | round-trip journey | 🔁`],
'comida': ['La comida', 'Meals of the day & food', `
la carne | the meat | 🥩
el pollo | the chicken | 🍗
el pescado | the fish | 🐟
el jamón | the ham | 🍖
el tocino | the bacon | 🥓
los camarones | the shrimp | 🦐
el chorizo | the sausage | 🌭
el huevo | the egg | 🥚
el pavo | the turkey | 🦃
el queso | the cheese | 🧀
las verduras/los vegetales | vegetables, greens | 🥦
los frijoles | the beans | 🫘
la comida | the food | 🍲
el desayuno | the breakfast | 🍳
el almuerzo | the lunch | 🥪
la merienda | the snack | 🥨
la cena | the supper/dinner | 🍝
el postre | the dessert | 🍮
las frutas | the fruits | 🍇
el aceite de oliva | The olive oil | 🫒
el atún | the tuna | 🐟
el azúcar | the sugar
la sopa | The soup | 🍜
la sal | the salt | 🧂
el pastel | The Cake | 🍰
la mantequilla | The butter | 🧈
el helado | The ice cream | 🍨
la galleta | The cookie | 🍪
los dulces | candy, sweets | 🍬
el primer plato | first course | 🥗
el segundo plato | second course, main course | 🍛
chocolate caliente | hot chocolate | ☕
patatas fritas | french fries | 🍟`],
'frutas': ['Frutas y verduras', 'Fruits and vegetables', `
kiwi | kiwi | 🥝
plátano | Banana | 🍌
fresa | Strawberry | 🍓
naranja | Orange | 🍊
uvas | Grapes | 🍇
piña | Pineapple | 🍍
manzana | Apple | 🍎
durazno | Peach | 🍑
mango | Mango | 🥭
pera | Pear | 🍐
zanahoria | carrot | 🥕
tomate | Tomato | 🍅
maíz | corn | 🌽
pepino | cucumber | 🥒
lechuga | lettuce | 🥬
cebolla | onion | 🧅
patata | potato | 🥔
espinaca | spinach | 🌿
pimiento | pepper | 🫑
apio | celery
champiñón | mushroom | 🍄`],
'cubiertos': ['Los cubiertos', 'Cutlery', `
el plato | plate | 🍽️
el vaso | glass (cold) | 🥛
el tenedor | fork | 🍴
el cuchillo | knife | 🔪
la cuchara, la cucharita | spoon, tablespoon | 🥄
la taza | cup | ☕
el platillo | saucer
la servilleta | napkin
los cubiertos | cutlery | 🍴`],
'tesoro': ['Búsqueda del tesoro', 'Treasure hunt vocabulary', `
planta | plant | 🪴
techo | ceiling
ventana | window | 🪟
cortinas | curtains
cafetería | cafeteria | ☕
comida | food, meal | 🍲
trabajo en equipo | teamwork | 🤝 | was: to work in a team. That is the verb phrase "trabajar en equipo".
gabinetes | cabinets | 🗄️
estante | bookshelf | 📚
armario | wardrobe, Closet
flores | flowers | 💐
leer | to read | 📖
agua | water | 💧
espejo | Mirror | 🪞`],
'airbnb': ['Frases para Airbnb', 'Phrases for Airbnb', `
Hola, ¿En qué puedo ayudarte? | Hi, how can I help you?
Hola, estoy interesado/a en su alojamiento. | Hello, I'm interested in your accommodation.
¿Hay disponibilidad para estas fechas? | Is there availability for these dates? | 🗓️
Sí, tenemos disponibilidad para estas fechas. | Yes, We have availability for these dates | | was: Si, tenemos…
¿Cuál es el precio por noche? | What is the price per night? | 💶
¿Está incluido el WiFi / la limpieza / las toallas? | Is WiFi/cleaning/towels included? | 📶
¿Hay cocina equipada? | Is there an equipped kitchen? | 🍳
¿Cómo es el proceso de check-in? | How is the check-in process?
¿Puedo hacer self check-in? | Can I do self check-in? | 🔑
¿Puedo cancelar sin costo? | Can I cancel free of charge?
Perfecto, quiero reservar este alojamiento. | Perfect, I would like to book this place.
¿A qué hora es el check-in y el check-out? | What time is check-in and check-out? | 🕒`],
'muebles': ['Muebles, habitaciones y servicios', 'Furniture, rooms and amenities', `
habitación | Room
baño | Bathroom | 🛁
cocina | Kitchen | 🍳
cama | Bed | 🛏️
silla | Chair | 🪑
mesa | Table
armario | Wardrobe/Closet
sofá | Sofa/Couch | 🛋️
ducha | Shower | 🚿
WiFi | WiFi | 📶
aire acondicionado | Air conditioning
calefacción | Heating | 🔥
toallas | Towels
cocina equipada | Equipped kitchen | 🍳
lavadora | Washing machine | 🧺
balcón | Balcony
piscina | Pool | 🏊
llave | Key | 🔑
precio por noche | Price per night | 💶
reserva | Reservation/Booking | 🗓️
huésped | Guest
cancelación gratuita | Free cancellation
estancia | Stay
depósito de seguridad | security deposit
anfitrión | host`],
'familia': ['La familia', 'Family', `
mi padre | My father | 👨
mi madre | my mother | 👩
mi hermano | my brother | 👦
mi hermana | my sister | 👧
mi abuelo | my grandfather | 👴
mi abuela | my grandmother | 👵
mi tío | my uncle
mi tía | my aunt
mi primo | my cousin brother
mi prima | my cousin sister
mi esposo | my husband | 🤵
mi esposa | My wife | 👰
mi hijo | my son | 👦
mi hija | my daughter | 👧
mi cuñado | My brother-in-law
mi cuñada | my sister-in-law
mi suegro/suegra | my father/mother in law
mi yerno/nuera | my son-in law / daughter-in-law
mis padres | my parents | 👫
mis hijos | my children
mis hermanos | my siblings
mis tíos | my aunts and uncles
mis abuelos | my grandparents
mis primos | my cousins
mis padrinos | my godparents
padrastro/madrastra | stepfather/stepmother
hermanastro/hermanastra | stepbrother/stepsister`],
'ropa': ['La ropa', 'Clothing', `
una camiseta | a t shirt | 👕
una camisa | a shirt | 👔
una blusa | a blouse | 👚
un suéter | a sweater
una chaqueta | a jacket | 🧥
un traje | a suit | 🤵
un vestido | a dress | 👗
una falda | a skirt
pantalones cortos | shorts | 🩳
pantalones | pants | 👖
jeans | jeans | 👖
un traje de baño | a swimsuit | 🩱
una bufanda | a scarf | 🧣
una gorra | a baseball cap | 🧢
un sombrero | a hat | 👒
calcetines | socks | 🧦
zapatos | dress shoes | 👞
sandalias | sandals | 👡
botas | boots | 👢
un cinturón | a belt
lentes | glasses | 👓
gafas de sol | sunglasses | 🕶️
una sudadera | a sweatshirt or hoodie
un reloj | a watch | ⌚
aretes | earrings
una pulsera | a bracelet
un collar | a necklace | 📿
un anillo | a ring | 💍
guantes | gloves | 🧤
caro, cara | expensive | 💎
barato, barata | cheap | 🏷️`],
'dinero': ['El dinero', 'Money', `
dinero | Money | 💰
efectivo | Cash | 💵
monedas | Coins | 🪙
centavos | Cents
tarjeta de crédito | credit card | 💳
tarjeta de débito | debit card | 💳
cuenta | Bill (how much you owe) | 🧾
cheque | Check
la billetera | Wallet | 👛
cartera | Purse | 👜
precio | Price | 🏷️
dólar | Dollar | 💵
dólares | Dollars | 💵 | was: Dollares = dolares
cajero automático | ATM | 🏧
el banco | Bank | 🏦
costo | Cost
pagar | To pay
gastar | To spend | 💸
¿Cuánto cuesta? | How much is it?
¿Puedo tener cambio? | Can I have change? | | was: Puedo tener cambio?
¿Cuánto dinero tienes? | How much money do you have? | | was: Cuanto dinero tienes?
Tengo __________ dólares | I have __________ dollars | | was: …dollares
¿Cuál es el precio? | What is the price? | | was: Cual es el precio?
¿A cuánto está el cambio? | How much is the exchange? | | was: A cuanto esta el cambio?
¿Cuánto vale un dólar? | What is the value of one dollar? | | was: Cuanto vale un dólar?
¿Dónde está el banco? | Where is the bank? | 🏦
¿Aceptan tarjetas de crédito? | Do you accept credit cards? | 💳
¿Aceptan tarjetas de débito? | Do you accept debit cards? | 💳`],
};
