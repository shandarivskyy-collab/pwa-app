const COURSE_DATA = {
    appTitle: 'Python Learning Quest',
    totalTopics: 8,
    topics: [
        {
            id: 'variables',
            emoji: '🧪',
            title: 'Promenne a datove typy',
            description: 'Zakladni stavebni kameny Pythonu: cisla, text, pravda/nepravda a prace s hodnotami.',
            accent: '#4CAF50',
            blocks: [
                {
                    id: 'variables-starter',
                    level: 'Starter',
                    title: 'Prvni setkani s hodnotami',
                    description: 'Rozliseni textu, cisel a boolean hodnot.',
                    steps: [
                        {
                            id: 'v1',
                            type: 'theory',
                            title: 'Mise 1: Co je promenna?',
                            theoryTitle: 'Promenna = krabicka s nazvem',
                            theoryText: 'V Pythonu si muzes hodnotu ulozit do promenne. Predstav si ji jako pojmenovanou krabicku, do ktere vlozis cislo nebo text.',
                            codeExample: "jmeno = 'Ada'\nvek = 12"
                        },
                        {
                            id: 'v2',
                            type: 'task',
                            taskType: 'multipleChoice',
                            title: 'Mise 2: Najdi promennou',
                            taskTitle: 'Ktery zapis vytvari promennou?',
                            taskDescription: 'Vyber jeden spravny priklad.',
                            options: [
                                'vek == 10',
                                'vek = 10',
                                '10 = vek'
                            ],
                            correctAnswer: 'vek = 10',
                            successMessage: 'Spravne. Znak = prirazuje hodnotu do promenne.',
                            errorMessage: 'Tady hledame prirazeni do promenne, ne porovnani.'
                        },
                        {
                            id: 'v3',
                            type: 'theory',
                            title: 'Mise 3: Text a cisla',
                            theoryTitle: 'String vs int',
                            theoryText: 'Text se pise do uvozovek. Cele cislo uvozovky nema. Python proto pozna, jestli jde o text nebo o cislo.',
                            codeExample: "mesto = 'Praha'\nskore = 15"
                        },
                        {
                            id: 'v4',
                            type: 'task',
                            taskType: 'multipleChoice',
                            title: 'Mise 4: Poznej datovy typ',
                            taskTitle: 'Jak y datovy typ je 42?',
                            taskDescription: 'Vyber spravnou odpoved.',
                            options: ['string', 'int', 'bool'],
                            correctAnswer: 'int',
                            successMessage: 'Ano. 42 je cele cislo, tedy int.',
                            errorMessage: '42 nema uvozovky a neni to pravda/nepravda.'
                        },
                        {
                            id: 'v5',
                            type: 'theory',
                            title: 'Mise 5: Pravda a nepravda',
                            theoryTitle: 'Boolean hodnoty',
                            theoryText: 'Python umi pracovat i s logickymi hodnotami True a False. Hod i se treba pro odpoved ano/ne nebo splneno/nesplneno.',
                            codeExample: 'hotovo = True\nchyba = False'
                        },
                        {
                            id: 'v6',
                            type: 'task',
                            taskType: 'text',
                            title: 'Mise 6: Vytvor boolean',
                            taskTitle: 'Dopis spravny zapis',
                            taskDescription: 'Napis hodnotu True presne tak, jak ji pise Python.',
                            placeholder: 'Sem napis odpoved',
                            correctAnswer: 'True',
                            successMessage: 'Spravne. True musi zacinat velkym pismenem.',
                            errorMessage: 'Zkus presny zapis se spravnou velikosti pismen.'
                        },
                        {
                            id: 'v7',
                            type: 'theory',
                            title: 'Mise 7: type()',
                            theoryTitle: 'Jak zjistit datovy typ',
                            theoryText: 'Funkce type() ti rekne, jaky typ ma konkretni hodnota nebo promenna.',
                            codeExample: "body = 99\nprint(type(body))"
                        },
                        {
                            id: 'v8',
                            type: 'task',
                            taskType: 'multipleChoice',
                            title: 'Mise 8: Co vrati type?',
                            taskTitle: 'Promenna mesto = "Brno" ma jaky typ?',
                            taskDescription: 'Vyber spravnou moznost.',
                            options: ['bool', 'string', 'int'],
                            correctAnswer: 'string',
                            successMessage: 'Ano. Text v uvozovkach je string.',
                            errorMessage: 'Zamer se na uvozovky. Ty znaci text.'
                        }
                    ]
                },
                {
                    id: 'variables-intermediate',
                    level: 'Intermediate',
                    title: 'Skladani a prevody',
                    description: 'Prace s vice promennymi a prevodem mezi typy.',
                    steps: [
                        {
                            id: 'v9',
                            type: 'theory',
                            title: 'Mise 9: Spojovani textu',
                            theoryTitle: 'Konkatenace',
                            theoryText: 'Text muzes spojovat znakem +. Obe strany ale musi byt textove hodnoty.',
                            codeExample: "jmeno = 'Ada'\npozdrav = 'Ahoj ' + jmeno"
                        },
                        {
                            id: 'v10',
                            type: 'task',
                            taskType: 'multipleChoice',
                            title: 'Mise 10: Spoj spravny zapis',
                            taskTitle: 'Ktery priklad spoji dva texty?',
                            taskDescription: 'Vyber spravny radek.',
                            options: [
                                "'Ahoj' + ' svete'",
                                "'Ahoj' + 5",
                                '3 + True'
                            ],
                            correctAnswer: "'Ahoj' + ' svete'",
                            successMessage: 'Spravne. Obe casti jsou text, proto to funguje.',
                            errorMessage: 'Na spojovani textu potrebujes text na obou stranach.'
                        },
                        {
                            id: 'v11',
                            type: 'theory',
                            title: 'Mise 11: Prevod typu',
                            theoryTitle: 'int(), str(), float()',
                            theoryText: 'Nekdy potrebujes z textu udelat cislo nebo z cisla text. K tomu slouzi funkce int(), str() a float().',
                            codeExample: "vek_text = '12'\nvek = int(vek_text)"
                        },
                        {
                            id: 'v12',
                            type: 'task',
                            taskType: 'text',
                            title: 'Mise 12: Preved na text',
                            taskTitle: 'Jak se jmenuje funkce pro prevod na text?',
                            taskDescription: 'Napis jen nazev funkce vcetne zavorek.',
                            placeholder: 'napr. funkce()',
                            correctAnswer: 'str()',
                            successMessage: 'Ano. str() prevadi hodnotu na text.',
                            errorMessage: 'Hledame funkci, ktera z hodnoty udela string.'
                        },
                        {
                            id: 'v13',
                            type: 'theory',
                            title: 'Mise 13: Decimalni cisla',
                            theoryTitle: 'float',
                            theoryText: 'Kdyz cislo obsahuje desetinnou cast, Python ho uklada jako float.',
                            codeExample: 'teplota = 21.5'
                        },
                        {
                            id: 'v14',
                            type: 'task',
                            taskType: 'multipleChoice',
                            title: 'Mise 14: Urci float',
                            taskTitle: 'Ktera hodnota je float?',
                            taskDescription: 'Vyber spravnou moznost.',
                            options: ['7', '7.0', 'False'],
                            correctAnswer: '7.0',
                            successMessage: 'Spravne. Desetinna tecka z toho dela float.',
                            errorMessage: 'Hledej cislo s desetinnou casti.'
                        },
                        {
                            id: 'v15',
                            type: 'theory',
                            title: 'Mise 15: Pojmenovani promennych',
                            theoryTitle: 'Nazvy, ktere davaji smysl',
                            theoryText: 'Nazev promenne ma popsat, co v ni je. Python ma rad kratke, ale srozumitelne nazvy bez mezer.',
                            codeExample: 'pocet_bodu = 10'
                        },
                        {
                            id: 'v16',
                            type: 'task',
                            taskType: 'multipleChoice',
                            title: 'Mise 16: Vyber lepsi nazev',
                            taskTitle: 'Ktery nazev promenne je nejprehlednejsi?',
                            taskDescription: 'Vyber nejlepsi variantu.',
                            options: ['x', 'moje cislo', 'pocet_bodu'],
                            correctAnswer: 'pocet_bodu',
                            successMessage: 'Ano. Nazev je citelny a nema mezery.',
                            errorMessage: 'Python nechce mezery a clovek oceni vyznam.'
                        }
                    ]
                },
                {
                    id: 'variables-advanced',
                    level: 'Advanced',
                    title: 'Male rozhodovaci mise',
                    description: 'Kratsi vyzvy, ktere overi porozumeni bez slozite syntaxe.',
                    steps: [
                        {
                            id: 'v17',
                            type: 'theory',
                            title: 'Mise 17: Kdy se typy pletou?',
                            theoryTitle: 'Pozor na michani typu',
                            theoryText: 'Text a cislo nejde vzdy automaticky smichat. Kdyz chces zobrazit cislo uvnitr textu, nejdriv ho preved na string.',
                            codeExample: "body = 5\nzprava = 'Mas ' + str(body) + ' bodu'"
                        },
                        {
                            id: 'v18',
                            type: 'task',
                            taskType: 'multipleChoice',
                            title: 'Mise 18: Oprav bug',
                            taskTitle: 'Ktery radek nevypise chybu?',
                            taskDescription: 'Vyber spravne opraveny kod.',
                            options: [
                                "'Skore: ' + 8",
                                "'Skore: ' + str(8)",
                                '8 + False'
                            ],
                            correctAnswer: "'Skore: ' + str(8)",
                            successMessage: 'Spravne. Cislo 8 se nejdriv prevedlo na text.',
                            errorMessage: 'Text jde bezpecne spojit jen s dalsim textem.'
                        },
                        {
                            id: 'v19',
                            type: 'task',
                            taskType: 'text',
                            title: 'Mise 19: Datovy typ posledni zkouzka',
                            taskTitle: 'Napis datovy typ hodnoty False',
                            taskDescription: 'Pouzij bezne jmeno typu, ktere jsme se ucili v aplikaci.',
                            placeholder: 'napr. bool',
                            correctAnswer: 'bool',
                            successMessage: 'Ano. False patri do typu bool.',
                            errorMessage: 'False neni text ani cislo.'
                        },
                        {
                            id: 'v20',
                            type: 'task',
                            taskType: 'multipleChoice',
                            title: 'Mise 20: Zaver bloku',
                            taskTitle: 'Ktera veta je pravdiva?',
                            taskDescription: 'Vyber shrnuti, ktere sedi.',
                            options: [
                                'Text se nepise do uvozovek.',
                                'True a False jsou boolean hodnoty.',
                                'float je jine slovo pro string.'
                            ],
                            correctAnswer: 'True a False jsou boolean hodnoty.',
                            successMessage: 'Spravne. Dokoncil jsi prvni tema.',
                            errorMessage: 'Vyber vetu, ktera odpovida tomu, co jsme trenovali.'
                        }
                    ]
                }
            ]
        },
        {
            id: 'operators',
            emoji: '🧮',
            title: 'Operatory',
            description: 'Scitani, porovnavani a logicke operace. Tema pripravuji.',
            accent: '#2196F3',
            blocks: []
        },
        {
            id: 'conditions',
            emoji: '🚦',
            title: 'Podminky',
            description: 'if, elif a else. Tema pripravuji.',
            accent: '#FF9800',
            blocks: []
        },
        {
            id: 'loops',
            emoji: '🔁',
            title: 'Smycky',
            description: 'for a while. Tema pripravuji.',
            accent: '#8BC34A',
            blocks: []
        },
        {
            id: 'lists',
            emoji: '📚',
            title: 'Seznamy a tuples',
            description: 'Skupiny hodnot a indexy. Tema pripravuji.',
            accent: '#795548',
            blocks: []
        },
        {
            id: 'dictionaries',
            emoji: '🗂️',
            title: 'Slovniky a sety',
            description: 'Prace s dvojicemi klic-hodnota. Tema pripravuji.',
            accent: '#9C27B0',
            blocks: []
        },
        {
            id: 'functions',
            emoji: '⚙️',
            title: 'Funkce',
            description: 'Opakovane pouzitelne casti kodu. Tema pripravuji.',
            accent: '#607D8B',
            blocks: []
        },
        {
            id: 'debugging',
            emoji: '🩺',
            title: 'Debugging a chyby',
            description: 'Jak hledat chyby a rozumet vyjimkam. Tema pripravuji.',
            accent: '#E91E63',
            blocks: []
        }
    ]
};