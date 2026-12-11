import json, re

EN = """
ability absence absolute abstract academic accepted accident accurate achieve acquire
address advance adverse adviser against airport alcohol already amazing amended
analysis ancient another antenna anxious apology apparent appeal appear applied
appoint approach approve archive argument arrival article artistic assemble assembly
assess assist assume athlete attempt attend attitude attract auction audience
author autumn available average awareness balance balloon banking barrier battery
because become bedroom behavior believe benefit beside between billion biology
blanket boundary bracket bravery breadth bridge brilliant brother budget builder
building bulletin burden business cabinet calculate calendar campaign candidate capacity
capture careful carrier category ceiling central century certain challenge chamber
chapter character charity cheaper chemical chicken children chocolate circular citizen
classic cleaner climate climbing clothing coastal collect college combine comfort
command comment commercial company compare compete complaint complete complex computer
concept concern concert conclude concrete condition conduct conference confidence confirm
conflict connect consider consist constant construct contact contain content contest
context continue contract contrast control convert correct cottage council counter
country couple courage create creative credit critical crossing cultural culture
current curtain customer damage dealing debate decade december decided decline
decorate decrease default defense define degree deliver demand denied depart
depend deposit describe desert design desire desktop despite destroy detail
develop device dialogue diamond digital dinner direct director disagree disaster
discount discover discuss disease display distance distinct divide doctor document
dollar domain domestic double download dragon drawing driving during earlier
eastern economy edition educate effect effort either electric element elephant
eleven eligible emerge emotion emphasis empire employ enable energy engage
engine engineer english enough ensure entire entrance episode equipment escape
essential establish estimate ethical evening eventually evidence evolve example
exchange excited exclude execute exercise exhibit expand expect expert explain
explore export express extend external extract fabric facility factor factory
failure family famous fantasy farmer fashion fasten father feature february
federal feeling festival fiction fifteen figure filter finance finding finger
finish fiscal fitness flavor flight flower fluent folder follow foreign
forest forget formal format former fortune forward fossil foster foundation
freedom freeze frequent friend frontier frozen function funding funeral furniture
future gallery garden gateway gather gender general generic genuine gesture
ginger global glucose golden government grammar graphic grateful greatest grocery
ground growth guarantee guidance guitar habitat handling handbook happen harbor
hardware harmony harvest headline health hearing heavily height helicopter helmet
heritage highway history holiday hollow honest homework horizon hospital hostel
household housing however hundred hungry hunter husband hydrogen identify identity
ignore illegal illness illustrate imagine impact import improve include income
increase indeed indicate industry infant inform initial injury inside insight
inspire install instance instead institute insulin insurance integer intend interest
interior internal internet interpret interview introduce invest invite involve island
jacket january jewelry journal journey judgment jungle junior justice justify
keeper kettle keyboard kidney kingdom kitchen knowledge ladder language laptop
lately lateral laughter launch lawyer leader league lecture legacy legend
leisure length lesson letter liberty library license lighter likely limited
linear liquid listen literal literature little living located location lonely
longer lookout luxury machine magazine magnet maintain majority manage manager
mandate manner manual manufacture mapping marble margin marine market marriage
massive master matches material matter maximum meadow meaning measure mechanic
medical medicine medium meeting melody member memory mention merchant message
method middle midnight migrate mileage military mineral minimal minimum minister
minority mirror mission mistake mixture mobile moderate modern modest modify
module moment monitor monthly monument morning mortgage mostly mother motion
motive mountain movement multiple museum musical mystery nation national native
natural nature nearby nearly necessary negative neighbor neither nervous network
neutral nevertheless newsletter newspaper nobody nominal normal northern nothing
notice notion november nowhere nuclear number object observe obtain obvious
occasion occupy october office officer official online opening operate opinion
opponent opportunity oppose option orange ordinary organic organize origin outdoor
output outside overall overcome overlap overseas oxygen package painting parade
parent parking partial partner passage passenger patient pattern payment peaceful
penalty people pepper percent perfect perform perhaps period permanent permit
person personal phrase physical picture planet planning plastic platform player
pleasant please pleasure plenty pocket poetry police policy political pollution
popular population portion position positive possible potato potential poverty powder
powerful practical practice praise prayer precise predict prefer prepare presence
present preserve pressure prevent previous primary princess principal principle priority
prison private probably problem procedure proceed process produce product profession
profile profit program progress project promote prompt proper property proposal
propose protect protein protest provide public publish punish purchase purpose
pursue quality quantity quarter question quickly quiet racing railway random
rarely rather rating reader reading reality realize reason rebuild recall
receive recent recipe record recover reduce reflect reform refuse regard
region regular reject relate relation release relevant relief religion remain
remember remind remote remove repeat replace report represent request require
research reserve resident resist resolve resource respect respond response result
retail retain retire return reveal revenue review reward rhythm routine
safety salary sample satellite satisfy saturday saving scale scene schedule
scheme scholar school science screen script search season second secret
section sector secure select senior sentence separate september sequence series
serious service session settle several severe shadow should shoulder shower
signal silent silver similar simple simply single sister situation skill
slight small smart smile smoke social society software soldier solution
somebody somehow someone something sometimes somewhat sound source southern space
special species specific speech spirit spread spring square stability standard
statement station status steady storage straight strange strategy stream street
strength stress stretch strike string strong structure struggle student studio
subject submit success sudden suffer suggest summer sunday supply support
suppose surface surprise surround survey survive suspect sweet switch symbol
system tackle tailor talent target teacher teaching technique technology telephone
television temperature temporary tension terrible territory terror theater theory
therapy thirty thought thousand threat throat through ticket timber together
tomorrow tonight topic total touch tough toward tower tradition traffic
transfer transform transition translate transport travel treatment trend trial
triumph trouble tunnel typical ultimate unable understand uniform unique united
universe university unknown unless unusual update upgrade useful vacation valley
valuable variable variety various vehicle venture version vessel veteran village
violence virtual visible vision visitor visual volume wealth weapon weather
website wedding weekend weight welcome welfare western whether while
white whole window winner winter wisdom withdraw within without witness wonder
wooden worker writer yellow yesterday yourself
"""

