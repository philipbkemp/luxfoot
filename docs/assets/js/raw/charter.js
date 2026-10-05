let clubs = [];
let seasonCount = 0;
let leagueSizes = [];
const positionHeight = 5;

function drawChart(club,colour="red") {

    const chartTemplate = document.getElementById("pos_chart");
    const chart = chartTemplate.content.cloneNode(true);

    loadSeason("1909-10",["RACL","HLBN","SCLX","JESH","URUM","JECT","CROD","NESH","GDUD"]);
    loadSeason("1910-11",["SCLX","SDIF","HLBN","MANC"]);
    loadSeason("1911-12",["HLBN","SCLX","RACL","DEIC"]);
    loadSeason("1912-13");
    loadSeason("1913-14",["HLBN","SCLX","RACL","SDIF","JESH","CPET"]);
    loadSeason("1914-15",["HLBN","SCLX|JESH|SDUD|CPET|YBDK","RACL|FOLA|USDD|SDIF|CECH"],["PHLK|UESH","ROLG|JKYL"]);
    loadSeason("1915-16",["HLBN","SCLX","FOLA","RACL","JESH","SDUD"],["YBDK","SDIF","CPET"],["CSHL|JBET","JSTF|NSCH","ROLG|ERDU"]);
    loadSeason("1916-17",["HLBN","FOLA","RACL","SCLX","YBDK","JESH"],["CPET","SDIF","SDUD","CSHL","UESH"],["AVBG|URUM","JWMK|NSCH","WALF|STET","ROLG|BLVL"]);
    loadSeason("1917-18",["FOLA","HLBN","SCLX","YBDK","RACL","CPET"],["JESH","SDIF","SDUD","URUM","CSHL"],["AVBG|STET","CMLB|ECBT","JWMK|NSCH","ADUD"]);
    loadSeason("1918-19",["SCLX","FOLA","JESH","HLBN","RACL","YBDK"],["SDUD","SDIF","AVBG","URUM","CPET"],["CMLB|CROD","ETZE|NSCH","SWFT|ECBT","CLMC|STET","ADUD"]);
	loadSeason("1919-20",["FOLA","SDUD","SCLX","HLBN","JESH","RACL"],["RBDF","URUM","NSCH","CROD","CPET","AVBG"],["PROG|BLVL|JSTF","TRIM|STET|PRON","MANC|ADUD|JHTC","CSHL|UESH|ETZE","JVRL|ECBT|CLMC","WALF","CMLB"]);
	loadSeason("1920-21",["JESH","FOLA","HLBN","SDUD","RBDF","SCLX","RACL","URUM"],["TRIM","NSCH","CROD","PROG","CPET","JSTF","AVBG","BLVL"],["STET","UESH","PRON","CSHL","ADUD","MANC","ETZE","JHTC"],["RBPF|ECBT|FCOB","ASLX|USDD|OYMP","JWAS|IESH|BBOY","JVRL|ENFM|HAGN","MERL|JMON|YBSL","SWFT|JSNM"]);
	loadSeason("1921-22",["FOLA","HLBN","JESH","SCLX","SDUD","RBDF","TRIM","NSCH"],["RACL","STET","URUM","CROD","CPET","PROG","UESH","JSTF"],["RBPF","ECBT","PRON","ADUD","BLVL","CSHL","AVBG","MANC"],["JWAS|USDD|JHTC|YBDK","RPDN|FCOB|HAGN|MARM","ASLX|JKYL|BBOY|MINL","WALF|ASDF|PHLK|ETZE","JVRL|YBSL|OYMP|GOLD","MERL|IESH|UBEK|USND","SWFT|JMON","SGRV|ENFM"]);
	loadSeason("1922-23",["RBDF","SDUD","FOLA","JESH","HLBN","SCLX","RACL","STET"],["RBPF","ECBT","PROG","URUM","TRIM","CROD","NSCH","CPET"],["RPDN|USDD|PRON","JVRL|MANC|FCOB","YBDK|ADUD|UESH","CSHL|MARM|BLVL","JWAS|AVBG|JHTC"],["ASLX|ETZE|ASDF|JKYL","SGRV|GOLD|IESH|ROLG","RIEF|MINL|OYMP|HOPB","SWFT|BBOY|WALF"]);
	loadSeason("1923-24",["FOLA","SPOR","RBDF","JESH","SDUD","HLBN","RBPF","ECBT"],["PROG","USDD","STET","URUM","PRON","CROD","RPDN","TRIM"],["YBDK|MANC|UESH","ETZE|ADUD|BLVL","ASLX|NSCH|CPET","SGRV|JKYL|ASDF","CSHL|JVRL|FCOB"],["MINL|AVBG|ARIS","RIEF|JHTC|SWFT","GOLD|UNAS|AZST","JWAS|OYMP|RSSW","SPST|ESLX","DARE"]);
	loadSeason("1924-25",["SPOR","SDUD","JESH","FOLA","RBDF","HLBN","PROG","USDD"],["RBPF","UESH","ECBT","YBDK","CROD","PRON","URUM","STET"],["ARIS|ADUD|ASDF","AVBG|MANC|JKYL","ASLX|RIEF|CPET","ETZE|NSCH|RPDN","GOLD|SWFT|BLVL"],["OYMP|CSHL","JHTC|UNAS","SPST|SGRV","USND|JVRL","ESLX|AZST","RSSW"]);
	loadSeason("1925-26",["RBDF","SPOR","FOLA","JESH","ULUX","RBPF","SDUD","UESH"],["ARIS","PRON","ASDF","PROG","YBDK","USDD","CROD","ECBT"],["JKYL|CPET|AVBG","URUM|RPDN|ETZE","ADUD|OYMP|ASLX","NSCH|CSHL|GOLD","STET|UNAS|MANC"],["DARE|BLVL","AZST|SPST","USND|FCOB","WALF|SWFT","JHTC"])
	loadSeason("1926-27",["ULUX","RBDF","SPOR","JESH","FOLA","RBPF","ARIS","PRON"],["SDUD","PROG","ASDF","USDD","YBDK","CPET","AVBG","UESH"],["NSCH|MANC","CROD|UNAS","URUM|ECBT","ADUD|ETZE","CSHL|ASLX","JKYL|RPDN","BLVL|GOLD","OYMP|DARE"],["ESLX|SWFT","USND|STET","WALF|JHTC","MINL|SPST","JWIL"]);
	loadSeason("1927-28",["SPOR","SDUD","RBDF","RBPF","JESH","FOLA","PROG","ULUX"],["ASDF","PRON","ARIS","NSCH","CPET","USDD","MANC","YBDK"],["SWFT|ADUD","ETZE|URUM","AVBG|JKYL","ASLX|CROD","UNAS|CSHL","GOLD|STET","RPDN|UESH","OYMP|ESLX"],["USND|SPST","MINL|EGWM","MARM|JHTC","JWIL|WALF","EITZ"]);
	loadSeason("1928-29",["SPOR","FOLA","RBDF","JESH","PRON","RBPF","ASDF","SDUD"],["ULUX","USDD","ARIS","PROG","NSCH","ADUD","CPET","SWFT"],["SPST|URUM","AVBG|UESH","ETZE|UNAS","YBDK|CROD","EGWM|STET","GOLD|ASLX","USND|JKYL","MANC|RPDN"],["OYMP","WALF","JHTC","MARM","JWIL","RSML"]);
	loadSeason("1929-30",["FOLA","SPOR","RBDF","PRON","RBPF","ULUX","USDD","JESH"],["NSCH","SDUD","ASDF","ARIS","URUM","PROG","ADUD","SPST"],["EGWM|STET","YBDK|CPET","ETZE|SWFT","AVBG|UESH","GOLD|CROD","USND|UNAS","WALF|JKYL","OYMP|ASLX"],["RSML|BLVL","DARE|SCBT","RPDN|JHTC","JWAS|MARM","CSHL|UBSH","MANC|WGLW","MINL"]);
	loadSeason("1930-31",["RBDF","SPOR","PRON","FOLA","ULUX","NSCH","SDUD","RBPF"],["USDD","ARIS","PROG","JESH","ASDF","URUM","STET","EGWM"],["AVBG|ADUD","CPET|BLVL","SPST|CROD","GOLD|UNAS","USND|RSML","YBDK|SWFT","WALF|JKYL","ETZE|UESH"],["SCBT|JWAS|MANC","RPDN|CGRV|CSOB","MINL|ASLX|JHTC","WGLW|DARE|UBSH","MDLB|CSHL|OYMP","MARM|TRIM"]);
	loadSeason("1931-32",["RBDF","PRON","SPOR","ULUX","NSCH","FOLA","USDD","ARIS"],["SDUD","RBPF","PROG","JESH","ASDF","ADUD","URUM","AVBG"],["SCBT|BLVL","CPET|CROD","GOLD|SWFT","YBDK|JKYL","SPST|STET","USND|JWAS","EGWM|RSML","WALF|UNAS"],["CSOB|AREM|ETZE|CGRV","JHTC|TRIM|RPDN|DARE","UESH|MDLB|UBSH|UMRT","MANC|RBAS|MARM|VICR","CSHL|ECBT|WGLW","OYMP|ASLX|MINL"]);
	loadSeason("1932-33",["RBDF","SPOR","PRON","FOLA","NSCH","ULUX","SDUD","RBPF"],["USDD","JESH","ARIS","ASDF","ADUD","PROG","BLVL","SCBT"],["CROD","URUM","CPET","YBDK","SWFT","AVBG","GOLD","JKYL"],["RSML|JWAS","AREM|TRIM","STET|CGRV","CSOB|ETZE","UBSH|SPST","RPDN|USND","JHTC|DARE","UESH|EGWM"],["UMRT|CSHL","ASLX|JMAM","WWMP|UNAS","VICR|RBAS","WALF|MANC","MARM|MDLB","WGLW|OYMP","MINL|ESHW"]);
	loadSeason("1933-34",["SPOR","RBDF","USDD","ULUX","JESH","PRON","NSCH","FOLA"],["RBPF","ARIS","SDUD","ASDF","ADUD","CROD","PROG","URUM"],["CPET","AVBG","BLVL","JWAS","SWFT","RSML","YBDK","SCBT"],["TRIM|CSOB","CSHL|STET","ASLX|AREM","USND|MAMR","ETZE|JKYL","GOLD|CGRV","UBSH|RPDN","SPST|UMRT"],["DARE|RBAS|MANC","VICR|UNAS|EGWM","WWMP|BBML|RROD","MARM|MDLB|JHTC","MINL|UESH|ESHW","KOPS|LLMP|OYMP"]);
	loadSeason("1934-35",["SPOR","RBDF","JESH","USDD","RBPF","ULUX","ARIS","PRON"],["FOLA","ASDF","NSCH","SDUD","CPET","CROD","ADUD","AVBG"],["BLVL","URUM","TRIM","PROG","CSOB","JWAS","RSML","SWFT"],["EGWM|CSHL","ASLX|STET","MANC|AREM","DARE|RBAS","YBDK|SCBT","USND|MAMR","ETZE|CGRV","GOLD|JKYL"],["GSWW|WALF|MDLB|RROD|RPDN","AWDG|MARM|UESH|JHTC|UNAS","WWMP|JGIL|UMRT|MOND|BBML","TSVG|MINL|BOUS|SPST|KOPS","SURA|SCHR|VICR|UBSH|SBRT","AHOS|WRMC|BECH|OYMP|LLMP","JSCV|ESHW|JGOB","LAHD"]);
	loadSeason("1935-36",["SPOR","JESH","RBDF","USDD","FOLA","ULUX","RBPF","ARIS","ASDF","NSCH"],["PRON","SDUD","CROD","CPET","AVBG","URUM","BLVL","ADUD","TRIM","PROG"],["AREM","STET","MANC","CSOB","EGWM","ASLX","RBAS","JWAS","CSHL","RSML"],["UESH|YBDK","RPDN|USND","SCBT|SPST","BBML|GOLD","RROD|CGRV","MAMR|WALF","SWFT|DARE","UNAS|MARM","MDLB|AWDG","MOND|GSWW"],["JGIL|UBSH|ETZE","LLMP|JKYL|WRMC","VICR|DRZV|MINL","UMRT|SBRT|TSVG","OBCN|KOPS|ASTN","FRTA|OYMP|WWMP","BECH|JGOB|SCHR","ESHW|SURA","HOBS"]);
	loadSeason("1936-37",["JESH","PRON","USDD","SDUD","RBDF","SPOR","FOLA","ULUX","RBPF","ARIS"],["ASDF","NSCH","CROD","AREM","AVBG","URUM","STET","MANC","CPET","BLVL"],["ADUD","USND","RPDN","YBDK","ASLX","UESH","PROG","CSOB","EGWM","TRIM"],["SCBT|BBML","CSHL|ETZE","RROD|GOLD","MAMR|JWAS","UBSH|JGIL","SPST|DARE","SWFT|LLMP","JKYL|WALF","RBAS|CGRV","RSML|MINL"],["MARM|RUPL|ASCH","UNAS|FRTA|DRZV","AWDG|KOPS|OYMP","SBRT|UMRT|MDLB","SCHR|VICR|JGOB","ASTN|JUNG|HOBS","TSVG|OBCN|ESHW","UWLD|MOND"]);
	loadSeason("1937-38",["SPOR","JESH","SDUD","USDD","PRON","ULUX","FOLA","NSCH","ASDF","RBDF"],["AVBG","CROD","ADUD","ARIS","RBPF","RPDN","STET","USND","URUM","AREM"],["YBDK","BBML","CPET","SCBT","MANC","ETZE","UESH","ASLX","BLVL","CSHL"],["RROD|JWAS","CSOB|GOLD","ASCH|TRIM","UBSH|EGWM","SWFT|DARE","PROG|LLMP","UNAS|UMRT","SPST|RUPL","MAMR|JGIL","DRZV|MARM"],["CGRV|JKYL|WALF","VICR|KOPS|TSVG","MDLB|OYMP|RSML","RBAS|ESHW|AWDG","FRTA|SBRT|SAND","JUNG|JKGB|OVND","UWLD|HRTB|ASTN","HOBS|MINL"]);
	loadSeason("1938-39",["SDUD","USDD","SPOR","JESH","PRON","ULUX","CROD","NSCH","FOLA","AVBG"],["RBDF","ASDF","CPET","RPDN","STET","RBPF","YBDK","ADUD","ARIS","BBML"],["JWAS","RROD","SCBT","URUM","CSOB","AREM","ETZE","GOLD","MANC","USND"],["EGWM|BLVL","CGRV|ASCH","DARE|UBSH","UMRT|KOPS","ASLX|SWFT","VICR|JKYL","PROG|CSHL","UNAS|UESH","WALF|LLMP","TSVG|TRIM"],["RUPL|SPST|MAMR","OVND|HESH|SBRT","JGIL|MOND|RBAS","MARM|OYMP|ASTN","MINL|HOBS|MDLB","AWDG|JKGB|RSML","FRTA|ESHW|JUNG","UWLD|HRTB|HAMM","DRZV|SAND"]);
	loadSeason("1939-40",["SDUD","USDD","PRON","NSCH","SPOR","ULUX","RBDF","CROD","JESH","ASDF"],["CPET","FOLA","RROD","AVBG","RBPF","JWAS","RPDN","YBDK","STET","SCBT"],["ADUD","ARIS","URUM","AREM","EGWM","CSOB","ASCH","BBML","BLVL","CGRV"],["USND|JKYL","ETZE|UBSH","DARE|MANC","PROG|KOPS","ASLX|CSHL","RUPL|MAMR","UMRT|SWFT","OVND|HESH","VICR|SPST","GOLD|SBRT"],["JGIL|UESH|TRIM","MINL|RSML|RBAS","FRTA|OYMP|LLMP","JUNG|UNAS|JBIW","WALF|MOND|HAMM","MARM|HOBS|MDLB","ASTN|ESHW|SAND","AWDG|JKGB|RIEF"]);
	loadSeason("1940-41",['NULL'],['NULL'],['NULL'],['NULL'],['NULL']);
	loadSeason("1941-42",['NULL'],['NULL'],['NULL'],['NULL'],['NULL']);
	loadSeason("1942-43",['NULL'],['NULL'],['NULL'],['NULL'],['NULL']);
	loadSeason("1943-44",['NULL'],['NULL'],['NULL'],['NULL'],['NULL']);
	loadSeason("1944-45",['NULL'],['NULL'],['NULL'],['NULL'],['NULL']);
	loadSeason("1945-46",["SDUD","USDD","PRON","RBDF","SPOR","CROD","NSCH","ULUX","FOLA","CPET"],["JESH","RROD","URUM","RPDN","RBPF","ADUD","AVBG","ASDF","JWAS","ARIS"],["CSOB","STET","AREM","SCBT","YBDK","UBSH","EGWM","USND","JKYL","ETZE"],["ASCH|PROG","BLVL|ASLX","UESH|UMRT","SWFT|CGRV","RSML|BBML","TRIM|MINL","CSHL|MANC","KOPS|JGIL","MAMR|RUPL","RBAS|DARE"],["SBRT|MDLB|WALF|CLVX","UNAS|BWIT|JUNG|TSVG","SPST|HAMM|VICR|GOLD","OYMP|JBIW|MARM|OVND","JSKO|KWRM|FRTA|AWDG","HOBS|ESHW|ASTN","YBSW|MOND|SAND"]);
	loadSeason("1946-47",["SDUD","USDD","FOLA","ULUX","NSCH","RBDF","SPOR","PRON","JESH","RROD","CROD","CPET"],["RBPF","SCBT","STET","ADUD","URUM","CSOB","AREM","AVBG","JWAS","RPDN","ASDF","ARIS"],["CGRV|YBDK","JKYL|PROG","BLVL|BBML","ASCH|TRIG","EGWM|USND","SWFT|MANC","UBSH|RSML","UMRT|ETZE","UESH|MINL","CSHL|ASLX"],["CLVX|BWIT","MARM|MAMR","DARE|MDLB","RUPL|UNAS","JUNG|JBIW","WALF|KOPS","VICR|SPST","GOLD|RBAS","TSVG|SBRT","JGIL|HAMM"],["JWIL|AWDG|ATBS|OYMP|FRTA|KWRM","KNAP|JSCH|JUSE|JSKO|LRNZ|GRIV","OVND|SURA|YBSW|ASTN|ARBD|RLND","WWMP|MRTZ|PRTZ|HOBS|OBCN|SAND","KPWW|DAHL|LARD|KHLN|OYCW|BOUS","SBEL|SURM|SRED|ESHW|SYRA|MUNS","RLCN|BBEE|FOLS|MOND|HOST|FCNC","EWLZ|JGOS|MONF|LUNA|JFLX","HUPP|EVER|HAGN","FELL"]);
	loadSeason("1947-48",["SDUD","ULUX","RBDF","PRON","USDD","NSCH","FOLA","SPOR","STET","JESH","SCBT","RBPF"],["RROD","CPET","CSOB","URUM","JKYL","CROD","ADUD","CGRV","AVBG","YBDK","PROG","AREM"],["EGWM|RPDN","JWAS|RSML","UBSH|MARM","TRIG|ARIS","ASCH|USND","BWIT|SWFT","BLVL|BBML","ASDF|MANC","MAMR|CLVX","MDLB|DARE"],["UESH|ETZE","KOPS|AWDG","UNAS|WALF","JBIW|RUPL","UMRT|CSHL","KWRM|MINL","JSKO|KNAP","OYMP|FRTA","JUNG|ATBS","ASLX|JSCH"],["WWMP|GOLD|ASTN|ESHW|RBAS|JUSE","TSVG|MRTZ|VICR|SPST|SAND|LARD","GSWW|SURA|JGIL|HAMM|RLND|PRTZ","SBEL|DAHL|ARBD|JHTC|BOUS|SRED","RLCN|JGOS|OVND|KHLN|GRIV|YBSW","HUPP|FCBB|LRNZ|SNEM|MUNS|SMOB","AHOS|UFLN|OYCW|SBRT|FCNC|FOLS","HOSC|RHDS|OBCN|HAGN|HOST|BVAT","SURM|LUNA|JFLX|MONF","BBEE|HOBS|SYRA|EVER","MOND|FELL"]);
	loadSeason("1948-49",["SPOR","FOLA","SDUD","NSCH","PRON","RBDF","ULUX","USDD","STET","CSOB","RROD","CPET"],["JESH","URUM","CGRV","RSML","SCBT","JKYL","CROD","RBPF","ADUD","JWAS","EGWM","RPDN"],["AVBG|PROG","YBDK|BLVL","ARIS|AREM","USND|UBSH","TRIG|ASCH","MARM|UNAS","BBML|BWIT","ETZE|UESH","WALF|KOPS","AWDG|SWFT"],["ASDF|MINL|UMRT","MDLB|ASTN|KWRM","RBAS|JSCH|DARE","MAMR|TSVG|VICR","SPST|CLVX|MANC","CSHL|WWMP|JBIW","ASLX|GOLD|RUPL","OYMP|MRTZ|SAND","JSKO|ATBS|FRTA","ESHW|KNAP|JUNG"],["LUNA|ARBD|SMOB|RLCN|SURA|LRNZ","SNEM|OBCN|LARD|HUPP|DONC|MUNS","HAMM|BBEE|BSSW|SBEL|JGOS|SYRA","TLMD|OYCW|SRED|AHOS|RHDS|GRIV","KHLN|OVND|PRTZ|HOSC|HARL|HOST","JHTC|REIS|EVER|TWTC|JFLX","SBRT|JGIL|JUSE|DAHL|FCNC","MOND|BWMD|UFLN|GRAU","HAGN|SURM|MONF","HOBS|BAST|BVAT"]);
	loadSeason("1949-50",["SDUD","NSCH","SPOR","RBDF","ULUX","JESH","USDD","PRON","STET","FOLA","URUM","CGRV"],["RROD","CROD","YBDK","CPET","RSML","CSOB","AVBG","RBPF","PROG","BLVL","SCBT","JKYL"],["EGWM|ADUD","RPDN|JWAS","MARM|ASDF","USND|UBSH","DARE|AREM","ARIS|RBAS","ASTN|MAMR","BBML|MDLB","BWIT|ASCH","MINL|UNAS","TRIG|KWRM","JSCH|UMRT"],["ETZE|JBIW|UESH","WWMP|RUPL|LUNA","TSVG|SAND|SWFT","AWDG|WALF|CSHL","CLVX|KOPS|SNEM","MRTZ|LRNZ|SPST","GOLD|ARBD|MANC","RLCN|VICR|OYMP","BBEE|ASLX|SMOB","MUNS"],["SURA|OVND|HAMM|TLMD|LARD|FRTA","HARL|REIS|SYRA|JHTC|ATBS|OYCW","DONC|AHOS|SBRT|KHLN|BSSW|OBCN","UFLN|JGIL|USMM|JSKO|PRTZ|JUNG","HUPP|HOSC|FCNC|MOND|JUSE|BWMD","DAHL|BAST|BOUS|HOBS|SRED|GRAU","RHDS|SURM|JFLX|HAGN|EVER|HOST","JGOS|JHSD|JOSP","BVAT","MONF"]);
	loadSeason("1950-51",["JESH","NSCH","RBDF","SDUD","SPOR","STET","ULUX","PRON","RROD","CROD","USDD","YBDK"],["FOLA","AVBG","URUM","RSML","JWAS","RPDN","CGRV","ADUD","CSOB","CPET","EGWM","RBPF"],["ASDF|ARIS","BLVL|BBML","ASCH|PROG","SCBT|ETZE","JKYL|USND","MAMR|DARE","UESH|ASTN","AREM|BWIT","UBSH|MARM","RBAS|WWMP","LUNA|JBIW","MDLB|RUPL"],["TLMD|WALF|OVND","UNAS|ARBD|JSCH","HAMM|MINL|AWDG","CSHL|KWRM|CLVX","SWFT|KOPS|TSVG","SNEM|SAND|LARD","SPST|LRNZ|GOLD","OYMP|UMRT|MRTZ","MANC|ASLX|HARL","TRIG|FRTA|RLCN"],["KNAP|VICR|USMM|JHTC|ATBS","AHOS|JGIL|JFLX|HAGN|BVAT","HUPP|OYCW|SYRA|MOND|SRED","DAHL|REIS|FCNC|JSKO|JOSP","RHDS|BWMD|JUNG|KHLN|BSSW","JGOS|OBCN|HOST|SBRT|EVER","TWTC|BAST|BOUS|ESHW|PRTZ","BBEE|GRAU|JHSD|SMOB","UFLN|BDBB|HOBS|JUSE","HOSC|MUNS|MONF"])
	loadSeason("1951-52",["NSCH","SPOR","SDUD","PRON","FOLA","RBDF","JESH","ULUX","STET","RROD"],["RSML|ADUD","CGRV|URUM","YBDK|USDD","PROG|BLVL","JWAS|CROD","AVBG|ASCH","ARIS|CPET","RBPF|CSOB","RPDN|ASDF","BBML|SCBT"],["JKYL|ETZE","TLMD|DARE","RBAS|WALF","UESH|ASTN","UBSH|USND","MAMR|RUPL","AREM|MARM","LUNA|JBIW","BWIT|OVND","MDLB|WWMP"],["CSHL|MINL|AWDG","SWFT|SAND|JSCH","UNAS|HAMM|BVAT","SNEM|KOPS|GOLD","JHTC|KWRM|TSVG","SPST|VICR|JGIL","HAGN|UMRT|LARD","OYMP|ARBD|MRTZ","MOND|LRNZ|CLVX"],["HUPP|FRTA|SYRA|EGWM|SRED","RHDS|BWMD|JUNG|JSKO|ATBS","AHOS|OBCN|BDBB|MANC|BSSW","DAHL|OYCW|HOST|TRIG|JOSP","TWTC|REIS|USMM|ASLX|PRTZ","HARL|BAST|FCNC|SBRT|EVER","UFLN|BOUS|JHSD","MUNS|KHLN","HOBS"]);
	loadSeason("1952-53",["PRON","JESH","SDUD","RBDF","FOLA","ULUX","RSML","NSCH","SPOR","STET","ADUD","RROD"],["CGRV|USDD","RBPF|URUM","PROG|BLVL","WALF|CPET","YBDK|CSOB","AVBG|CROD","JWAS|ASCH","BBML|TLMD","ARIS|JKYL","ETZE|ASDF","RPDN|SCBT","DARE|UESH"],["KOPS|CSHL","MINL|HAMM","MARM|MAMR","ASTN|UNAS","AWDG|RBAS","OVND|SAND","USND|AREM","JBIW|SWFT","RUPL|LUNA","GOLD|BWIT","JSCH|MDLB","BVAT|UBSH"],["ARBD|SNEM","BWMD|EGWM","SRED|JHTC","VICR|JSKO","ATBS|MOND","WWMP|OYMP","TSVG|SPST","JUNG|UMRT","LARD|KWRM","JGIL|LRNZ","RHDS|SYRA","HAGN"],["OYCW|TRIG","PRTZ|SBRT","BSSW|MANC","OBCN|JHSD","REIS|ASLX","FRTA|USMM","BAST|BDBB","TWTC|MUNS","JOSP|KHLN","CLVX|BOUS","AHOS|HOST","UFLN|FCNC"])
	loadSeason("1953-54",["JESH","FOLA","PRON","CGRV","ULUX","SDUD","NSCH","STET","RBDF","RSML","USDD","SPOR"],["RROD|ADUD","PROG|BLVL","JWAS|CROD","RBPF|URUM","BBML|CSOB","AVBG|ASCH","ETZE|HAMM","ARIS|TLMD","WALF|CPET","YBDK|ASDF","KOPS|JKYL","MINL|CSHL"],["RPDN|SCBT","DARE|MAMR","ASTN|EGWM","USND|UNAS","OVND|RBAS","MARM|SAND","GOLD|AREM","ARBD|SWFT","AWDG|LUNA","BWMD|SNEM","RUPL|UESH","JBIW|BWIT"],["JSCH|JHTC","MANC|UMRT","PRTZ|KWRM","SRED|JSKO","BVAT|SBRT","VICR|UBSH","TSVG|LRNZ","JUNG|SPST","BSSW|MOND","OYCW|TRIG","LARD|OYMP","MDLB"],["CLVX|JHSD","JUSE|HOST","FRTA|ASLX","OBCN|HOBS","JOSP|BDBB","BAST|KHLN","UFLN|SYRA","AHOS|USMM","JGIL|MUNS","REIS|HAGN"]);
	loadSeason("1954-55",["SDUD","FOLA","ULUX","NSCH","PRON","RSML","RBDF","ADUD","JESH","RROD","CGRV","STET"],["SPOR|CROD","PROG|URUM","ARIS|BLVL","JWAS|USDD","WALF|ASCH","ETZE|SCBT","RBPF|HAMM","RPDN|CPET","BBML|CSOB","AVBG|TLMD","YBDK|ASDF","DARE|MAMR"],["KOPS|AREM","MINL|RBAS","AWDG|UMRT","ARBD|JKYL","USND|SNEM","MANC|EGWM","OVND|UNAS","BWMD|SAND","JSCH|SWFT","MARM|JHTC","ASTN|CSHL","GOLD|LUNA"],["CLVX|UBSH","TSVG|KWRM","BVAT|SBRT","VICR|BWIT","BSSW|LRNZ","JBIW|TRIG","FRTA|UESH","SRED|JSKO","JUSE|MOND","JUNG|SPST","RUPL|HOST","PRTZ|JHSD"],["JOSP|MDLB","BAST|OYMP","OBCN|KHLN","JGIL|MLSV","OYCW|BDBB","REIS|HAGN","LARD|SYRA","UFLN|ASLX","ATBS|MUNS","TWTC|HOBS","AHOS|ISKA","USMM"]);
	loadSeason("1955-56",["SPOR","SDUD","PRON","ADUD","JESH","FOLA","NSCH","RBDF","ULUX","RSML","RROD","CROD"],["CGRV|STET","ARIS|USDD","JWAS|BLVL","PROG|AREM","WALF|URUM","RPDN|HAMM","AVBG|TLMD","BBML|SCBT","RBPF|ASCH","ETZE|CPET","MINL|CSOB","KOPS|RBAS"],["YBDK|UBSH","OVND|KWRM","TSVG|UNAS","USND|EGWM","DARE|JKYL","AWDG|UMRT","CLVX|ASDF","MANC|SAND","BWMD|MAMR","MARM|SWFT","ARBD|JHTC","JSCH|SNEM"],["JUSE|CSHL","BVAT|SBRT","JBIW|UESH","VICR|MDLB","ASTN|LUNA","SRED|JSKO","JUNG|LRNZ","GOLD|TRIG","BSSW|OYMP","BAST|SPST","JOSP|BWIT","FRTA|MOND"],["RUPL|MLSV","PRTZ|SYRA","BDBB|HOBS","OYCW|HOST","RHDS|HAGN","OBCN|MUNS","UFLN|KHLN","LARD|ASLX","ATBS|USMM","REIS|YBWT","TWTC|ISKA","JGIL|ESHW","JHSD"])
	loadSeason("1956-57",["SDUD","JESH","RBDF","CGRV","SPOR","ULUX","ADUD","PRON","STET","FOLA","NSCH","RSML"],["CROD|USDD","ARIS|BLVL","RPDN|URUM","YBDK|RROD","WALF|ASCH","JWAS|HAMM","ETZE|AREM","PROG|CPET","AVBG|TLMD","RBPF|UBSH","BBML|SCBT","OVND|KWRM"],["DARE|CSOB","CLVX|JKYL","USND|UNAS","TSVG|SWFT","AWDG|CSHL","JUSE|EGWM","KOPS|ASDF","BVAT|MAMR","MANC|RBAS","MINL|UMRT","MARM|SAND","BWMD|SBRT"],["ASTN|SPST","SRED|LUNA","VICR|LRNZ","RUPL|TRIG","HOBS|UESH","GOLD|SNEM","JBIW|JHTC","ARBD|MDLB","PRTZ|MLSV","JSCH|OYMP","JUNG|JSKO","BSSW|SYRA"],["UFLN|OYCW|MOND","LARD|OBCN|BWIT","RHDS|BDBB|HOST","BGHP|HAGN|USMM","JGIL|ISKA|MUNS","AHOS|KHLN|ASLX","TWTC|ATBS|YBWT","BAST|REIS|ESHW","FRTA|JHSD"]);

	let t1d = "M45,69";
	let t2d = "M95,69";
	let t3d = "M105,69";
	let t4d = "M155,69";
	let t5d = "M275,69";
	let t6d = "M595,69";

    leagueSizes.forEach(s=>{

		const one = s.length >= 1 ? s[0] : null;
		const two = s.length >= 2 ? one + s[1] : null;
		const three = s.length >= 3 ? two + s[2] : null;
		const four = s.length >= 4 ? (three + s[3]) : null;
		const five = s.length >= 5 ? (four + s[4]) : null;
		const six = s.length >= 6 ? (five + s[5]) : null;

		let onePos = one*positionHeight
		t1d += "v" + onePos + "h10v-" + onePos + "h-10h10";

		if ( two !== null ) {
			let twoPos = two*positionHeight;
			t2d += "v" + twoPos + "h10v-" + twoPos + "h-10h10";
		}

		if ( three !== null ) {
			let threePos = three*positionHeight;
			t3d += "v" + threePos + "h10v-" + threePos + "h-10h10";
		}

		if ( four !== null ) {
			let fourPos = four*positionHeight;
			t4d += "v" + fourPos + "h10v-" + fourPos + "h-10h10";
		}

		if ( five !== null ) {
			let fivePos = five*positionHeight;
			t5d += "v" + fivePos + "h10v-" + fivePos + "h-10h10";
		}

		if ( six !== null ) {
			let sixPos = six*positionHeight;
			t6d += "v" + sixPos + "h10v-" + sixPos + "h-10h10";
		}

    });

    document.getElementById("dataContainer").append(chart);

	document.getElementById("t1").setAttribute("d",t1d);
	document.getElementById("t2").setAttribute("d",t2d);
	document.getElementById("t3").setAttribute("d",t3d);
	document.getElementById("t4").setAttribute("d",t4d);
	document.getElementById("t5").setAttribute("d",t5d);
	document.getElementById("t6").setAttribute("d",t6d);

    drawFocus(club,colour);
}

