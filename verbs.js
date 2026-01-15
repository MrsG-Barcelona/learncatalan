var pronouns = {
        eng : ["I","You","He","We","All of you","They"],
        cat : ["Jo","Tu","Ell","Nosaltres","Vosaltres","Ells"]
    }
    
var tenses = {
    present : "Present Tense",
    past : "Past Tense",
    imperfect : "Imperfect Tense",
    perfect : "Perfect Tense",
    pluperfect : "Pluperfect Tense",
    future : "Future Tense",
    conditional : "Conditional Tense"
    }

var verbs = [
    {
        verb : "anar",
        type : "irregular",
        top20 : 1,
        eng : {
            infinitive : "to go",
            present : ["go","go","goes","go","go","go"],
            past : ["went","went","went","went","went","went"],
            imperfect : ["used to go","used to go","used to go","used to go","used to go","used to go"],
            perfect : ["have gone","have gone","has gone","have gone","have gone","have gone"],
            pluperfect : ["had gone","had gone","had gone","had gone","had gone","had gone"],
            future : ["will go","will go","will go","will go","will go","will go"],
            conditional : ["would go","would go","would go","would go","would go","would go"]
        },
        cat : {
            infinitive : "Anar",
            present : ["vaig","vas","va","anem","aneu","van"],
            past : ["vaig anar","vas anar","va anar","vam anar","vau anar","van anar"],
            imperfect : ["anava","anaves","anava","an\u00E0vem","an\u00E0veu","anaven"],
            perfect : ["he anat","has anat","ha anat","hem anat","heu anat","han anat"],
            pluperfect : ["havia anat","havies anat","havia anat","hav\u00EDem anat","hav\u00EDeu anat","havien anat"],
            future : ["anir\u00E9","anir\u00E0s","anir\u00E0","anirem","anireu","aniran"],
            conditional : ["aniria","aniries","aniria","anir\u00EDem","anir\u00EDeu","anirien"]
        }
    },
    {
        verb : "aprendre",
        type : "2",
        top20 : 1,
        eng : {
            infinitive : "To learn",
            present : ["learn","learn","learns","learn","learn","learn"],
            past : ["learnt","learnt","learnt","learnt","learnt","learnt"],
            imperfect : ["used to learn","used to learn","used to learn","used to learn","used to learn","used to learn"],
            perfect : ["have learnt","have learnt","has learnt","have learnt","have learnt","have learnt"],
            pluperfect : ["had learnt","had learnt","had learnt","had learnt","had learnt","had learnt"],
            future : ["will learn","will learn","will learn","will learn","will learn","will learn"],
            conditional : ["would learn","would learn","would learn","would learn","would learn","would learn"]
        },
        cat : {
            infinitive : "Aprendre",
            present : ["aprenc","aprens","apr\u00E9n","aprenem","apreneu","aprenen"],
            past : ["vaig aprendre","vas aprendre","va aprendre","vam aprendre","vau aprendre","van aprendre"],
            imperfect : ["aprenia","aprenies","aprenia","apren\u00EDem","apren\u00EDeu","aprenien"],
            perfect : ["he apr\u00E8s","has apr\u00E8s","ha apr\u00E8s","hem apr\u00E8s","heu apr\u00E8s","han apr\u00E8s"],
            pluperfect : ["havia apr\u00E8s","havies apr\u00E8s","havia apr\u00E8s","hav\u00EDem apr\u00E8s","hav\u00EDeu apr\u00E8s","havien apr\u00E8s"],
            future : ["aprendr\u00E9","aprendr\u00E0s","aprendr\u00E0","aprendrem","aprendreu","aprendran"],
            conditional : ["aprendria","aprendries","aprendria","aprendr\u00EDem","aprendr\u00EDeu","aprendrien"]
        }
    },
    {
        verb : "comprar",
        type : "1",
        top20 : 1,
        eng : {
            infinitive : "To buy",
            present : ["buy","buy","buys","buy","buy","buy"],
            past : ["bought","bought","bought","bought","bought","bought"],
            imperfect : ["used to buy","used to buy","used to buy","used to buy","used to buy","used to buy"],
            perfect : ["have bought","have bought","has bought","have bought","have bought","have bought"],
            pluperfect : ["had bought","had bought","had bought","had bought","had bought","had bought"],
            future : ["will buy","will buy","will buy","will buy","will buy","will buy"],
            conditional : ["would buy","would buy","would buy","would buy","would buy","would buy"]
        },
        cat : {
            infinitive : "Comprar",
            present : ["compro","compres","compra","comprem","compreu","compren"],
            past : ["vaig comprar","vas comprar","va comprar","vam comprar","vau comprar","van comprar"],
            imperfect : ["comprava","compraves","comprava","compr\u00E0vem","compr\u00E0veu","compraven"],
            perfect : ["he comprat","has comprat","ha comprat","hem comprat","heu comprat","han comprat"],
            pluperfect : ["havia comprat","havies comprat","havia comprat","hav\u00EDem comprat","hav\u00EDeu comprat","havien comprat"],
            future : ["comprar\u00E9","comprar\u00E0s","comprar\u00E0","comprarem","comprareu","compraran"],
            conditional : ["compraria","compraries","compraria","comprar\u00EDem","comprar\u00EDeu","comprarien"] 
        }
    },    
    {
        verb : "creure",
        type : "2",
        top20 : 1,
        eng : {
            infinitive : "To believe",
            present : ["believe","believe","believes","believe","believe","believe"],
            past : ["believed","believed","believed","believed","believed","believed"],
            imperfect : ["used to believe","used to believe","used to believe","used to believe","used to believe","used to believe"],
            perfect : ["have believed","have believed","has believed","have believed","have believed","have believed"],
            pluperfect : ["had believed","had believed","had believed","had believed","had believed","had believed"],
            future : ["will believe","will believe","will believe","will believe","will believe","will believe"],
            conditional : ["would believe","would believe","would believe","would believe","would believe","would believe"]
        },
        cat : {
            infinitive : "Creure",
            present : ["crec","creus","creu","creiem","creieu","creuen"],
            past : ["vaig creure","vas creure","va creure","vam creure","vau creure","van creure"],
            imperfect : ["creia","creies","creia","cr\u00E8iem","cr\u00E8ieu","creien"],
            perfect : ["he cregut","has cregut","ha cregut","hem cregut","heu cregut","han cregut"],
            pluperfect : ["havia cregut","havies cregut","havia cregut","hav\u00EDem cregut","hav\u00EDeu cregut","havien cregut"],
            future : ["creur\u00E9","creur\u00E0s","creur\u00E0","creurem","creureu","creuran"],
            conditional : ["creuria","creuries","creuria","creur\u00EDem","creur\u00EDeu","creurien"] 
        }
    },
    {
        verb : "dir",
        type : "irregular",
        top20 : 1,
        eng : {
            infinitive : "To say",
            present : ["say","say","says","say","say","say"],
            past : ["said","said","said","said","said","said"],
            imperfect : ["used to say","used to say","used to say","used to say","used to say","used to say"],
            perfect : ["have said","have said","has said","have said","have said","have said"],
            pluperfect : ["had said","had said","had said","had said","had said","had said"],
            future : ["will say","will say","will say","will say","will say","will say"],
            conditional : ["would say","would say","would say","would say","would say","would say"]
        },
        cat : {
            infinitive : "Dir",
            present : ["dic","dius","diu","diem","dieu","diuen"],
            past : ["vaig dir","vas dir","va dir","vam dir","vau dir","van dir"],
            imperfect : ["deia","deies","deia","d\u00E8iem","d\u00E8ieu","deien"],
            perfect : ["he dit","has dit","ha dit","hem dit","heu dit","han dit"],
            pluperfect : ["havia dit","havies dit","havia dit","hav\u00EDem dit","hav\u00EDeu dit","havien dit"],
            future : ["dir\u00E9","dir\u00E0s","dir\u00E0","direm","direu","diran"],
            conditional : ["diria","diries","diria","dir\u00EDem","dir\u00EDeu","dirien"] 
        }
    },
    {
        verb : "donar",
        type : "1",
        top20 : 1,
        eng : {
            infinitive : "To give",
            present : ["give","give","gives","give","give","give"],
            past : ["given","given","given","given","given","given"],
            imperfect : ["used to give","used to give","used to give","used to give","used to give","used to give"],
            perfect : ["have given","have given","has given","have given","have given","have given"],
            pluperfect : ["had given","had given","had given","had given","had given","had given"],
            future : ["will give","will give","will give","will give","will give","will give"],
            conditional : ["would give","would give","would give","would give","would give","would give"]
        },
        cat : {
            infinitive : "Donar",
            present : ["dono","d\u00F3nes","d\u00F3na","donem","doneu","donen"],
            past : ["vaig donar","vas donar","va donar","vam donar","vau donar","van donar"],
            imperfect : ["donava","donaves","donava","don\u00E0vem","don\u00E0veu","donaven"],
            perfect : ["he donat","has donat","ha donat","hem donat","heu donat","han donat"],
            pluperfect : ["havia donat","havies donat","havia donat","hav\u00EDem donat","hav\u00EDeu donat","havien donat"],
            future : ["donar\u00E9","donar\u00E0s","donar\u00E0","donarem","donareu","donaran"],
            conditional : ["donaria","donaries","donaria","donar\u00EDem","donar\u00EDeu","donarien"] 
        }
    },
    {
        verb : "dormir",
        type : "3",
        top20 : 1,
        eng : {
            infinitive : "To sleep",
            present : ["sleep","sleep","sleeps","sleep","sleep","sleep"],
            past : ["slept","slept","slept","slept","slept","slept"],
            imperfect : ["used to sleep","used to sleep","used to sleep","used to sleep","used to sleep","used to sleep"],
            perfect : ["have slept","have slept","has slept","have slept","have slept","have slept"],
            pluperfect : ["had slept","had slept","had slept","had slept","had slept","had slept"],
            future : ["will sleep","will sleep","will sleep","will sleep","will sleep","will sleep"],
            conditional : ["would sleep","would sleep","would sleep","would sleep","would sleep","would sleep"]
        },
        cat : {
            infinitive : "Dormir",
            present : ["dormo","dorms","dorm","dormim","dormiu","dormen"],
            past : ["vaig dormir","vas dormir","va dormir","vam dormir","vau dormir","van dormir"],
            imperfect : ["dormia","dormies","dormia","dorm\u00EDem","dorm\u00EDeu","dormien"],
            perfect : ["he dormit","has dormit","ha dormit","hem dormit","heu dormit","han dormit"],
            pluperfect : ["havia dormit","havies dormit","havia dormit","hav\u00EDem dormit","hav\u00EDeu dormit","havien dormit"],
            future : ["dormir\u00E9","dormir\u00E0s","dormir\u00E0","dormirem","dormireu","dormiran"],
            conditional : ["dormiria","dormiries","dormiria","dormir\u00EDem","dormir\u00EDeu","dormirien"]
        }
    },
    {
        verb : "entendre",
        type : "2",
        top20 : 1,
        eng : {
            infinitive : "To understand",
            present : ["understand","understand","understands","understand","understand","understand"],
            past : ["understood","understood","understood","understood","understood","understood"],
            imperfect : ["used to understand","used to understand","used to understand","used to understand","used to understand","used to understand"],
            perfect : ["have understood","have understood","has understood","have understood","have understood","have understood"],
            pluperfect : ["had understood","had understood","had understood","had understood","had understood","had understood"],
            future : ["will understand","will understand","will understand","will understand","will understand","will understand"],
            conditional : ["would understand","would understand","would understand","would understand","would understand","would understand"]
        },
        cat : {
            infinitive : "Entendre",
            present : ["entenc","entens","ent\u00E9n","entenem","enteneu","entenen"],
            past : ["vaig entendre","vas entendre","va entendre","vam entendre","vau entendre","van entendre"],
            imperfect : ["entenia","entenies","entenia","enten\u00EDem","enten\u00EDeu","entenien"],
            perfect : ["he ent\u00E8s","has ent\u00E8s","ha ent\u00E8s","hem ent\u00E8s","heu ent\u00E8s","han ent\u00E8s"],
            pluperfect : ["havia ent\u00E8s","havies ent\u00E8s","havia ent\u00E8s","hav\u00EDem ent\u00E8s","hav\u00EDeu ent\u00E8s","havien ent\u00E8s"],
            future : ["entendr\u00E9","entendr\u00E0s","entendr\u00E0","entendrem","entendreu","entendran"],
            conditional : ["entendria","entendries","entendria","entendr\u00EDem","entendr\u00EDeu","entendrien"]
        }
    },    
    {
        verb : "estar",
        type : "irregular",
        top20 : 1,
        eng : {
            infinitive : "To be",
            present : ["am","are","is","are","are","are"],
            past : ["was","were","was","were","were","were"],
            imperfect : ["used to be","used to be","used to be","used to be","used to be","used to be"],
            perfect : ["have been","have been","has been","have been","have been","have been"],
            pluperfect : ["had been","had been","had been","had been","had been","had been"],
            future : ["will be","will be","will be","will be","will be","will be"],
            conditional : ["would be","would be","would be","would be","would be","would be"]
        },
        cat : {
            infinitive : "Estar",
            present : ["estic","est\u00E0s","est\u00E0","estem","esteu","estan"],
            past : ["vaig estar","vas estar","va estar","vam estar","vau estar","van estar"],
            imperfect : ["estava","estaves","estava","est\u00E0vem","est\u00E0veu","estaven"],
            perfect : ["he estat","has estat","ha estat","hem estat","heu estat","han estat"],
            pluperfect : ["havia estat","havies estat","havia estat","hav\u00EDem estat","hav\u00EDeu estat","havien estat"],
            future : ["estar\u00E9","estar\u00E0s","estar\u00E0","estarem","estareu","estaran"],
            conditional : ["estaria","estaries","estaria","estar\u00EDem","estar\u00EDeu","estarien"]   
        }
    },
    {
        verb : "fer",
        type : "irregular",
        top20 : 1,
        eng : {
            infinitive : "To do/make",
            present : ["do","do","does","do","do","do"], 
            past : ["did","did","did","did","did","did"],
            imperfect : ["used to do","used to do","used to do","used to do","used to do","used to do"],
            perfect : ["have done","have done","has done","have done","have done","have done"],
            pluperfect : ["had done","had done","had done","had done","had done","had done"],
            future : ["will do","will do","will do","will do","will do","will do"],
            conditional : ["would do","would do","would do","would do","would do","would do"]
        },
        cat : {
            infinitive : "Fer",
            present : ["faig","fas","fa","fem","feu","fan"],
            past : ["vaig fer","vas fer","va fer","vam fer","vau fer","van fer"],
            imperfect : ["feia","feies","feia","f\u00E8iem","f\u00E8ieu","feien"],
            perfect : ["he fet","has fet","ha fet","hem fet","heu fet","han fet"],
            pluperfect : ["havia fet","havies fet","havia fet","hav\u00EDem fet","hav\u00EDeu fet","havien fet"],
            future : ["far\u00E9","far\u00E0s","far\u00E0","farem","fareu","faran"],
            conditional : ["faria","faries","faria","far\u00EDem","far\u00EDeu","farien"]
        }
    },
    {
        verb : "llegir",
        type : "3",
        top20 : 1,
        eng : {
            infinitive : "To read",
            present : ["read","read","reads","read","read","read"],
            past : ["read","read","read","read","read","read"],
            imperfect : ["used to read","used to read","used to read","used to read","used to read","used to read"],
            perfect : ["have read","have read","has read","have read","have read","have read"],
            pluperfect : ["had read","had read","had read","had read","had read","had read"],
            future : ["will read","will read","will read","will read","will read","will read"],
            conditional : ["would read","would read","would read","would read","would read","would read"]
        },
        cat : {
            infinitive : "Llegir",
            present : ["llegeixo","llegeixes","llegeix","llegim","llegiu","llegeixen"],
            past : ["vaig llegir","vas llegir","va llegir","vam llegir","vau llegir","van llegir"],
            imperfect : ["llegia","llegies","llegia","lleg\u00EDem","lleg\u00EDeu","llegien"],
            perfect : ["he llegit","has llegit","ha llegit","hem llegit","heu llegit","han llegit"],
            pluperfect : ["havia llegit","havies llegit","havia llegit","hav\u00EDem llegit","hav\u00EDeu llegit","havien llegit"],
            future : ["llegir\u00E9","llegir\u00E0s","llegir\u00E0","llegirem","llegireu","llegiran"],
            conditional : ["llegiria","llegiries","llegiria","llegir\u00EDem","llegir\u00EDeu","llegirien"]
        }
    },     
    {
        verb : "menjar",
        type : "1",
        top20 : 1,
        eng : {
            infinitive : "To eat",
            present : ["eat","eat","eats","eat","eat","eat"],
            past : ["ate","ate","ate","ate","ate","ate"],
            imperfect : ["used to eat","used to eat","used to eat","used to eat","used to eat","used to eat"],
            perfect : ["have eaten","have eaten","has eaten","have eaten","have eaten","have eaten"],
            pluperfect : ["had eaten","had eaten","had eaten","had eaten","had eaten","had eaten"],
            future : ["will eat","will eat","will eat","will eat","will eat","will eat"],
            conditional : ["would eat","would eat","would eat","would eat","would eat","would eat"]          
        },
        cat : {
            infinitive : "Menjar",
            present : ["menjo","menges","menja","mengem","mengeu","mengen"],
            past : ["vaig menjar","vas menjar","va menjar","vam menjar","vau menjar","van menjar"],
            imperfect : ["menjava","menjaves","menjava","menj\u00E0vem","menj\u00E0veu","menjaven"],
            perfect : ["he menjat","has menjat","ha menjat","hem menjat","heu menjat","han menjat"],
            pluperfect : ["havia menjat","havies menjat","havia menjat","hav\u00EDem menjat","hav\u00EDeu menjat","havien menjat"],
            future : ["menjar\u00E9","menjar\u00E0s","menjar\u00E0","menjarem","menjareu","menjaran"],
            conditional : ["menjaria","menjaries","menjaria","menjar\u00EDem","menjar\u00EDeu","menjarien"]
        }
    },
    {
        verb : "parlar",
        type : "1",
        top20 : 1,
        eng : {
            infinitive : "To speak",
            present : ["speak","speak","speaks","speak","speak","speak"],
            past : ["spoke","spoke","spoke","spoke","spoke","spoke"],
            imperfect : ["used to speak","used to speak","used to speak","used to speak","used to speak","used to speak"],
            perfect : ["have spoken","have spoken","has spoken","have spoken","have spoken","have spoken"],
            pluperfect : ["had spoken","had spoken","had spoken","had spoken","had spoken","had spoken"],
            future : ["will speak","will speak","will speak","will speak","will speak","will speak"],
            conditional : ["would speak","would speak","would speak","would speak","would speak","would speak"]  
        },
        cat : {
            infinitive : "Parlar",
            present : ["parlo","parles","parla","parlem","parleu","parlen"],
            past : ["vaig parlar","vas parlar","va parlar","vam parlar","vau parlar","van parlar"],
            imperfect : ["parlava","parlaves","parlava","parl\u00E0vem","parl\u00E0veu","parlaven"],
            perfect : ["he parlat","has parlat","ha parlat","hem parlat","heu parlat","han parlat"],
            pluperfect : ["havia parlat","havies parlat","havia parlat","hav\u00EDem parlat","hav\u00EDeu parlat","havien parlat"],
            future : ["parlar\u00E9","parlar\u00E0s","parlar\u00E0","parlarem","parlareu","parlaran"],
            conditional : ["parlaria","parlaries","parlaria","parlar\u00EDem","parlar\u00EDeu","parlarien"]
        }
    },
    {
        verb : "poder",
        type : "2",
        top20 : 1,
        eng : {
            infinitive : "To be able to",
            present : ["can","can","can","can","can","can"],
            past : ["could","could","could","could","could","could"],
            imperfect : ["used to be able to","used to be able to","used to be able to","used to be able to","used to be able to","used to be able to"],
            perfect : ["have been able to","have been able to","has been able to","have been able to","have been able to","have been able to"],
            pluperfect : ["had been able to","had been able to","had been able to","had been able to","had been able to","had been able to"],
            future : ["will be able to","will be able to","will be able to","will be able to","will be able to","will be able to"],
            conditional : ["would be able to","would be able to","would be able to","would be able to","would be able to","would be able to"]
        },
        cat : {
            infinitive : "Poder",
            present : ["puc","pots","pot","podem","podeu","poden"],
            past : ["vaig poder","vas poder","va poder","vam poder","vau poder","van poder"],
            imperfect : ["podia","podies","podia","pod\u00EDem","pod\u00EDeu","podien"],
            perfect : ["he pogut","has pogut","ha pogut","hem pogut","heu pogut","han pogut"],
            pluperfect : ["havia pogut","havies pogut","havia pogut","hav\u00EDem pogut","hav\u00EDeu pogut","havien pogut"],
            future : ["podr\u00E9","podr\u00E0s","podr\u00E0","podrem","podreu","podran"],
            conditional : ["podria","podries","podria","podr\u00EDem","podr\u00EDeu","podrien"]
        }
    },
    {
        verb : "portar",
        type : "1",
        eng : {
            infinitive : "To bring/carry",
            present : ["bring","bring","brings","bring","bring","bring"],
            past : ["brought","brought","brought","brought","brought","brought"],
            imperfect : ["used to bring","used to bring","used to bring","used to bring","used to bring","used to bring"],
            perfect : ["have brought","have brought","has brought","have brought","have brought","have brought"],
            pluperfect : ["had brought","had brought","had brought","had brought","had brought","had brought"],
            future : ["will bring","will bring","will bring","will bring","will bring","will bring"],
            conditional : ["would bring","would bring","would bring","would bring","would bring","would bring"]  
            },
        cat : {
            infinitive : "Portar",
            present : ["porto","portes","porta","portem","porteu","porten"],
            past : ["vaig portar","vas portar","va portar","vam portar","vau portar","van portar"],
            imperfect : ["portava","portaves","portava","port\u00E0vem","port\u00E0veu","portaven"],
            perfect : ["he portat","has portat","ha portat","hem portat","heu portat","han portat"],
            pluperfect : ["havia portat","havies portat","havia portat","hav\u00EDem portat","hav\u00EDeu portat","havien portat"],
            future : ["portar\u00E9","portar\u00E0s","portar\u00E0","portarem","portareu","portaran"],
            conditional : ["portaria","portaries","portaria","portar\u00EDem","portar\u00EDeu","portarien"]
        }
    },
    {
        verb : "posar",
        type : "1",
        eng : {
            infinitive : "To put",
            present : ["put","put","puts","put","put","put"],
            past : ["put","put","put","put","put","put"],
            imperfect : ["used to put","used to put","used to put","used to put","used to put","used to put"],
            perfect : ["have put","have put","has put","have put","have put","have put"],
            pluperfect : ["had put","had put","had put","had put","had put","had put"],
            future : ["will put","will put","will put","will put","will put","will put"],
            conditional : ["would put","would put","would put","would put","would put","would put"]  
        },
        cat : {
            infinitive : "Posar",
            present : ["poso","poses","posa","posem","poseu","posen"],
            past : ["vaig posar","vas posar","va posar","vam posar","vau posar","van posar"],
            imperfect : ["posava","posaves","posava","pos\u00E0vem","pos\u00E0veu","posaven"],
            perfect : ["he posat","has posat","ha posat","hem posat","heu posat","han posat"],
            pluperfect : ["havia posat","havies posat","havia posat","hav\u00EDem posat","hav\u00EDeu posat","havien posat"],
            future : ["posar\u00E9","posar\u00E0s","posar\u00E0","posarem","posareu","posaran"],
            conditional : ["posaria","posaries","posaria","posar\u00EDem","posar\u00EDeu","posarien"]
        }
    },
    {
        verb : "saber",
        type : "irregular",
        top20 : 1,
        eng : {
            infinitive : "To know",
            present : ["know","know","knows","know","know","know"],
            past : ["knew","knew","knew","knew","knew","knew"],
            imperfect : ["used to know","used to know","used to know","used to know","used to know","used to know"],
            perfect : ["have known","have known","has known","have known","have known","have known"],
            pluperfect : ["had known","had known","had known","had known","had known","had known"],
            future : ["will know","will know","will know","will know","will know","will know"],
            conditional : ["would know","would know","would know","would know","would know","would know"]
        },
        cat : {
            infinitive : "Saber",
            present : ["s\u00E9","saps","sap","sabem","sabeu","saben"],
            past : ["vaig saber","vas saber","va saber","vam saber","vau saber","van saber"],
            imperfect : ["sabia","sabies","sabia","sab\u00EDem","sab\u00EDeu","sabien"],
            perfect : ["he sabut","has sabut","ha sabut","hem sabut","heu sabut","han sabut"],
            pluperfect : ["havia sabut","havies sabut","havia sabut","hav\u00EDem sabut","hav\u00EDeu sabut","havien sabut"],
            future : ["sabr\u00E9","sabr\u00E0s","sabr\u00E0","sabrem","sabreu","sabran"],
            conditional : ["sabria","sabries","sabria","sabr\u00EDem","sabr\u00EDeu","sabrien"]
        }
    },
    {
        verb : "ser",
        type : "irregular",
        top20 : 1,
        eng : {
            infinitive : "To be",
            present : ["am","are","is","are","are","are"],
            past : ["was","were","was","were","were","were"],
            imperfect : ["used to be","used to be","used to be","used to be","used to be","used to be"],
            perfect : ["have been","have been","has been","have been","have been","have been"],
            pluperfect : ["had been","had been","had been","had been","had been","had been"],
            future : ["will be","will be","will be","will be","will be","will be"],
            conditional : ["would be","would be","would be","would be","would be","would be"]
            },
        cat : {
            infinitive : "Ser",
            present : ["s\u00F3c","ets","\u00E9s","som","sou","s\u00F3n"],
            past : ["vaig ser","vas ser","va ser","vam ser","vau ser","van ser"],
            imperfect : ["era","eres","era","\u00E9rem","\u00E9reu","eren"],
            perfect : ["he estat","has estat","ha estat","hem estat","heu estat","han estat"],
            pluperfect : ["havia estat","havies estat","havia estat","hav\u00EDem estat","hav\u00EDeu estat","havien estat"],
            future : ["ser\u00E9","ser\u00E0s","ser\u00E0","serem","sereu","seran"],
            conditional : ["seria","series","seria","ser\u00EDem","ser\u00EDeu","serien"]
        }
    },
    {
        verb : "tenir",
        type : "3",
        top20 : 1,
        eng : {
            infinitive : "To have",
            present : ["have","have","has","have","have","have"],
            past : ["had","had","had","had","had","had"],
            imperfect : ["used to have","used to have","used to have","used to have","used to have","used to have"],
            perfect : ["have had","have had","has had","have had","have had","have had"],
            pluperfect : ["had had","had had","had had","had had","had had","had had"],
            future : ["will have","will have","will have","will have","will have","will have"],
            conditional : ["would have","would have","would have","would have","would have","would have"]
        },
        cat : {
            infinitive : "Tenir",
            present : ["tinc","tens","t\u00E9","tenim","teniu","tenen"],
            past : ["vaig tenir","vas tenir","va tenir","vam tenir","vau tenir","van tenir"],
            imperfect : ["tenia","tenies","tenia","ten\u00EDem","ten\u00EDeu","tenien"],
            perfect : ["he tingut","has tingut","ha tingut","hem tingut","heu tingut","han tingut"],
            pluperfect : ["havia tingut","havies tingut","havia tingut","hav\u00EDem tingut","hav\u00EDeu tingut","havien tingut"],
            future : ["tindr\u00E9","tindr\u00E0s","tindr\u00E0","tindrem","tindreu","tindran"],
            conditional : ["tindria","tindries","tindria","tindr\u00EDem","tindr\u00EDeu","tindrien"]
        }
    },
    {
        verb : "venir",
        type : "3",
        top20 : 1,
        eng : {
            infinitive : "To come",
            present : ["come","come","comes","come","come","come"],
            past : ["came","came","came","came","came","came"],
            imperfect : ["used to come","used to come","used to come","used to come","used to come","used to come"],
            perfect : ["have come","have come","has come","have come","have come","have come"],
            pluperfect : ["had come","had come","had come","had come","had come","had come"],
            future : ["will come","will come","will come","will come","will come","will come"],
            conditional : ["would come","would come","would come","would come","would come","would come"]
        },
        cat : {
            infinitive : "Venir",
            present : ["vinc","v\u00E9ns","ve","venim","veniu","v\u00E9nen"],
            past : ["vaig venir","vas venir","va venir","vam venir","vau venir","van venir"],
            imperfect : ["venia","venies","venia","ven\u00EDem","ven\u00EDeu","venien"],
            perfect : ["he vingut","has vingut","ha vingut","hem vingut","heu vingut","han vingut"],
            pluperfect : ["havia vingut","havies vingut","havia vingut","hav\u00EDem vingut","hav\u00EDeu vingut","havien vingut"],
            future : ["vindr\u00E9","vindr\u00E0s","vindr\u00E0","vindrem","vindreu","vindran"],
            conditional : ["vindria","vindries","vindria","vindr\u00EDem","vindr\u00EDeu","vindrien"]
        }
    },
    {
        verb : "viure",
        type : "2",
        top20 : 1,
        eng : {
            infinitive : "To live",
            present : ["live","live","lives","live","live","live"],
            past : ["lived","lived","lived","lived","lived","lived"],
            imperfect : ["used to live","used to live","used to live","used to live","used to live","used to live"],
            perfect : ["have lived","have lived","has lived","have lived","have lived","have lived"],
            pluperfect : ["had lived","had lived","had lived","had lived","had lived","had lived"],
            future : ["will live","will live","will live","will live","will live","will live"],
            conditional : ["would live","would live","would live","would live","would live","would live"]
        },
        cat : {
            infinitive : "Viure",
            present : ["visc","vius","viu","vivim","viviu","viuen"],
            past : ["vaig viure","vas viure","va viure","vam viure","vau viure","van viure"],
            imperfect : ["vivia","vivies","vivia","viv\u00EDem","viv\u00EDeu","vivien"],
            perfect : ["he viscut","has viscut","ha viscut","hem viscut","heu viscut","han viscut"],
            pluperfect : ["havia viscut","havies viscut","havia viscut","hav\u00EDem viscut","hav\u00EDeu viscut","havien viscut"],
            future : ["viur\u00E9","viur\u00E0s","viur\u00E0","viurem","viureu","viuran"],
            conditional : ["viuria","viuries","viuria","viur\u00EDem","viur\u00EDeu","viurien"]
        }
    },
    {
        verb : "voler",
        type : "2",
        top20 : 1,
        eng : {
            infinitive : "To want",
            present : ["want","want","wants","want","want","want"],
            past : ["wanted","wanted","wanted","wanted","wanted","wanted"],
            imperfect : ["used to want","used to want","used to want","used to want","used to want","used to want"],
            perfect : ["have wanted","have wanted","has wanted","have wanted","have wanted","have wanted"],
            pluperfect : ["had wanted","had wanted","had wanted","had wanted","had wanted","had wanted"],
            future : ["will want","will want","will want","will want","will want","will want"],
            conditional : ["would want","would want","would want","would want","would want","would want"]
        },
        cat : {
            infinitive : "Voler",
            present : ["vull","vols","vol","volem","voleu","volen"],
            past : ["vaig voler","vas voler","va voler","vam voler","vau voler","van voler"],
            imperfect : ["volia","volies","volia","vol\u00EDem","vol\u00EDeu","volien"],
            perfect : ["he volgut","has volgut","ha volgut","hem volgut","heu volgut","han volgut"],
            pluperfect : ["havia volgut","havies volgut","havia volgut","hav\u00EDem volgut","hav\u00EDeu volgut","havien volgut"],
            future : ["voldr\u00E9","voldr\u00E0s","voldr\u00E0","voldrem","voldreu","voldran"],
            conditional : ["voldria","voldries","voldria","voldr\u00EDem","voldr\u00EDeu","voldrien"]
        }
    }

]


