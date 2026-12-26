/* code|name|capital (left out where there is more than one or it is disputed) */
export const ATLAS = `
af|Afghanistan|Kabul
al|Albania|Tirana
dz|Algeria|Algiers
ad|Andorra|Andorra la Vella
ao|Angola|Luanda
ag|Antigua and Barbuda|St. John's
am|Armenia|Yerevan
at|Austria|Vienna
az|Azerbaijan|Baku
bh|Bahrain|Manama
bd|Bangladesh|Dhaka
bb|Barbados|Bridgetown
by|Belarus|Minsk
be|Belgium|Brussels
bt|Bhutan|Thimphu
ba|Bosnia and Herzegovina|Sarajevo
bw|Botswana|Gaborone
bn|Brunei|Bandar Seri Begawan
bg|Bulgaria|Sofia
bf|Burkina Faso|Ouagadougou
bi|Burundi|Gitega
cv|Cape Verde|Praia
kh|Cambodia|Phnom Penh
cm|Cameroon|Yaoundé
cf|Central African Republic|Bangui
td|Chad|N'Djamena
cn|China|Beijing
km|Comoros|Moroni
cg|Republic of the Congo|Brazzaville
cd|DR Congo|Kinshasa
hr|Croatia|Zagreb
cy|Cyprus|Nicosia
cz|Czechia|Prague
dk|Denmark|Copenhagen
dj|Djibouti|
dm|Dominica|Roseau
tl|East Timor|Dili
eg|Egypt|Cairo
gq|Equatorial Guinea|
er|Eritrea|Asmara
ee|Estonia|Tallinn
sz|Eswatini|
et|Ethiopia|Addis Ababa
fi|Finland|Helsinki
fr|France|Paris
ga|Gabon|Libreville
gm|The Gambia|Banjul
ge|Georgia|Tbilisi
de|Germany|Berlin
gh|Ghana|Accra
gr|Greece|Athens
gn|Guinea|Conakry
gw|Guinea-Bissau|Bissau
hu|Hungary|Budapest
is|Iceland|Reykjavík
in|India|New Delhi
id|Indonesia|
ir|Iran|Tehran
iq|Iraq|Baghdad
ie|Ireland|Dublin
il|Israel|
it|Italy|Rome
ci|Ivory Coast|Yamoussoukro
jp|Japan|Tokyo
jo|Jordan|Amman
kz|Kazakhstan|Astana
ke|Kenya|Nairobi
xk|Kosovo|Pristina
kw|Kuwait|Kuwait City
kg|Kyrgyzstan|Bishkek
la|Laos|Vientiane
lv|Latvia|Riga
lb|Lebanon|Beirut
ls|Lesotho|Maseru
lr|Liberia|Monrovia
ly|Libya|Tripoli
li|Liechtenstein|Vaduz
lt|Lithuania|Vilnius
lu|Luxembourg|
mg|Madagascar|Antananarivo
mw|Malawi|Lilongwe
my|Malaysia|Kuala Lumpur
mv|Maldives|Malé
ml|Mali|Bamako
mt|Malta|Valletta
mr|Mauritania|Nouakchott
mu|Mauritius|Port Louis
md|Moldova|Chișinău
mc|Monaco|
mn|Mongolia|Ulaanbaatar
me|Montenegro|Podgorica
ma|Morocco|Rabat
mz|Mozambique|Maputo
mm|Myanmar|Naypyidaw
na|Namibia|Windhoek
np|Nepal|Kathmandu
nl|Netherlands|Amsterdam
ne|Niger|Niamey
ng|Nigeria|Abuja
kp|North Korea|Pyongyang
mk|North Macedonia|Skopje
no|Norway|Oslo
om|Oman|Muscat
pk|Pakistan|Islamabad
ps|Palestine|
ph|Philippines|Manila
pl|Poland|Warsaw
pt|Portugal|Lisbon
qa|Qatar|Doha
ro|Romania|Bucharest
ru|Russia|Moscow
rw|Rwanda|Kigali
sm|San Marino|
st|São Tomé and Príncipe|
sa|Saudi Arabia|Riyadh
sn|Senegal|Dakar
rs|Serbia|Belgrade
sc|Seychelles|Victoria
sl|Sierra Leone|Freetown
sg|Singapore|
sk|Slovakia|Bratislava
si|Slovenia|Ljubljana
so|Somalia|Mogadishu
za|South Africa|
kr|South Korea|Seoul
ss|South Sudan|Juba
es|Spain|Madrid
lk|Sri Lanka|
sd|Sudan|Khartoum
se|Sweden|Stockholm
ch|Switzerland|Bern
sy|Syria|Damascus
tw|Taiwan|
tj|Tajikistan|Dushanbe
tz|Tanzania|Dodoma
th|Thailand|Bangkok
tg|Togo|Lomé
tn|Tunisia|Tunis
tr|Turkey|Ankara
tm|Turkmenistan|Ashgabat
ug|Uganda|Kampala
ua|Ukraine|Kyiv
ae|United Arab Emirates|Abu Dhabi
gb|United Kingdom|London
uz|Uzbekistan|Tashkent
va|Vatican City|
vn|Vietnam|Hanoi
ye|Yemen|Sanaa
zm|Zambia|Lusaka
zw|Zimbabwe|Harare
ar|Argentina|Buenos Aires
bs|The Bahamas|Nassau
bz|Belize|Belmopan
bo|Bolivia|
br|Brazil|Brasília
ca|Canada|Ottawa
cl|Chile|Santiago
co|Colombia|Bogotá
cr|Costa Rica|San José
cu|Cuba|Havana
do|Dominican Republic|Santo Domingo
ec|Ecuador|Quito
sv|El Salvador|San Salvador
gd|Grenada|St. George's
gt|Guatemala|Guatemala City
gy|Guyana|Georgetown
ht|Haiti|Port-au-Prince
hn|Honduras|Tegucigalpa
jm|Jamaica|Kingston
mx|Mexico|Mexico City
ni|Nicaragua|Managua
pa|Panama|Panama City
py|Paraguay|Asunción
pe|Peru|Lima
kn|Saint Kitts and Nevis|Basseterre
lc|Saint Lucia|Castries
vc|Saint Vincent and the Grenadines|Kingstown
sr|Suriname|Paramaribo
tt|Trinidad and Tobago|Port of Spain
us|United States|Washington, D.C.
uy|Uruguay|Montevideo
ve|Venezuela|Caracas
au|Australia|Canberra
fj|Fiji|Suva
ki|Kiribati|Tarawa
mh|Marshall Islands|Majuro
fm|Micronesia|Palikir
nr|Nauru|
nz|New Zealand|Wellington
pw|Palau|Ngerulmud
pg|Papua New Guinea|Port Moresby
ws|Samoa|Apia
sb|Solomon Islands|Honiara
to|Tonga|Nukuʻalofa
tv|Tuvalu|Funafuti
vu|Vanuatu|Port Vila
gb-eng|England|
gb-sct|Scotland|
gb-wls|Wales|
hk|Hong Kong|
mo|Macau|
pr|Puerto Rico|
gl|Greenland|
fo|Faroe Islands|
bm|Bermuda|
ky|Cayman Islands|
gi|Gibraltar|
aw|Aruba|
cw|Curaçao|
im|Isle of Man|
je|Jersey|
gg|Guernsey|`.trim().split("\n").map(line => line.split("|"));
