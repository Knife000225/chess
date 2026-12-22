"use strict";
(function(){
if(!window.VoEngine||!window.VoEngine.core){window.__fail({message:"Не загрузился vorty.js — положи файл рядом с index.html и обнови страницу."});return}
if(!window.VO_OPENINGS){window.__fail({message:"Не загрузился openings.js — положи файл рядом с index.html и обнови страницу."});return}
if(!window.__APP_LOADED){window.__APP_LOADED=1}else{return}
var NL=String.fromCharCode(10),TAB=String.fromCharCode(9);
var RU={home:"Меню",play:"Игра",pult:"Пульт",open:"Дебюты",analyze:"Разбор",games:"Партии",profile:"Профиль",lead:"Лидеры",engine:"Движок",close:"Закрыть",save:"Сохранить",cancel:"Отмена",undo:"Отменить",reset:"Сброс",random:"Случайно",export:"Экспорт",import:"Импорт",copy:"Копировать",copied:"Скопировано",search:"Поиск",free:"100% бесплатно",guest:"Гость",playMenu:"Играть",playMenuS:"С ботом или по сети",playBots:"Играть с ботами",botsT:"Боты",anPlay:"Проиграть",anPause:"Пауза",newGame:"Новая партия",mode:"Режим",vsBot:"🤖 Против Vorty",selfPlay:"🤝 Сам с собой",watch:"👁 Vorty vs Vorty",color:"Ваш цвет",white:"Белые",black:"Чёрные",rnd:"Случайно",time:"Контроль времени",start:"Начать партию",yourTurn:"Ваш ход",botThink:"Vorty думает",oppThink:"Соперник думает",paused:"Пауза",pausedLong:"Часы остановлены.",resume:"Продолжить",resign:"Сдаться",draw:"Ничья",hint:"Подсказка",flip:"Перевернуть",moves:"Ходы",check:"Шах!",mateW:"Мат! Победа белых",mateB:"Мат! Победа чёрных",d50:"Ничья: 50 ходов",dRep:"Ничья: повторение",dMat:"Ничья: материал",timeout:"Время вышло",resignedS:"Партия сдана",agreedDraw:"Ничья по соглашению",noMoves:"Нет ходов",undone:"Ход отменён",offerSent:"Ничья предложена",offerAuto:"Предложение снято",appearance:"Тема сайта",accent:"Акцент",bg:"Цвет фона",autoSurf:"🎨 Панели от фона",panelC:"Цвет панелей",autoText:"🔤 Текст авто",textC:"Цвет текста",board:"Доска",lightSq:"Светлые клетки",darkSq:"Тёмные клетки",boardSize:"Размер доски",pieces:"Фигуры",whiteP:"Белые фигуры",blackP:"Чёрные фигуры",outline:"Обводка",pScale:"Размер фигур",iface:"Интерфейс",fontS:"Масштаб текста",radius:"Скругление",glow:"Свечение",grain:"Зерно",anim:"Анимация",vol:"Громкость",depth:"Глубина игры",think:"Время на ход, мс",anDepth:"Глубина разбора",trade:"Тяга к разменам",premove:"⇢ Преход",coords:"🔤 Координаты",evalBar:"📊 Полоса оценки",autoQ:"♛ Авто-ферзь",bookOn:"Дебютная книга",tactics:"🛡 Тактика",deepReview:"🔬 Глубокая проверка",dragM:"🖐 Перетаскивание",dragTouch:"На телефоне перетаскивание отключено.",dragMouse:"Зажмите фигуру и тяните.",lang:"Язык",preview:"Предпросмотр",previewNote:"Начальная позиция.",contrast:"Контраст",locked:"Нет прав",ownerNeed:"Войдите как владелец",nickReserved:"Ник зарезервирован",windowR:"Разброс рейтинга",wAny:"Любая",category:"Категория",bullet:"Пуля",blitz:"Блиц",rapid:"Рапид",classical:"Классика",rated:"Рейтинговая",unrated:"Без рейтинга",findGame:"Найти игру",searching:"Поиск…",searchCancel:"Поиск отменён",searchStatus:"Ищем соперника",mmTitle:"Нет сервера подбора",mmText:"Сервер подбора не подключён. Можно сыграть с Vorty или продолжать ожидание.",mmBot:"Играть с Vorty",mmWait:"Ждать дальше",createP:"Создать профиль",name:"Имя",lbPass:"Пароль (необязательно)",passHint:"С паролем — вход по имени и паролю.",hLoginPw:"Вход по паролю",lbLoginName:"Имя аккаунта",lbLoginPass:"Пароль",loginBtn:"Войти",localProfiles:"Локальные профили:",errNoAcc:"Аккаунт не найден на этом устройстве",errNetProfile:"Это сетевой игрок; локального аккаунта здесь нет",errNoPw:"У аккаунта нет пароля",errBadPw:"Неверный пароль",passNeed:"Аккаунт защищён паролем.",passChange:"Сменить пароль (пусто — оставить)",passConfirm:"Повторите пароль",errPassShort:"Минимум 4 символа",errPassMatch:"Пароли не совпадают",passUpdated:"Пароль обновлён",mateMissed:"пропущена защита от мата",hangPiece:"фигура под боем",avatar:"Аватар",upload:"Загрузить картинку",removeImg:"Убрать картинку",imgHint:"JPG, PNG, WebP или GIF до 8 МБ.",country:"Страна",bio:"О себе",signIn:"Войти",signOut:"Сменить профиль",delProf:"Удалить профиль",editP:"Изменить",profilesHere:"Профили на устройстве",noProfiles:"Профилей нет.",wins:"Победы",losses:"Поражения",draws:"Ничьи",gamesN:"Партий",avgAcc:"Ср. точность",streak:"Серия",achv:"Достижения",recent:"Последние партии",library:"Библиотека партий",result:"Результат",date:"Дата",opponent:"Соперник",accuracy:"Точность",opening:"Дебют",note:"Заметка",saveNote:"Сохранить",toBoard:"На доску",analyzeThis:"Разобрать",deleted:"Удалено",selected:"выбрано",emptyG:"Партий нет.",analyzeT:"Разбор партии",pastePgn:"Вставьте PGN или разберите текущую партию.",anPgn:"Разобрать PGN",anCur:"Текущую",analyzing:"идёт",pass1:"Быстрый проход",pass2:"Глубокая проверка",graph:"График преимущества",anBoard:"Просмотр партии",brilliant:"Бриллиантовый",excellent:"Превосходный",best:"Лучший ход",good:"Хороший ход",decent:"Неплохой",theory:"Теория",inacc:"Неточность",mistake:"Ошибка",blunder:"Зевок",miss:"Упущено",forced:"Вынужденный",needPgn:"Вставьте PGN",noGame:"Сначала сыграйте",openingsT:"Изучение дебютов",asWhite:"За белых",asBlack:"За чёрных",playHere:"Играть отсюда",pm:"Преход",pmSet:"Преход записан",pmCanceled:"Преход отменён",pmIllegal:"Преход невозможен",youResigned:"Вы свернули партию — сдача",oppResigned:"Соперник сдался",youWin:"Победа!",youLose:"Поражение",drawResult:"Ничья",drawIncoming:"Предлагают ничью",accept:"Принять",decline:"Отклонить",drawAccepted:"Ничья принята",oppDeclined:"Ничья отклонена",botAccepted:"Vorty принял ничью",botDeclined:"Vorty отклонил ничью",matched:"Соперник найден",bookReady:"Книга готова",bookMissing:"Книга не загрузилась",bookLines:"линий",bookFiles:"файлов",bookReload:"Перезагрузить книгу",ready:"Готово",demo:"демо",newest:"Новые",oldest:"Старые",byAcc:"По точности",byLen:"По длине",manual:"Свой порядок",allRes:"Любой результат",vAll:"Все",vWins:"Победы",vClean:"Точность >85%",vWeek:"За неделю",evalT:"Оценка",done:"готово",saveFilter:"Сохранить фильтр",tagline:"Шахматы с разбором: вероятность выигрыша, точность сторон и глубокая проверка ошибок.",themesN:"тем",boardsN:"досок",openingsN:"дебютов",continueG:"Продолжить партию",pausedS:"на паузе",runningS:"идёт",mouseHint:"🖱 Зажмите фигуру и тяните либо нажмите на неё, потом на клетку.",touchHint:"📱 Тап по фигуре → тап по клетке.",pauseHint:"⏸ Выход в меню ставит партию на паузу.",imgBad:"Нужна картинка",imgBig:"Файл больше 8 МБ",nameShort:"Имя минимум 2 символа",nameTaken:"Имя занято",restored:"Восстановлено",achA:"Первая победа",achB:"Без зевков",achC:"Знаток теории",achD:"Три победы",achE:"Серия из трёх",achF:"Марафон",achG:"Рейтинг 400",achH:"Свой стиль",discT:"⚠️ Добро пожаловать в VoChess",disc1:"Проект начинающий: рейтинг может меняться.",disc2:"В разделе «Дебюты» возможны ошибки.",disc3:"За читерство рейтинг сбрасывается до 100.",disc4:"Известные шахматисты могут получить свой ник.",discHint:"Закроется через 2.5 сек · нажмите, чтобы закрыть",cPult:"Пульт и настройки",cPultS:"Темы, доска, фигуры, язык, звук и глубина.",cOpen:"Дебюты",cOpenS:"100 дебютов с ECO и объяснением каждого хода.",cAn:"Разбор партии",cAnS:"Вероятность выигрыша, точность и категории ходов.",cProf:"Профиль",cProfS:"Аватар, ник, пароль, рейтинг и статистика.",cGames:"Библиотека партий",cGamesS:"Поиск, фильтры, заметки, разбор и отмена удаления.",cLead:"Лидеры",cLeadS:"Все игроки и их рейтинг во всех режимах.",leadT:"Лидеры",you:"это вы",ldEmpty:"Игроков нет.",ldByName:"По имени",owner:"Владелец",engineT:"Движок",engPlayer:"Игрок",engCat:"Категория",engElo:"Новый рейтинг",engApply:"Применить",engReset:"Сброс 300",engMax:"Макс 3500",engTable:"Все игроки",engName:"Игрок",applied:"Рейтинг обновлён",engPick:"Выбрать",cEng:"Движок",cEngS:"Панель владельца: рейтинги игроков.",hAcc:"Точность сторон",hReview:"Разбор по ходам",winChance:"Шанс победы",bestIs:"Лучший ход",pvLine:"Главная линия",noReview:"Разберите партию, чтобы увидеть разбор.",graphWin:"Шанс победы",graphCp:"Пешки",acpl:"ACPL",movesReviewed:"ходов разобрано",deepDone:"глубоко проверено"};
var EN={home:"Menu",play:"Play",pult:"Console",open:"Openings",analyze:"Analysis",games:"Games",profile:"Profile",lead:"Leaders",engine:"Engine",close:"Close",save:"Save",cancel:"Cancel",undo:"Undo",reset:"Reset",random:"Random",export:"Export",import:"Import",copy:"Copy",copied:"Copied",search:"Search",free:"100% free",guest:"Guest",playMenu:"Play",playMenuS:"Bot or online",playBots:"Play vs bots",botsT:"Bots",anPlay:"Play through",anPause:"Pause",newGame:"New game",mode:"Mode",color:"Colour",white:"White",black:"Black",rnd:"Random",time:"Time control",start:"Start game",yourTurn:"Your turn",botThink:"Vorty thinking",paused:"Paused",resume:"Resume",resign:"Resign",draw:"Draw",hint:"Hint",flip:"Flip",moves:"Moves",check:"Check!",appearance:"Theme",accent:"Accent",bg:"Background",board:"Board",pieces:"Pieces",iface:"Interface",lang:"Language",preview:"Preview",contrast:"Contrast",category:"Category",bullet:"Bullet",blitz:"Blitz",rapid:"Rapid",classical:"Classical",rated:"Rated",unrated:"Unrated",findGame:"Find game",searching:"Searching…",createP:"Create profile",name:"Name",avatar:"Avatar",country:"Country",bio:"About",signIn:"Sign in",wins:"Wins",losses:"Losses",draws:"Draws",gamesN:"Games",accuracy:"Accuracy",opening:"Opening",date:"Date",opponent:"Opponent",result:"Result",brilliant:"Brilliant",excellent:"Excellent",best:"Best move",good:"Good move",decent:"Decent",theory:"Theory",inacc:"Inaccuracy",mistake:"Mistake",blunder:"Blunder",miss:"Miss",forced:"Forced",youWin:"Victory!",youLose:"Defeat",drawResult:"Draw",ready:"Ready",vAll:"All",vWins:"Wins",evalT:"Eval",done:"done",leadT:"Leaders",you:"you",owner:"Owner",winChance:"Win chance",bestIs:"Best move",graphWin:"Win chance",graphCp:"Pawns",acpl:"ACPL",hAcc:"Accuracy",hReview:"Move review"};
var I18N={ru:RU,en:EN},LANGS={ru:"🇷🇺 Русский",en:"🇬🇧 English"};
var COUNTRIES=["🇷🇺 Россия","🇺🇦 Україна","🇧🇾 Беларусь","🇰🇿 Қазақстан","🇺🇸 USA","🇬🇧 UK","🇩🇪 Deutschland","🇫🇷 France","🇪🇸 España","🇮🇹 Italia","🇵🇱 Polska","🇮🇳 India","🇨🇳 中国","🇯🇵 日本","🇰🇷 한국","🌍 Other"];
var $=function(i){return document.getElementById(i)};
var esc=function(s){return String(s).replace(/[&<>"']/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]})};
var clamp=function(v,a,b){return v<a?a:v>b?b:v};
var COARSE=(window.matchMedia&&matchMedia("(pointer: coarse)").matches)||(navigator.maxTouchPoints||0)>0;
var TDEF={theme:'espresso',acc:'#ffab2e',bg:'#0b0908',autoSurf:1,surf:'#1b1511',autoText:1,text:'#ece0ca',board:'walnut',sqL:'#efd9b4',sqD:'#a97a52',piece:'staunty',pcW:'#fffaf0',pcB:'#2a211a',pcO:'#4a3524',psc:93,fs:100,rad:12,glow:60,grain:5,anim:100,size:600,coords:1,evalBar:1,motion:1,sound:1,vol:60,dragFx:1,drag:1,autoQueen:1,useBook:1,tactics:1,premove:1,deepReview:1,depth:14,think:2200,anDepth:16,trade:70};
var T=Object.assign({},TDEF);
try{var tr=localStorage.getItem('vo.theme');if(tr){var to=JSON.parse(tr);if(to&&typeof to==='object'){delete to.__proto__;Object.keys(to).forEach(function(k){if(k in TDEF)T[k]=to[k]})}}}catch(e){}
if(T.depth<10)T.depth=14;if(T.anDepth<10)T.anDepth=16;if(COARSE)T.drag=0;
var saveT=function(){try{localStorage.setItem('vo.theme',JSON.stringify(T))}catch(e){}};
var S={lang:null,mode:'bot',side:'w',tc:0,win:'50',cat:'blitz',rated:1};
try{var sr=localStorage.getItem('vo.set');if(sr)Object.assign(S,JSON.parse(sr))}catch(e){}
if(!S.lang||!I18N[S.lang]){S.lang='ru';try{var nl=navigator.languages||[navigator.language||''];for(var i=0;i<nl.length;i++){var b=String(nl[i]||'').toLowerCase().split('-')[0];if(I18N[b]){S.lang=b;break}}}catch(e){}}
S.win=String(S.win);if(['50','100','any'].indexOf(S.win)<0)S.win='50';
var saveS=function(){try{localStorage.setItem('vo.set',JSON.stringify(S))}catch(e){}};
var t=function(k){return (I18N[S.lang]&&I18N[S.lang][k])||RU[k]||k};
function pwHash(s){var h=5381,g=52711,i;for(i=0;i<s.length;i++)h=((h<<5)+h+s.charCodeAt(i))|0;for(i=s.length-1;i>=0;i--)g=((g<<5)+g+s.charCodeAt(i)*7)|0;return (h>>>0).toString(36)+"-"+(g>>>0).toString(36)}
function h2r(h){h=String(h).replace('#','');if(h.length===3)h=h.split('').map(function(c){return c+c}).join('');var n=parseInt(h,16);return[(n>>16)&255,(n>>8)&255,n&255]}
function r2h(r,g,b){return '#'+[r,g,b].map(function(v){return clamp(Math.round(v),0,255).toString(16).padStart(2,'0')}).join('')}
function mix(a,b,x){var A=h2r(a),B=h2r(b);return r2h(A[0]+(B[0]-A[0])*x,A[1]+(B[1]-A[1])*x,A[2]+(B[2]-A[2])*x)}
function lum(h){var c=h2r(h).map(function(v){v/=255;return v<=.03928?v/12.92:Math.pow((v+.055)/1.055,2.4)});return .2126*c[0]+.7152*c[1]+.0722*c[2]}
function ratio(a,b){var x=lum(a),y=lum(b);return (Math.max(x,y)+.05)/(Math.min(x,y)+.05)}
function rotate(hex,d){var c=h2r(hex),r=c[0]/255,g=c[1]/255,b=c[2]/255,mx=Math.max(r,g,b),mn=Math.min(r,g,b),h=0,s=0,l=(mx+mn)/2,dd=mx-mn;
if(dd){s=l>.5?dd/(2-mx-mn):dd/(mx+mn);h=mx===r?((g-b)/dd+(g<b?6:0)):mx===g?((b-r)/dd+2):((r-g)/dd+4);h*=60}
h=((h+d)%360+360)%360;var cc=(1-Math.abs(2*l-1))*s,x=cc*(1-Math.abs((h/60)%2-1)),m=l-cc/2,rr=0,gg=0,bb=0;
if(h<60){rr=cc;gg=x}else if(h<120){rr=x;gg=cc}else if(h<180){gg=cc;bb=x}else if(h<240){gg=x;bb=cc}else if(h<300){rr=x;bb=cc}else{rr=cc;bb=x}
return r2h((rr+m)*255,(gg+m)*255,(bb+m)*255)}
var THEMES=[{id:'espresso',n:'Espresso',bg:'#0b0908',acc:'#ffab2e',sqL:'#efd9b4',sqD:'#a97a52',pw:'#fffaf0',pb:'#2a211a',po:'#4a3524'},{id:'midnight',n:'Midnight',bg:'#070a10',acc:'#31d7f0',sqL:'#dee3e6',sqD:'#5f7d99',pw:'#f2f7ff',pb:'#1b2735',po:'#33465c'},{id:'forest',n:'Forest',bg:'#070c08',acc:'#9ede3f',sqL:'#e8f0d8',sqD:'#5f8d5a',pw:'#f4fbe8',pb:'#1d2b1c',po:'#38512f'},{id:'royal',n:'Royal',bg:'#0a0714',acc:'#a78bfa',sqL:'#e9e2f5',sqD:'#7c6a9c',pw:'#f6f0ff',pb:'#241a38',po:'#463366'},{id:'crimson',n:'Crimson',bg:'#0d0708',acc:'#ff5247',sqL:'#fbe6d4',sqD:'#a8503c',pw:'#fff2ea',pb:'#2e1512',po:'#5a2a22'},{id:'slate',n:'Slate',bg:'#0a0c0d',acc:'#7dd3fc',sqL:'#e3eaee',sqD:'#6b7c88',pw:'#f4f9ff',pb:'#1e262b',po:'#3a464d'},{id:'ocean',n:'Ocean',bg:'#04101a',acc:'#22d3ee',sqL:'#dff2fb',sqD:'#3d7f96',pw:'#effcff',pb:'#0f2b38',po:'#1d4a5c'},{id:'rose',n:'Rose',bg:'#100810',acc:'#ff4f9a',sqL:'#f8e2ee',sqD:'#9c5478',pw:'#fff0f7',pb:'#2c1424',po:'#54283f'},{id:'ember',n:'Ember',bg:'#100a06',acc:'#ff7a18',sqL:'#f5dfc0',sqD:'#96603a',pw:'#fff4e4',pb:'#2a1a10',po:'#4d3018'},{id:'jade',n:'Jade',bg:'#05100e',acc:'#2dd4bf',sqL:'#dff5ef',sqD:'#3f8577',pw:'#eefff9',pb:'#0f2b26',po:'#1d4a42'},{id:'plum',n:'Plum',bg:'#0e0714',acc:'#c084fc',sqL:'#efe4f7',sqD:'#7a5a94',pw:'#f9f0ff',pb:'#251636',po:'#452a60'},{id:'cobalt',n:'Cobalt',bg:'#060912',acc:'#5b8cff',sqL:'#dfe6f7',sqD:'#4f649c',pw:'#f0f5ff',pb:'#151f38',po:'#2a3a60'},{id:'graphite',n:'Graphite',bg:'#0c0c0d',acc:'#d4d4d8',sqL:'#e8e8ea',sqD:'#6b6b70',pw:'#fafafa',pb:'#232326',po:'#3f3f46'},{id:'sand',n:'Sand',bg:'#efe6d6',acc:'#c2711b',sqL:'#fff8ea',sqD:'#c9a26a',pw:'#fffdf7',pb:'#5a4327',po:'#8a6a3d'},{id:'paper',n:'Paper',bg:'#f4f4f2',acc:'#1f6feb',sqL:'#f7f7f5',sqD:'#9aa4b2',pw:'#ffffff',pb:'#2b3138',po:'#5b6470'},{id:'mint',n:'Mint',bg:'#e8f3ee',acc:'#0f766e',sqL:'#f4fbf7',sqD:'#7fae9f',pw:'#ffffff',pb:'#20443c',po:'#3d6b60'},{id:'lavender',n:'Lavender',bg:'#efeaf7',acc:'#7c3aed',sqL:'#f8f4ff',sqD:'#a08cc0',pw:'#ffffff',pb:'#33244d',po:'#5b4577'},{id:'peach',n:'Peach',bg:'#f7ebe4',acc:'#d9480f',sqL:'#fff5ee',sqD:'#c98f6e',pw:'#fffaf6',pb:'#4d2c1c',po:'#7a4a30'}];
var BOARDS=[{id:'walnut',n:'Walnut',l:'#efd9b4',d:'#a97a52'},{id:'lichess',n:'Lichess',l:'#dee3e6',d:'#8ca2ad'},{id:'classic',n:'Classic',l:'#ffffdd',d:'#86a666'},{id:'blue',n:'Blue',l:'#dce3eb',d:'#7d9ec0'},{id:'night',n:'Night',l:'#4c4239',d:'#2c251f'},{id:'emerald',n:'Emerald',l:'#e8f0d8',d:'#5f8d5a'},{id:'coral',n:'Coral',l:'#fbe6d4',d:'#c96f4a'},{id:'ice',n:'Ice',l:'#eef6fb',d:'#6f93ad'},{id:'purple',n:'Purple',l:'#e9e2f5',d:'#7c6a9c'},{id:'tournament',n:'Tournament',l:'#eeeed2',d:'#769656'},{id:'marble',n:'Marble',l:'#f0efe9',d:'#9c9a92'},{id:'carbon',n:'Carbon',l:'#3a3f44',d:'#22262a'},{id:'sandb',n:'Sand',l:'#f7e9cf',d:'#c2a06a'},{id:'rosewood',n:'Rosewood',l:'#f2dcc8',d:'#8c4a3c'},{id:'sky',n:'Sky',l:'#e6f2ff',d:'#5b8fc9'},{id:'mono',n:'Mono',l:'#e8e8e8',d:'#5a5a5a'},{id:'plumb',n:'Plum',l:'#f0e4f7',d:'#8a5fa8'},{id:'teal',n:'Teal',l:'#ddf5f2',d:'#3f8f86'}];
var PSETS=[{id:'vo',n:'VoChess',kind:'svg',style:'grad'},{id:'flat',n:'Flat',kind:'svg',style:'flat'},{id:'outline',n:'Line',kind:'svg',style:'outline'},{id:'neo',n:'Geo',kind:'svg',style:'grad'},{id:'neoflat',n:'Geo Flat',kind:'svg',style:'flat'},{id:'glyph',n:'♞ Symbols',kind:'glyph'},{id:'cburnett',n:'cburnett',kind:'cdn'},{id:'alpha',n:'alpha',kind:'cdn'},{id:'merida',n:'merida',kind:'cdn'},{id:'pixel',n:'pixel',kind:'cdn'},{id:'maestro',n:'maestro',kind:'cdn'},{id:'leipzig',n:'leipzig',kind:'cdn'},{id:'chess7',n:'chess7',kind:'cdn'},{id:'staunty',n:'staunty',kind:'cdn'}];
var ACCENTS=['#ffab2e','#ff7a18','#ff5247','#ff4f9a','#c084fc','#a78bfa','#7c3aed','#5b8cff','#31d7f0','#22d3ee','#2dd4bf','#9ede3f','#7fc93f','#f4bf30','#d4d4d8','#1f6feb'];
var BGS=['#0b0908','#070a10','#070c08','#0a0714','#0d0708','#0a0c0d','#04101a','#100810','#100a06','#05100e','#0e0714','#060912','#0c0c0d','#1a1a1e','#efe6d6','#f4f4f2','#e8f3ee','#efeaf7','#f7ebe4','#ffffff'];
function applyTheme(){var bg=T.bg,dark=lum(bg)<.42,up=dark?'#ffffff':'#000000',pitch=mix(bg,up,dark?.035:.02),surf=T.autoSurf?mix(bg,up,dark?.075:.045):T.surf,text=T.autoText?(dark?mix('#ffffff',T.acc,.08):mix('#000000',T.acc,.1)):T.text,st=document.documentElement.style;
st.setProperty('--void',bg);st.setProperty('--pitch',pitch);st.setProperty('--surf',surf);st.setProperty('--surf2',mix(surf,up,dark?.05:.03));st.setProperty('--over',mix(surf,up,dark?.11:.07));st.setProperty('--line',mix(surf,up,dark?.16:.12));st.setProperty('--line2',mix(surf,up,dark?.26:.2));
st.setProperty('--text',text);st.setProperty('--dim',mix(text,bg,.34));st.setProperty('--dim2',mix(text,bg,.52));st.setProperty('--a1',T.acc);st.setProperty('--a2',rotate(T.acc,150));st.setProperty('--a3',rotate(T.acc,265));st.setProperty('--sqL',T.sqL);st.setProperty('--sqD',T.sqD);st.setProperty('--pcW',T.pcW);st.setProperty('--pcB',T.pcB);st.setProperty('--glow',T.glow/100);st.setProperty('--grain',T.grain/100);st.setProperty('--bs',T.size+'px');st.setProperty('--rad',T.rad+'px');st.setProperty('--fs',T.fs/100);st.setProperty('--psc',T.psc);
document.body.dataset.motion=T.motion?'1':'0';document.body.dataset.drag=(T.drag&&!COARSE)?'1':'0';
var m=document.querySelector('meta[name=theme-color]');if(m)m.setAttribute('content',bg)}
var C=window.VoEngine.core,calc=window.VoEngine.calc;
var pt=C.pt,pc=C.pc,sqName=C.sqName,sqIndex=C.sqIndex,legal=C.legal,doMove=C.doMove,undoMove=C.undoMove,inCheck=C.inCheck,findKing=C.findKing,toFEN=C.toFEN,fromFEN=C.fromFEN,uci=C.uci,toSAN=C.toSAN,parseSAN=C.parseSAN,newPos=C.newPos,seeGain=C.seeGain,matNet=C.matNet;
var cloneP=function(p){return C.mk(C.snap(p))};
var fenKey=function(p){var f=toFEN(p).split(" ");return f[0]+" "+f[1]+" "+f[2]+" "+f[3]};
var SHAPES={P:'<circle cx="22.5" cy="13" r="5.6"/><path d="M17.4 19h10.2l-1.4 6c3 3 4.6 7 5.1 12H13.7c.5-5 2.1-9 5.1-12z"/><rect x="11" y="36.5" width="23" height="5" rx="2.2"/>',R:'<path d="M12 11H16.5V14.3H20.25V11H24.75V14.3H28.5V11H33V19.5L28 22.5V33.5L31 37H14L17 33.5V22.5L12 19.5Z"/><rect x="10.5" y="36.5" width="24" height="5" rx="2.2"/>',N:'<path d="M21.5 9.5c6.4 0 11.6 5.4 11.6 12.6 0 9.4-3.2 12.4-3.2 15.4H14.6c0-6.4 3.2-9.6 7.4-12.6 2-1.5 2.2-3 1-4.2l-4.4 3.2-4-3.2 3.2-6.4z"/><rect x="11" y="36.5" width="23" height="5" rx="2.2"/>',B:'<circle cx="22.5" cy="8.6" r="2.7"/><path d="M22.5 12c5.2 4.2 8.2 8.4 8.2 13.2 0 4.2-3.2 7.2-8.2 7.2s-8.2-3-8.2-7.2C14.3 20.4 17.3 16.2 22.5 12z"/><path d="M15.4 32h14.2l1.8 4.5H13.6z"/><rect x="11" y="36.5" width="23" height="5" rx="2.2"/>',Q:'<circle cx="9" cy="12.4" r="2.5"/><circle cx="16" cy="9.4" r="2.5"/><circle cx="22.5" cy="7.8" r="2.7"/><circle cx="29" cy="9.4" r="2.5"/><circle cx="36" cy="12.4" r="2.5"/><path d="M9 15.6l3.2 13.6h20.6L36 15.6l-6 6.2-3.8-9.2-3.7 9.2-3.7-9.2-3.8 9.2z"/><path d="M12.6 30.4h19.8l1.2 6.1H11.4z"/><rect x="10.5" y="36.5" width="24" height="5" rx="2.2"/>',K:'<path d="M22.5 5.4v8.4M18.6 9.4h7.8" stroke-width="3"/><path d="M22.5 14.2c-6.2-4.2-12.4 0-12.4 6.2 0 5.2 5.2 8.2 12.4 12.4 7.2-4.2 12.4-7.2 12.4-12.4 0-6.2-6.2-10.4-12.4-6.2z"/><rect x="10.5" y="36.5" width="24" height="5" rx="2.2"/>'};
var GLYPH={w:{P:"♙",N:"♘",B:"♗",R:"♖",Q:"♕",K:"♔"},b:{P:"♟",N:"♞",B:"♝",R:"♜",Q:"♛",K:"♚"}};
var gid=0;
function pieceNode(code,cls,ov){var set=PSETS.find(function(p){return p.id===(ov||T.piece)})||PSETS[0],L="PNBRQK"[pt(code)-1],W=pc(code)==="w";
if(set.kind==='glyph'){var s=document.createElement("span");s.className=(cls?cls+" ":"")+"gl "+(W?"w":"b");s.textContent=GLYPH[W?"w":"b"][L];return s}
if(set.kind==='cdn'){var im=document.createElement("img");im.className=cls||"pc";im.alt="";im.draggable=false;im.width=45;im.height=45;im.loading="lazy";im.src="https://cdn.jsdelivr.net/gh/lichess-org/lila@master/public/piece/"+set.id+"/"+(W?"w":"b")+L+".svg";im.onerror=function(){this.replaceWith(pieceNode(code,cls,'vo'))};return im}
var svg=document.createElementNS("http://www.w3.org/2000/svg","svg");svg.setAttribute("viewBox","0 0 45 45");svg.setAttribute("class",cls||"pc");
var base=W?T.pcW:T.pcB;
if(set.style==='outline')svg.innerHTML='<g fill="none" stroke="'+base+'" stroke-width="2.4" stroke-linejoin="round">'+SHAPES[L]+'</g>';
else if(set.style==='flat')svg.innerHTML='<g fill="'+base+'" stroke="'+T.pcO+'" stroke-width="1.1" stroke-linejoin="round">'+SHAPES[L]+'</g>';
else{var id="pg"+(++gid);svg.innerHTML='<defs><linearGradient id="'+id+'" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="'+mix(base,'#ffffff',.18)+'"/><stop offset="1" stop-color="'+mix(base,'#000000',.16)+'"/></linearGradient></defs><g fill="url(#'+id+')" stroke="'+T.pcO+'" stroke-width="1.5" stroke-linejoin="round">'+SHAPES[L]+'</g>'}
return svg}
var AC=null;
function ac(){if(!AC){try{AC=new(window.AudioContext||window.webkitAudioContext)()}catch(e){}}if(AC&&AC.state==="suspended")AC.resume();return AC}
function tone(f,d,g,ty,dl,sl){var c=ac();if(!c||!T.sound)return;var t0=c.currentTime+(dl||0),o=c.createOscillator(),v=c.createGain();o.type=ty||"sine";o.frequency.setValueAtTime(f,t0);if(sl)o.frequency.exponentialRampToValueAtTime(Math.max(40,sl),t0+d);v.gain.setValueAtTime(0,t0);v.gain.linearRampToValueAtTime(g*(T.vol/100),t0+.008);v.gain.exponentialRampToValueAtTime(.0008,t0+d);o.connect(v).connect(c.destination);o.start(t0);o.stop(t0+d+.02)}
function noise(d,g,f,dl){var c=ac();if(!c||!T.sound)return;var t0=c.currentTime+(dl||0),len=Math.max(1,Math.floor(c.sampleRate*d)),buf=c.createBuffer(1,len,c.sampleRate),ch=buf.getChannelData(0);for(var i=0;i<len;i++)ch[i]=(Math.random()*2-1)*(1-i/len);var s=c.createBufferSource();s.buffer=buf;var bp=c.createBiquadFilter();bp.type="bandpass";bp.frequency.value=f;var v=c.createGain();v.gain.setValueAtTime(g*(T.vol/100),t0);v.gain.exponentialRampToValueAtTime(.0008,t0+d);s.connect(bp).connect(v).connect(c.destination);s.start(t0)}
var SFX={move:function(){noise(.05,.42,980);tone(196,.07,.14,"triangle")},capture:function(){noise(.045,.2,1700);tone(146,.17,.2,"sine",0,74);tone(392,.2,.115,"triangle",.014)},castle:function(){noise(.05,.4,900);noise(.05,.4,780,.085)},check:function(){tone(720,.13,.18,"square");tone(970,.16,.14,"square",.06)},book:function(){tone(880,.1,.11,"sine");tone(1320,.12,.07,"sine",.05)},mate:function(){[523,659,784,1046].forEach(function(f,i){tone(f,.42,.18,"sine",i*.13)})},err:function(){tone(150,.16,.18,"sawtooth",0,90)},ui:function(){noise(.03,.2,1600)},pick:function(){tone(660,.06,.09,"sine")},low:function(){tone(1200,.05,.09,"square")},pause:function(){tone(440,.12,.1,"sine")},resume:function(){tone(494,.16,.09,"sine")}};
var sfx=function(n){try{if(SFX[n])SFX[n]()}catch(e){}};
var ltm="",lta=0;
function toast(m,k,undo){var n=Date.now();if(!undo&&m===ltm&&n-lta<1200)return;ltm=m;lta=n;
var w=$("toasts");while(w.children.length>=4)w.firstChild.remove();
var b=document.createElement("div");b.className="toast "+(k||"");b.innerHTML='<span class="grow">'+esc(m)+"</span>";
if(undo){var u=document.createElement("button");u.type="button";u.className="btn sm";u.textContent=t('undo');u.onclick=function(){undo();b.remove();toast(t('restored'),"ok")};b.appendChild(u)}
w.appendChild(b);setTimeout(function(){b.style.transition="opacity .3s";b.style.opacity="0";setTimeout(function(){b.remove()},320)},undo?7000:3200)}
var OP=window.VO_OPENINGS,OPENINGS=[];
function loadOpeningsData(){OPENINGS=OP.list(S.lang)}
function detectOpening(){var d=OP.detect(HIST.map(function(h){return h.san}),S.lang);return d?d.name:"—"}
var BOOK_FILES=['a.tsv','b.tsv','c.tsv','d.tsv','e.tsv'],BOOK={},BS={lines:0,pos:0,files:0};
function bookAddLine(tk){var p=newPos(),n=0;for(var i=0;i<tk.length;i++){var m=parseSAN(p,tk[i]);if(!m)break;var k=fenKey(p),u=uci(m),a=BOOK[k]||(BOOK[k]=[]),e=a.find(function(x){return x.uci===u});if(e)e.w++;else a.push({uci:u,w:1});doMove(p,m);n++}return n}
function bookParse(tx){var n=0,raw=tx.split(/\r?\n/);for(var j=0;j<raw.length;j++){var l=raw[j];if(!l||l[0]==="#")continue;var cols=l.split(TAB),cell=null;
for(var i=cols.length-1;i>=0;i--)if(/(^|\s)\d+\./.test(cols[i])||/(^|\s)(e4|d4|c4|Nf3|e5|d5|c5|Nf6)(\s|$)/.test(cols[i])){cell=cols[i];break}
if(!cell)continue;var tk=cell.replace(/\{[^}]*\}/g," ").replace(/\([^)]*\)/g," ").replace(/\$\d+/g," ").replace(/\d+\.(\.\.)?/g," ").replace(/1-0|0-1|1\/2-1\/2|\*/g," ").split(/\s+/).filter(function(x){return x&&/^[O0KQRBNPa-h]/.test(x)});
if(tk.length<2)continue;if(bookAddLine(tk)>=2)n++}return n}
function loadBook(){BOOK={};BS={lines:0,pos:0,files:0};renderBookChip();
var chain=Promise.resolve();
BOOK_FILES.forEach(function(f){chain=chain.then(function(){return fetch(f,{cache:'force-cache'}).then(function(r){return r.ok?r.text():null}).catch(function(){return null}).then(function(tx){if(tx==null)return;BS.files++;BS.lines+=bookParse(tx);BS.pos=Object.keys(BOOK).length;renderBookChip()})})});
return chain.then(function(){BS.pos=Object.keys(BOOK).length;renderBookChip();return BS})}
function renderBookChip(){var c=$("chipBook");if(!c)return;c.textContent="BOOK "+BS.pos;c.classList.toggle("ok",BS.pos>0);c.classList.toggle("bad",BS.pos===0);c.title=BS.files+"/5 "+t('bookFiles')+" · "+BS.lines+" "+t('bookLines')}
function bookMove(){var bk=BOOK[fenKey(P)];if(!bk||!bk.length)return null;var mx=0,i;for(i=0;i<bk.length;i++)if(bk[i].w>mx)mx=bk[i].w;
var pool=bk.filter(function(x){return x.w>=Math.max(1,mx*.25)}),tot=pool.reduce(function(a,x){return a+x.w},0),r=Math.random()*tot,pick=pool[0];
for(i=0;i<pool.length;i++){r-=pool[i].w;if(r<=0){pick=pool[i];break}}
var m=pickLegal(pick.uci);if(!m||matNet(P,m)<0)return null;return m}
var AVATARS=["♞","♜","♝","♛","♚","♟","🦁","🐺","🦅","🐉","🔥","⚡","🌊","🗿","🎯","👑","🧠","🛰"];
var accounts=function(){try{return JSON.parse(localStorage.getItem("vo.accounts")||"[]")}catch(e){return[]}};
var setAccounts=function(a){try{localStorage.setItem("vo.accounts",JSON.stringify(a))}catch(e){}};
var sessionId=function(){try{return localStorage.getItem("vo.session")}catch(e){return null}};
var setSession=function(i){try{if(i)localStorage.setItem("vo.session",i);else localStorage.removeItem("vo.session")}catch(e){}};
var me=function(){return accounts().find(function(a){return a.id===sessionId()})||null};
var OWNER_NICK="knife",RESERVED=["knife"],OWNER={ok:false,id:null,name:null},ONLINE=[];
var isOwner=function(){return OWNER.ok};
var srvToken=function(){try{return localStorage.getItem("vo.token")||""}catch(e){return""}};
function safeJSON(r){if(!r||!r.ok)return Promise.resolve(null);return r.text().then(function(x){x=(x||'').trim();if(!x||x[0]==='<')return null;try{return JSON.parse(x)}catch(e){return null}},function(){return null})}
function verifyOwner(){var tk=srvToken();if(!tk){OWNER={ok:false,id:null,name:null};renderTabs();renderHome();return Promise.resolve(false)}
return fetch("/api/me",{headers:{authorization:"Bearer "+tk},cache:"no-store"}).then(safeJSON).then(function(j){var u=j&&j.user,ok=false;
if(u&&String(u.name||"").trim().toLowerCase()===OWNER_NICK){var pin=null;try{pin=localStorage.getItem("vo.ownerId")}catch(e){}
if(!pin){pin=String(u.id);try{localStorage.setItem("vo.ownerId",pin)}catch(e){}}
if(String(u.id)===String(pin)){OWNER={ok:true,id:u.id,name:u.name};ok=true}}
if(!ok)OWNER={ok:false,id:null,name:null};renderTabs();renderHome();if(curScreen==="profile")renderProfile();if(curScreen==="engine"&&!ok)go("home");return ok}).catch(function(){OWNER={ok:false,id:null,name:null};renderTabs();return false})}
function nickTaken(nm,ex){var k=String(nm||"").trim().toLowerCase();if(!k)return false;
if(RESERVED.indexOf(k)>=0&&!(OWNER.ok&&String(OWNER.name||"").toLowerCase()===k&&ex&&String(OWNER.id)===String(ex)))return true;
return accounts().some(function(a){return String(a.id)!==String(ex||"")&&String(a.name).toLowerCase()===k})}
function dedupeAccounts(){var l=accounts(),map=new Map(),ch=false;
l.forEach(function(a){var k=String(a.name).toLowerCase(),p=map.get(k);if(!p){map.set(k,a);return}
ch=true;var keep=(a.srv&&!p.srv)?a:p,o=keep===a?p:a;
keep.ratings=Object.assign({},o.ratings||{},keep.ratings||{});keep.img=keep.img||o.img;keep.country=keep.country||o.country;keep.bio=keep.bio||o.bio;keep.pw=keep.pw||o.pw;
if(sessionId()===o.id)setSession(keep.id);map.set(k,keep)});
if(ch)setAccounts(Array.from(map.values()))}
var avaStore=function(i){try{return i?localStorage.getItem("vo.ava."+i):null}catch(e){return null}};
var avaSave=function(i,v){try{if(!i)return;if(v)localStorage.setItem("vo.ava."+i,v);else localStorage.removeItem("vo.ava."+i)}catch(e){}};
var AVA_REG=window.VO_AVA=window.VO_AVA||{};
var isImg=function(s){return typeof s==="string"&&/^(data:image\/|https?:\/\/|blob:)/i.test(s.trim())};
function avaSrc(u){if(!u)return null;if(typeof u==="string")return isImg(u)?u:null;var i=u.id||u.uid;if(i&&AVA_REG[String(i)])return AVA_REG[String(i)];var d=u.img||u.avatar||u.photo;if(isImg(d))return d;if(i){var s=avaStore(String(i));if(s)return s}var n=String(u.name||u.nick||"").toLowerCase();if(n){var h=accounts().find(function(x){return String(x.name||"").toLowerCase()===n});if(h){var s2=avaStore(h.id)||h.img;if(s2)return s2}}return null}
var avaGlyph=function(u){var g=u&&(u.ava||u.emoji);return typeof g==="string"&&g&&g.length<=4&&!isImg(g)?g:"♟"};
var avaHTML=function(u){var s=avaSrc(u);return s?'<img src="'+esc(s)+'" alt="">':esc(avaGlyph(u))};
function paintAva(el,u){if(el)el.innerHTML=avaHTML(u||{ava:'♞'})}
function normalizeAvatars(root){(root||document).querySelectorAll(".ava,.avabig").forEach(function(el){if(el.id==="btnAva")return;var tx=(el.textContent||"").trim();
if(isImg(tx)&&!el.querySelector("img")){el.innerHTML='<img src="'+esc(tx)+'" alt="">';return}
if(tx.length>24&&!el.querySelector("img")){el.textContent="♟";return}
var u={id:el.dataset.id||"",name:el.dataset.name||"",ava:tx},s=avaSrc(u),im=el.querySelector("img");
if(s){if(!im)el.innerHTML='<img src="'+esc(s)+'" alt="">';else if(im.getAttribute("src")!==s)im.setAttribute("src",s)}else if(!im&&!tx)el.textContent="♟";
var q=el.querySelector("img");if(q&&!q.dataset.g){q.dataset.g="1";q.onerror=function(){q.remove();el.textContent=avaGlyph(u)}}})}
function updMe(p){var a=accounts(),i=a.findIndex(function(x){return x.id===sessionId()});if(i<0)return null;a[i]=Object.assign(a[i],p);setAccounts(a);if("img" in p){avaSave(a[i].id,p.img||null);if(p.img)AVA_REG[a[i].id]=p.img}return a[i]}
var gamesKey=function(){return "vo.games."+(me()?me().id:"guest")};
var gamesOf=function(i){try{return JSON.parse(localStorage.getItem("vo.games."+i)||"[]")}catch(e){return[]}};
var getGames=function(){try{return JSON.parse(localStorage.getItem(gamesKey())||"[]")}catch(e){return[]}};
var setGames=function(a){try{localStorage.setItem(gamesKey(),JSON.stringify(a))}catch(e){}};
function saveGameRec(g){var a=getGames(),i=a.findIndex(function(x){return x.id===g.id});if(i>=0)a[i]=g;else a.unshift(g);setGames(a)}
var SEED=[{id:"seed1",date:Date.parse("2026-11-28T19:12:00"),opp:"Vorty",res:"loss",why:"mateB",moves:["f3","e5","g4","Qh4#"],acc:22.4,opening:"Fool's mate",note:"",demo:true,tc:0,side:"w"},{id:"seed2",date:Date.parse("2026-12-01T21:05:00"),opp:"Vorty",res:"win",why:"mateW",moves:["e4","e5","Bc4","Nc6","Qh5","Nf6","Qxf7#"],acc:91.2,opening:"Scholar's mate",note:"",demo:true,tc:0,side:"w"},{id:"seed3",date:Date.parse("2026-12-03T11:40:00"),opp:"Vorty",res:"win",why:"mateW",moves:["e4","e5","Nf3","Nc6","Bc4","d6","Nc3","Bg4","Nxe5","Bxd1","Bxf7+","Ke7","Nd5#"],acc:88.6,opening:"Légal trap",note:"",demo:true,tc:0,side:"w"}];
var ensureSeed=function(){if(localStorage.getItem(gamesKey())===null)setGames(SEED.map(function(g){return Object.assign({},g)}))};
var titleOf=function(e){return e<400?"I":e<700?"II":e<1000?"III":e<1400?"IV":e<1900?"V":"VI"};
var CATS=["bullet","blitz","rapid","classical"];
function normOnline(p){if(!p||typeof p!=="object")return null;var nm=String(p.name||p.nick||p.username||"").trim();if(!nm)return null;
var rt=p.ratings||p.rating||{},e=p.elo!=null?+p.elo:(typeof p.rating==="number"?+p.rating:300);
var pk=function(k){var v=p[k]!=null?p[k]:(rt[k]!=null?rt[k]:e),n=Math.round(+v);return isFinite(n)?clamp(n,0,4000):300};
return{name:nm,ava:p.ava||"♟",img:p.img||p.avatar||null,id:p.id||null,games:+p.games||0,wins:+p.wins||0,ratings:{bullet:pk("bullet"),blitz:pk("blitz"),rapid:pk("rapid"),classical:pk("classical")}}}
function mergeOnline(l){var map=new Map(ONLINE.map(function(p){return[p.name.toLowerCase(),p]}));
(l||[]).forEach(function(raw){var n=normOnline(raw);if(!n)return;var ex=map.get(n.name.toLowerCase());
if(ex){CATS.forEach(function(c){if(raw&&raw[c]!=null)ex.ratings[c]=n.ratings[c]});ex.games=Math.max(ex.games||0,n.games);ex.wins=Math.max(ex.wins||0,n.wins);if(n.img)ex.img=n.img}
else map.set(n.name.toLowerCase(),n)});ONLINE=Array.from(map.values())}
function srvLeaders(){var ok=false,chain=Promise.resolve();
CATS.forEach(function(c){chain=chain.then(function(){return fetch("/api/leaders?cat="+c,{cache:"no-store"}).then(safeJSON).then(function(j){if(j&&Array.isArray(j.list)){ok=true;mergeOnline(j.list.map(function(p){var o=Object.assign({},p);o[c]=p.rating;return o}))}}).catch(function(){})})});
return chain.then(function(){return ok})}
window.voSetLeaders=function(a){mergeOnline(a);renderLeaders()};
var mp=function(){return window.MP||window.mp||null};
function mpCall(f,a){var M=mp();if(M&&typeof M[f]==="function"){try{return M[f](a)}catch(e){}}}
var eloFix=function(){try{return JSON.parse(localStorage.getItem("vo.eloFix")||"{}")}catch(e){return{}}};
var setEloFix=function(m){try{localStorage.setItem("vo.eloFix",JSON.stringify(m))}catch(e){}};
function allPlayers(){var out=[],seen={};
ONLINE.forEach(function(p){var k=p.name.toLowerCase();if(seen[k])return;seen[k]=1;out.push({name:p.name,ava:p.ava,img:p.img,id:p.id})});
accounts().forEach(function(a){var k=String(a.name).toLowerCase();if(seen[k])return;seen[k]=1;out.push({name:a.name,ava:a.ava,id:a.id,img:avaStore(a.id)||a.img})});return out}
function playerElo(n,c){var k=String(n).toLowerCase(),f=eloFix()[k];if(f&&f[c]!=null)return Math.round(f[c]);
var o=ONLINE.find(function(x){return x.name.toLowerCase()===k});if(o&&o.ratings&&o.ratings[c]!=null)return Math.round(o.ratings[c]);
var a=accounts().find(function(x){return String(x.name).toLowerCase()===k});if(a&&a.ratings&&a.ratings[c]!=null)return Math.round(a.ratings[c]);return 300}
function setPlayerElo(n,c,v){var k=String(n).toLowerCase();v=clamp(Math.round(v),100,3500);
var f=eloFix();f[k]=Object.assign({},f[k]);f[k][c]=v;setEloFix(f);
var l=accounts(),i=l.findIndex(function(x){return String(x.name).toLowerCase()===k});
if(i>=0){var r=Object.assign({bullet:300,blitz:300,rapid:300,classical:300},l[i].ratings||{});r[c]=v;l[i].ratings=r;setAccounts(l)}
var o=ONLINE.find(function(x){return x.name.toLowerCase()===k});if(o){o.ratings=o.ratings||{};o.ratings[c]=v}
mpCall("setRating",{name:n,cat:c,elo:v})}
var myElo=function(){return playerElo(me()?me().name:"guest",S.cat)};
function statsOf(gs){var g=(gs||[]).filter(function(x){return !x.demo}).sort(function(a,b){return a.date-b.date}),w=0,l=0,d=0,st=0,best=0,ba=0,as=0,an=0;
g.forEach(function(x){if(x.acc!=null){as+=x.acc;an++;ba=Math.max(ba,x.acc)}if(x.res==="win"){w++;st++;best=Math.max(best,st)}else if(x.res==="loss"){l++;st=0}else d++});
return{wins:w,loss:l,draws:d,total:g.length,streak:best,bestAcc:ba,avgAcc:an?as/an:0,games:g}}
function stats(){var s=statsOf(getGames());s.elo=myElo();return s}
function bumpElo(r){var m=me();if(!m||!S.rated)return;var d=r==="win"?16:r==="loss"?-16:0;if(!d)return;setPlayerElo(m.name,S.cat,playerElo(m.name,S.cat)+d)}
var ACH=[{em:"🎯",k:"achA",f:function(s){return s.wins>=1}},{em:"💎",k:"achB",f:function(s){return s.bestAcc>=90}},{em:"📖",k:"achC",f:function(s){return s.total>=10}},{em:"🔥",k:"achD",f:function(s){return s.wins>=3}},{em:"⚡",k:"achE",f:function(s){return s.streak>=3}},{em:"⏱",k:"achF",f:function(s){return s.total>=25}},{em:"🏆",k:"achG",f:function(s){return s.elo>=400}},{em:"🎨",k:"achH",f:function(){return T.theme!=='espresso'||T.acc!=='#ffab2e'}}];
var regAva=AVATARS[0],regImg=null,VIEW=null,OTHER=null;
var localNamesHint=function(){var l=accounts();return l.length?(t('localProfiles')+" "+l.map(function(a){return a.name+(a.pw?" 🔒":"")}).join(", ")):t('noProfiles')};
function fetchOther(n){var k=String(n).toLowerCase(),o=ONLINE.find(function(p){return p.name.toLowerCase()===k}),a=accounts().find(function(x){return String(x.name).toLowerCase()===k});
var base={name:(o&&o.name)||(a&&a.name)||n,ava:(o&&o.ava)||(a&&a.ava)||"♞",img:(o&&o.img)||(a&&(avaStore(a.id)||a.img))||null,country:(a&&a.country)||"",bio:(a&&a.bio)||"",created:(a&&a.created)||0,games:a?gamesOf(a.id):[],wins:(o&&o.wins)||0,total:(o&&o.games)||0};
var paths=["user?name=","profile?name=","player?name="],chain=Promise.resolve();
paths.forEach(function(p){chain=chain.then(function(){return fetch("/api/"+p+encodeURIComponent(n),{cache:"no-store"}).then(safeJSON).then(function(j){var u=j&&(j.user||j.profile||j);
if(u&&u.name){base.name=u.name;base.ava=u.ava||base.ava;base.img=u.img||base.img;base.country=u.country||base.country;if(u.bio!=null)base.bio=u.bio;base.created=u.created||base.created;if(Array.isArray(j.games))base.games=j.games;if(u.games!=null)base.total=+u.games;if(u.wins!=null)base.wins=+u.wins}}).catch(function(){})})});
return chain.then(function(){return base})}
function openProfile(n){var m=me();if(m&&String(m.name).toLowerCase()===String(n).toLowerCase()){VIEW=null;OTHER=null;go("profile");return}
VIEW=n;OTHER=null;go("profile");fetchOther(n).then(function(o){if(VIEW&&VIEW.toLowerCase()===String(n).toLowerCase()){OTHER=o;if(curScreen==="profile")renderProfile()}})}
function paintProfileBody(u,s,games){paintAva($("pAva"),u);$("pName").textContent=u.name;$("pElo").textContent=s.elo;$("pTitle").textContent=titleOf(s.elo);
$("pMeta").textContent=(u.country||"")+(u.created?(u.country?" · ":"")+new Date(u.created).toLocaleDateString(S.lang):"");$("pBio").textContent=u.bio||"";
$("pStats").innerHTML=[[t('wins'),s.wins,"var(--ok)"],[t('losses'),s.loss,"var(--bad)"],[t('draws'),s.draws,"var(--warn)"],[t('gamesN'),s.total,"var(--a1)"],[t('avgAcc'),s.avgAcc?s.avgAcc.toFixed(1)+"%":"—","var(--a2)"],[t('streak'),s.streak,"var(--a3)"]].map(function(x){return '<div class="kpi" style="--kc:'+x[2]+'"><div class="k">'+esc(x[0])+'</div><div class="v">'+x[1]+"</div></div>"}).join("");
$("pRatings").innerHTML=CATS.map(function(c){return '<div class="kpi"><div class="k">'+esc(t(c))+'</div><div class="v" style="font-size:16px">'+playerElo(u.name,c)+"</div></div>"}).join("");
var got=ACH.filter(function(a){return a.f(s)}).length;$("achN").textContent=got+"/"+ACH.length;
$("achList").innerHTML=ACH.map(function(a){return '<div class="ach'+(a.f(s)?" got":"")+'"><span class="em">'+a.em+"</span><div><b>"+esc(t(a.k))+"</b></div>"+(a.f(s)?'<svg class="ico" style="color:var(--ok);margin-left:auto"><use href="#i-check"/></svg>':"")+"</div>"}).join("");
var e=300,pts=[];(s.games||[]).forEach(function(g){e+=g.res==="win"?16:g.res==="loss"?-16:0;pts.push(clamp(e,100,3500))});if(pts.length<2)pts=[300,300];
var mn=Math.min.apply(null,pts),mx=Math.max.apply(null,pts),rg=Math.max(40,mx-mn);
$("spark").innerHTML='<polyline points="'+pts.map(function(v,i){return (i/(pts.length-1)*300).toFixed(1)+","+(32-(v-mn)/rg*28).toFixed(1)}).join(" ")+'" fill="none" stroke="var(--a1)" stroke-width="2"/>';
var rec=(games||[]).slice(0,6);
$("pRecent").innerHTML=rec.length?rec.map(function(g){return '<div class="oitem"><b>'+esc(g.opp||"—")+'</b><span>'+new Date(g.date).toLocaleDateString(S.lang)+" · "+esc(g.opening||"—")+" · "+(g.acc!=null?g.acc.toFixed(0)+"%":"—")+"</span></div>"}).join(""):'<div class="hint">'+esc(t('emptyG'))+'</div>';
normalizeAvatars($("profBody"))}
function renderProfile(){var m=me(),viewing=!!VIEW&&(!m||VIEW.toLowerCase()!==String(m.name).toLowerCase());
$("profGate").style.display=(m||viewing)?"none":"";$("profBody").style.display=(m||viewing)?"":"none";
paintAva($("btnAva"),m||{ava:'♟'});$("chipOwn").style.display=isOwner()?"":"none";if(isOwner())$("chipOwn").textContent=t('owner');
$("heroAcc").textContent=m?m.name:t('guest');$("heroAcc").className="chip"+(m?" ok":"");
document.querySelectorAll('#profBody [data-own="1"]').forEach(function(el){el.style.display=viewing?"none":""});
$("pBack").style.display=viewing?"":"none";
if(viewing){var u=OTHER||{name:VIEW,ava:"♞",country:"",bio:"",created:0,games:[],wins:0,total:0},s=statsOf(u.games);s.elo=playerElo(u.name,S.cat);
if(!u.games.length&&(u.total||u.wins)){s.total=u.total||s.total;s.wins=u.wins||s.wins;s.loss="—";s.draws="—";s.streak="—"}
paintProfileBody(u,s,u.games);renderTabs();return}
if(!m){$("accN").textContent=accounts().length;paintAva($("regAvaBig"),{ava:regAva,img:regImg});
$("avaPick").innerHTML=AVATARS.map(function(a){return '<button type="button" data-act="regAva" data-v="'+a+'" class="'+(!regImg&&regAva===a?"on":"")+'">'+a+"</button>"}).join("");
if(!$("regCountry").options.length)$("regCountry").innerHTML=COUNTRIES.map(function(c){return "<option>"+esc(c)+"</option>"}).join("");
var l=accounts();$("accList").innerHTML=l.length?l.map(function(a){return '<button type="button" class="oitem" data-act="accLogin" data-id="'+a.id+'" style="display:flex;gap:10px;align-items:center"><span class="ava" style="width:34px;height:34px" data-id="'+a.id+'">'+avaHTML(a)+'</span><span style="flex:1;min-width:0"><b>'+esc(a.name)+'</b>'+(a.pw?' <span class="pill">🔒</span>':'')+'<span>'+esc(a.country||"")+'</span></span><span class="eco">'+esc(t('signIn'))+'</span></button>'}).join(""):'<div class="hint">'+esc(t('noProfiles'))+'</div>';
$("lgHint").textContent=localNamesHint();normalizeAvatars($("accList"));renderTabs();return}
if(m.img&&!avaStore(m.id))avaSave(m.id,m.img);if(m.img)AVA_REG[m.id]=m.img;
paintProfileBody(m,stats(),getGames());
var gs=getGames().slice(0,6);
$("pRecent").querySelectorAll(".oitem").forEach(function(el,i){if(gs[i]){el.setAttribute("data-act","gopen");el.setAttribute("data-id",gs[i].id);el.style.cursor="pointer"}});
renderTabs()}
function handleAvaFile(f){if(!f)return;if(!/^image\//.test(f.type)){toast(t('imgBad'),"bad");return}if(f.size>8*1024*1024){toast(t('imgBig'),"bad");return}
var rd=new FileReader();rd.onerror=function(){toast(t('imgBad'),"bad")};
rd.onload=function(){var img=new Image();img.onerror=function(){toast(t('imgBad'),"bad")};
img.onload=function(){try{var SZ=160,cv=document.createElement('canvas');cv.width=SZ;cv.height=SZ;var cx=cv.getContext('2d'),sd=Math.min(img.width,img.height);cx.drawImage(img,(img.width-sd)/2,(img.height-sd)/2,sd,sd,0,0,SZ,SZ);
var url;try{url=cv.toDataURL('image/webp',.86)}catch(e){url=cv.toDataURL('image/jpeg',.86)}if(url.length>200000)url=cv.toDataURL('image/jpeg',.7);
var m=me();if(m){updMe({img:url});renderProfile();renderBoard();renderLeaders();toast(t('avatar')+" ✓","ok")}else{regImg=url;renderProfile()}}catch(e){toast(t('imgBad'),"bad")}};img.src=rd.result};
rd.readAsDataURL(f)}
var P=newPos(),HIST=[],cur=-1,sel=null,LEGA=[],over=null,flipped=false,botBusy=false,botTimer=null,watchdog=null;
var REP=[],clock={w:600,b:600},clockInt=null,lastEval=0,arrow=null,pendingPromo=null,lastDragEnd=0,DR=null;
var pauseUser=false,pauseNav=false,started=false,epoch=0,premove=null;
var G={side:"w",mode:"bot",savedId:null},MU=[0,1,3,3,5,9,0];
var NET={on:false,side:"w",opp:{name:"Opponent",elo:300,ava:"♟"},drawOut:false};
var mySide=function(){return NET.on?NET.side:G.side};
var isPaused=function(){return (pauseUser||pauseNav)&&!NET.on};
var atLive=function(){return cur===HIST.length-1};
function stateAt(i){var p=newPos();for(var k=0;k<=i&&k<HIST.length;k++)doMove(p,HIST[k].move);return p}
var refreshLegal=function(){LEGA=legal(P)};
var pushRep=function(){REP.push(C.key(P));if(REP.length>90)REP.shift()};
var isRep=function(){var k=C.key(P),n=0;REP.forEach(function(x){if(x===k)n++});return n>=3};
function insufficient(){var b=P.b,l=[];for(var i=0;i<64;i++){var q=b[i];if(q&&pt(q)!==6)l.push(pt(q))}if(!l.length)return true;if(l.length===1&&(l[0]===2||l[0]===3))return true;if(l.length===2&&l.every(function(x){return x===3}))return true;return false}
var shouldBot=function(){return !over&&!isPaused()&&atLive()&&!NET.on&&(G.mode==="watch"||(G.mode==="bot"&&P.turn!==G.side))};
var canPlay=function(){return !over&&!isPaused()&&!botBusy&&atLive()&&G.mode!=="watch"&&(G.mode==="self"||(NET.on?P.turn===NET.side:P.turn===G.side))};
var canPre=function(){return !!T.premove&&!over&&started&&atLive()&&!isPaused()&&!botBusy&&(NET.on||G.mode==="bot")&&P.turn!==mySide()};
function pushMatchState(){mpCall("setMatch",{win:S.win,cat:S.cat,rated:S.rated,tc:S.tc,elo:myElo()})}
var MATCH={on:false,t0:0,iv:null,hasBackend:false};
function mmLabel(){var b=$("btnFind"),el=$("btnFindGame");if(!b||!el)return;
if(MATCH.on){var s=Math.floor((Date.now()-MATCH.t0)/1000);b.textContent=t('searching')+" "+Math.floor(s/60)+":"+String(s%60).padStart(2,"0");el.classList.add("searching")}
else{b.textContent=t('findGame')+" · "+winLabel();el.classList.remove("searching")}}
function mmStatus(x){var n=$("onlineStatus");if(!n)return;if(x){n.textContent=x;n.style.display=""}else n.style.display="none"}
function mmStop(s){if(MATCH.iv){clearInterval(MATCH.iv);MATCH.iv=null}MATCH.on=false;mmLabel();if(!s)mmStatus(null);mpCall("cancelSeek")}
function mmSeek(){var q={win:S.win,cat:S.cat,rated:S.rated,tc:S.tc,elo:myElo()};
if(typeof window.seek==="function"){try{window.seek(q);return}catch(e){}}
mpCall("seek",q)}
function mmStart(){if(MATCH.on){mmStop();toast(t('searchCancel'),"warn");return}
MATCH.on=true;MATCH.t0=Date.now();MATCH.hasBackend=!!mp();pushMatchState();mmLabel();
mmStatus(t('searchStatus')+" "+winLabel()+" · "+t(S.cat));sfx("ui");
MATCH.iv=setInterval(function(){mmLabel();if(!MATCH.hasBackend&&Date.now()-MATCH.t0>10000)mmNoServer()},500);mmSeek()}
function mmNoServer(){mmStop(true);mmStatus(null);var box=$("mbox");
box.innerHTML="<h3>"+esc(t('mmTitle'))+"</h3><p>"+esc(t('mmText'))+"</p><div class='ess'><button type='button' class='btn pri' id='mmBot'>"+esc(t('mmBot'))+"</button><button type='button' class='btn' id='mmWait'>"+esc(t('mmWait'))+"</button><button type='button' class='btn' id='mmClose'>"+esc(t('close'))+"</button></div>";
$("modal").classList.add("on");
box.querySelector("#mmBot").onclick=function(){$("modal").classList.remove("on");S.mode="bot";saveS();startGame()};
box.querySelector("#mmWait").onclick=function(){$("modal").classList.remove("on");MATCH.on=true;MATCH.t0=Date.now();MATCH.hasBackend=true;mmLabel();mmStatus(t('searchStatus')+" …");MATCH.iv=setInterval(mmLabel,500);mmSeek()};
box.querySelector("#mmClose").onclick=function(){$("modal").classList.remove("on")}}
window.voMatchFound=function(o){mmStop(true);startNetGame({side:(o&&o.side)||"w",opp:o||{name:"Opponent",elo:300},tc:S.tc})};
function fitBoard(){var vw=document.documentElement.clientWidth,vh=innerHeight,av=Math.min(vw-50,820),bs=Math.round(clamp(Math.min(T.size,av,Math.max(vh-320,300)),232,820));
document.documentElement.style.setProperty("--bs",bs+"px");
var o=$("oFrame");if(o)o.style.width=Math.min(bs,vw<760?vw-60:420)+"px";
var a=$("anFrame");if(a)a.style.width=Math.min(bs,vw-40)+"px"}
function playerLabel(c){var mini=function(u){return '<span class="ava mini">'+avaHTML(u)+"</span>"};
if(NET.on){var mine=c===NET.side,u=mine?(me()||{ava:'♟'}):NET.opp;return mini(u)+esc(mine?(me()?me().name:t('guest')):(NET.opp.name||"Opponent"))+' <em>'+(mine?myElo():(NET.opp.elo||300))+'</em>'}
if(G.mode==="self"){var m=me();return mini(m||{ava:'♟'})+(m?esc(m.name):esc(t('guest')))+' <em>'+esc(c==="w"?t('white'):t('black'))+'</em>'}
var bs=G.mode==="watch"?null:(G.side==="w"?"b":"w");
if(bs===null||c===bs)return '<span class="ava mini">♞</span>Vorty <em>v'+window.VoEngine.version+'</em>';
var m2=me();return mini(m2||{ava:'♟'})+(m2?esc(m2.name):esc(t('guest')))+' <em>'+myElo()+'</em>'}
var mvSVG=function(id,s){return '<svg class="mvb" viewBox="0 0 24 24" width="'+s+'" height="'+s+'"><use href="#'+id+'"/></svg>'};
function renderBoard(){var el=$("board");if(!el)return;el.innerHTML="";
var chk=inCheck(P,P.turn),ks=chk?findKing(P.b,P.turn):-1,last=cur>=0&&HIST[cur]?HIST[cur].move:null;
var mv=canPlay()||canPre(),tg=sel!==null?LEGA.filter(function(m){return m.from===sel}):[];
var pre=sel!==null&&canPre()&&!canPlay()?legal(cloneP(P)).filter(function(m){return m.from===sel&&pc(m.piece)===mySide()}):[];
for(var v=0;v<64;v++){var i=flipped?63-v:v,r=Math.floor(i/8),c=i%8,d=document.createElement("div");
d.className="cell "+((r+c)%2===0?"l":"d");d.dataset.i=i;
if(mv&&P.b[i]&&pc(P.b[i])===mySide())d.classList.add("hov");
if(last&&(i===last.from||i===last.to))d.classList.add("last");
if(sel===i)d.classList.add("sel");if(i===ks)d.classList.add("chk");
if(premove&&(i===premove.from||i===premove.to))d.classList.add("pre");
var tm=tg.find(function(m){return m.to===i})||pre.find(function(m){return m.to===i});if(tm)d.classList.add(tm.captured||tm.isEp?"cap":"dot");
if(T.coords){if(c===0){var s1=document.createElement("div");s1.className="co r";s1.textContent=8-r;d.appendChild(s1)}if(r===7){var s2=document.createElement("div");s2.className="co f";s2.textContent="abcdefgh"[c];d.appendChild(s2)}}
if(P.b[i])d.appendChild(pieceNode(P.b[i]));
if(cur>=0&&HIST[cur]&&HIST[cur].move.to===i&&HIST[cur].badge)d.insertAdjacentHTML("beforeend",mvSVG(HIST[cur].badge.svg,17));
el.appendChild(d)}
$("arrows").innerHTML=arrow?arrowSVG(arrow):"";renderTrays();renderEval();renderMoves();renderClocks();renderPm();updatePauseUI()}
function arrowSVG(u){var f=sqIndex(u.slice(0,2)),t2=sqIndex(u.slice(2,4)),q=function(i){var v=flipped?63-i:i;return[(v%8)*12.5+6.25,Math.floor(v/8)*12.5+6.25]},a=q(f),b=q(t2);
return '<svg viewBox="0 0 100 100" style="width:100%;height:100%"><defs><marker id="ah" markerWidth="4" markerHeight="4" refX="2.4" orient="auto"><path d="M0 0 L4 2 L0 4 z" fill="var(--a1)"/></marker></defs><line x1="'+a[0]+'" y1="'+a[1]+'" x2="'+b[0]+'" y2="'+b[1]+'" stroke="var(--a1)" stroke-width="2.4" opacity=".85" marker-end="url(#ah)" stroke-linecap="round"/></svg>'}
function renderTrays(){var wv=0,bv=0,wp=[],bp=[];
for(var i=0;i<=cur&&i<HIST.length;i++){var m=HIST[i].move;if(!m.captured)continue;var T2=pt(m.captured);if(pc(m.captured)==="w"){bv+=MU[T2];bp.push(m.captured)}else{wv+=MU[T2];wp.push(m.captured)}}
var tc=flipped?"w":"b",a=tc==="w"?wp:bp,b=tc==="w"?bp:wp;
var fill=function(el,arr){if(!el)return;el.innerHTML="";arr.sort(function(x,y){return MU[pt(x)]-MU[pt(y)]}).forEach(function(c){el.appendChild(pieceNode(c,"traypc"))})};
fill($("capTop"),a);fill($("capBot"),b);$("whoTop").innerHTML=playerLabel(tc);$("whoBot").innerHTML=playerLabel(tc==="w"?"b":"w");
var ta=tc==="w"?wv-bv:bv-wv,ba=-ta;$("advTop").style.display=ta>0?"":"none";$("advTop").textContent="+"+ta;$("advBot").style.display=ba>0?"":"none";$("advBot").textContent="+"+ba;
normalizeAvatars($("whoTop"));normalizeAvatars($("whoBot"))}
var evalText=function(cp){return Math.abs(cp)>29000?(cp>0?"M":"-M"):(cp>0?"+":"")+(cp/100).toFixed(1)};
function renderEval(){var e=$("ebar");if(!e)return;e.style.display=T.evalBar?"":"none";$("ebw").style.height=(50+clamp(lastEval,-1000,1000)/1000*46)+"%";$("ebn").textContent=evalText(lastEval);e.classList.toggle("neg",lastEval<0)}
function renderMoves(){var el=$("moves");if(!el)return;el.innerHTML="";
for(var i=0;i<HIST.length;i+=2){var row=document.createElement("div");row.className="mrow";var n=document.createElement("span");n.className="no";n.textContent=(i/2+1)+".";row.appendChild(n);
for(var k=0;k<2;k++){var x=i+k,c=document.createElement("span");if(x<HIST.length){var h=HIST[x];c.className="mv"+(cur===x?" on":"");c.innerHTML=esc(h.san)+(h.badge?mvSVG(h.badge.svg,12):"");c.onclick=(function(j){return function(){goto(j)}})(x)}row.appendChild(c)}el.appendChild(row)}
$("mvCount").textContent=HIST.length;var on=el.querySelector(".mv.on");if(on)el.scrollTop=Math.max(0,on.parentElement.offsetTop-el.clientHeight/2+16)}
function renderClocks(){var show=S.tc>0;$("clkTop").style.display=show?"":"none";$("clkBot").style.display=show?"":"none";if(!show)return;
var tc=flipped?"w":"b",f=function(s){return Math.floor(Math.max(0,s)/60)+":"+String(Math.max(0,s)%60).padStart(2,"0")};
var tv=tc==="w"?clock.w:clock.b,bv=tc==="w"?clock.b:clock.w,p=isPaused();
$("clkTop").textContent=f(tv);$("clkBot").textContent=f(bv);
$("clkTop").className="clock"+(!p&&P.turn===tc&&!over?" on":"")+(tv<30?" low":"")+(p?" hold":"");
$("clkBot").className="clock"+(!p&&P.turn!==tc&&!over?" on":"")+(bv<30?" low":"")+(p?" hold":"")}
function renderPm(){var b=$("pmBar");if(!b)return;if(!premove){b.style.display="none";return}b.style.display="";$("pmTxt").textContent=t('pm')+": "+sqName(premove.from)+"→"+sqName(premove.to);$("pmCancelT").textContent=t('cancel')}
function setStatus(x,i){var s=$("status");if(s)s.innerHTML='<svg class="ico"><use href="#i-'+(i||"play")+'"/></svg><span>'+esc(x)+"</span>"}
function ticker(x){var el=$("ticker");if(!el)return;var p=isPaused();el.innerHTML='<span class="pulse'+(p?' hold':'')+'"></span><b>'+esc(x)+"</b><span class='s'>│</span>"+(NET.on?"NET · "+esc(NET.opp.name||""):"Vorty "+window.VoEngine.version)+"<span class='s'>│</span>"+esc(me()?me().name:t('guest'))}
function updatePauseUI(){var p=isPaused(),v=$("pauseVeil");if(v)v.classList.toggle("on",p&&curScreen==='play'&&!over);
var b=$("btnPause");if(b)b.innerHTML='<svg class="ico"><use href="#i-'+(p?'play':'pause')+'"/></svg>';
$("chipNet").style.display=NET.on?"":"none";ticker(p?t('paused'):t('ready'))}
function syncPause(){var p=isPaused();
if(p){stopClock();clearTimeout(botTimer);clearTimeout(watchdog);epoch++;botBusy=false;if(DR)dragEnd(false)}
else if(started&&!over&&atLive()){if(S.tc>0)startClock();if(shouldBot())scheduleBot()}
updatePauseUI();if(!over&&curScreen==='play'){if(p)setStatus(t('paused'),'pause');else setStatus(shouldBot()?t('botThink'):(NET.on&&P.turn!==NET.side?t('oppThink'):t('yourTurn')),shouldBot()?'bulb':'play')}renderHome()}
function burst(u,cap){if(!T.motion||!T.anim||!T.dragFx)return;var box=$("fx");if(!box)return;
var rc=box.getBoundingClientRect(),sz=rc.width/8,idx=sqIndex(u.slice(2,4)),v=flipped?63-idx:idx,x=(v%8)*sz+sz/2,y=Math.floor(v/8)*sz+sz/2;
for(var i=0;i<(cap?14:5);i++){var p=document.createElement("div"),s=cap?4+Math.random()*4:3;
p.style.cssText="position:absolute;left:"+x+"px;top:"+y+"px;width:"+s+"px;height:"+s+"px;border-radius:2px;background:"+(cap?"var(--a1)":"var(--text)");box.appendChild(p);
var a=Math.random()*Math.PI*2,d=(cap?30:15)+Math.random()*22;
p.animate([{transform:"translate(-50%,-50%)",opacity:.9},{transform:"translate("+(Math.cos(a)*d)+"px,"+(Math.sin(a)*d)+"px) scale(0)",opacity:0}],{duration:(cap?560:340)/(T.anim/100)}).onfinish=function(){this.effect.target.remove()}}
if(cap){var r=document.createElement("div");r.style.cssText="position:absolute;left:"+x+"px;top:"+y+"px;width:"+sz*.7+"px;height:"+sz*.7+"px;margin:"+(-sz*.35)+"px 0 0 "+(-sz*.35)+"px;border-radius:50%;border:2px solid var(--a1)";box.appendChild(r);
r.animate([{transform:"scale(.4)",opacity:.85},{transform:"scale(1.5)",opacity:0}],{duration:420/(T.anim/100)}).onfinish=function(){r.remove()}}}
function cellAt(x,y){var el=document.elementFromPoint(x,y);if(!el)return null;var c=el.closest(".cell");return c&&c.parentElement===$("board")?+c.dataset.i:null}
function cellRect(i){var v=flipped?63-i:i,c=$("board").children[v];return c?c.getBoundingClientRect():null}
function dragStart(i,x,y){var code=P.b[i],r=cellRect(i);if(!r)return;sel=i;renderBoard();
var v=flipped?63-i:i,cell=$("board").children[v];if(cell)cell.classList.add("ghosted");
var layer=$("dragLayer"),g=document.createElement("div");g.className="dragpc";var size=r.width*1.16;
g.style.width=size+"px";g.style.height=size+"px";g.appendChild(pieceNode(code,""));layer.appendChild(g);
var ring=null;if(T.dragFx&&T.motion){ring=document.createElement("div");ring.className="dragring";ring.style.cssText="left:"+r.left+"px;top:"+r.top+"px;width:"+r.width+"px;height:"+r.height+"px";layer.appendChild(ring)}
var pool=canPre()&&!canPlay()?legal(cloneP(P)).filter(function(m){return pc(m.piece)===mySide()}):LEGA;
DR={from:i,ghost:g,ring:ring,size:size,px:x,tilt:0,hover:null,targets:pool.filter(function(m){return m.from===i})};
$("frame").classList.add("dragging");dragMove(x,y);sfx("pick")}
function dragMove(x,y){if(!DR)return;var dx=x-DR.px;DR.tilt=clamp(DR.tilt*.7+dx*.5,-14,14);DR.px=x;
DR.ghost.style.transform="translate("+(x-DR.size/2)+"px,"+(y-DR.size/2)+"px) rotate("+DR.tilt.toFixed(1)+"deg)";
var i=cellAt(x,y);if(i!==DR.hover){document.querySelectorAll(".cell.drop").forEach(function(c){c.classList.remove("drop")});DR.hover=i;
if(i!==null&&DR.targets.some(function(m){return m.to===i})){var v=flipped?63-i:i,c=$("board").children[v];if(c)c.classList.add("drop")}}}
function dragEnd(commit){if(!DR)return;var d=DR;DR=null;lastDragEnd=performance.now();
$("frame").classList.remove("dragging");document.querySelectorAll(".cell.drop").forEach(function(c){c.classList.remove("drop")});if(d.ring)d.ring.remove();
var mv=commit&&d.hover!==null?d.targets.find(function(m){return m.to===d.hover}):null;
var fin=function(){d.ghost.remove();document.querySelectorAll(".cell.ghosted").forEach(function(c){c.classList.remove("ghosted")})};
if(mv){var r=cellRect(mv.to);
if(r&&T.motion&&T.anim>0)d.ghost.animate([{transform:d.ghost.style.transform},{transform:"translate("+(r.left+r.width/2-d.size/2)+"px,"+(r.top+r.height/2-d.size/2)+"px)"}],{duration:110/(T.anim/100)}).onfinish=function(){fin();commitMove(mv)};
else{fin();commitMove(mv)}}
else{var r2=cellRect(d.from);
if(r2&&T.motion&&T.anim>0)d.ghost.animate([{transform:d.ghost.style.transform},{transform:"translate("+(r2.left+r2.width/2-d.size/2)+"px,"+(r2.top+r2.height/2-d.size/2)+"px)"}],{duration:170/(T.anim/100)}).onfinish=function(){fin();renderBoard()};
else{fin();renderBoard()}if(commit)sfx("err")}}
function commitMove(mv){if(canPre()&&!canPlay()){setPremove(mv);return}
if(mv.promotion&&!T.autoQueen){pendingPromo=LEGA.filter(function(m){return m.from===mv.from&&m.to===mv.to});sel=null;renderBoard();showPromo(pc(mv.piece));return}
sel=null;var use=mv.promotion?(LEGA.find(function(m){return m.from===mv.from&&m.to===mv.to&&m.promotion===5})||mv):mv;
if(NET.on)mpCall("sendMove",uci(use));applyMove(use)}
function setPremove(mv){premove={from:mv.from,to:mv.to,promo:mv.promotion||0};sel=null;renderBoard();sfx("pick");toast(t('pmSet')+": "+sqName(mv.from)+"→"+sqName(mv.to),"ok")}
function clearPremove(s){if(!premove)return;premove=null;renderBoard();if(!s){toast(t('pmCanceled'),"warn");sfx("ui")}}
function tryPremove(){if(!premove||over||isPaused()||!atLive()||P.turn!==mySide())return;var pm=premove;premove=null;renderPm();
var m=LEGA.find(function(x){return x.from===pm.from&&x.to===pm.to&&(pm.promo?x.promotion===pm.promo:!x.promotion)});
if(!m){toast(t('pmIllegal'),"warn");sfx("err");renderBoard();return}
if(NET.on)mpCall("sendMove",uci(m));applyMove(m)}
function initPointer(){var b=$("board");
b.addEventListener("click",function(e){var c=e.target.closest(".cell");if(!c)return;if(performance.now()-lastDragEnd<420)return;ac();tapCell(+c.dataset.i)});
b.addEventListener("pointerdown",function(e){if(!T.drag||COARSE||e.pointerType==="touch"||e.pointerType==="pen"||e.button!==0)return;
var c=e.target.closest(".cell");if(!c)return;var i=+c.dataset.i;if(!canPlay()&&!canPre())return;
var q=P.b[i];if(!q||pc(q)!==mySide())return;e.preventDefault();ac();
var st={i:i,x:e.clientX,y:e.clientY,active:false,id:e.pointerId};DR=null;
var hold=setTimeout(function(){if(!DR&&st.id!==null){dragStart(st.i,st.x,st.y);st.active=true}},130);
var move=function(ev){if(ev.pointerId!==st.id)return;if(!st.active&&Math.hypot(ev.clientX-st.x,ev.clientY-st.y)>5){clearTimeout(hold);dragStart(st.i,st.x,st.y);st.active=true}if(st.active){ev.preventDefault();dragMove(ev.clientX,ev.clientY)}};
var cancel=function(){clearTimeout(hold);removeEventListener("pointermove",move);removeEventListener("pointerup",up);removeEventListener("pointercancel",cancel);if(st.active)dragEnd(false);st.id=null};
var up=function(ev){if(ev.pointerId!==st.id)return;clearTimeout(hold);removeEventListener("pointermove",move);removeEventListener("pointerup",up);removeEventListener("pointercancel",cancel);if(st.active)dragEnd(true);st.id=null};
addEventListener("pointermove",move,{passive:false});addEventListener("pointerup",up);addEventListener("pointercancel",cancel)})}
function tapCell(i){var pre=canPre()&&!canPlay();if(!canPlay()&&!pre)return;var q=P.b[i];
if(sel===null){if(q&&pc(q)===mySide()){sel=i;arrow=null;renderBoard()}return}
if(sel===i){sel=null;renderBoard();return}
var pool=pre?legal(cloneP(P)).filter(function(m){return pc(m.piece)===mySide()}):LEGA,c=pool.filter(function(m){return m.from===sel&&m.to===i});
if(!c.length){if(q&&pc(q)===mySide()){sel=i;renderBoard()}else{sfx("err");sel=null;renderBoard()}return}
commitMove(c[0])}
function showPromo(color){var box=$("mbox");box.innerHTML="<h3>"+esc(t('autoQ').replace('♛ ',''))+"</h3><div class='promos' id='pr'></div>";
var row=box.querySelector("#pr");
[5,4,3,2].forEach(function(T2){var b=document.createElement("button");b.type="button";b.appendChild(pieceNode(color==="w"?T2:T2+8));
b.onclick=function(){var m=pendingPromo.find(function(x){return x.promotion===T2})||pendingPromo[0];pendingPromo=null;$("modal").classList.remove("on");sel=null;if(NET.on)mpCall("sendMove",uci(m));applyMove(m)};row.appendChild(b)});
$("modal").classList.add("on")}
function applyMove(m){if(NET.on&&NET.drawOut){NET.drawOut=false;toast(t('offerAuto'),"warn")}
var san=toSAN(P,m),u=uci(m);doMove(P,m);HIST.push({move:m,san:san,uci:u,badge:null});cur=HIST.length-1;pushRep();refreshLegal();sel=null;arrow=null;
if(!started){started=true;if(S.tc>0&&!isPaused())startClock()}
var chk=inCheck(P,P.turn);if(m.isCastle)sfx("castle");else if(m.captured)sfx("capture");else sfx("move");if(chk)sfx("check");
lastEval=C.evalWhite(P,T.trade);burst(u,!!m.captured);renderBoard();saveLive();afterMove(chk)}
function afterMove(chk){if(!LEGA.length){var w=P.turn==="w"?"b":"w";over={res:w===mySide()?"win":"loss",why:P.turn==="w"?t('mateB'):t('mateW')};sfx("mate");finish();return}
if(P.half>=100){over={res:"draw",why:t('d50')};finish();return}
if(isRep()){over={res:"draw",why:t('dRep')};finish();return}
if(insufficient()){over={res:"draw",why:t('dMat')};finish();return}
if(shouldBot()){scheduleBot();return}
if(P.turn===mySide()&&premove){tryPremove();if(over)return}
setStatus(chk?t('check')+" "+t('yourTurn'):(NET.on&&P.turn!==NET.side?t('oppThink'):t('yourTurn')),"play")}
function resignSide(s,w){if(over||!started)return;premove=null;renderPm();
over={res:s===mySide()?"loss":"win",why:w||(s===mySide()?t('resignedS'):t('oppResigned'))};
if(NET.on)mpCall("resign");sfx("err");finish()}
function endDraw(w){if(over)return;premove=null;renderPm();over={res:"draw",why:w||t('agreedDraw')};NET.drawOut=false;finish()}
function finish(){stopClock();clearTimeout(botTimer);clearTimeout(watchdog);botBusy=false;epoch++;premove=null;mmStop(true);
var res=over.res;renderBoard();setStatus(over.why,res==="draw"?"half":"check");
toast(res==="win"?t('youWin')+" "+over.why:res==="loss"?t('youLose')+" "+over.why:t('drawResult')+" · "+over.why,res==="win"?"ok":res==="loss"?"bad":"warn");
if(started&&HIST.length){var g={id:"g"+Date.now(),date:Date.now(),opp:NET.on?(NET.opp.name||"Opponent"):(G.mode==="bot"?"Vorty":G.mode==="watch"?"Vorty vs Vorty":t('selfPlay')),res:res,why:over.why,moves:HIST.map(function(h){return h.san}),tc:S.tc,acc:null,opening:detectOpening(),side:mySide(),note:"",demo:false,net:NET.on};
G.savedId=g.id;saveGameRec(g);if(G.mode!=="self"&&G.mode!=="watch")bumpElo(res);renderGames();renderProfile();renderLeaders()}
var box=$("mbox");box.innerHTML="<h3>"+esc(res==="win"?t('youWin'):res==="loss"?t('youLose'):t('drawResult'))+"</h3><p>"+esc(over.why)+" · "+HIST.length+" "+esc(t('moves').toLowerCase())+" · "+esc(detectOpening())+"</p><div class='ess'><button type='button' class='btn pri' id='mRe'>"+esc(t('newGame'))+"</button><button type='button' class='btn' id='mAn'>"+esc(t('analyzeThis'))+"</button><button type='button' class='btn' id='mCl'>"+esc(t('close'))+"</button></div>";
$("modal").classList.add("on");
box.querySelector("#mRe").onclick=function(){$("modal").classList.remove("on");NET.on?go("online"):startGame()};
box.querySelector("#mAn").onclick=function(){$("modal").classList.remove("on");go("analyze");analyzeCurrent()};
box.querySelector("#mCl").onclick=function(){$("modal").classList.remove("on")};
if(NET.on){NET.on=false;$("chipNet").style.display="none";updatePauseUI()}}
function scheduleBot(){clearTimeout(botTimer);if(isPaused())return;botTimer=setTimeout(runBot,420)}
var pickLegal=function(u){return u?LEGA.find(function(x){return uci(x)===u})||null:null};
function bestCapture(){var bm=null,bs=0;LEGA.forEach(function(x){if(x.captured){var sv=seeGain(P,x);if(sv>bs&&matNet(P,x)>=0){bs=sv;bm=x}}});return bm?{m:bm,sv:bs}:null}
function materialGuard(m,mate){if(!m||mate||matNet(P,m)>=0)return m;
var us=P.turn,best=null,bs=-Infinity;
LEGA.forEach(function(x){var n=matNet(P,x);if(n<0)return;var u=doMove(P,x),ev=C.evalWhite(P,T.trade);undoMove(P,x,u);
var sc=(us==="w"?ev:-ev)+n*.6;if(sc>bs){bs=sc;best=x}});return best||m}
function runBot(){if(botBusy||!shouldBot())return;var ep=epoch;botBusy=true;arrow=null;setStatus(t('botThink'),"bulb");renderBoard();
clearTimeout(watchdog);watchdog=setTimeout(function(){if(botBusy&&ep===epoch){botBusy=false;safeFallback()}},T.think+9000);
var chosen=null,mate=false,cap=bestCapture();
if(T.useBook&&HIST.length<40&&(!cap||cap.sv<120)){var bm=bookMove();if(bm){chosen=bm;sfx("book")}}
var done=function(){clearTimeout(watchdog);botBusy=false;if(ep!==epoch||isPaused())return;
if(!chosen){safeFallback();return}chosen=materialGuard(chosen,mate);try{applyMove(chosen)}catch(e){safeFallback()}};
if(chosen){done();return}
calc(P,{depth:T.depth,time:T.think,trade:T.trade,rep:REP.slice(-12),tactics:true},function(i){if(ep!==epoch)return;lastEval=(P.turn==="w"?i.score:-i.score);renderEval()}).then(function(r){
if(ep!==epoch||isPaused()){botBusy=false;clearTimeout(watchdog);return}
if(r){chosen=pickLegal(r.uci);mate=Math.abs(r.score||0)>29000}done()}).catch(function(){done()})}
function safeFallback(){clearTimeout(watchdog);botBusy=false;if(isPaused()||!shouldBot()||!LEGA.length){renderBoard();return}
var m=null;try{var r=C.quick(cloneP(P));m=pickLegal(r&&r.uci)}catch(e){}
if(!m){var c=bestCapture();m=c?c.m:(LEGA.find(function(x){return x.captured})||LEGA[0])}
m=materialGuard(m,false);try{applyMove(m)}catch(e){renderBoard()}}
function goto(i){if(i<-1||i>=HIST.length)return;if(NET.on&&!over){toast(t('noMoves'),"warn");return}
clearTimeout(botTimer);clearTimeout(watchdog);botBusy=false;epoch++;cur=i;P=stateAt(i);sel=null;arrow=null;refreshLegal();
REP=[C.key(newPos())];var p=newPos();for(var k=0;k<=i;k++){doMove(p,HIST[k].move);REP.push(C.key(p))}
over=null;syncPause();renderBoard();setStatus(i>=0?HIST[i].san:t('ready'),"chart")}
function nav(d){if(d==="first")goto(-1);else if(d==="last")goto(HIST.length-1);else if(d==="prev")goto(cur-1);else goto(cur+1)}
function undoUI(){if(NET.on||!HIST.length){toast(t('noMoves'),"warn");return}
clearTimeout(botTimer);clearTimeout(watchdog);botBusy=false;epoch++;premove=null;
var n=(G.mode==="bot"&&HIST.length>=2&&P.turn===G.side)?2:1;for(var k=0;k<n&&HIST.length;k++)HIST.pop();
cur=HIST.length-1;P=stateAt(cur);over=null;sel=null;arrow=null;refreshLegal();
REP=[C.key(newPos())];var p=newPos();for(var j=0;j<=cur;j++){doMove(p,HIST[j].move);REP.push(C.key(p))}
syncPause();renderBoard();saveLive();sfx("ui");toast(t('undone'),"ok")}
function hint(){if(over||botBusy||!atLive()||isPaused())return;setStatus(t('hint'),"bulb");
calc(P,{depth:Math.max(10,T.depth-2),time:1400,trade:T.trade,rep:REP.slice(-10),tactics:true}).then(function(r){
if(isPaused())return;if(r&&pickLegal(r.uci)){arrow=r.uci;renderBoard();setStatus(t('hint')+": "+r.uci,"bulb");sfx("book")}}).catch(function(){})}
function startGame(fen,ff){clearTimeout(botTimer);clearTimeout(watchdog);botBusy=false;over=null;sel=null;arrow=null;pendingPromo=null;premove=null;NET.on=false;
pauseUser=false;pauseNav=false;started=true;epoch++;P=fen?fromFEN(fen):newPos();HIST=[];cur=-1;REP=[C.key(P)];refreshLegal();
G.side=S.side==="r"?(Math.random()<.5?"w":"b"):S.side;G.mode=S.mode;G.savedId=null;
flipped=ff!==undefined?ff:(G.side==="b"&&G.mode==="bot");lastEval=0;clock={w:S.tc||600,b:S.tc||600};
go("play");fitBoard();renderBoard();saveLive();syncPause()}
function startNetGame(o){o=o||{};NET.on=true;NET.side=o.side||"w";NET.opp=o.opp||{name:"Opponent",elo:300};NET.drawOut=false;
if(NET.opp.img)AVA_REG["peer:"+NET.opp.name]=NET.opp.img;
clearTimeout(botTimer);clearTimeout(watchdog);botBusy=false;over=null;sel=null;arrow=null;premove=null;pendingPromo=null;
pauseUser=false;pauseNav=false;started=true;epoch++;P=o.fen?fromFEN(o.fen):newPos();HIST=[];cur=-1;REP=[C.key(P)];refreshLegal();
G.mode="net";G.savedId=null;if(o.tc!=null)S.tc=o.tc;flipped=(NET.side==="b");lastEval=0;clock={w:S.tc||600,b:S.tc||600};
$("chipNet").style.display="";go("play");fitBoard();renderBoard();syncPause();sfx("book");
toast(t('matched')+": "+(NET.opp.name||"")+" ("+(NET.opp.elo||300)+")","ok")}
window.voNetStart=startNetGame;
window.voNetMove=function(u){if(!NET.on||over||P.turn===NET.side)return;var m=LEGA.find(function(x){return uci(x)===u});if(m)applyMove(m)};
window.voNetResign=function(s){if(!NET.on||over)return;if(s&&s!==NET.side){over={res:"win",why:t('oppResigned')};sfx("mate");finish()}else resignSide(NET.side||s,t('resignedS'))};
window.voNetDrawOffer=function(){if(NET.on&&!over)incomingDraw()};
window.voNetDrawAccept=function(){if(NET.drawOut){toast(t('drawAccepted'),"ok");endDraw(t('agreedDraw'))}};
window.voNetDrawDecline=function(){if(NET.drawOut){NET.drawOut=false;toast(t('oppDeclined'),"warn")}};
window.voNetEnd=function(r,w){if(!NET.on)return;over={res:r,why:w||""};finish()};
function startClock(){stopClock();if(!S.tc||isPaused()||over||!started||!atLive())return;
clockInt=setInterval(function(){if(over||isPaused()){stopClock();return}clock[P.turn]--;renderClocks();if(clock[P.turn]===10)sfx("low");if(clock[P.turn]<=0)resignSide(P.turn,t('timeout'))},1000)}
function stopClock(){if(clockInt){clearInterval(clockInt);clockInt=null}}
function saveLive(){if(NET.on)return;try{localStorage.setItem("vo.live",JSON.stringify({ucis:HIST.map(function(h){return h.uci}),mode:G.mode,side:G.side,clock:clock,tc:S.tc}))}catch(e){}}
function loadLive(){var l=null;try{l=JSON.parse(localStorage.getItem("vo.live")||"null")}catch(e){}if(!l||!l.ucis||!l.ucis.length)return false;
clearTimeout(botTimer);botBusy=false;over=null;sel=null;arrow=null;epoch++;premove=null;NET.on=false;P=newPos();HIST=[];cur=-1;REP=[C.key(P)];
for(var i=0;i<l.ucis.length;i++){var m=legal(P).find(function(x){return uci(x)===l.ucis[i]});if(!m)break;HIST.push({move:m,san:toSAN(P,m),uci:l.ucis[i],badge:null});doMove(P,m);cur++;REP.push(C.key(P))}
refreshLegal();G.mode=l.mode||"bot";G.side=l.side||"w";S.mode=G.mode;S.side=G.side;if(l.tc!=null)S.tc=l.tc;clock=l.clock||{w:S.tc||600,b:S.tc||600};
started=true;pauseUser=false;pauseNav=false;flipped=(G.side==="b"&&G.mode==="bot");go("play");fitBoard();renderBoard();syncPause();return true}
function pgnOf(sans,res,wn,bn){var d=new Date(),ds=d.getFullYear()+"."+String(d.getMonth()+1).padStart(2,"0")+"."+String(d.getDate()).padStart(2,"0");
var s='[Event "VoChess"]'+NL+'[Date "'+ds+'"]'+NL+'[White "'+wn+'"]'+NL+'[Black "'+bn+'"]'+NL+'[Result "'+res+'"]'+NL+NL,b="";
for(var i=0;i<sans.length;i++){if(i%2===0)b+=(i/2+1)+". ";b+=sans[i]+" ";if((i+1)%8===0)b+=NL}return s+b+res}
function copyPGN(){if(!HIST.length){toast(t('noMoves'),"warn");return}
var res=over?(over.res==="draw"?"1/2-1/2":(over.res==="win"?(mySide()==="w"?"1-0":"0-1"):(mySide()==="w"?"0-1":"1-0"))):"*";
var pn=me()?me().name:t('guest'),on=NET.on?(NET.opp.name||"Opponent"):"Vorty";
copy(pgnOf(HIST.map(function(h){return h.san}),res,mySide()==="b"?on:pn,mySide()==="w"?on:pn))}
function copy(tx){var ok=function(){toast(t('copied'),"ok")};
var fb=function(){var a=document.createElement("textarea");a.value=tx;a.style.cssText="position:fixed;opacity:0";document.body.appendChild(a);a.select();try{document.execCommand("copy");ok()}catch(e){}a.remove()};
if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(tx).then(ok).catch(fb);else fb()}
function download(n,d,ty){var b=new Blob([d],{type:ty||"text/plain;charset=utf-8"}),a=document.createElement("a");a.href=URL.createObjectURL(b);a.download=n;a.click();setTimeout(function(){URL.revokeObjectURL(a.href)},3000)}
function offerDraw(){if(over||!atLive()||isPaused()||!started)return;
if(NET.on){if(NET.drawOut){toast(t('offerSent'),"warn");return}NET.drawOut=true;mpCall("offerDraw");toast(t('offerSent'),"ok");sfx("book");return}
if(G.mode==="bot"){var bs=G.side==="w"?"b":"w",ev=bs==="w"?C.evalWhite(P,T.trade):-C.evalWhite(P,T.trade);
if(ev<=40){sfx("book");toast(t('botAccepted'),"ok");endDraw(t('agreedDraw'))}else{sfx("err");toast(t('botDeclined'),"warn")}return}
endDraw(t('agreedDraw'))}
function incomingDraw(){if(over||!NET.on)return;sfx("book");var box=$("mbox");
box.innerHTML="<h3>"+esc(t('drawIncoming'))+"</h3><p>"+esc(NET.opp.name||"")+"</p><div class='ess'><button type='button' class='btn pri' id='dA'>"+esc(t('accept'))+"</button><button type='button' class='btn' id='dD'>"+esc(t('decline'))+"</button></div>";
$("modal").classList.add("on");
box.querySelector("#dA").onclick=function(){$("modal").classList.remove("on");mpCall("acceptDraw");endDraw(t('agreedDraw'))};
box.querySelector("#dD").onclick=function(){$("modal").classList.remove("on");mpCall("declineDraw");sfx("ui")}}
var hideResign=function(){if(NET.on&&started&&!over)resignSide(NET.side,t('youResigned'))};
var BAD={brilliant:{color:"#1fc8a9",svg:"mv-brilliant"},excellent:{color:"#2f6bff",svg:"mv-excellent"},best:{color:"#81b64c",svg:"mv-best"},good:{color:"#4caf50",svg:"mv-good"},decent:{color:"#9ecb45",svg:"mv-decent"},book:{color:"#9c8b7a",svg:"mv-book"},forced:{color:"#a8d08d",svg:"mv-forced"},inacc:{color:"#f0b429",svg:"mv-inacc"},mistake:{color:"#ff9800",svg:"mv-mistake"},blunder:{color:"#cf3b34",svg:"mv-blunder"},miss:{color:"#e04343",svg:"mv-miss"}};
var HIER=["brilliant","excellent","best","good","decent","book","forced","inacc","mistake","blunder","miss"];
var badLabel=function(k){return k==="book"?t('theory'):t(k)};
var winPct=function(cp){return cp>=29000?100:cp<=-29000?0:50+50*(2/(1+Math.exp(-.00368208*cp))-1)};
var accFromLoss=function(w){return clamp(103.1668*Math.exp(-.04354*Math.max(0,w)*3.2)-3.1669,0,100)};
var AN={rows:[],step:0,busy:false,graphWin:true,names:{w:"",b:""}},anAuto=null;
function renderLegend(){var b=$("anLegend");if(b)b.innerHTML=HIER.map(function(k){return '<span>'+mvSVG(BAD[k].svg,13)+" "+esc(badLabel(k))+"</span>"}).join("")}
function anReplay(step){var p=newPos(),lm=null;for(var i=0;i<step&&i<AN.rows.length;i++){var m=parseSAN(p,AN.rows[i].san);if(!m)break;doMove(p,m);lm=m}return{p:p,lm:lm}}
function renderAnBoard(){var el=$("anBoard");if(!el)return;el.innerHTML="";
var step=clamp(AN.step||0,0,AN.rows.length),rp=anReplay(step),p=rp.p,lm=rp.lm,bd=step>0?AN.rows[step-1].badge:null;
for(var v=0;v<64;v++){var i=flipped?63-v:v,r=Math.floor(i/8),c=i%8,d=document.createElement("div");d.className="cell "+((r+c)%2===0?"l":"d");
if(lm&&(i===lm.from||i===lm.to))d.classList.add("last");
if(T.coords){if(c===0){var s1=document.createElement("div");s1.className="co r";s1.textContent=8-r;d.appendChild(s1)}if(r===7){var s2=document.createElement("div");s2.className="co f";s2.textContent="abcdefgh"[c];d.appendChild(s2)}}
if(p.b[i])d.appendChild(pieceNode(p.b[i]));if(lm&&bd&&i===lm.to)d.insertAdjacentHTML("beforeend",mvSVG(bd.svg,18));el.appendChild(d)}
$("anStep").textContent=step+"/"+AN.rows.length;
var row=step>0?AN.rows[step-1]:null;$("anWfill").style.width=clamp(row?row.winAfter:50,0,100)+"%";
var bl=$("anBest");if(!row){bl.innerHTML='<span class="hint">'+esc(t('noReview'))+'</span>';return}
var bits=['<b>'+esc(badLabel(row.kind))+'</b> · '+esc(row.side==="w"?t('white'):t('black'))+' '+esc(row.san)];
if(row.why)bits.push('<b>'+esc(row.why)+'</b>');
bits.push(t('winChance')+': '+row.winBefore.toFixed(0)+'% → '+row.winAfter.toFixed(0)+'%'+(row.loss>.5?' (−'+row.loss.toFixed(1)+'%)':''));
if(row.bestSan&&row.bestSan!==row.san)bits.push(t('bestIs')+': <b>'+esc(row.bestSan)+'</b>');
if(row.pv&&row.pv.length>1)bits.push(t('pvLine')+': '+esc(row.pv.slice(0,6).join(" ")));
bits.push(t('evalT')+': '+evalText(row.evalAfter)+(row.deep?' · '+t('deepDone'):''));
bl.innerHTML=bits.join("<br>")}
function renderAnPlayBtn(){var b=$("btnAnPlay");if(b)b.innerHTML='<svg class="ico"><use href="#i-'+(anAuto?'pause':'play')+'"/></svg><span>'+esc(anAuto?t('anPause'):t('anPlay'))+'</span>'}
function anStop(){if(anAuto){clearInterval(anAuto);anAuto=null}renderAnPlayBtn()}
function anPlayToggle(){if(anAuto){anStop();sfx("ui");return}
if(!AN.rows.length){toast(t('noReview'),"warn");return}
if(AN.step>=AN.rows.length){AN.step=0;renderAnBoard()}
anAuto=setInterval(function(){if(curScreen!=="analyze"||!AN.rows.length||AN.step>=AN.rows.length){anStop();return}
AN.step++;renderAnBoard();renderReview();sfx("move")},1000);renderAnPlayBtn();sfx("ui")}
function anNav(d){anStop();AN.step=d==="first"?0:d==="last"?AN.rows.length:clamp((AN.step||0)+(d==="next"?1:-1),0,AN.rows.length);renderAnBoard();renderReview();renderGraph()}
function renderReview(){var el=$("rvList");if(!el)return;$("rvCount").textContent=AN.rows.length;
if(!AN.rows.length){el.innerHTML='<div class="empty"><div class="big">♟</div>'+esc(t('noReview'))+'</div>';return}
el.innerHTML=AN.rows.map(function(r,i){var no=Math.floor(i/2)+1+(r.side==="w"?".":"..."),dl=r.loss>.5?("−"+r.loss.toFixed(1)+"%"):"✓";
return '<button type="button" class="rv'+(AN.step===i+1?" on":"")+'" style="--bc:'+r.badge.color+'" data-act="rvJump" data-v="'+(i+1)+'"><span class="no2">'+no+'</span>'+mvSVG(r.badge.svg,20)+'<span><span class="san">'+esc(r.san)+'</span><span class="lbl">'+esc(badLabel(r.kind))+(r.why?' · '+esc(r.why):'')+'</span></span><span class="dl">'+dl+'<small>'+evalText(r.evalAfter)+'</small></span></button>'}).join("")}
function dialSVG(v,c){var r=38,C2=2*Math.PI*r,off=C2*(1-clamp(v,0,100)/100);
return '<svg class="ring" viewBox="0 0 92 92"><circle cx="46" cy="46" r="'+r+'" fill="none" stroke="var(--over)" stroke-width="9"/><circle cx="46" cy="46" r="'+r+'" fill="none" stroke="'+c+'" stroke-width="9" stroke-linecap="round" stroke-dasharray="'+C2.toFixed(1)+'" stroke-dashoffset="'+off.toFixed(1)+'" transform="rotate(-90 46 46)"/><text x="46" y="52" text-anchor="middle" font-family="monospace" font-size="21" font-weight="800" fill="'+c+'">'+v.toFixed(1)+'</text></svg>'}
function renderAnalysis(){var rows=AN.rows,accs={w:[],b:[]},cpl={w:[],b:[]};
rows.forEach(function(r){if(r.kind==="book"||r.kind==="forced")return;accs[r.side].push(accFromLoss(r.loss));cpl[r.side].push(r.cpl)});
var avg=function(a){return a.length?a.reduce(function(x,y){return x+y},0)/a.length:0};
var aw=avg(accs.w),ab=avg(accs.b),all=accs.w.concat(accs.b),total=avg(all);
$("anAcc").textContent=total?total.toFixed(1)+"%":"—";
$("accDials").innerHTML='<div class="accdial"><div class="sd">'+esc(t('white'))+'</div>'+dialSVG(aw,"var(--sqL)")+'<div class="nm">'+esc(AN.names.w||t('white'))+'</div><div class="sub">'+t('acpl')+' '+avg(cpl.w).toFixed(0)+'</div></div><div class="accdial"><div class="sd">'+esc(t('black'))+'</div>'+dialSVG(ab,"var(--a2)")+'<div class="nm">'+esc(AN.names.b||t('black'))+'</div><div class="sub">'+t('acpl')+' '+avg(cpl.b).toFixed(0)+'</div></div>';
var cnt=function(k){return rows.filter(function(r){return r.kind===k}).length};
$("anSummary").innerHTML=HIER.filter(function(k){return k!=="book"&&k!=="forced"}).map(function(k){return '<div class="kpi" style="--kc:'+BAD[k].color+'"><div class="k">'+mvSVG(BAD[k].svg,12)+" "+esc(badLabel(k))+'</div><div class="v">'+cnt(k)+"</div></div>"}).join("")+'<div class="kpi" style="--kc:var(--a1)"><div class="k">'+esc(t('movesReviewed'))+'</div><div class="v">'+rows.length+'</div></div>';
renderGraph();renderReview()}
function renderGraph(){var rows=AN.rows,W=600,H=132,mid=H/2;
$("graphMode").textContent=AN.graphWin?"%":"♟";$("btnGraph").textContent=AN.graphWin?t('graphCp'):t('graphWin');
if(!rows.length){$("graph").innerHTML='<line x1="0" y1="'+mid+'" x2="'+W+'" y2="'+mid+'" stroke="var(--line2)"/>';return}
var mx=300;rows.forEach(function(r){var v=Math.abs(r.evalAfter);if(v<29000&&v>mx)mx=v});mx=Math.min(1500,Math.ceil(mx/100)*100);
var yOf=function(r){if(AN.graphWin)return H-4-(r.winAfterWhite/100)*(H-8);var v=r.evalAfter;if(v>29000)v=mx;if(v<-29000)v=-mx;return mid-clamp(v,-mx,mx)/mx*(mid-6)};
var path="M0 "+yOf(rows[0]).toFixed(1),marks="";
rows.forEach(function(r,i){var x=(i+1)/rows.length*W,y=yOf(r);path+=" L"+x.toFixed(1)+" "+y.toFixed(1);
if(["inacc","mistake","blunder","miss"].indexOf(r.kind)>=0)marks+='<circle cx="'+x.toFixed(1)+'" cy="'+y.toFixed(1)+'" r="3.6" fill="'+BAD[r.kind].color+'"/>'});
var cs=AN.step>0?AN.step/rows.length*W:-1;
$("graph").innerHTML='<line x1="0" y1="'+mid+'" x2="'+W+'" y2="'+mid+'" stroke="var(--line2)" stroke-dasharray="4 4"/><path d="'+path+'" fill="none" stroke="var(--a1)" stroke-width="2"/>'+marks+(cs>=0?'<line x1="'+cs.toFixed(1)+'" y1="0" x2="'+cs.toFixed(1)+'" y2="'+H+'" stroke="var(--a2)" stroke-width="1.6" opacity=".85"/>':'')}
function classify(r){var wl=r.loss;
if(r.book)return "book";if(r.only)return "forced";
if(r.isBest){if(r.sacrifice&&wl<=2.5)return "brilliant";if(wl<=.6)return "best";if(wl<=2)return "excellent";return "good"}
if(r.mateAfter===1&&r.mateBest!==-1){r.why=t('mateMissed');return "blunder"}
if(r.newHang>=300&&wl>=8){r.why=t('hangPiece');return "blunder"}
if(wl>=25)return "blunder";
if(r.newHang>=300&&wl>=4){r.why=t('hangPiece');return "mistake"}
if(wl>=12)return "mistake";if(wl>=5)return "inacc";
if(r.winBefore>=68&&r.winAfter<50&&wl>=14)return "miss";
if(wl<=2)return "good";return "decent"}
function analyzeMoves(sans,label){if(!sans.length){toast(t('noMoves'),"warn");return}
if(AN.busy){toast(t('analyzing'),"warn");return}
anStop();AN.busy=true;AN.rows=[];AN.step=0;
AN.names=label==="current"?{w:(mySide()==="w"?(me()?me().name:t('guest')):"Vorty"),b:(mySide()==="b"?(me()?me().name:t('guest')):"Vorty")}:{w:t('white'),b:t('black')};
$("anState").textContent=t('pass1');$("anProg").style.display="";renderAnBoard();renderReview();renderAnalysis();
var D=Math.max(8,Math.min(20,T.anDepth|0)),fD=Math.max(6,Math.min(10,D-6));
var p=newPos(),rep=[C.key(p)],items=[];
for(var i=0;i<sans.length;i++){var m=parseSAN(p,sans[i]);if(!m)break;var L=legal(p);
items.push({p:cloneP(p),m:m,san:toSAN(p,m),u:uci(m),only:L.length<=1,book:!!(BOOK[fenKey(p)]&&BOOK[fenKey(p)].find(function(x){return x.uci===uci(m)})),rep:rep.slice(-10),side:p.turn,i:i});
doMove(p,m);rep.push(C.key(p))}
if(!items.length){AN.busy=false;$("anState").textContent=t('ready');$("anProg").style.display="none";toast(t('noMoves'),"warn");return}
var rows=[],idx=0;
function step(){
if(idx>=items.length){pass2();return}
var it=items[idx];
calc(it.p,{depth:fD,time:200,trade:T.trade,rep:it.rep,tactics:true}).then(function(rb){
var q=cloneP(it.p);doMove(q,it.m);
return calc(q,{depth:fD,time:180,trade:T.trade,rep:it.rep.concat([C.key(q)]).slice(-10),tactics:true}).then(function(ra){return{rb:rb,ra:ra,q:q}})
}).then(function(res){
var rb=res.rb,ra=res.ra,q=res.q;
var scB=rb&&typeof rb.score==="number"?rb.score:C.evalSide(it.p,T.trade);
var scA=ra&&typeof ra.score==="number"?ra.score:-C.evalWhite(q,T.trade);
var evB=it.side==="w"?scB:-scB,evA=it.side==="w"?-scA:scA;
var bestU=rb&&rb.uci?rb.uci:it.u,bestSan=it.san;
if(bestU!==it.u){var bm=legal(it.p).find(function(x){return uci(x)===bestU});if(bm)bestSan=toSAN(it.p,bm)}
var hB=C.hangingLoss(it.p.b,it.side),hA=C.hangingLoss(q.b,it.side);
var mB=rb&&typeof rb.score==="number"?(rb.score>29000?1:rb.score<-29000?-1:0):0;
var mA=ra&&typeof ra.score==="number"?(ra.score>29000?-1:ra.score<-29000?1:0):0;
rows.push({i:it.i,san:it.san,u:it.u,side:it.side,only:it.only,book:it.book,bestU:bestU,bestSan:bestSan,why:"",evalBefore:evB,evalAfter:evA,
winBefore:it.side==="w"?winPct(evB):100-winPct(evB),winAfter:it.side==="w"?winPct(evA):100-winPct(evA),winAfterWhite:winPct(evA),
pv:(rb&&rb.pv)||[it.u],deep:false,hangA:hA,newHang:Math.max(0,hA-hB),mateBest:mB,mateAfter:mA,
sacrifice:(seeGain(it.p,it.m)<-60)||(hA>=250),cpl:0,loss:0,kind:"decent",badge:BAD.decent});
$("anBar").style.width=Math.round((idx+1)/items.length*55)+"%";$("anTxt").textContent=t('pass1')+" "+(idx+1)+"/"+items.length;
idx++;setTimeout(step,0)}).catch(function(){idx++;setTimeout(step,0)})}
function pass2(){
var need=[];rows.forEach(function(r,i){var wl=Math.max(0,r.winBefore-r.winAfter);if(!r.book&&!r.only&&(wl>=7||r.u!==r.bestU||r.mateAfter===1||r.newHang>=300))need.push(i)});
if(!T.deepReview||!need.length){finalize(need.length);return}
$("anState").textContent=t('pass2');var n=0;
function one(){
if(n>=need.length){finalize(need.length);return}
var i=need[n],it=items[i],r=rows[i];
calc(it.p,{depth:D,time:1200,trade:T.trade,rep:it.rep,tactics:true}).then(function(rb){
var q=cloneP(it.p);doMove(q,it.m);
return calc(q,{depth:Math.max(8,D-2),time:1000,trade:T.trade,rep:it.rep.concat([C.key(q)]).slice(-10),tactics:true}).then(function(ra){
if(rb&&typeof rb.score==="number"){var evB=it.side==="w"?rb.score:-rb.score;
r.evalBefore=evB;r.winBefore=it.side==="w"?winPct(evB):100-winPct(evB);r.bestU=rb.uci||r.bestU;
if(r.bestU!==r.u){var bm=legal(it.p).find(function(x){return uci(x)===r.bestU});if(bm)r.bestSan=toSAN(it.p,bm)}
r.pv=rb.pv||r.pv;r.mateBest=rb.score>29000?1:rb.score<-29000?-1:0}
if(ra&&typeof ra.score==="number"){var evA=it.side==="w"?-ra.score:ra.score;
r.evalAfter=evA;r.winAfter=it.side==="w"?winPct(evA):100-winPct(evA);r.winAfterWhite=winPct(evA);
r.mateAfter=ra.score>29000?-1:ra.score<-29000?1:0}
r.deep=true;$("anBar").style.width=(55+Math.round((n+1)/need.length*45))+"%";
$("anTxt").textContent=t('pass2')+" "+(n+1)+"/"+need.length+" · "+r.san;n++;setTimeout(one,0)})
}).catch(function(){n++;setTimeout(one,0)})}
one()}
function finalize(needCount){
rows.forEach(function(r){r.loss=Math.max(0,r.winBefore-r.winAfter);r.cpl=Math.max(0,Math.round(r.evalBefore-r.evalAfter));r.isBest=(r.u===r.bestU);r.why="";r.kind=classify(r);r.badge=BAD[r.kind]||BAD.decent});
AN.rows=rows;AN.step=rows.length;AN.busy=false;
$("anState").textContent=t('done');$("anBar").style.width="100%";
$("anTxt").textContent=rows.length+" "+t('movesReviewed')+(needCount&&T.deepReview?" · "+needCount+" "+t('deepDone'):"");
renderAnalysis();renderAnBoard();renderAnPlayBtn();
var a=[];rows.forEach(function(r){if(r.kind!=="book"&&r.kind!=="forced")a.push(accFromLoss(r.loss))});
var total=a.length?a.reduce(function(x,y){return x+y},0)/a.length:0;
toast(t('accuracy')+" "+total.toFixed(1)+"%","ok");
if(label==="current"){rows.forEach(function(r){if(HIST[r.i])HIST[r.i].badge=r.badge});renderBoard();
if(G.savedId){var g=getGames().find(function(x){return x.id===G.savedId});if(g){var mine=rows.filter(function(r){return r.side===mySide()&&r.kind!=="book"&&r.kind!=="forced"});
g.acc=mine.length?mine.reduce(function(s,r){return s+accFromLoss(r.loss)},0)/mine.length:total;saveGameRec(g);renderGames();renderProfile()}}}
setTimeout(function(){if(!AN.busy)$("anProg").style.display="none"},1200)}
step()}
function analyzeCurrent(){if(!HIST.length){toast(t('noGame'),"warn");return}go("analyze");analyzeMoves(HIST.map(function(h){return h.san}),"current")}
function analyzePGN(){var raw=$("pgnIn").value.trim();if(!raw){toast(t('needPgn'),"warn");return}
var c=raw.replace(/\[[^\]]*\]/g," ").replace(/\{[^}]*\}/g," ").replace(/\([^)]*\)/g," ").replace(/\d+\.(\.\.)?/g," ").replace(/1-0|0-1|1\/2-1\/2|\*/g," ");
analyzeMoves(c.split(/\s+/).filter(function(x){return x&&!/^\d+$/.test(x)}),"pgn")}
var gSel=new Set(),gView="all",gViews=[];
try{gViews=JSON.parse(localStorage.getItem("vo.views")||"[]")}catch(e){}
function filteredGames(){var q=($("gSearch").value||"").toLowerCase(),res=$("gRes").value,sort=$("gSort").value;
var a=getGames().filter(function(g){if(gView==="wins"&&g.res!=="win")return false;if(gView==="clean"&&(g.acc==null||g.acc<85))return false;
if(gView==="week"&&Date.now()-g.date>7*864e5)return false;if(res!=="all"&&g.res!==res)return false;
return !q||((g.opp||"").toLowerCase().indexOf(q)>=0||(g.opening||"").toLowerCase().indexOf(q)>=0||(g.note||"").toLowerCase().indexOf(q)>=0)});
if(sort==="manual")return a;
return a.sort(function(x,y){return sort==="old"?x.date-y.date:sort==="acc"?(y.acc||0)-(x.acc||0):sort==="moves"?y.moves.length-x.moves.length:y.date-x.date})}
function renderGames(){var all=getGames(),arr=filteredGames();$("gCount").textContent=all.length;
var views=[["all",t('vAll')],["wins",t('vWins')],["clean",t('vClean')],["week",t('vWeek')]].concat(gViews.map(function(v){return[v.id,v.name]}));
$("gViews").innerHTML=views.map(function(v){return '<button type="button" class="'+(gView===v[0]?"on":"")+'" data-act="gview" data-v="'+v[0]+'">'+esc(v[1])+"</button>"}).join("");
var tb=$("gRows");tb.innerHTML="";$("gEmpty").style.display=arr.length?"none":"";
arr.forEach(function(g){var tr=document.createElement("tr");tr.draggable=true;tr.dataset.id=g.id;if(gSel.has(g.id))tr.className="sel";
var rp=g.res==="win"?"w":g.res==="loss"?"l":"d",rt=g.res==="win"?t('wins'):g.res==="loss"?t('losses'):t('draws');
tr.innerHTML='<td><input type="checkbox" data-act="gsel" data-id="'+g.id+'"'+(gSel.has(g.id)?" checked":"")+'></td><td class="mono">'+new Date(g.date).toLocaleDateString(S.lang)+(g.demo?' <span class="pill">'+esc(t('demo'))+'</span>':'')+'</td><td><span class="ava mini" data-name="'+esc(g.opp)+'">'+avaHTML({name:g.opp})+"</span>"+esc(g.opp)+"</td><td><span class='pill "+rp+"'>"+esc(rt)+"</span></td><td class='mono'>"+g.moves.length+"</td><td class='mono'>"+(g.acc!=null?g.acc.toFixed(1)+"%":"—")+"</td><td>"+esc(g.opening||"—")+'</td><td><button type="button" class="btn sm" data-act="gopen" data-id="'+g.id+'">'+esc(t('toBoard'))+"</button></td>";
tr.addEventListener("dragstart",function(e){e.dataTransfer.setData("text/plain",g.id)});
tr.addEventListener("dragover",function(e){e.preventDefault()});
tr.addEventListener("drop",function(e){e.preventDefault();var f=e.dataTransfer.getData("text/plain");if(!f||f===g.id)return;
var a=getGames(),fi=a.findIndex(function(x){return x.id===f}),ti=a.findIndex(function(x){return x.id===g.id});if(fi<0||ti<0)return;
var m=a.splice(fi,1)[0];a.splice(ti,0,m);setGames(a);$("gSort").value="manual";renderGames()});
tb.appendChild(tr)});
normalizeAvatars(tb);$("gBulk").style.display=gSel.size?"":"none";$("gBulkTxt").textContent=gSel.size+" "+t('selected');
$("gAll").checked=arr.length>0&&arr.every(function(g){return gSel.has(g.id)})}
function openGame(id){var g=getGames().find(function(x){return x.id===id});if(!g)return;$("dTitle").textContent=g.opp;
var p=newPos(),sans=[];g.moves.forEach(function(s){var m=parseSAN(p,s);if(m){sans.push(toSAN(p,m));doMove(p,m)}});
var mv="";for(var i=0;i<sans.length;i+=2)mv+='<div class="mrow"><span class="no">'+(i/2+1)+'.</span><span class="mv">'+esc(sans[i])+'</span><span class="mv">'+esc(sans[i+1]||"")+"</span></div>";
$("dBody").innerHTML='<div class="kv"><div class="kpi"><div class="k">'+esc(t('result'))+'</div><div class="v" style="font-size:14px;color:'+(g.res==="win"?"var(--ok)":g.res==="loss"?"var(--bad)":"var(--warn)")+'">'+esc(g.res==="win"?t('wins'):g.res==="loss"?t('losses'):t('draws'))+'</div></div><div class="kpi" style="--kc:var(--a2)"><div class="k">'+esc(t('accuracy'))+'</div><div class="v">'+(g.acc!=null?g.acc.toFixed(1)+"%":"—")+"</div></div></div>"+
'<div class="hint">'+esc(g.why||"")+" · "+esc(g.opening||"")+'</div><div class="crow"><div class="clab"><span>'+esc(t('note'))+'</span></div><textarea id="dNote" style="min-height:66px">'+esc(g.note||"")+'</textarea><button type="button" class="btn sm" data-act="gNote" data-id="'+g.id+'">'+esc(t('saveNote'))+'</button></div><div class="panel"><div class="ph"><h3>'+esc(t('moves'))+'</h3></div><div class="moves" style="max-height:240px">'+mv+'</div></div><div class="ess"><button type="button" class="btn pri" data-act="gload" data-id="'+g.id+'">'+esc(t('toBoard'))+'</button><button type="button" class="btn" data-act="gan" data-id="'+g.id+'">'+esc(t('analyzeThis'))+'</button></div><div class="ess"><button type="button" class="btn" data-act="gpgn" data-id="'+g.id+'">PGN</button><button type="button" class="btn dg" data-act="gdel1" data-id="'+g.id+'"><svg class="ico"><use href="#i-trash"/></svg></button></div>';
$("drawer").classList.add("on");$("scrim").classList.add("on");normalizeAvatars($("dBody"))}
function delGames(ids){var all=getGames(),rm=all.filter(function(g){return ids.indexOf(g.id)>=0});setGames(all.filter(function(g){return ids.indexOf(g.id)<0}));gSel.clear();renderGames();renderProfile();closeDrawer();
toast(t('deleted')+": "+rm.length,"warn",function(){setGames(getGames().concat(rm));renderGames();renderProfile()})}
var ldSortBy="blitz";
function renderLeaders(){var tb=$("ldRowsVo");if(!tb)return;
var m=me(),q=($("ldSearch").value||"").toLowerCase(),sel=$("ldSort");if(sel&&sel.value)ldSortBy=sel.value;
var rows=allPlayers().map(function(p){var r={name:p.name,ava:p.ava,img:p.img,me:!!(m&&p.name.toLowerCase()===String(m.name).toLowerCase())};CATS.forEach(function(c){r[c]=playerElo(p.name,c)});return r});
if(q)rows=rows.filter(function(r){return r.name.toLowerCase().indexOf(q)>=0});
rows.sort(ldSortBy==="name"?function(a,b){return a.name.localeCompare(b.name)}:function(a,b){return b[ldSortBy]-a[ldSortBy]||a.name.localeCompare(b.name)});
$("ldCount").textContent=rows.length;$("ldEmptyVo").style.display=rows.length?"none":"";
tb.innerHTML=rows.map(function(r,i){return '<tr data-act="ldProfile" data-v="'+esc(r.name)+'"'+(r.me?' class="sel"':'')+'><td class="num">'+(i+1)+'</td><td><span class="ava mini">'+avaHTML(r)+'</span><b>'+esc(r.name)+'</b>'+(r.me?' <span class="pill">'+esc(t('you'))+'</span>':'')+'</td>'+CATS.map(function(c){return '<td class="num'+(c===ldSortBy?' hot':'')+'">'+r[c]+'</td>'}).join("")+'</tr>'}).join("");
normalizeAvatars(tb)}
function renderBots(){$("botList").innerHTML='<div class="botrow"><span class="ava">♞</span><span class="bn"><b>Vorty</b><em>v'+window.VoEngine.version+' · depth '+T.depth+'</em></span><button type="button" class="btn pri sm" data-act="pickBot">'+esc(t('playMenu'))+'</button></div>'}
var ENG={player:"",cat:"blitz"};
function renderEngine(){if(!isOwner())return;var sel=$("engPlayer");if(!sel)return;
var pl=allPlayers();if(!ENG.player||!pl.some(function(p){return p.name===ENG.player}))ENG.player=pl[0]?pl[0].name:"";
sel.innerHTML=pl.map(function(p){return '<option value="'+esc(p.name)+'"'+(p.name===ENG.player?" selected":"")+">"+esc(p.name)+"</option>"}).join("");
$("segEngCat").querySelectorAll("button").forEach(function(b){b.classList.toggle("on",b.dataset.v===ENG.cat)});
var cv=ENG.player?playerElo(ENG.player,ENG.cat):300,r=$("rEngElo");r.value=cv;r.style.setProperty("--p",((cv-100)/3400*100)+"%");$("lblEngElo").textContent=cv;
$("ownBadge").textContent=t('owner')+" · "+(OWNER.name||(me()?me().name:""));
var tb=$("engRows");tb.innerHTML="";
pl.forEach(function(p){var tr=document.createElement("tr");if(p.name===ENG.player)tr.className="sel";
tr.innerHTML='<td><span class="ava mini">'+avaHTML(p)+"</span>"+esc(p.name)+"</td>"+CATS.map(function(c){return '<td class="num'+(c===ENG.cat?' hot':'')+'">'+playerElo(p.name,c)+"</td>"}).join("")+'<td><button type="button" class="btn sm" data-act="engPick" data-v="'+esc(p.name)+'">'+esc(t('engPick'))+"</button></td>";tb.appendChild(tr)});
normalizeAvatars(tb)}
var curOpenId=null,oStep=0,oAuto=null,oFlip=false;
var curOpen=function(){return curOpenId?OP.byId(curOpenId,S.lang):null};
function renderOpenings(){var q=($("oSearch").value||"").trim(),side=$("oSide").value,list=$("oList");
list.innerHTML="";$("bookCount").textContent=OP.count;
var arr=OP.search(q,S.lang,side);
if(!arr.length){list.innerHTML='<div class="empty"><div class="big">📖</div>—</div>';return}
var gr={};arr.forEach(function(o){var k=o.eco.charAt(0);(gr[k]||(gr[k]=[])).push(o)});
["A","B","C","D","E"].forEach(function(k){var g=gr[k];if(!g||!g.length)return;
var h=document.createElement("div");h.className="ohead";h.innerHTML='<b>'+k+'</b><span>'+g.length+'</span>';list.appendChild(h);
g.forEach(function(o){var b=document.createElement("button");b.type="button";b.className="oitem"+(curOpenId===o.id?" on":"");
b.innerHTML='<span class="eco">'+esc(o.eco)+'</span><b>'+esc(o.name)+"</b><span>"+esc(o.moves.join(" "))+"</span>";
b.onclick=function(){curOpenId=o.id;oStep=0;oFlip=(o.side==="b");renderOpenings();renderOpening();sfx("ui")};list.appendChild(b)})})}
function renderOpening(){var o=curOpen();
if(!o){$("oboard").innerHTML="";$("oMoves").innerHTML="";$("oTitle").textContent="—";$("oEco").textContent="—";$("oStep").textContent="0/0";$("oDesc").textContent="";return}
$("oTitle").textContent=o.name;$("oEco").textContent=o.eco;
var p=newPos(),last=null;
for(var i=0;i<oStep&&i<o.moves.length;i++){var m=parseSAN(p,o.moves[i]);if(m){doMove(p,m);last=m}}
$("oDesc").textContent=oStep>0&&o.ex[oStep-1]?o.ex[oStep-1]:o.desc;
$("oStep").textContent=oStep+"/"+o.moves.length;
$("oMoves").innerHTML=o.moves.map(function(s,i){return '<button type="button" data-act="ostep" data-v="'+(i+1)+'" class="'+(oStep===i+1?"on":"")+'">'+(i%2===0?(Math.floor(i/2)+1)+".":"")+esc(s)+"</button>"}).join("");
var el=$("oboard");el.innerHTML="";
for(var v=0;v<64;v++){var j=oFlip?63-v:v,r=Math.floor(j/8),c=j%8,d=document.createElement("div");d.className="cell "+((r+c)%2===0?"l":"d");
if(last&&(j===last.from||j===last.to))d.classList.add("last");
if(T.coords){if(c===0){var s1=document.createElement("div");s1.className="co r";s1.textContent=8-r;d.appendChild(s1)}if(r===7){var s2=document.createElement("div");s2.className="co f";s2.textContent="abcdefgh"[c];d.appendChild(s2)}}
if(p.b[j])d.appendChild(pieceNode(p.b[j]));el.appendChild(d)}}
function oNav(d){var o=curOpen();if(!o)return;oStep=d==="first"?0:d==="last"?o.moves.length:clamp(oStep+(d==="next"?1:-1),0,o.moves.length);renderOpening();sfx("ui")}
function renderPult(){$("themeCount").textContent=THEMES.length;$("boardCount").textContent=BOARDS.length;$("pieceCount").textContent=PSETS.length;
$("stThemes").innerHTML=THEMES.map(function(x){return '<button type="button" data-act="theme" data-v="'+x.id+'" class="'+(T.theme===x.id?'on':'')+'" title="'+esc(x.n)+'"><span class="tt"><i style="background:'+x.bg+'"></i><i style="background:'+x.acc+'"></i><i style="background:'+x.sqD+'"></i></span><span class="nm">'+esc(x.n)+'</span></button>'}).join('');
$("stAccents").innerHTML=ACCENTS.map(function(c){return '<button type="button" data-act="acc" data-v="'+c+'" class="'+(T.acc.toLowerCase()===c.toLowerCase()?'on':'')+'" style="background:'+c+'"></button>'}).join('');
$("stBgs").innerHTML=BGS.map(function(c){return '<button type="button" data-act="bg" data-v="'+c+'" class="'+(T.bg.toLowerCase()===c.toLowerCase()?'on':'')+'" style="background:'+c+';border-radius:6px"></button>'}).join('');
$("stBoards").innerHTML=BOARDS.map(function(b){return '<button type="button" data-act="board" data-v="'+b.id+'" class="'+(T.board===b.id?'on':'')+'" title="'+esc(b.n)+'"><i style="background:'+b.l+'"></i><i style="background:'+b.d+'"></i></button>'}).join('');
$("stPieces").innerHTML=PSETS.map(function(s){var w=document.createElement('div'),b=document.createElement('button');
b.type="button";b.dataset.act='piece';b.dataset.v=s.id;if(T.piece===s.id)b.className='on';
var r=document.createElement('div');r.className='row';[6,5,2].forEach(function(c){r.appendChild(pieceNode(c,"",s.id))});b.appendChild(r);
var n=document.createElement('div');n.className='nm';n.textContent=s.n;b.appendChild(n);w.appendChild(b);return w.innerHTML}).join('');
["stAcc:acc","stBg:bg","stSurf:surf","stText:text","stSqL:sqL","stSqD:sqD","stPcW:pcW","stPcB:pcB","stPcO:pcO"].forEach(function(p){var a=p.split(":"),el=$(a[0]);if(el)el.value=T[a[1]]});
$("stAccVal").textContent=T.acc.toUpperCase();$("stBgVal").textContent=T.bg.toUpperCase();
$("surfRow").style.display=T.autoSurf?'none':'';$("textRow").style.display=T.autoText?'none':'';
$("selLang").value=S.lang;renderPreview()}
function renderPreview(){var el=$("pvBoard");if(!el)return;el.innerHTML="";var p=newPos();
for(var i=0;i<64;i++){var r=Math.floor(i/8),c=i%8,d=document.createElement("div");d.className="cell "+((r+c)%2===0?"l":"d");
if(T.coords){if(c===0){var s1=document.createElement("div");s1.className="co r";s1.textContent=8-r;d.appendChild(s1)}if(r===7){var s2=document.createElement("div");s2.className="co f";s2.textContent="abcdefgh"[c];d.appendChild(s2)}}
if(p.b[i])d.appendChild(pieceNode(p.b[i]));el.appendChild(d)}
var th=THEMES.find(function(x){return x.id===T.theme});$("pvName").textContent=th?th.n:"custom";$("pvBg").textContent=T.bg.toUpperCase();$("pvAcc").textContent=T.acc.toUpperCase();
var dark=lum(T.bg)<.42,text=T.autoText?(dark?mix('#ffffff',T.acc,.08):mix('#000000',T.acc,.1)):T.text,cr=ratio(text,T.bg),c2=$("pvContrast");
c2.textContent=cr.toFixed(1)+":1";c2.style.color=cr>=4.5?'var(--ok)':cr>=3?'var(--warn)':'var(--bad)';
var ps=PSETS.find(function(x){return x.id===T.piece});$("pvPieces").textContent=ps?ps.n:"—"}
var winHalf=function(){if(S.win==='any')return null;var v=parseInt(S.win,10);return isFinite(v)&&v>0?v:50};
var winLabel=function(){var h=winHalf();return h==null?t('wAny'):('±'+h)};
function renderWinInfo(){$("winNow").textContent=winLabel();$("winChip").textContent=winLabel();mmLabel();
$("catNow").textContent=t(S.cat);$("ratedNow").textContent=S.rated?t('rated'):t('unrated')}
var TXT="brandSub=free heroTag=tagline heroFree=free ngTitle=newGame lbMode=mode lbColor=color lbTime=time btnStartT=start pvT=paused pvS=pausedLong pvB=resume movesT=moves pmCancelT=cancel pvHead=preview pvNote=previewNote kBg=bg kAcc=accent kCon=contrast kPcs=pieces hAppearance=appearance lbAccent=accent lbBg=bg lbAutoSurf=autoSurf lbPanel=panelC lbAutoText=autoText lbText=textC hBoard=board lbLight=lightSq lbDark=darkSq lbBoardSize=boardSize lbCoords=coords lbEvalBar=evalBar hPieces=pieces lbWhiteP=whiteP lbBlackP=blackP lbOutline=outline lbPScale=pScale hIface=iface hOpen=openingsT btnPlayHere=playHere hAn=analyzeT anHint=pastePgn btnAnPgn=anPgn btnAnCur=anCur hGraph=graph hAcc=hAcc hAnBoard=anBoard hReview=hReview hGames=library btnSaveFilter=saveFilter btnClearSel=cancel thDate=date thOpp=opponent thRes=result thMoves=moves thAcc=accuracy thOpen=opening gEmptyT=emptyG hLead=leadT thLdName=name thLdBullet=bullet thLdBlitz=blitz thLdRapid=rapid thLdClassical=classical ldEmptyVoT=ldEmpty hOnline=playMenu btnBots=playBots hBots=botsT hEngine=engineT lbEngPlayer=engPlayer lbEngCat=engCat lbEngElo=engElo btnEngApply=engApply btnEngReset=engReset btnEngMax=engMax hEngTable=engTable thEngName=engName thEngBu=bullet thEngBl=blitz thEngRa=rapid thEngCl=classical hProf=profile hProf2=profile lbName=name lbPass=lbPass passHint=passHint hLoginPw=hLoginPw lbLoginName=lbLoginName lbLoginPass=lbLoginPass btnPwLogin=loginBtn lbAvatar=avatar btnUpload=upload btnRemoveImg=removeImg imgHint=imgHint lbCountry=country lbBio=bio btnCreate=createP hProfilesHere=profilesHere btnSwitch=signOut hAch=achv hRecent=recent lbWindow=windowR lbCat=category lbRated=rated discT=discT discHint=discHint";
function applyTexts(){document.documentElement.lang=S.lang;
TXT.split(" ").forEach(function(p){var i=p.indexOf("="),el=$(p.slice(0,i));if(el)el.textContent=t(p.slice(i+1))});
$("heroThemes").textContent=THEMES.length+" "+t('themesN');$("heroBoards").textContent=BOARDS.length+" "+t('boardsN');$("heroPieces").textContent=OP.count+" "+t('openingsN');
var set=function(id,arr){var el=$(id);if(!el)return;arr.forEach(function(x,i){if(el.children[i])el.children[i].textContent=x})};
set("segMode",[t('vsBot'),t('selfPlay'),t('watch')]);set("segSide",["⚪ "+t('white'),"⚫ "+t('black'),"🎲 "+t('rnd')]);
set("segWin",["±50","±100",t('wAny')]);set("segCat",[t('bullet'),t('blitz'),t('rapid'),t('classical')]);
set("segRated",[t('rated'),t('unrated')]);set("segEngCat",[t('bullet'),t('blitz'),t('rapid'),t('classical')]);
var opt=function(id,arr){var el=$(id);if(!el)return;arr.forEach(function(x,i){if(el.options[i])el.options[i].textContent=x})};
opt("oSide",[t('vAll'),t('asWhite'),t('asBlack')]);opt("gRes",[t('allRes'),t('wins'),t('losses'),t('draws')]);
opt("gSort",[t('newest'),t('oldest'),t('byAcc'),t('byLen'),t('manual')]);opt("ldSort",[t('bullet'),t('blitz'),t('rapid'),t('classical'),t('ldByName')]);
$("newNote").innerHTML=esc(COARSE?t('touchHint'):t('mouseHint'))+"<br>"+esc(t('pauseHint'));
$("playHint").textContent=COARSE?t('touchHint'):t('mouseHint');
["lbLang=lang","lbFont=fontS","lbRadius=radius","lbGlow=glow","lbGrain=grain","lbAnim=anim","lbVol=vol","lbDepth=depth","lbThink=think","lbAnDepth=anDepth","lbTrade=trade","lbPre=premove","lbMotion=anim","lbSound=vol","lbFx=pScale","lbDrag=dragM","lbAutoQ=autoQ","lbBook=bookOn","lbTactics=tactics","lbDeep=deepReview","btnBookReload=bookReload"].forEach(function(p){var a=p.split("="),el=$(a[0]);if(el)el.textContent=(a[0]==="lbMotion"?"✨ ":a[0]==="lbSound"?"🔊 ":a[0]==="lbFx"?"✨ ":"")+t(a[1])});
$("dragNote").textContent=COARSE?t('dragTouch'):t('dragMouse');$("dragNote").className="note"+(COARSE?" warn":"");$("togDrag").classList.toggle("off",COARSE);
$("oSearch").placeholder=t('search');$("gSearch").placeholder=t('search');$("ldSearch").placeholder=t('search');
$("regName").placeholder="Knight_88";$("regBio").placeholder=t('bio');
$("anState").textContent=AN.busy?t('analyzing'):t('ready');
$("discList").innerHTML=[t('disc1'),t('disc2'),t('disc3'),t('disc4')].map(function(x,i){return '<li><b>'+(i+1)+'.</b><span>'+esc(x)+'</span></li>'}).join("");
$("chipBot").textContent="Vorty "+T.depth;
renderAnPlayBtn();renderTabs();renderWinInfo();renderBookChip();renderLegend()}
var NAV=[["home","home","i-home"],["online","play","i-play"],["pult","pult","i-cog"],["open","open","i-book"],["analyze","analyze","i-chart"],["games","games","i-lib"],["leaders","lead","i-crown"],["profile","profile","i-user"]];
var curScreen="home";
function renderTabs(){var own=isOwner(),act=(curScreen==="online"||curScreen==="bots"||curScreen==="new"||curScreen==="play")?"online":curScreen;
$("tabs").innerHTML=NAV.map(function(v){return '<button type="button" class="tab'+(act===v[0]?" on":"")+'" data-act="go" data-v="'+v[0]+'"><svg class="ico"><use href="#'+v[2]+'"/></svg><span>'+esc(t(v[1]))+"</span></button>"}).join("")+
(own?'<button type="button" class="tab owner'+(curScreen==="engine"?" on":"")+'" data-act="go" data-v="engine"><svg class="ico"><use href="#i-key"/></svg><span>'+esc(t('engine'))+"</span></button>":'<button type="button" class="tab locked" data-act="locked"><svg class="ico"><use href="#i-lock"/></svg><span>'+esc(t('engine'))+"</span></button>")}
function go(v){if(v==="engine"&&!isOwner()){verifyOwner().then(function(ok){if(ok)go("engine");else toast(t('ownerNeed'),"warn")});return}
if(v!=="analyze")anStop();
var wp=curScreen==='play';curScreen=v;
document.querySelectorAll(".screen").forEach(function(s){s.classList.remove("on")});
var el=$("s-"+v);if(el)el.classList.add("on");renderTabs();
if(v==='play')pauseNav=false;else if(wp&&!NET.on)pauseNav=true;
scrollTo({top:0,behavior:T.motion?"smooth":"auto"});syncPause();
if(v==="games")renderGames();if(v==="profile")renderProfile();
if(v==="leaders"){renderLeaders();srvLeaders().then(function(){if(curScreen==="leaders")renderLeaders()})}
if(v==="engine"){renderEngine();srvLeaders().then(function(){if(curScreen==="engine")renderEngine()})}
if(v==="bots")renderBots();
if(v==="open"){renderOpenings();renderOpening()}
if(v==="analyze"){renderAnBoard();renderAnPlayBtn();renderReview();renderAnalysis()}
if(v==="online"){renderWinInfo();pushMatchState();var b=$("btnFindGame");if(b)b.disabled=false}
if(v==="home")renderHome();if(v==="pult")renderPult();
fitBoard();if(v==="play")renderBoard();normalizeAvatars(el||document);sfx("ui")}
function renderHome(){var live=null;try{live=JSON.parse(localStorage.getItem("vo.live")||"null")}catch(e){}
var cards=[{v:"online",i:"i-play",c:"var(--a1)",b:t('playMenu'),s:t('playMenuS'),big:true},{v:"analyze",i:"i-chart",c:"var(--a3)",b:t('cAn'),s:t('cAnS')},{v:"pult",i:"i-cog",c:"var(--a2)",b:t('cPult'),s:t('cPultS')},{v:"open",i:"i-book",c:"var(--ok)",b:t('cOpen'),s:t('cOpenS')},{v:"leaders",i:"i-crown",c:"var(--warn)",b:t('cLead'),s:t('cLeadS')},{v:"profile",i:"i-user",c:"var(--info)",b:t('cProf'),s:t('cProfS')},{v:"games",i:"i-lib",c:"#9ecb45",b:t('cGames'),s:t('cGamesS')}];
if(isOwner())cards.push({v:"engine",i:"i-key",c:"var(--a3)",b:t('cEng'),s:t('cEngS')});
var html=cards.map(function(c){return '<button type="button" class="card'+(c.big?" big":"")+'" style="--cc:'+c.c+'" data-act="go" data-v="'+c.v+'"><span class="ci"><svg class="ico"><use href="#'+c.i+'"/></svg></span><span><b>'+esc(c.b)+"</b><span>"+esc(c.s)+"</span></span></button>"}).join("");
if((started&&HIST.length&&!over&&!NET.on)||(live&&live.ucis&&live.ucis.length)){
var pa=isPaused()&&started&&HIST.length&&!over;
html+='<button type="button" class="card" style="--cc:var(--warn)" data-act="continue"><span class="ci"><svg class="ico"><use href="#i-'+(pa?'play':'refresh')+'"/></svg></span><span><b>'+esc(t('continueG'))+'</b><span>'+HIST.length+" · "+esc(pa?t('pausedS'):t('runningS'))+'</span></span></button>'}
$("homeCards").innerHTML=html}
function refreshAll(){loadOpeningsData();applyTheme();applyTexts();renderPult();renderBoard();renderOpenings();renderOpening();renderProfile();renderHome();renderGames();renderLeaders();renderBots();renderLegend();renderAnBoard();renderReview();renderAnalysis();fitBoard();normalizeAvatars(document)}
function setTheme(id){var th=THEMES.find(function(x){return x.id===id});if(!th)return;
T.theme=th.id;T.bg=th.bg;T.acc=th.acc;T.sqL=th.sqL;T.sqD=th.sqD;T.pcW=th.pw;T.pcB=th.pb;T.pcO=th.po;T.autoSurf=1;T.autoText=1;
var bi=BOARDS.findIndex(function(b){return b.l===th.sqL&&b.d===th.sqD});T.board=bi>=0?BOARDS[bi].id:'custom';saveT();refreshAll()}
function randomTheme(){var th=THEMES[Math.floor(Math.random()*THEMES.length)],b=BOARDS[Math.floor(Math.random()*BOARDS.length)];
T.theme=th.id;T.bg=th.bg;T.acc=ACCENTS[Math.floor(Math.random()*ACCENTS.length)];T.sqL=b.l;T.sqD=b.d;T.board=b.id;T.autoSurf=1;T.autoText=1;
T.pcW=lum(b.l)>.5?'#fffaf0':'#f0f0f0';T.pcB=mix(th.acc,'#000000',.72);T.pcO=mix(T.pcB,'#ffffff',.35);
saveT();refreshAll();toast(t('random')+" ✓","ok");sfx("book")}
function bindRange(id,get,set,fmt,after){var el=$(id);if(!el)return;el.value=get();
var upd=function(){var v=+el.value;set(v);el.style.setProperty("--p",((v-el.min)/(el.max-el.min)*100)+"%");
var l=$("lbl"+id.slice(1));if(l)l.textContent=fmt?fmt(v):v;saveT();if(after)after(v)};el.oninput=upd;upd()}
var closeDrawer=function(){$("drawer").classList.remove("on");$("scrim").classList.remove("on")};
function showDisclaimer(){var seen=false;try{seen=localStorage.getItem('vo.disc')==='1'}catch(e){}if(seen)return;
var el=$("disclaimer");el.classList.add("on");var done=false;
var close=function(){if(done)return;done=true;el.style.transition="opacity .4s";el.style.opacity="0";
setTimeout(function(){el.classList.remove("on");el.style.opacity="";el.style.transition=""},420);
try{localStorage.setItem('vo.disc','1')}catch(e){}};
el.onclick=close;setTimeout(close,2500)}
function doLogin(id){setSession(id);ensureSeed();VIEW=null;OTHER=null;renderProfile();renderGames();renderHome();renderLeaders();renderBoard();paintAva($("btnAva"),me());toast(t('signIn')+" ✓","ok");verifyOwner()}
function askPassword(a,cb){var box=$("mbox");
box.innerHTML="<h3>"+esc(a.name)+"</h3><p>"+esc(t('passNeed'))+"</p><div class='crow'><input type='password' id='pwAsk' maxlength='64' placeholder='"+esc(t('lbLoginPass'))+"'></div><div class='ess' style='margin-top:12px'><button type='button' class='btn pri' id='pwOk'>"+esc(t('signIn'))+"</button><button type='button' class='btn' id='pwNo'>"+esc(t('cancel'))+"</button></div>";
$("modal").classList.add("on");var inp=box.querySelector("#pwAsk");setTimeout(function(){if(inp)inp.focus()},60);
box.querySelector("#pwNo").onclick=function(){$("modal").classList.remove("on")};
var ok=function(){if(a.pw&&a.pw!==pwHash(inp.value)){toast(t('errBadPw'),"bad");inp.value="";inp.focus();return}$("modal").classList.remove("on");cb()};
box.querySelector("#pwOk").onclick=ok;inp.onkeydown=function(e){if(e.key==="Enter")ok()}}
var SLIDERS=[["rFs","fs","Font",[85,130,5],function(v){return v+"%"},function(){applyTheme()}],["rRad","rad","Radius",[0,24,2],null,function(){applyTheme()}],["rGlow","glow","Glow",[0,100,5],function(v){return v+"%"},function(){applyTheme()}],["rGrain","grain","Grain",[0,15,1],function(v){return v+"%"},function(){applyTheme()}],["rAnim","anim","Anim",[0,200,10],function(v){return v+"%"},null],["rVol","vol","Vol",[0,100,5],function(v){return v+"%"},null],["rDepth","depth","Depth",[4,20,1],null,function(){renderBots();$("chipBot").textContent="Vorty "+T.depth}],["rThink","think","Think",[300,6000,100],null,function(){renderBots()}],["rAnDepth","anDepth","AnDepth",[8,20,1],null,null],["rTrade","trade","Trade",[0,150,5],null,function(){lastEval=C.evalWhite(P,T.trade);renderEval()}]];
var TOGS=[["premove","lbPre"],["motion","lbMotion"],["sound","lbSound"],["dragFx","lbFx"],["drag","lbDrag"],["autoQueen","lbAutoQ"],["useBook","lbBook"],["tactics","lbTactics"],["deepReview","lbDeep"]];
function buildIface(){var box=$("ifaceBox");if(!box||box.dataset.built)return;box.dataset.built="1";
var h='<div class="crow"><div class="clab"><span id="lbLang"></span></div><select id="selLang"></select></div>';
SLIDERS.forEach(function(s){var r=s[3];
h+='<div class="crow"><div class="clab"><span id="lb'+s[2]+'"></span><b id="lbl'+s[0].slice(1)+'"></b></div><input type="range" id="'+s[0]+'" min="'+r[0]+'" max="'+r[1]+'" step="'+r[2]+'"></div>'});
TOGS.forEach(function(k){h+='<div class="tog"'+(k[0]==="drag"?' id="togDrag"':'')+'><span id="'+k[1]+'"></span><button type="button" class="sw" data-act="th" data-k="'+k[0]+'"></button></div>';
if(k[0]==="drag")h+='<div class="note" id="dragNote"></div>'});
h+='<button type="button" class="btn w" data-act="bookReload"><svg class="ico"><use href="#i-refresh"/></svg><span id="btnBookReload"></span></button>';
box.innerHTML=h}
function buildRows(){var ib=function(act,d,ic,extra){return '<button type="button" class="btn'+(extra||"")+'" data-act="'+act+'"'+(d?' data-d="'+d+'"':'')+'><svg class="ico"><use href="#'+ic+'"/></svg></button>'};
$("navRow").innerHTML=[["first","i-first"],["prev","i-prev"],["next","i-next"],["last","i-last"]].map(function(x){return ib("nav",x[0],x[1])}).join("")+ib("flip","","i-flip")+ib("undo","","i-undo");
$("actRow").innerHTML='<button type="button" class="btn" id="btnPause" data-act="pause"><svg class="ico"><use href="#i-pause"/></svg></button>'+ib("hint","","i-bulb")+ib("drawOffer","","i-half")+'<button type="button" class="btn dg" data-act="resign"><svg class="ico"><use href="#i-flag"/></svg></button>'+ib("pgn","","i-copy")+'<button type="button" class="btn pri" data-act="go"><svg class="ico"><use href="#i-refresh"/></svg></button>';
$("actRow").lastElementChild.dataset.v="online";
$("themeRow").innerHTML=ib("randomTheme","","i-dice")+ib("exportTheme","","i-dl")+ib("importTheme","","i-up")+ib("shareTheme","","i-copy")+'<button type="button" class="btn dg" data-act="resetTheme"><svg class="ico"><use href="#i-refresh"/></svg></button>';
$("openRow").innerHTML=[["first","i-first"],["prev","i-prev"],["next","i-next"],["last","i-last"]].map(function(x){return ib("onav",x[0],x[1])}).join("")+'<button type="button" class="btn" data-act="oauto" id="btnOAuto">▶</button>'+ib("oflip","","i-flip");
$("anNavRow").innerHTML=ib("anNav","first","i-first")+ib("anNav","prev","i-prev")+'<button type="button" class="btn pri" data-act="anPlay" id="btnAnPlay" style="flex:2"></button>'+ib("anNav","next","i-next")+ib("anNav","last","i-last")}
function syncSound(){$("btnSound").innerHTML='<svg class="ico"><use href="#i-'+(T.sound?'snd':'mute')+'"/></svg>';
$("btnSound").classList.toggle("live",!!T.sound);
document.querySelectorAll('[data-act="th"][data-k="sound"]').forEach(function(b){b.classList.toggle("on",!!T.sound)})}
function initUI(){buildRows();buildIface();
$("selLang").innerHTML=Object.keys(LANGS).map(function(k){return '<option value="'+k+'">'+LANGS[k]+"</option>"}).join("");
bindRange("rSize",function(){return T.size},function(v){T.size=v},null,function(){fitBoard();renderPreview()});
bindRange("rPsc",function(){return T.psc},function(v){T.psc=v},function(v){return v+"%"},function(){applyTheme();renderPreview();renderBoard()});
SLIDERS.forEach(function(s){bindRange(s[0],function(){return T[s[1]]},function(v){T[s[1]]=v},s[4],s[5])});
var re=$("rEngElo");if(re)re.oninput=function(){var v=+re.value;re.style.setProperty("--p",((v-100)/3400*100)+"%");$("lblEngElo").textContent=v};
var ep=$("engPlayer");if(ep)ep.onchange=function(e){ENG.player=e.target.value;renderEngine()};
$("ldSearch").oninput=renderLeaders;$("ldSort").onchange=renderLeaders;
["stAcc:acc","stBg:bg","stSurf:surf","stText:text","stSqL:sqL","stSqD:sqD","stPcW:pcW","stPcB:pcB","stPcO:pcO"].forEach(function(p){var a=p.split(":"),el=$(a[0]);if(!el)return;
el.oninput=function(){T[a[1]]=el.value;if(a[1]==='acc'||a[1]==='bg')T.theme='custom';if(a[1]==='sqL'||a[1]==='sqD')T.board='custom';saveT();applyTheme();renderPult();renderBoard();renderOpening()}});
$("selLang").onchange=function(e){S.lang=e.target.value;saveS();refreshAll()};
$("oSearch").oninput=renderOpenings;$("oSide").onchange=renderOpenings;
["gSearch","gRes","gSort"].forEach(function(i){$(i).oninput=renderGames});
$("gAll").onchange=function(e){var a=filteredGames();if(e.target.checked)a.forEach(function(g){gSel.add(g.id)});else gSel.clear();renderGames()};
$("avaFile").onchange=function(e){var f=e.target.files[0];if(f)handleAvaFile(f);e.target.value=""};
initPointer();
document.addEventListener("pointerdown",function(){ac()},{once:true});
document.addEventListener("visibilitychange",function(){if(document.hidden){hideResign();if(curScreen==='play'&&!NET.on){pauseNav=true;syncPause()}}else if(curScreen==='play'){pauseNav=false;syncPause()}});
addEventListener("pagehide",hideResign);
$("btnSound").onclick=function(){T.sound=T.sound?0:1;saveT();syncSound();if(T.sound){ac();sfx("capture")}};
$("modal").onclick=function(e){if(e.target===$("modal")&&!pendingPromo)$("modal").classList.remove("on")};
$("graph").addEventListener("click",function(e){if(!AN.rows.length)return;var r=e.currentTarget.getBoundingClientRect();
AN.step=clamp(Math.round((e.clientX-r.left)/r.width*AN.rows.length),0,AN.rows.length);anStop();renderAnBoard();renderReview();renderGraph()});
document.addEventListener("keydown",function(e){if(/INPUT|TEXTAREA|SELECT/.test(e.target.tagName))return;var k=e.key.toLowerCase();
if(k==="m"){$("btnSound").click();return}
if(k==="escape"){if(premove){clearPremove();return}closeDrawer();$("modal").classList.remove("on");if(DR)dragEnd(false);return}
if(curScreen==='analyze'){if(k==="arrowleft"){anNav("prev");e.preventDefault();return}if(k==="arrowright"){anNav("next");e.preventDefault();return}
if(k==="home"){anNav("first");e.preventDefault();return}if(k==="end"){anNav("last");e.preventDefault();return}if(k===" "){anPlayToggle();e.preventDefault();return}}
if(curScreen!=='play')return;
if(k==="p"&&!NET.on){pauseUser=!pauseUser;syncPause();sfx(pauseUser?'pause':'resume');return}
if(isPaused())return;
if(k==="arrowleft")nav("prev");else if(k==="arrowright")nav("next");else if(k==="home")nav("first");else if(k==="end")nav("last");
else if(k==="f"){flipped=!flipped;renderBoard()}else if(k==="h")hint();else if(k==="u"||k==="z")undoUI()});
var rt=null;addEventListener("resize",function(){clearTimeout(rt);rt=setTimeout(function(){fitBoard();if(curScreen==="play")renderBoard();renderOpening();renderPreview();renderAnBoard()},120)});
document.addEventListener("click",function(e){var b=e.target.closest("[data-act]");if(!b)return;
var a=b.dataset.act,v=b.dataset.v,id=b.dataset.id,k=b.dataset.k;
if(a==="go"){if(v==="profile"){VIEW=null;OTHER=null}go(v)}
else if(a==="rvJump"){anStop();AN.step=+v;renderAnBoard();renderReview();renderGraph();sfx("ui")}
else if(a==="graphToggle"){AN.graphWin=!AN.graphWin;renderGraph();sfx("ui")}
else if(a==="ldProfile")openProfile(v);
else if(a==="profBack"){VIEW=null;OTHER=null;go("leaders")}
else if(a==="pickBot"){S.mode="bot";saveS();$("segMode").querySelectorAll("button").forEach(function(x){x.classList.toggle("on",x.dataset.v==="bot")});$("rowSide").style.display="";go("new")}
else if(a==="anPlay")anPlayToggle();
else if(a==="locked")toast(t('locked'),"warn");
else if(a==="pmCancel")clearPremove();
else if(a==="ldRefresh"){srvLeaders().then(function(){renderLeaders();renderEngine()});sfx("ui")}
else if(a==="bookReload")loadBook().then(function(s){toast((s.pos?t('bookReady'):t('bookMissing'))+": "+s.files+"/5 "+t('bookFiles')+" · "+s.lines+" "+t('bookLines'),s.pos?"ok":"warn")});
else if(a==="pause"){if(NET.on){toast(t('pauseHint'),"warn");return}pauseUser=!pauseUser;syncPause();sfx(pauseUser?'pause':'resume')}
else if(a==="resume"){pauseUser=false;pauseNav=false;syncPause();sfx("resume")}
else if(a==="theme")setTheme(v);
else if(a==="acc"){T.acc=v;T.theme='custom';saveT();refreshAll()}
else if(a==="bg"){T.bg=v;T.theme='custom';saveT();refreshAll()}
else if(a==="board"){var bd=BOARDS.find(function(x){return x.id===v});if(bd){T.board=bd.id;T.sqL=bd.l;T.sqD=bd.d;saveT();refreshAll()}}
else if(a==="piece"){T.piece=v;saveT();refreshAll()}
else if(a==="th"){if(k==='drag'&&COARSE){toast(t('dragTouch'),"warn");return}
T[k]=T[k]?0:1;saveT();b.classList.toggle("on",!!T[k]);applyTheme();
if(k==='premove'&&!T.premove)clearPremove(true);
if(k==='coords'||k==='evalBar'){renderBoard();renderOpening();renderPreview();renderAnBoard()}
if(k==='sound')syncSound();
if(k==='drag')document.body.dataset.drag=(T.drag&&!COARSE)?'1':'0';
if(k==='motion')document.body.dataset.motion=T.motion?'1':'0';renderHome()}
else if(a==="mode"){S.mode=v;saveS();$("segMode").querySelectorAll("button").forEach(function(x){x.classList.toggle("on",x.dataset.v===v)});$("rowSide").style.display=v==="bot"?"":"none"}
else if(a==="side"){S.side=v;saveS();$("segSide").querySelectorAll("button").forEach(function(x){x.classList.toggle("on",x.dataset.v===v)})}
else if(a==="tc"){S.tc=+v;saveS();$("segTC").querySelectorAll("button").forEach(function(x){x.classList.toggle("on",+x.dataset.v===v)});pushMatchState();if(MATCH.on)mmSeek()}
else if(a==="win"){S.win=String(v);saveS();$("segWin").querySelectorAll("button").forEach(function(x){x.classList.toggle("on",x.dataset.v===S.win)});renderWinInfo();pushMatchState();if(MATCH.on)mmSeek()}
else if(a==="cat"){S.cat=v;saveS();$("segCat").querySelectorAll("button").forEach(function(x){x.classList.toggle("on",x.dataset.v===v)});renderProfile();renderWinInfo();pushMatchState();if(MATCH.on)mmSeek()}
else if(a==="rated"){S.rated=+v;saveS();$("segRated").querySelectorAll("button").forEach(function(x){x.classList.toggle("on",+x.dataset.v===S.rated)});renderWinInfo();pushMatchState();if(MATCH.on)mmSeek()}
else if(a==="findGame")mmStart();
else if(a==="engCat"){ENG.cat=v;renderEngine()}
else if(a==="engPick"){ENG.player=v;renderEngine();sfx("ui")}
else if(a==="engApply"){if(!isOwner()){toast(t('locked'),"warn");return}if(!ENG.player)return;
var val=+$("rEngElo").value;setPlayerElo(ENG.player,ENG.cat,val);toast(t('applied')+": "+ENG.player+" → "+clamp(Math.round(val),100,3500),"ok");sfx("book");renderEngine();renderLeaders();renderProfile();renderHome()}
else if(a==="engReset"){if(!isOwner()||!ENG.player)return;setPlayerElo(ENG.player,ENG.cat,300);toast(t('applied'),"ok");renderEngine();renderLeaders();renderProfile()}
else if(a==="engMax"){if(!isOwner()||!ENG.player)return;setPlayerElo(ENG.player,ENG.cat,3500);toast(t('applied'),"ok");renderEngine();renderLeaders();renderProfile()}
else if(a==="engExport"){if(!isOwner())return;var o={};allPlayers().forEach(function(p){var x={};CATS.forEach(function(c){x[c]=playerElo(p.name,c)});o[p.name]=x});download("vochess-ratings.json",JSON.stringify(o,null,2),"application/json");toast(t('export')+" ✓","ok")}
else if(a==="start")startGame();
else if(a==="continue"){if(started&&HIST.length&&!over)go("play");else if(loadLive())go("play");else toast(t('noGame'),"warn")}
else if(a==="undo")undoUI();
else if(a==="hint")hint();
else if(a==="nav")nav(b.dataset.d);
else if(a==="anNav")anNav(b.dataset.d);
else if(a==="flip"){flipped=!flipped;renderBoard();renderAnBoard();sfx("ui")}
else if(a==="pgn")copyPGN();
else if(a==="drawOffer")offerDraw();
else if(a==="resign"){if(over||!started)return;if(HIST.length<2&&!NET.on){endDraw(t('agreedDraw'));return}resignSide(mySide(),t('resignedS'))}
else if(a==="randomTheme")randomTheme();
else if(a==="exportTheme"){download("vochess-theme.json",JSON.stringify(T,null,2),"application/json");toast(t('export')+" ✓","ok")}
else if(a==="shareTheme"){try{copy(location.origin+location.pathname+"#t="+btoa(unescape(encodeURIComponent(JSON.stringify(T)))).replace(/\+/g,'-').replace(/\//g,'_'))}catch(e){}}
else if(a==="importTheme"){var inp=document.createElement("input");inp.type="file";inp.accept="application/json,.json";
inp.onchange=function(){var f=inp.files[0];if(!f)return;var rd=new FileReader();
rd.onload=function(){try{var o=JSON.parse(rd.result);if(o&&typeof o==="object"){delete o.__proto__;Object.keys(o).forEach(function(kk){if(kk in TDEF)T[kk]=o[kk]})}if(COARSE)T.drag=0;saveT();refreshAll();toast(t('import')+" ✓","ok")}catch(e){toast(t('imgBad'),"bad")}};rd.readAsText(f)};inp.click()}
else if(a==="resetTheme"){var old=Object.assign({},T);Object.assign(T,TDEF);if(COARSE)T.drag=0;saveT();refreshAll();toast(t('reset'),"warn",function(){Object.assign(T,old);saveT();refreshAll()})}
else if(a==="anCur")analyzeCurrent();
else if(a==="anPgn")analyzePGN();
else if(a==="anExport"){if(!AN.rows.length){toast(t('noReview'),"warn");return}copy(pgnOf(AN.rows.map(function(r){return r.san}),"*",AN.names.w||"White",AN.names.b||"Black"))}
else if(a==="onav")oNav(b.dataset.d);
else if(a==="ostep"){oStep=+v;renderOpening();sfx("ui")}
else if(a==="oflip"){oFlip=!oFlip;renderOpening();sfx("ui")}
else if(a==="oauto"){if(oAuto){clearInterval(oAuto);oAuto=null;b.textContent="▶";return}
if(!curOpen())return;b.textContent="⏸";
oAuto=setInterval(function(){var c=curOpen();if(!c||oStep>=c.moves.length){clearInterval(oAuto);oAuto=null;b.textContent="▶";return}oNav("next")},700)}
else if(a==="oplay"){var oo=curOpen();if(!oo)return;var pp=newPos();
for(var i2=0;i2<oStep&&i2<oo.moves.length;i2++){var mm=parseSAN(pp,oo.moves[i2]);if(mm)doMove(pp,mm)}
var bs=oo.side==="b";if(bs){S.mode="bot";S.side="w";saveS()}startGame(toFEN(pp),bs)}
else if(a==="gview"){gView=v;renderGames()}
else if(a==="gsel"){if(gSel.has(id))gSel.delete(id);else gSel.add(id);renderGames()}
else if(a==="gClear"){gSel.clear();renderGames()}
else if(a==="gDel"){if(gSel.size)delGames(Array.from(gSel))}
else if(a==="gSaveView"){var nn=prompt(t('saveFilter'),"");if(!nn)return;gViews.push({id:"v"+Date.now(),name:nn});
try{localStorage.setItem("vo.views",JSON.stringify(gViews))}catch(e){}renderGames();toast(t('save')+" ✓","ok")}
else if(a==="gopen")openGame(id);
else if(a==="gdel1")delGames([id]);
else if(a==="gpgn"){var g1=getGames().find(function(x){return x.id===id});if(g1)copy(pgnOf(g1.moves,"*","White","Black"))}
else if(a==="gNote"){var g2=getGames().find(function(x){return x.id===id});if(!g2)return;g2.note=$("dNote").value;saveGameRec(g2);renderGames();toast(t('save')+" ✓","ok")}
else if(a==="gload"){var g3=getGames().find(function(x){return x.id===id});if(!g3)return;closeDrawer();
clearTimeout(botTimer);botBusy=false;over=null;epoch++;started=false;pauseUser=false;premove=null;NET.on=false;
P=newPos();HIST=[];cur=-1;REP=[C.key(P)];
for(var i3=0;i3<g3.moves.length;i3++){var m3=parseSAN(P,g3.moves[i3]);if(!m3)break;HIST.push({move:m3,san:toSAN(P,m3),uci:uci(m3),badge:null});doMove(P,m3);cur++;REP.push(C.key(P))}
refreshLegal();G.mode="self";S.mode="self";saveS();go("play");renderBoard()}
else if(a==="gan"){var g4=getGames().find(function(x){return x.id===id});if(!g4)return;closeDrawer();go("analyze");analyzeMoves(g4.moves,"pgn")}
else if(a==="closeDrawer")closeDrawer();
else if(a==="avaPickFile")$("avaFile").click();
else if(a==="avaClear"){var m1=me();if(m1){updMe({img:null});renderProfile();renderBoard();renderLeaders()}else{regImg=null;renderProfile()}}
else if(a==="regAva"){regAva=v;regImg=null;renderProfile()}
else if(a==="pwLogin"){var nm=($("lgName").value||"").trim(),pv=$("lgPass").value||"";
if(nm.length<2){toast(t('nameShort'),"warn");return}
var k2=nm.toLowerCase(),acc=accounts().find(function(x){return String(x.name).toLowerCase()===k2});
if(!acc){var net=ONLINE.some(function(p){return p.name.toLowerCase()===k2});toast(net?t('errNetProfile'):t('errNoAcc'),"bad");$("lgHint").textContent=localNamesHint();return}
if(!acc.pw){toast(t('errNoPw'),"warn");return}
if(acc.pw!==pwHash(pv)){toast(t('errBadPw'),"bad");return}
doLogin(acc.id)}
else if(a==="regCreate"){var name=($("regName").value||"").trim();
if(name.length<2){toast(t('nameShort'),"warn");return}
if(nickTaken(name,null)){toast(RESERVED.indexOf(name.toLowerCase())>=0?t('nickReserved'):t('nameTaken'),"warn");return}
var pw=($("regPass").value||"").trim();
var acc2={id:"a"+Date.now(),name:name,ava:regAva,img:regImg,pw:pw?pwHash(pw):null,country:$("regCountry").value,bio:($("regBio").value||"").trim(),created:Date.now(),ratings:{bullet:300,blitz:300,rapid:300,classical:300}};
var l=accounts();l.push(acc2);setAccounts(l);setSession(acc2.id);if(regImg)avaSave(acc2.id,regImg);ensureSeed();
$("regName").value="";$("regBio").value="";$("regPass").value="";regImg=null;VIEW=null;OTHER=null;
renderProfile();renderGames();renderHome();renderLeaders();renderBoard();paintAva($("btnAva"),acc2);
toast(t('createP')+" ✓","ok");sfx("book");mpCall("register",{name:acc2.name,ratings:acc2.ratings});verifyOwner()}
else if(a==="accLogin"){var acc3=accounts().find(function(x){return x.id===id});if(!acc3)return;if(acc3.pw)askPassword(acc3,function(){doLogin(acc3.id)});else doLogin(acc3.id)}
else if(a==="profSwitch"){setSession(null);ensureSeed();VIEW=null;OTHER=null;renderProfile();renderGames();renderHome();renderLeaders();renderBoard();paintAva($("btnAva"),null);if(curScreen==="engine")go("home");verifyOwner()}
else if(a==="profEdit"){var m2=me();if(!m2)return;var box=$("mbox");
box.innerHTML="<h3>"+esc(t('editP'))+'</h3><div class="crow"><div class="clab"><span>'+esc(t('name'))+'</span></div><input type="text" id="edName" maxlength="18" value="'+esc(m2.name)+'"></div><div class="crow" style="margin-top:9px"><div class="clab"><span>'+esc(t('avatar'))+'</span></div><div class="avapick">'+AVATARS.map(function(x){return '<button type="button" data-av="'+x+'" class="'+(!avaStore(m2.id)&&m2.ava===x?"on":"")+'">'+x+"</button>"}).join("")+'</div></div><div class="crow" style="margin-top:9px"><div class="clab"><span>'+esc(t('country'))+'</span></div><select id="edCountry">'+COUNTRIES.map(function(c){return '<option'+(c===m2.country?" selected":"")+">"+esc(c)+"</option>"}).join("")+'</select></div><div class="crow" style="margin-top:9px"><div class="clab"><span>'+esc(t('bio'))+'</span></div><input type="text" id="edBio" maxlength="80" value="'+esc(m2.bio||"")+'"></div><div class="crow" style="margin-top:9px"><div class="clab"><span>'+esc(t('passChange'))+'</span></div><input type="password" id="edP1" maxlength="64"><input type="password" id="edP2" maxlength="64" placeholder="'+esc(t('passConfirm'))+'" style="margin-top:6px"></div><div class="ess" style="margin-top:13px"><button type="button" class="btn pri" id="edSave">'+esc(t('save'))+'</button><button type="button" class="btn" id="edCancel">'+esc(t('cancel'))+"</button></div>";
$("modal").classList.add("on");var ava=m2.ava,ci=false;
box.querySelectorAll("[data-av]").forEach(function(btn){btn.onclick=function(){ava=btn.dataset.av;ci=true;box.querySelectorAll("[data-av]").forEach(function(x){x.classList.toggle("on",x===btn)})}});
box.querySelector("#edCancel").onclick=function(){$("modal").classList.remove("on")};
box.querySelector("#edSave").onclick=function(){var nm2=(box.querySelector("#edName").value||"").trim();
if(nm2.length<2){toast(t('nameShort'),"warn");return}
if(nm2.toLowerCase()!==String(m2.name).toLowerCase()&&nickTaken(nm2,m2.id)){toast(t('nameTaken'),"warn");return}
var p1=box.querySelector("#edP1").value,p2=box.querySelector("#edP2").value;
if(p1){if(p1.length<4){toast(t('errPassShort'),"warn");return}if(p1!==p2){toast(t('errPassMatch'),"warn");return}}
var patch={name:nm2,ava:ava,country:box.querySelector("#edCountry").value,bio:(box.querySelector("#edBio").value||"").trim()};
if(p1)patch.pw=pwHash(p1);if(ci)patch.img=null;
updMe(patch);$("modal").classList.remove("on");renderProfile();renderHome();renderLeaders();renderBoard();paintAva($("btnAva"),me());toast(p1?t('passUpdated'):t('save')+" ✓","ok")}}
else if(a==="profExport"){var m3=me();if(m3)download("vochess-"+m3.name+".json",JSON.stringify({profile:m3,games:getGames()},null,2),"application/json")}
else if(a==="profDelete"){var m4=me();if(!m4)return;
var l2=accounts(),bak=l2.find(function(x){return x.id===m4.id}),games=getGames(),ba=avaStore(m4.id);
setAccounts(l2.filter(function(x){return x.id!==m4.id}));setSession(null);avaSave(m4.id,null);
var f=eloFix();delete f[String(m4.name).toLowerCase()];setEloFix(f);
try{localStorage.removeItem("vo.games."+m4.id)}catch(e){}
VIEW=null;OTHER=null;renderProfile();renderGames();renderHome();renderLeaders();renderBoard();paintAva($("btnAva"),null);
if(curScreen==="engine")go("home");verifyOwner();
toast(t('delProf'),"warn",function(){var a2=accounts();a2.push(bak);setAccounts(a2);setSession(bak.id);setGames(games);avaSave(bak.id,ba);renderProfile();renderGames();renderHome();renderLeaders();renderBoard();paintAva($("btnAva"),me())})}
})}
try{
loadOpeningsData();dedupeAccounts();ensureSeed();initUI();applyTheme();applyTexts();
var seg=function(id,val,num){$(id).querySelectorAll("button").forEach(function(x){x.classList.toggle("on",num?+x.dataset.v===val:x.dataset.v===val)})};
seg("segMode",S.mode);seg("segSide",S.side);seg("segTC",S.tc,true);seg("segWin",S.win);seg("segCat",S.cat);seg("segRated",S.rated,true);
$("ldSort").value="blitz";$("rowSide").style.display=S.mode==="bot"?"":"none";
syncSound();
document.querySelectorAll('[data-act="th"]').forEach(function(b){var k=b.dataset.k;b.classList.toggle("on",k==='drag'?!!T.drag&&!COARSE:!!T[k])});
renderLegend();renderPult();renderOpenings();renderGames();renderLeaders();renderBots();renderProfile();renderHome();renderAnBoard();renderAnPlayBtn();renderReview();
refreshLegal();fitBoard();renderBoard();renderOpening();setStatus(t('yourTurn'),"play");paintAva($("btnAva"),me());
(function(){var m=me();if(m&&m.img)AVA_REG[m.id]=m.img;accounts().forEach(function(a){var s=avaStore(a.id)||a.img;if(s)AVA_REG[a.id]=s})})();
pushMatchState();
if(window.__ok)window.__ok();
loadBook().then(function(s){renderBoard();renderPult();if(!s.pos)toast(t('bookMissing'),"warn")});
srvLeaders().then(function(){renderLeaders();if(curScreen==="engine")renderEngine()});
verifyOwner();
var lastTok=srvToken();
setInterval(function(){var tk=srvToken();if(tk!==lastTok){lastTok=tk;verifyOwner()}dedupeAccounts();
var b=$("btnFindGame");if(b&&b.disabled&&curScreen==="online")b.disabled=false},6000);
showDisclaimer();
addEventListener("beforeunload",function(){hideResign();saveLive()});
}catch(err){if(window.__fail)window.__fail(err);else throw err}
})();