AM = """
ትምህርት ትምህርቶች ቤተመጽሐፍት መጽሐፍ መጽሐፍት ተማሪ ተማሪዎች አስተማሪ አስተማሪዎች መምህር
መምህራን ቤት ቤቶች መንገድ መንገዶች ጎዳና ጎዳናዎች ከተማ ከተሞች መንደር
መንደሮች አገር አገሮች ሕዝብ ሕዝቦች ማኅበረሰብ ማኅበረሰቦች መንግሥት መንግሥታት ፓርላማ
ፓርላማዊ ሕግ ሕጎች ፍርድ ፍርዶች ፍትሕ ፍትሐዊ ሰላም ሰላማዊ ጦርነት
ጦርነቶች ወታደር ወታደሮች ፖሊስ ፖሊሶች ሆስፒታል ሆስፒታሎች ሐኪም ሐኪሞች ነርስ
መድኃኒት መድኃኒቶች ሕክምና ቀዶጥገና ጤና ጤናማ ስፖርት ስፖርተኛ ጨዋታ ጨዋታዎች
ውድድር ውድድሮች ሽልማት ሽልማቶች ድል ሽንፈት ቡድን ቡድኖች አሰልጣኝ ተጫዋች
ተጫዋቾች ስታዲየም መድረክ መድረኮች ሙዚቃ ሙዚቀኛ ዘፈን ዘፈኖች ጭፈራ ቲያትር
ፊልም ፊልሞች ስነጥበብ ሥዕል ሥዕሎች ሐውልት ሐውልቶች ቤተመንግሥት ቤተክርስቲያን መስጊድ
መስጊዶች በዓል በዓላት ሰርግ ሰርጎች ትዳር ቤተሰብ ቤተሰቦች ጋብቻ ልደት
ልደቶች ሞት ሐዘን ደስታ ደስተኛ ፍቅር ፍቅራዊ ጓደኛ ጓደኞች ጓደኝነት
ትብብር አንድነት እኩልነት ነፃነት ሰብአዊነት ርኅራኄ ትዕግሥት ታማኝነት ትጋት ተስፋ
ስኬት ውድቀት ዕድል ዕድሎች ጊዜ ጊዜያት ቀን ቀናት ሳምንት ሳምንታት
ወር ወራት ዓመት ዓመታት ሰዓት ሰዓታት ደቂቃ ደቂቃዎች ሰከንድ ጠዋት
ማታ ምሽት ጉዞ ጉዞዎች ተጓዥ ተጓዦች መኪና መኪናዎች አውቶቡስ ባቡር
ባቡሮች አውሮፕላን አውሮፕላኖች መርከብ መርከቦች ብስክሌት ብስክሌቶች ፈረስ ፈረሶች አህያ
በሬ በሬዎች በግ በጎች ዶሮ ዶሮዎች ወፍ ወፎች አሳ አሦች
አንበሳ አንበሶች ዝሆን ዝሆኖች ጉማሬ ጉማሬዎች ውሻ ውሾች ድመት ድመቶች
አይጥ አይጦች ንብ ንቦች ቀጭኔ ቀጭኔዎች ግመል ግመሎች ዘንዶ ዘንዶዎች
ዛፍ ዛፎች አበባ አበቦች ሣር ተራራ ተራሮች ወንዝ ወንዞች ሐይቅ
ሐይቆች ባሕር ባሕሮች ውቅያኖስ ደመና ደመናዎች ዝናብ በረዶ ነፋስ ነፋሳት
ፀሐይ ጨረቃ ከዋክብት ምድር ሰማይ አየር እሳት ውሃ በረሃ ጫካ
ጫካዎች ሜዳ ሜዳዎች ኮረብታ ኮረብታዎች ሸለቆ ሸለቆዎች ዋሻ ዋሻዎች ዓለት
ዓለቶች አፈር ማዕድን ማዕድናት ዘር ዘሮች ሰብል ሰብሎች አረም አረሞች
እንጨት እንጨቶች ቅጠል ቅጠሎች ሥር ሥሮች ፍሬ ፍሬዎች ቡና ሻይ
ወተት ማር ዳቦ እንጀራ ምግብ ምግቦች ስጋ አትክልት አትክልቶች ፍራፍሬ
ፍራፍሬዎች ምስር ሽምብራ ጤፍ ስንዴ ገብስ በቆሎ ሩዝ ማሽላ ሰሊጥ
ቅቤ ዘይት ራስ ፀጉር ዓይን ዓይኖች ጆሮ ጆሮዎች አፍንጫ አፍ
ጥርስ ምላስ አንገት እጅ እጆች እግር እግሮች ልብ ሳንባ ጨጓራ
አንጀት ኩላሊት ጉበት አጥንት አጥንቶች ደም ቆዳ ጡንቻ ጡንቻዎች አንጎል
በር በሮች መስኮት መስኮቶች ጣሪያ ጣሪያዎች ወለል ግድግዳ ግድግዳዎች ወንበር
ወንበሮች ጠረጴዛ ጠረጴዛዎች አልጋ አልጋዎች ትራስ ብርድልብስ ልብስ ልብሶች ቀሚስ
ቀሚሶች ሱሪ ሱሪዎች ጫማ ጫማዎች ካባ ካባዎች ቀለም ቀለሞች መስታወት
መስታወቶች ሳሙና ፋና ማንኪያ ማንኪያዎች ስለት ቢላዋ ቢላዎች ሳህን ሳህኖች
ኩባያ ኩባያዎች ብርጭቆ ብርጭቆዎች ማሰሮ ማሰሮዎች ቅርጫት ቅርጫቶች ምንጣፍ ምንጣፎች
መጋረጃ መጋረጃዎች መብራት መብራቶች ስልክ ስልኮች ሬዲዮ ቴሌቪዥን ኮምፒውተር ላፕቶፕ
ካሜራ ካሜራዎች ቁልፍ ቁልፎች ሳጥን ሳጥኖች ማስቀመጫ ወረቀት ወረቀቶች እርሳስ
እርሳሶች ብዕር ብዕሮች ማስታወሻ ማስታወሻዎች ማህተም ፎቶግራፍ ፎቶግራፎች ካርታ ካርታዎች
ሰነድ ሰነዶች ፋይል ፋይሎች ፕሮግራም ሶፍትዌር ኢንተርኔት ዌብሳይት ኢሜይል መረጃ
መረጃዎች ዳታቤዝ ሲስተም ኔትወርክ ቴክኖሎጂ ሳይንስ ምርምር ምርምሮች ሙከራ ሙከራዎች
ውጤት ውጤቶች ትንተና ስሌት ሒሳብ ጂኦሜትሪ ፊዚክስ ኬሚስትሪ ባዮሎጂ ታሪክ
ጂኦግራፊ ሥነጥበብ ፍልስፍና ማኅበራዊ ባህላዊ ታሪካዊ ፖለቲካዊ ኢኮኖሚያዊ ሕጋዊ መንግሥታዊ
አካባቢያዊ ሳይንሳዊ ትምህርታዊ ሥራ ሥራዎች ሠራተኛ ሠራተኞች አሠሪ አሠሪዎች ቀጣሪ
ቀጣሪዎች ደመወዝ ደመወዞች ጥቅም ጥቅሞች ኪሳራ ኪሳራዎች ትርፍ ትርፎች ንግድ
ንግዶች ነጋዴ ነጋዴዎች ገበያ ገበያዎች ሱቅ ሱቆች ፋብሪካ ፋብሪካዎች ኢንዱስትሪ
ኩባንያ ኩባንያዎች ድርጅት ድርጅቶች ቢሮ ቢሮዎች ማኔጅመንት አስተዳደር አስተዳዳሪ ኃላፊ
ኃላፊዎች ኃላፊነት ተጠያቂነት ውሳኔ ውሳኔዎች ስብሰባ ስብሰባዎች ሪፖርት ሪፖርቶች ፕሮጀክት
ፕሮጀክቶች በጀት በጀቶች ዕቅድ ዕቅዶች ስትራቴጂ ፖሊሲ ፖሊሲዎች ሥርዓት ሥርዓቶች
ደንብ ደንቦች ስምምነት ስምምነቶች ውል ውሎች ማስረጃ ማስረጃዎች ምስክር ምስክሮች
ዳኛ ዳኞች ጠበቃ ጠበቆች እስረኛ እስረኞች ወንጀል ወንጀሎች ወንጀለኛ ወንጀለኞች
"""

