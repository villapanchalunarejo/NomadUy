// Reported sites and maximum user charges, UYU. A Tu Servicio (MSP / DATA Uruguay), checked 2026-12-15.
// Missing observations stay null. A site in a department does not guarantee all services there.
export type Network = {
  name: string
  departments: string[]
  drug: number | null
  gp: number | null
  spec: number | null
}
export const network: Network[] = [
  { name: 'AMDM', departments: ['Maldonado'], drug: 365, gp: 190, spec: 509 },
  { name: 'AMEDRIN', departments: ['Río Negro'], drug: 343, gp: 183, spec: 495 },
  { name: 'AMSJ', departments: ['San José', 'Treinta y Tres'], drug: 194, gp: 196, spec: 300 },
  {
    name: 'Asociación Española',
    departments: ['Montevideo', 'Canelones', 'Maldonado'],
    drug: 453,
    gp: 190,
    spec: 479,
  },
  { name: 'CAAMEPA', departments: ['Canelones'], drug: 305, gp: 190, spec: 537 },
  { name: 'CAMCEL', departments: ['Cerro Largo'], drug: 327, gp: 189, spec: 596 },
  { name: 'CAMDEL', departments: ['Lavalleja'], drug: 327, gp: 189, spec: 291 },
  { name: 'CAMEC', departments: ['Colonia'], drug: 341, gp: 188, spec: 435 },
  { name: 'CAMEDUR', departments: ['Durazno'], drug: 307, gp: 166, spec: 300 },
  { name: 'CAMOC', departments: ['Colonia'], drug: 352, gp: 192, spec: 358 },
  { name: 'CAMS', departments: ['Soriano'], drug: 269, gp: 138, spec: 260 },
  { name: 'CAMY', departments: ['Río Negro'], drug: 274, gp: 192, spec: 308 },
  { name: 'CASMER', departments: ['Rivera'], drug: 373, gp: null, spec: null },
  {
    name: 'CASMU',
    departments: ['Canelones', 'Montevideo', 'Maldonado', 'San José'],
    drug: 465,
    gp: 192,
    spec: 501,
  },
  { name: 'COMECA', departments: ['Canelones'], drug: 338, gp: 191, spec: 318 },
  { name: 'COMEF', departments: ['Florida'], drug: 300, gp: 181, spec: 228 },
  { name: 'COMEFLO', departments: ['Flores'], drug: 300, gp: 188, spec: 237 },
  { name: 'COMEPA', departments: ['Paysandú'], drug: 352, gp: 183, spec: 337 },
  { name: 'COMERI', departments: ['Rivera', 'Artigas'], drug: 297, gp: null, spec: null },
  { name: 'COMERO', departments: ['Rocha'], drug: 327, gp: 189, spec: 333 },
  { name: 'COMTA', departments: ['Tacuarembó'], drug: 315, gp: 187, spec: 351 },
  { name: 'COSEM', departments: ['Montevideo', 'Canelones'], drug: 448, gp: 191, spec: 579 },
  { name: 'CRAMI', departments: ['Canelones'], drug: 347, gp: 186, spec: 420 },
  { name: 'CUDAM', departments: ['Montevideo', 'Canelones'], drug: 308, gp: null, spec: null },
  { name: 'Centro Médico', departments: ['Salto'], drug: 308, gp: 193, spec: 189 },
  {
    name: 'Círculo Católico',
    departments: ['Montevideo', 'Canelones', 'Soriano', 'Maldonado', 'San José', 'Colonia', 'Florida'],
    drug: 262,
    gp: null,
    spec: null,
  },
  { name: 'GREMCA', departments: ['Montevideo', 'San José', 'Canelones'], drug: 147, gp: 177, spec: 486 },
  { name: 'GREMEDA', departments: ['Artigas'], drug: 356, gp: 181, spec: 228 },
  {
    name: 'Hospital Evangélico',
    departments: ['Colonia', 'Montevideo', 'San José', 'Soriano', 'Río Negro', 'Canelones'],
    drug: 393,
    gp: 191,
    spec: 432,
  },
  { name: 'IAC', departments: ['Treinta y Tres'], drug: 380, gp: 192, spec: 421 },
  {
    name: 'Médica Uruguaya',
    departments: [
      'Canelones',
      'Rocha',
      'Florida',
      'Montevideo',
      'Treinta y Tres',
      'Tacuarembó',
      'San José',
      'Durazno',
      'Cerro Largo',
      'Lavalleja',
      'Colonia',
      'Maldonado',
      'Río Negro',
    ],
    drug: 434,
    gp: null,
    spec: null,
  },
  { name: 'SMI', departments: ['Montevideo', 'Canelones'], drug: 433, gp: 206, spec: 437 },
  { name: 'Sanatorio SEMM-MAUTONE', departments: ['Maldonado'], drug: 353, gp: 195, spec: 397 },
  { name: 'UNIVERSAL', departments: ['Montevideo'], drug: 205, gp: null, spec: null },
]
export const regions = Array.from(new Set(network.flatMap((x) => x.departments))).sort((a, b) =>
  a.localeCompare(b, 'es'),
)
