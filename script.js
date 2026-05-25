const lines = [
    "Antigua & Barbuda",
"Saint John",
"Bahamas",
"Nassau",
"Barbados",
"Bridgetown",
"Belize",
"Belmopan",
"Canada",
"Ottawa",
"Costa Rica",
"San José",
"Cuba",
"La Havana",
"Dominica",
"Roseau",
"El Salvador",
"San Salvador",
"Estados Unidos",
"Washington D.C.",
"Granada",
"Saint George",
"Guatemala",
"Ciudad de Guatemala",
"Haiti",
"Porto Principe",
"Honduras",
"Tegucigalpa",
"Jamaica",
"Kingston",
"Mexico",
"Ciudad de Mexico",
"Nicaragua",
"Managua",
"Panama",
"Ciudad de Panama",
"Republica Dominicana",
"Santo Domingo",
"San Cristobal y Nieves",
"Basseterre",
"San Vincente y las Granadinas",
"Kingstown",
"Santa Lucia",
"Castries",
"Trinidad & Tobago",
"Puerto España",
]

let out = []

for (let i = 0; i < lines.length - 1; i += 2) {
    out.push({
        name: lines[i],
        capital: lines[i + 1]
    });
}

console.log(JSON.stringify(out));