OM = """
barnoota barumsa barataa barsiisaa barsiiftuu barattoota barsiisota manoota namoota
dubbii dubbiiwwan hojii hojiiwwan hojjetaa hojjettoota qonna qonnaan midhaan biqiltuu
biqiltoota mukkeen bishaan lafa lafoo biyya biyyoota magaalaa magaalaawwan baadiyyaa
ganda gandoota maatii maatiwwan abbaa haadha obboleessa obboleettii ilmaan intaloota
harkaan miilaan mataan onneen dhiigaan foona buddeena bunaan aannan dhadhaa sukkaara
soogidda bishinga kitaabota waraqaa waraqaawwan qalamoota maqoota guyyoota halkanii
ganamaa waaree galgala torbanoota waggoota daqiiqaa sochiiwwan kutaalee dareewwan
afaanota haasaa dubbachuu barreessuu dubbisuu dhaggeeffachuu barachuu barsiisuu hojjechuu
nyaachuu dhuguu rafuu deemsisuu fiiguu sochoosuu taphachuu sirreessuu qulqulleessuu
bilcheessuu bitachuu gurguruu kaffaluu fudhachuu kennuu eeguu barbaaduu argachuu beekuu
hubachuu yaadachuu dagachuu jaallachuu jibbuu gargaaruu gaafachuu deebisuu banuu cufuu
suphuu cabsuu muruu baasuu galchuu dabaluu baayisuu qooduu safaruu madaaluu qorachuu
filachuu tokkummaa nagaa fayyaa jaalala sabaa aadaa seenaa duudhaa amantii amantaa
seerota mirgoota dirqamoota bilisummaa walqixxummaa kabajaa ulfina abdii gammachuu
gaddaa aarii soda qalbii sammuu yaadota yaadannoo afuura jireenyaa dhaloota ijoollee
gaheessaa umurii yeroo yeroowwan dhaabbata dhaabbattoota waldaa waldaalee garee
gareewwan miseensa miseensota aangoo hayyama eeyyama ragaa murtii murtee falmii
marii waliigaltee waliigalteewwan araara araarsa diinummaa michuu michoota fira
firoota ollaa ollaawwan dargaggoo dargaggoota jaarsa jaarsummaa dubartii dubartoota
dhiira dhiirota uumaa uumama bosona bosonoota badda baddoota laga lagoota gaara
gaarreen gammoojjii gammoojjiwwan qilleensa aduu urjii urjiilee samii samiiwwan
rooba roobni cabbii bubaa dhukkuba dhukkuboota yaalaa yaalota hospitaala hospitaalota
doktora doktoroota narsii narsiiwwan qulqullina nyaata dhugaatii abaaboo abaaboowwan
citaa citoota sanyii sanyiiwwan oomisha oomishoota gabaa gabaawwan bakka bakkeewwan
aanaa aanaalee godina godinoota naannoo naannolee mootummaa mootummaawwan bulchiinsa
filannoo filannoowwan sagantaa sagantaawwan pirojektii pirojektoota baajata herrega
herregoota maallaqa baankii baankiiwwan daldala soorata uffata konkolaataa konkolaattoota
baaburaa baaburoota xiyyaaraa xiyyaaroota doonii dooniiwwan biskileetii biskileetiiwwan
farda fardeen harree harreewwan loon hoolaa hooloota lukkuu lukkuuwwan simbiraa
simbiroota qurxummii qurxummiwwan leenca leencota arba arboota bineensa bineensota
waraabessa waraabessota yeeyoo yeeyoota adurree adurreewwan saree sareewwan hantuuta
hantuutota caasaa caasoota gurra funyaan ilkaan arraba morma somba kalee tiruu
lafee lafeewwan gogaa irree balbala foddaa foddaawwan diirree dallaa barcuma barcumoota
minjaala minjaalota siree sireewwan boraatii boraatiiwwan saanii saaniiwwan kubbaayaa
kubbaayaawwan televizhiinii raadiyoo kompiitara telefoni moobayila interneetii
weebsaayitii imeelii daataa sisteemii netwoorkii teknoolojii sayinsii ji'oomitirii
"""