function drawFocus(club,colour="red") {
    const focus = club.toUpperCase();
    const team = clubs[focus];
	const teamName = window.allTeams[focus].name;
	if ( ! team ) {
		console.warn(`${teamName} not found in chart`);
		if ( document.getElementById("POS").getAttribute("d") === "" ) {
			document.getElementById("POS").setAttribute("d","M0 0");
			document.getElementById("title").innerHTML = teamName + " league history 1909-2025";
		}
		return;
	}
	let start = 50;
	const p0 = 73 - positionHeight;
	let line = "";
	let started = false;
	let current = p0;
	let gap = 10;
	let consecutive = 0;
	team.forEach(position=>{
		if ( position === null ) {
			if ( started ) {
				if ( consecutive === 1 ) {
					line += "l2,0";
					gap += 8;
				} else {
					gap += 10;
				}
			} else {
				start += 10;
			}
			consecutive = 0;
		} else {
			let place = p0 + (position*positionHeight);
			let diff = place - current;
			if ( gap === 10 ) {
				if ( started ) {
					line += "l10,"+diff;
				} else {
					line += "M"+start+","+place;
					started = true;
				}
			} else {
				line += "m"+gap;
				line += ","+diff;
				gap = 10;
			}
			current = place;
			consecutive++;
		}
	});
	if ( consecutive === 1 ) {
		line += "l2,0";
	}

	if ( document.getElementById("POS").getAttribute("d") === "" ) {
		document.getElementById("POS").setAttribute("d",line);
		document.getElementById("title").innerHTML = teamName + " league history 1909-2025";
		if ( colour !== "red" ) {
			lines = document.querySelectorAll("[stroke='red']");
			lines.forEach(l=>{
				l.setAttribute("stroke",colour);
			});
		}
	} else {
		const SVG_NS = "http://www.w3.org/2000/svg";
		const g = document.createElementNS(SVG_NS, "g");
		g.setAttribute("fill","none");
		g.setAttribute("stroke-linejoin","round");
		const newLine = document.createElementNS(SVG_NS, "path");
		newLine.setAttribute("id",`POS_${club}`);
		newLine.setAttribute("d",line);
		g.appendChild(newLine);
		const linecap = document.createElementNS(SVG_NS, "use");
		linecap.setAttribute("href",`#POS_${club}`);
		linecap.setAttribute("stroke-width",1);
		linecap.setAttribute("stroke",`${colour}cc`);
		linecap.setAttribute("stroke-linecap","round");
		g.appendChild(linecap);
		document.querySelector("svg").appendChild(g);
	}
}

