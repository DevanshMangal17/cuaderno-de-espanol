// English for lines that were Spanish-only in the notes. Shown under the Spanish everywhere.
const TR = {}; `
dieciocho = eighteen
veinticinco = twenty-five
cuarenta y cuatro = forty-four
ciento uno = one hundred and one
trescientos = three hundred
indio = Indian man
india = Indian woman
indios = Indians
indias = Indian women
mexicano = Mexican man
mexicana = Mexican woman
mexicanos = Mexicans
mexicanas = Mexican women
español = Spanish man
española = Spanish woman
españoles = Spaniards
españolas = Spanish women
japonés = Japanese man
japonesa = Japanese woman
japoneses = Japanese people
japonesas = Japanese women
alemán = German man
alemana = German woman
alemanes = Germans
alemanas = German women
francés = French man
francesa = French woman
franceses = French people
francesas = French women
Hay una playa muy hermosa. = There is a very beautiful beach.
Hay diez habitaciones. = There are ten rooms.
Nosotros estamos sentados. = We are sitting down.
La televisión está sobre la mesa. = The television is on the table.
Yo estoy estudiando para el examen. = I am studying for the exam.
Estoy enfermo. = I am sick.
Yo estoy muy contento. = I am very happy.
Hay un banco a la vuelta. = There is a bank around the corner.
El banco está a la vuelta. = The bank is around the corner.
El banco es muy grande. = The bank is very big.
La habitación es muy bonita. = The bedroom is very pretty.
Hay una cama y dos mesitas de noche. = There is a bed and two bedside tables.
La cama está entre dos mesitas de noche. = The bed is between two bedside tables.
La cama tiene cuatro almohadas de color blanco y azul. = The bed has four white and blue pillows.
hablo = I speak
hablas = you speak
habla = he/she speaks
hablamos = we speak
habláis = you all speak
hablan = they speak
bebo = I drink
bebes = you drink
bebe = he/she drinks
bebemos = we drink
bebéis = you all drink
beben = they drink
vivo = I live
vives = you live
vive = he/she lives
vivimos = we live
vivís = you all live
viven = they live
quiero = I want
quieres = you want
quiere = he/she wants
queremos = we want
queréis = you all want
quieren = they want
puedo = I can
puedes = you can
puede = he/she can
podemos = we can
podéis = you all can
pueden = they can
pido = I ask for
pides = you ask for
pide = he/she asks for
pedimos = we ask for
pedís = you all ask for
piden = they ask for
los entrantes = appetizers
el primer plato = first course
el segundo plato = second course
el postre = dessert
Son las dos. = It's two o'clock.
Es la una y veinte. = It's 1:20.
Son las siete y seis. = It's 7:06.
Son las once menos veinte. = It's 10:40.
Son las cinco y cuarto. = It's 5:15.
Son las tres y media. = It's 3:30.
Son las tres menos cuarto. = It's 2:45.
Son las tres y siete de la madrugada. = It's 3:07am.
Son las ocho y veinticinco de la mañana. = It's 8:25am.
Es la una y doce de la tarde. = It's 1:12pm.
Son las diez y diez de la noche. = It's 10:10pm.
¿Quién es Angélica? = Who is Angélica?
¿Cuántos hijos tienen Fernando y Andrea? = How many children do Fernando and Andrea have?
¿Por qué no tienen primos Miguel y Emilio? = Why don't Miguel and Emilio have cousins?
¿Quiénes son Camilo y Camila? = Who are Camilo and Camila?
Hay dos almohadas. = There are two pillows.
La maceta es de color rosa. = The plant pot is pink.
La planta está a la derecha del sofá. = The plant is to the right of the sofa.
La alfombrilla está encima de la mesa. = The rug is on top of the table.
Hay una almohada roja. = There is a red pillow.
La silla está enfrente de las cortinas. = The chair is in front of the curtains.
Las lámparas = the lamps
El suelo = the floor
La nevera = the fridge
El fregadero = the kitchen sink
La pintura = the painting
El microondas = the microwave
El horno = the oven
La maceta = the plant pot
El techo = the ceiling
La ventana (derecha) = the window (right)
Los lavabos = the washbasins
El inodoro = the toilet
La maceta (centro) = the plant pot (centre)
La bañera = the bathtub
La toalla = the towel
La ducha = the shower
El champú = the shampoo
Los libros = the books
¿Qué comen Aiko y su familia para el desayuno? = What do Aiko and her family eat for breakfast?
¿Qué día hacen paella en el restaurante? = On which day does the restaurant make paella?
¿Qué toma Isabel de segundo? = What does Isabel have for the second course?
Buenas noches. ¿Tiene una reservación? = Good evening. Do you have a reservation?
¿Le traigo algo de beber? = Can I bring you something to drink?
¿Está listo para ordenar? = Are you ready to order?
La sopa lleva chile. = The soup has chilli in it.
¿Todo está bien? = Is everything okay?
¿Algo más? = Anything else?
Aquí tiene la cuenta. = Here is the bill.
La maceta debajo del ventana. = The plant pot is under the window.
Las espejos son altas. = The mirrors are tall.
Los lavabos estan de color gris. = The washbasins are grey.
La ducha está a la izquierda de la inodoro. = The shower is next to the toilet. Check the side too.
Hay los champus debajo del ducha. = There are shampoos under the shower.
Las libros son encima del inodoro. = The books are above the toilet.
yo / leer / revista = I read a magazine
nosotros / comer / pizza = We eat pizza
ellos / aprender / rápido = They learn quickly
tú / beber / café = You drink coffee
ellos / ver / una película en el cine = They watch a film at the cinema
vosotros / correr / en el parque por la mañana = You all run in the park in the morning
los niños / comprender / la lección del profesor = The children understand the teacher's lesson
tú / responder / las preguntas del examen = You answer the exam questions
nosotros / ver / la televisión después de cenar = We watch television after dinner
`.trim().split('\n').forEach(l => { const i = l.indexOf(' = '); TR[l.slice(0, i)] = l.slice(i + 3); });
const EN = {
'2a': 'You are a student|They are students|I am a student|We are students|You are a student (formal)|You all are students|She is a student|You all are students (formal)|He is a student|They are students (feminine)',
'3a': 'I am from India|We are from Australia|She is from the United States|You all are French (feminine)|He is from Germany|They are Italian|They are Spanish (feminine)|You are Japanese',
'6a': 'I have a dog|You have a sister|He has a bicycle|We have two cats|You all are hungry|You all are sleepy (formal)|They have an interesting book',
'10b': 'I am from Madrid, but I am studying in London|The concert is today|You all are in the shop|We are from Canada|You are very kind|They are very tired today|My computer is a Dell|We are waiting|Ángela is in love with her boyfriend|His uncles and aunts are not poor',
'10c': 'In the classroom there is a dictionary|It is an English and Spanish dictionary. The dictionary is on the desk|Is there a cafeteria in the hotel?|Yes, the cafeteria is on the first floor and it is very good|Is there a currency exchange here?|No, there isn\'t one here, but there is a bank around the corner|Is the bank around the corner the National Bank?|No, the bank around the corner is the International Bank|In the classroom there is a map. It is a map of Mexico|The map is on the wall|The teacher is from Guatemala and is in the classroom with us|There are many Guatemalan students in the class',
'10d': 'In my room there is a lamp that is white and green and is on the table|There are many athletes who are athletic and are at the Olympics|There are four children who are in my class, and they are very annoying|At the cinema there is a film that is a scary one|In the river there is a stone that is very big and is on top of the algae|The secretary is very punctual. She is always in her office before eight|Where are the Spanish books?|There are some books in my office|I am ready to go home, I am very tired|Where is there a free desk?',
'11b': 'There are three pillows|The chair is ... of the sofa|The table is in front of the sofa|There are two plants|The flowers are white|There is a grey rug|The floor is brown',
'11c': 'The cabinets are white|The fridge is opposite the table|The chairs are under the table|There are two lamps|The microwave is above the oven|There is a fridge to the left of the cabinets',
'12a': 'We buy the newspapers|They dance very well|I speak Hindi|You all wash the clothes|You all need more time|She sends letters to her friends|The students study every day|Many people pass through here|Pedro and Juan work at the university|You paint in the museum',
'12b': 'I admire him a lot|My parents earn a lot of money|I don\'t like these songs|You all sing very well!|Where do you celebrate your birthday?|We walk along the street|They sign the documents|I don\'t smoke|My grandparents don\'t drink alcohol',
'13a': 'I eat bread for breakfast|You drink orange juice|He reads an interesting book|We learn Spanish together|You all run in the park every day|They watch television at night',
'13c': 'You open the window|I print a map of Tijuana|The employees receive information about the company|We go out every night|Prices always go up|You all live in Zaragoza|She writes messages to her boyfriend|I cover the pan with a lid|You all never go out|The boy opens his presents',
'13d': 'They don\'t allow it|You all don\'t interrupt|I write|You cover|You live|We describe|Roberto and his wife applaud|Those boys attend|We open',
'13e': 'I travel to Spain in September|You sing at the party|They drink coffee with milk|We live in Mumbai|You all run in the park on Sundays|I learn Spanish at an academy|You dance very well|They eat fish|We write a letter|She travels a lot|You all open the door',
};