AM2 = """
ሐሳብ ሐሳቦች ምክንያት ምክንያቶች ምርጫ ምርጫዎች ግምገማ ግምገማዎች ምርመራ
ምርመራዎች ምልክት ምልክቶች መመሪያ መመሪያዎች መግለጫ መግለጫዎች ማብራሪያ ማብራሪያዎች
ማስታወቂያ ማስታወቂያዎች ስልጠና ስልጠናዎች ልምምድ ልምምዶች ምሳሌ ምሳሌዎች ምእራፍ
ምእራፎች አንቀጽ አንቀጾች አረፍተነገር ቃል ቃላት ፊደል ፊደላት ስም ስሞች
ግስ ግሶች ቅጥያ ቅጥያዎች ስድስት ሰባት ስምንት ዘጠኝ አስር ሃያ
ሠላሳ አርባ ሃምሳ ስድሳ ሰባ ሰማንያ ዘጠና መቶ ሺህ ሚሊዮን
ቀድሞ አሁን በኋላ ዛሬ ነገ ትናንት ቀኝ ግራ ላይ ታች
ውስጥ ውጭ ፊት ጀርባ ጎን ብዙ ጥቂት ሁሉ ሁሉም ማንም
ምንም የትም መቼም በጣም እንደገና ወዲያውኑ በቀስታ በአንድነት እሺ አዎ
ይቅርታ አመሰግናለሁ እንኳንደህናመጣህ እንባ ሳቅ ፈገግታ ፍርሃት ብስጭት ቅናት
ጥንካሬ ድክመት ብልሃት ጥበብ ድፍረት ትጋት ትዕግሥት ንቃት ቅልጥፍና ትክክለኛነት
ግልጽነት ተግባራዊነት ምቾት ደህንነት ጤናማነት ውበት ሙቀት ብርድ መነሻ መድረሻ
መጨረሻ መጀመሪያ ማዕከል ዙሪያ አቅጣጫ መንገደኛ ተመላሽ መውጫ መግቢያ ማቆሚያ
ትኬት ትኬቶች ፓስፖርት ፓስፖርቶች ፈቃድ ፈቃዶች ቪዛ ቪዛዎች ተግባር ተግባሮች
ተግባራት ምስጢር ምስጢሮች ምክር ምክሮች እርዳታ እርዳታዎች ድጋፍ ድጋፎች ስልጣን
ስልጣኖች መብት መብቶች ግዴታ ግዴታዎች ፍላጎት ፍላጎቶች ምኞት ምኞቶች ጥያቄ
ጥያቄዎች መልስ መልሶች ጥሪ ጥሪዎች ውይይት ውይይቶች ክርክር ክርክሮች ዝምታ
ድምጽ ድምጾች ሐረግ ሐረጎች ጽሑፍ ጽሑፎች መጽሔት መጽሔቶች ጋዜጣ ጋዜጦች
ዜና ዜናዎች ርዕስ ርዕሶች አምድ አምዶች ገጽ ገጾች ሽፋን ሽፋኖች
እትም እትሞች ቅጂ ቅጂዎች ስሪት ስሪቶች ማሻሻያ ማሻሻያዎች መማር መስራት መጻፍ
ማንበብ መናገር ማዳመጥ ማሰብ መረዳት መርዳት መጠየቅ መመለስ መክፈት መዝጋት
መግዛት መሸጥ መክፈል መውሰድ መስጠት መጠበቅ መፈለግ ማግኘት ማወቅ መረሳት
መውደድ መጠላት መሳቅ መጮህ መጫወት መሮጥ መራመድ መብረር መዋኘት መቀመጥ
መቆም መተኛት መነሳት መውረድ መወጣት ተቋም ተቋማት አገልግሎት አገልግሎቶች ምርት
ምርቶች ጥራት መጠን ዋጋ ዋጋዎች ቅናሽ ቅናሾች ክፍያ ክፍያዎች ደረሰኝ
ደረሰኞች ሂሳብ ሂሳቦች ባንክ ባንኮች ብር ሳንቲም ሳንቲሞች ቁጠባ ቁጠባዎች
ብድር ብድሮች ኢንቨስትመንት ኢንቨስትመንቶች ጉምሩክ ታክስ ታክሶች ግብር ግብሮች መጋዘን
መጋዘኖች ክምችት ክምችቶች ጭነት ጭነቶች ማጓጓዣ መርከበኛ ግብይት ግብይቶች ሽያጭ
ግዢ ተፈጥሮ ሀብት ሀብቶች ጥበቃ እንክብካቤ ልማት ምርምር ፕሮግራም አጀንዳ አጀንዳዎች ስትራቴጂያዊ አፈጻጸም ክትትል ምዘና
ማህበረሰባዊ ኢኮኖሚያዊ አካባቢ ጥበቃ ሰብአዊ መብት ዓለም ዓለማዊ
ምርጥ ምርጦች ተመራጭ ተመራጮች ማሳደግ ማሳካት ማስተማር ማስተካከል ማስተዋል ማስተዋወቅ
ማስፋፋት ማሻሻል ማቀድ ማቋቋም ማበረታታት ማነጋገር ማከናወን ማዕቀፍ ማስተባበር ማስታገስ
ማስወገድ ማሳወቅ ማሳየት ማቅረብ መተባበር መለዋወጥ መግባባት መወያየት መስማማት መለየት
መመዘን መገምገም መመርመር መፈተሽ መሞከር መጠገን መሻሻል መለወጥ መጨመር መቀነስ
መከፋፈል መለካት መመዝገብ እቅድ እቅዶች ፕላን ፕላኖች አላማ አላማዎች
ተልዕኮ ተልዕኮዎች ራዕይ ራዕዮች እሴት እሴቶች መርህ መርሆች ሥነምግባር ብቃት
ብቃቶች ክህሎት ክህሎቶች ተሞክሮ ተሞክሮዎች ደረጃ ደረጃዎች ማዕረግ ማዕረጎች ውጤታማ
ውጤታማነት
"""