function loadSeason(season,level1=[],level2=[],level3=[],level4=[],level5=[],level6=[]) {
    let thisLeagueSize = [
        level1.length,
        level2.length,
        level3.length,
        level4.length,
        level5.length,
        level6.length
    ];
    thisLeagueSize = thisLeagueSize.filter(key => key !== 0);
    leagueSizes.push(thisLeagueSize);
    let p = 1;
    [...level1,...level2,...level3,...level4,...level5,...level6].forEach(cc=>{
        cc.split("|").forEach(c=>{
            if ( ! clubs[c] ) {
                clubs[c] = [];
                for ( let i=1 ; i<=seasonCount ; i++ ) {
                    clubs[c].push(null);
                }
            }
            clubs[c].push(p);
        });
        p++;
    });
    seasonCount++;
    Object.keys(clubs).forEach(c=>{
        if ( clubs[c].length !== seasonCount ) {
            clubs[c].push( null );
        }
    });
}

function addLegendComplex(clubs) {
	let newClubs = [];
	Object.keys(clubs).forEach(c=>{
		newClubs.push(`${c}:${clubs[c]}`);
	});
	addLegend(newClubs);
}

function addLegend(clubs) {

    const SVG_NS = "http://www.w3.org/2000/svg";

    const legend = document.createElementNS(SVG_NS, "g");
    legend.setAttribute("id", "legend");

    const x = 1220;
    const y = 70;
    const boxSize = 18;
    const rowHeight = 30;
    const padding = 10;
    const textOffset = 28;

    // Calculate a reasonable width based on the longest label
    const maxLabelLength = Math.max(
        ...clubs.map(item => window.allTeams[ item.split(":")[0] ].name.length)
    );

    const width = (maxLabelLength * 8) + textOffset + (padding * 2);
    const height = (clubs.length * rowHeight) + padding;

    // Background
    const background = document.createElementNS(SVG_NS, "rect");
    background.setAttribute("x", x);
    background.setAttribute("y", y);
    background.setAttribute("width", width);
    background.setAttribute("height", height);
    background.setAttribute("fill", "#ffffff");
    background.setAttribute("stroke", "#b3b3b3");
    background.setAttribute("rx", 4);

    legend.appendChild(background);

    // Items
    clubs.forEach((item, i) => {
        const itemY = y + padding + i * rowHeight;

        const colourBox = document.createElementNS(SVG_NS, "rect");
        colourBox.setAttribute("x", x + padding);
        colourBox.setAttribute("y", itemY);
        colourBox.setAttribute("width", boxSize);
        colourBox.setAttribute("height", boxSize);
        colourBox.setAttribute("fill", item.split(":")[1]);
        colourBox.setAttribute("stroke", item.split(":")[1]);
        colourBox.setAttribute("stroke-width", "1");

        legend.appendChild(colourBox);

        const label = document.createElementNS(SVG_NS, "text");
        label.setAttribute("x", x + padding + textOffset);
        label.setAttribute("y", itemY + boxSize - 3);
        label.setAttribute("font-family", "sans-serif");
        label.setAttribute("font-size", "14");
        label.setAttribute("fill", "#333");
        label.textContent = window.allTeams[ item.split(":")[0] ].name;

        legend.appendChild(label);
    });

    document.querySelector("svg").appendChild(legend);
}