OM2 = """
dubbifamaa qubee barruulee galmee kaardii lakkoofsa shallaggii gosa biqila hidda baala
daakuu hurrii qoricha dhukkubsataa durbii mucaa gurbaa daandii lammii saba haala
sababa wanta waan heenyaa guddaa xinnaa bareedaa badaa beekumsa fedhii yaada
carraa hiree lixa baha kaaba kibba ganama amala safara qabeenya liqii faayidaa
miidhaa dhufeenya dandeettii safuu eenyummaa gulummaa boonsaa cimaa salphaa ulfaataa
"""

def clean(text, minlen):
    out, seen = [], set()
    for w in text.split():
        w = w.strip()
        if not w or w in seen or len(w) < minlen:
            continue
        seen.add(w)
        out.append(w)
    return out

en = clean(EN, 6)[:500]
am = clean(AM + " " + AM2, 4)[:500]
om = [w for w in clean(OM + " " + OM2, 5) if re.fullmatch(r'[a-z]+', w)]

# Plural forms for Oromo nouns, built from the singular only.
extra = []
DONE = ('oota', 'ota', 'ootni', 'wwan', 'lee', 'ootaa')
for w in om:
    if w.endswith(DONE):
        continue
    if w.endswith('ii'):
        extra.append(w + 'wwan')
    elif w.endswith('aa'):
        extra.append(w + 'wwan')
    elif w.endswith('a'):
        extra.append(w[:-1] + 'oota')
    elif w.endswith('i'):
        extra.append(w + 'wwan')
seen = set(om)
for w in extra:
    if w not in seen and len(w) >= 5:
        seen.add(w)
        om.append(w)
om = om[:500]

print('counts', len(en), len(am), len(om))
print('am sample', am[:10], am[-10:])

def js_array(words):
    return json.dumps(words, ensure_ascii=False)

public = """// Long word pool for the typing games: 500 words for each language.
// Loaded before geez-map.js on the game pages.
window.GAME_WORDS = {
  am: %s,
  en: %s,
  om: %s
};
""" % (js_array(am), js_array(en), js_array(om))

open('public/typing-games/game-words.js', 'w', encoding='utf-8', newline='\n').write(public)

lib = """// Long word pool for the typing games: 500 words for each language.
const GAME_WORDS = {
  am: %s,
  en: %s,
  om: %s
};

export default GAME_WORDS;
""" % (js_array(am), js_array(en), js_array(om))

open('lib/game-words.js', 'w', encoding='utf-8', newline='\n').write(lib)
print('files written')
