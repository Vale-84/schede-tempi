import { useState, useEffect } from 'react';

const CATALOGO_BRUMAN = [
  { id: 'b1',  codice: 'PA30',    nome: 'FONDO PUR ELETTROST. BIANCO',     um: 'LT', prezzo: 2.75 },
  { id: 'b2',  codice: 'PA70',    nome: 'FONDO PUR BIANCO UNIVERSALE',     um: 'LT', prezzo: 2.75 },
  { id: 'b3',  codice: 'PL90/30', nome: 'FIN PU BIANCA 30GL',              um: 'LT', prezzo: 4.77 },
  { id: 'b4',  codice: 'TA1312',  nome: 'FDO ACR TRASP',                   um: 'LT', prezzo: 4.91 },
  { id: 'b5',  codice: 'TA98',    nome: 'FONDO PUR ELETTR R.E.',           um: 'LT', prezzo: 3.34 },
  { id: 'b6',  codice: 'TO9/10',  nome: 'FINITURA PU TRASP 10GL',          um: 'LT', prezzo: 3.57 },
  { id: 'b7',  codice: 'TO93',    nome: 'OPACO PUR ELETTR 30 GLOSS',       um: 'LT', prezzo: 3.89 },
  { id: 'b8',  codice: 'TO936',   nome: 'FINITURA PU TRASPARENTE OP3',     um: 'LT', prezzo: 4.53 },
  { id: 'b9',  codice: 'TO94',    nome: 'OPACO PUR ELETTR 20 GLOSS',       um: 'LT', prezzo: 3.89 },
  { id: 'b10', codice: 'TO95',    nome: 'OPACO PUR ELETTR 15 GLOSS',       um: 'LT', prezzo: 4.05 },
  { id: 'b11', codice: 'TO96',    nome: 'FINITURA PU TRASP 10GL',          um: 'LT', prezzo: 3.56 },
  { id: 'b12', codice: 'TO97',    nome: 'FINITURA PU TRASP 5GL',           um: 'LT', prezzo: 3.56 },
  { id: 'b13', codice: 'TS534',   nome: 'TECHNOFINISH OP ACR 25GL',        um: 'LT', prezzo: 5.53 },
  { id: 'b14', codice: 'TS536',   nome: 'TECHNOFINISH OP ACR 10GL',        um: 'LT', prezzo: 5.03 },
  { id: 'b15', codice: 'TS537',   nome: 'TECHNOFINISH OP ACR 5GL',         um: 'LT', prezzo: 5.53 },
  { id: 'b16', codice: 'TX86',    nome: 'INDURITORE PU',                   um: 'LT', prezzo: 5.40 },
  { id: 'b17', codice: 'TX8983',  nome: 'SECONDO COMPON PER PUR',          um: 'LT', prezzo: 3.76 },
  { id: 'b18', codice: 'TX90',    nome: 'CAT PUR NON ING.',                um: 'LT', prezzo: 9.18 },
  { id: 'b19', codice: 'TXS503',  nome: 'INDURITORE PU',                   um: 'LT', prezzo: 3.96 },
  { id: 'b20', codice: 'TZ03',    nome: 'DILUENTE ACETONICO',              um: 'LT', prezzo: 3.32 },
  { id: 'b21', codice: 'TZ10',    nome: 'DIL PU ELETTR LENTA EVAP',        um: 'LT', prezzo: 5.60 },
  { id: 'b22', codice: 'TZ14',    nome: 'DILUENTE RITARDANTE PER PUR',     um: 'LT', prezzo: 4.54 },
  { id: 'b23', codice: 'TZ2114',  nome: 'DILUENTE RITARDANTE PER PU',      um: 'LT', prezzo: 7.43 },
  { id: 'b24', codice: 'TZ9491',  nome: 'DIL ELETTR MEDIA EVAP',           um: 'LT', prezzo: 3.23 },
];

const CATALOGO_IVM = [
  { id: 'a1',  codice: 'FO16621',  nome: 'FONDO ACR. NERO',                         um: 'LT', prezzo: 8.81 },
  { id: 'a2',  codice: 'LA100124', nome: 'LACCA PU VERDE KRESKO 10/G',              um: 'KG', prezzo: 13.11 },
  { id: 'a3',  codice: 'LA10125',  nome: 'LACCA PU VERDE KRESKO 5/G',               um: 'KG', prezzo: 13.77 },
  { id: 'a4',  codice: 'LA104124', nome: 'LACCA PU LAVA AZZURRA 60-65/G',           um: 'KG', prezzo: 11.44 },
  { id: 'a5',  codice: 'LA125',    nome: 'LACCA PU MARRONE PANT. 17.1230 5/G',      um: 'KG', prezzo: 16.96 },
  { id: 'a6',  codice: 'LA24626',  nome: 'OP. BEIGE P7527C 20/G',                   um: 'KG', prezzo: 10.33 },
  { id: 'a7',  codice: 'LA25325',  nome: 'LACCATO BIANCO TESTIERA 20/G',            um: 'KG', prezzo: 6.67 },
  { id: 'a8',  codice: 'LA27625',  nome: 'LACCA BIANCO SPRAY 65/G',                 um: 'KG', prezzo: 11.56 },
  { id: 'a9',  codice: 'LA31223',  nome: 'LACCA AVANA AZZURRA 20/G',                um: 'KG', prezzo: 10.92 },
  { id: 'a10', codice: 'LA34426',  nome: 'LACCA BEIGE SATIN. 10/G',                 um: 'KG', prezzo: 11.85 },
  { id: 'a11', codice: 'LA36726',  nome: 'LACCA CHAMPAGNE AZZURRA 5/G',             um: 'KG', prezzo: 10.50 },
  { id: 'a12', codice: 'LA37623',  nome: 'LACCA GRIGIO AZZURRA 20/G',               um: 'KG', prezzo: 10.93 },
  { id: 'a13', codice: 'LA42825',  nome: 'OP. NERO A/SCRATCH N.160 5/GLOSS',        um: 'LT', prezzo: 10.94 },
  { id: 'a14', codice: 'LA45325',  nome: 'LACCA PU VERDE KRESKO 5/G',               um: 'KG', prezzo: 13.77 },
  { id: 'a15', codice: 'LA48324',  nome: 'LACCA MENTA PANT 14-6312 30/G',           um: 'KG', prezzo: 12.48 },
  { id: 'a16', codice: 'LA48924',  nome: 'LACCA CIPRIA PANT 13-1109 30/G',          um: 'KG', prezzo: 12.25 },
  { id: 'a17', codice: 'LA50124',  nome: 'LACCA PERLA FOPPA PANT 14-4202 30/G',    um: 'KG', prezzo: 12.25 },
  { id: 'a18', codice: 'LA53424',  nome: 'LACCA TERRAC. PANT 18-1239 30/G',         um: 'KG', prezzo: 12.59 },
  { id: 'a19', codice: 'LA55524',  nome: 'LACCA SALVIA ITALBABY 30/G',              um: 'KG', prezzo: 14.43 },
  { id: 'a20', codice: 'LA65516',  nome: 'LACCA GR. PERLA PICCI 15/G',              um: 'KG', prezzo: 9.28 },
  { id: 'a21', codice: 'LA71224',  nome: 'L. BIANCO LA ROMANA GRIGLIA/SPONDA 30/G', um: 'KG', prezzo: 7.99 },
  { id: 'a22', codice: 'LA74416',  nome: 'LACCA TORT. FOPPA 30/G',                  um: 'KG', prezzo: 8.68 },
  { id: 'a23', codice: 'LA78525',  nome: 'FIN. OTTONE BORDI 10/G',                  um: 'LT', prezzo: 35.65 },
  { id: 'a24', codice: 'LA78716',  nome: 'LACCA GRIGIO LUCILLA 30/G',               um: 'KG', prezzo: 8.97 },
  { id: 'a25', codice: 'LA81525',  nome: 'LACCA MARR. TART. U748 ST 9 5/G',        um: 'KG', prezzo: 17.22 },
  { id: 'a26', codice: 'LA87824',  nome: 'LACCA AVORIO AZZURRA 20/G',               um: 'KG', prezzo: 10.64 },
  { id: 'a27', codice: 'LA91325',  nome: 'LACCA BIANCO SPRAY 50/G',                 um: 'KG', prezzo: 12.39 },
  { id: 'a28', codice: 'LA9525',   nome: "OPACO PU CAFFE' VETRO 5/G",               um: 'KG', prezzo: 14.66 },
  { id: 'a29', codice: 'LA95523',  nome: 'LACCA LAVA AZZURRA 15/G',                 um: 'KG', prezzo: 10.81 },
  { id: 'a30', codice: 'TA101825', nome: 'NOCE AZZURRA CULLA FG/IMM',               um: 'LT', prezzo: 4.59 },
  { id: 'a31', codice: 'TA53724',  nome: 'NOCE COMPOTEK FG-MST/IMM',               um: 'LT', prezzo: 6.32 },
  { id: 'a32', codice: 'TS103725', nome: 'NATURALE UNIF. FG/GIOSTRA',               um: 'LT', prezzo: 5.92 },
  { id: 'a33', codice: 'TS105923', nome: 'GRIGIO ARTCOLOR FG/GIOSTRA',              um: 'LT', prezzo: 10.36 },
  { id: 'a34', codice: 'TS129505', nome: 'CILIEGIO T.303 FG/GIOSTRA',               um: 'LT', prezzo: 4.47 },
  { id: 'a35', codice: 'TS13024',  nome: 'NOCE CANAL. ARESLINE FG/GIOSTRA',        um: 'LT', prezzo: 5.61 },
  { id: 'a36', codice: 'TS23025',  nome: 'SBIANCATO NAT. FG/GIOSTRA',              um: 'LT', prezzo: 6.73 },
  { id: 'a37', codice: 'TS26925',  nome: 'CHAMOMILLE TIGLIO/GIOSTRA',              um: 'LT', prezzo: 5.87 },
  { id: 'a38', codice: 'TS28025',  nome: 'ADMIN NOCE FG/GIOSTRA',                  um: 'LT', prezzo: 6.27 },
  { id: 'a39', codice: 'TS28225',  nome: 'ROVERE SPOOTS FG/GIOSTRA',               um: 'LT', prezzo: 6.66 },
  { id: 'a40', codice: 'TS28426',  nome: 'ROVERE SBIANC. FAGG/GIOSTRA',            um: 'LT', prezzo: 14.91 },
  { id: 'a41', codice: 'TS30525',  nome: 'CHAMOMILLE ACERO/GIOSTRA',               um: 'LT', prezzo: 6.30 },
  { id: 'a42', codice: 'TS34825',  nome: 'NOCE TEATRO BRACC/FR FG/GIOSTRA',        um: 'LT', prezzo: 6.53 },
  { id: 'a43', codice: 'TS34925',  nome: 'NOCE TEATRO FIANCHI/FR FG/GIOSTRA',      um: 'LT', prezzo: 6.27 },
  { id: 'a44', codice: 'TS44725',  nome: 'ROVERE UNIFORM. ROV/GIOSTRA',            um: 'LT', prezzo: 5.69 },
  { id: 'a45', codice: 'TS51325',  nome: 'NORDIC OAK MOROSO ROV-PREC/GIOSTRA',    um: 'LT', prezzo: 6.20 },
  { id: 'a46', codice: 'TS51925',  nome: 'NOCE AZZURRA FG/GIOSTRA',                um: 'LT', prezzo: 6.44 },
  { id: 'a47', codice: 'TS52825',  nome: 'OAK CLEAR OIL 4 FG/GIOSTRA',            um: 'LT', prezzo: 5.26 },
  { id: 'a48', codice: 'TS56825',  nome: 'MIELE RECUPERO /GIOSTRA',                um: 'LT', prezzo: 5.69 },
  { id: 'a49', codice: 'TS64625',  nome: 'ROVERE FG+MST/GIOSTRA',                  um: 'LT', prezzo: 6.54 },
  { id: 'a50', codice: 'TS66225',  nome: 'NOCE ARESLINE FG/GIOSTRA',               um: 'LT', prezzo: 6.53 },
  { id: 'a51', codice: 'TS72125',  nome: "NOCE P21 CAT. 057 FG/GIOSTRA",           um: 'LT', prezzo: 6.73 },
  { id: 'a52', codice: 'TS72225',  nome: 'CILIEGIO DIVANI FG/GIOSTRA',             um: 'LT', prezzo: 6.50 },
  { id: 'a53', codice: 'TS73625',  nome: 'NOCE TRUE FG/GIOSTRA',                   um: 'LT', prezzo: 6.04 },
  { id: 'a54', codice: 'TS75224',  nome: 'SBIANCATO ITALBABY FG/GIOSTRA',          um: 'LT', prezzo: 9.22 },
  { id: 'a55', codice: 'TS76125',  nome: "NOCE CANTU' CAT.012/N FG/GIOSTRA",       um: 'LT', prezzo: 6.87 },
  { id: 'a56', codice: 'TS8024',   nome: 'MIELE SEDIA LORIA FG-MST/GIOSTRA',      um: 'LT', prezzo: 4.54 },
  { id: 'a57', codice: 'TS80625',  nome: 'ACERO FIANCHI FRASS/GIOSTRA',            um: 'LT', prezzo: 6.84 },
  { id: 'a58', codice: 'TS95206',  nome: "WENGHE' FOPPA FG/GIOSTRA",               um: 'LT', prezzo: 6.05 },
  { id: 'a59', codice: 'TS99324',  nome: 'NOCE BENTLEY FG/GIOSTRA',                um: 'LT', prezzo: 6.04 },
];

const CATALOGO_SOLVEPI = [
  { id: 'e1', codice: 'DIL40',  nome: 'DILUENTE 40',  um: 'LT', prezzo: 3.40 },
  { id: 'e2', codice: 'DIL100', nome: 'DILUENTE 100', um: 'LT', prezzo: 2.49 },
  { id: 'e3', codice: 'ACE',    nome: 'ACETONE',       um: 'LT', prezzo: 1.54 },
];

const TUTTI_PRODOTTI = [
  ...CATALOGO_BRUMAN.map(p => ({ ...p, fornitore: 'BRUMAN' })),
  ...CATALOGO_IVM.map(p => ({ ...p, fornitore: 'IVM' })),
  ...CATALOGO_SOLVEPI.map(p => ({ ...p, fornitore: 'SOLVEPI' })),
];

const calcDurata = (inizio, fine) => {
  if (!inizio || !fine) return '';
  const [h1, m1] = inizio.split(':').map(Number);
  const [h2, m2] = fine.split(':').map(Number);
  let mins = (h2 * 60 + m2) - (h1 * 60 + m1);
  if (mins < 0) mins += 24 * 60;
  return `${Math.floor(mins / 60)}h ${mins % 60}m`;
};

const calcOre = (inizio, fine) => {
  if (!inizio || !fine) return 0;
  const [h1, m1] = inizio.split(':').map(Number);
  const [h2, m2] = fine.split(':').map(Number);
  let mins = (h2 * 60 + m2) - (h1 * 60 + m1);
  if (mins < 0) mins += 24 * 60;
  return mins / 60;
};

const fmt = (n) => Number(n).toFixed(2).replace('.', ',') + ' €';

const rigaVuota = () => ({
  id: Date.now() + Math.random(),
  data: '', articolo: '', pz: '', persone: '', inizio: '', fine: '', vernice: '', kg: ''
});

const inp = {
  background: '#111', border: '1px solid #333', color: '#fff',
  padding: '5px 8px', borderRadius: 5, fontSize: 13, outline: 'none'
};
const lbl = { display: 'block', color: '#888', fontSize: 12, marginBottom: 3, marginTop: 8 };
const riga2 = { display: 'flex', justifyContent: 'space-between', padding: '3px 0', fontSize: 13, color: '#ccc' };

function SelectProdotto({ value, onChange, label }) {
  return (
    <>
      <label style={lbl}>{label}</label>
      <select value={value} onChange={e => onChange(e.target.value)} style={{ ...inp, width: '100%', marginBottom: 6 }}>
        <option value="">— Scegli —</option>
        {['BRUMAN', 'IVM', 'SOLVEPI'].map(f => (
          <optgroup key={f} label={f}>
            {TUTTI_PRODOTTI.filter(p => p.fornitore === f).map(p => (
              <option key={p.id} value={p.id}>{p.codice} — {p.nome} ({p.prezzo.toFixed(2)}€/{p.um})</option>
            ))}
          </optgroup>
        ))}
      </select>
    </>
  );
}

function RigaScheda({ riga, onChange, onDelete }) {
  const durata = calcDurata(riga.inizio, riga.fine);
  return (
    <tr className="riga-dati-stampa" style={{ borderBottom: '1px solid #333' }}>
      <td><input type="date" value={riga.data} onChange={e => onChange({ ...riga, data: e.target.value })} style={inp} /></td>
      <td><input placeholder="Articolo" value={riga.articolo} onChange={e => onChange({ ...riga, articolo: e.target.value })} style={inp} /></td>
      <td><input type="number" placeholder="Pz" value={riga.pz} onChange={e => onChange({ ...riga, pz: e.target.value })} style={{ ...inp, width: 55 }} /></td>
      <td><input type="number" placeholder="N°" value={riga.persone} onChange={e => onChange({ ...riga, persone: e.target.value })} style={{ ...inp, width: 55 }} /></td>
      <td><input type="time" value={riga.inizio} onChange={e => onChange({ ...riga, inizio: e.target.value })} style={inp} /></td>
      <td><input type="time" value={riga.fine} onChange={e => onChange({ ...riga, fine: e.target.value })} style={inp} /></td>
      <td style={{ color: '#aaa', fontSize: 13, minWidth: 60 }}>{durata}</td>
      <td>
        <select value={riga.vernice} onChange={e => onChange({ ...riga, vernice: e.target.value })} style={{ ...inp, width: 220 }}>
          <option value="">— Scegli vernice —</option>
          {['BRUMAN', 'IVM', 'SOLVEPI'].map(forn => (
            <optgroup key={forn} label={forn}>
              {TUTTI_PRODOTTI.filter(p => p.fornitore === forn).map(p => (
                <option key={p.id} value={p.id}>{p.codice} — {p.nome}</option>
              ))}
            </optgroup>
          ))}
        </select>
        <span className="solo-stampa" style={{ display: 'none' }}>
          {riga.vernice ? TUTTI_PRODOTTI.find(p => p.id === riga.vernice)?.codice : ''}
        </span>
      </td>
      <td><input type="number" step="0.01" placeholder="kg" value={riga.kg} onChange={e => onChange({ ...riga, kg: e.target.value })} style={{ ...inp, width: 70 }} /></td>
      <td>
        <button onClick={onDelete} style={{ background: '#c0392b', border: 'none', color: '#fff', borderRadius: 4, padding: '3px 8px', cursor: 'pointer' }}>✕</button>
      </td>
    </tr>
  );
}

function Scheda({ tipo, colore }) {
  const key = `scheda_${tipo}`;
  const [righe, setRighe] = useState(() => {
    try { return JSON.parse(localStorage.getItem(key)) || [rigaVuota()]; } catch { return [rigaVuota()]; }
  });
  useEffect(() => { localStorage.setItem(key, JSON.stringify(righe)); }, [righe, key]);
  const aggiungi = () => setRighe([...righe, rigaVuota()]);
  const aggiorna = (id, nuova) => setRighe(righe.map(r => r.id === id ? nuova : r));
  const elimina = (id) => setRighe(righe.filter(r => r.id !== id));
  return (
    <div>
      <h2 style={{ color: colore, fontSize: 16, letterSpacing: 2, margin: '0 0 10px', fontWeight: 800 }}>
        {tipo.toUpperCase()}
      </h2>
      <div style={{ overflowX: 'auto' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13 }}>
          <thead>
            <tr style={{ background: colore + '22', color: colore }}>
              {['Data','Articolo','Pz','Pers.','Inizio','Fine','Durata','Vernice','kg',''].map(h => (
                <th key={h} style={{ padding: '8px 6px', textAlign: 'left', fontWeight: 700 }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {righe.map(r => (
              <RigaScheda key={r.id} riga={r}
                onChange={nuova => aggiorna(r.id, nuova)}
                onDelete={() => elimina(r.id)} />
            ))}
            {/* Righe vuote solo in stampa */}
            {[...Array(Math.max(0, 8 - righe.length))].map((_, i) => (
              <tr key={`vuota-${i}`} className="riga-vuota-stampa" style={{ borderBottom: '1px solid #333' }}>
                {[...Array(10)].map((_, j) => (
                  <td key={j} style={{ padding: '10px 6px', border: '1px solid #ddd' }}>&nbsp;</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <button onClick={aggiungi} style={{ marginTop: 12, background: colore, border: 'none', color: '#fff', padding: '8px 18px', borderRadius: 6, cursor: 'pointer', fontWeight: 700 }}>
        + Aggiungi riga
      </button>
    </div>
  );
}

// =============================================
// BLOCCO CALCOLATORE (FONDO o OPACO)
// =============================================
function BloccoCalcolatore({ tipo, colore, onTotaleChange }) {
  const righeSalvate = () => {
    try { return JSON.parse(localStorage.getItem(`scheda_${tipo}`)) || []; } catch { return []; }
  };

  const [rigaSelezionata, setRigaSelezionata] = useState('');
  const [righeScheda, setRigheScheda] = useState(righeSalvate);
  const [vernice, setVernice] = useState('');
  const [diluente, setDiluente] = useState('');
  const [catalizzatore, setCatalizzatore] = useState('');
  const [percDiluente, setPercDiluente] = useState(30);
  const [percCat, setPercCat] = useState(50);
  const [tariffaOra, setTariffaOra] = useState('45');
  const [imballo, setImballo] = useState('');
  const [riparazione, setRiparazione] = useState('');

  // Ricarica righe dalla scheda ogni volta che apri
  useEffect(() => { setRigheScheda(righeSalvate()); }, [tipo]);

  const riga = righeScheda.find(r => String(r.id) === rigaSelezionata);
  const kgV = parseFloat(riga?.kg) || 0;
  const ore = riga ? calcOre(riga.inizio, riga.fine) : 0;
  const pz = parseFloat(riga?.pz) || 1;

  const kgD = kgV * (percDiluente / 100);
  const kgC = kgV * (percCat / 100);

  const getProdotto = (id) => TUTTI_PRODOTTI.find(p => p.id === id);
  const pV = getProdotto(vernice);
  const pD = getProdotto(diluente);
  const pC = getProdotto(catalizzatore);

  const [percVernice, setPercVernice] = useState(0); // 0 = nessuna, 6 = laccato, 2 = trasparente

  const costoV = pV ? kgV * pV.prezzo : 0;
  const costoD = pD ? kgD * pD.prezzo : 0;
  const costoC = pC ? kgC * pC.prezzo : 0;
  const costoMiscela = costoV + costoD + costoC;
  const extraVernice = costoMiscela * (percVernice / 100);
  const costoMiscelaConExtra = costoMiscela + extraVernice;
  const persone = parseFloat(riga?.persone) || 1;
  const costoPersonale = (parseFloat(tariffaOra) || 0) * ore * persone;
  const costoImballo = parseFloat(imballo) || 0;
  const costoRiparazione = parseFloat(riparazione) || 0;
  const totale = costoMiscelaConExtra + costoPersonale + costoImballo + costoRiparazione;
  const totalePezzo = pz > 0 ? totale / pz : 0;

  useEffect(() => { onTotaleChange(totale, totalePezzo, pz); }, [totale, totalePezzo, pz]);

  return (
    <div style={{ background: '#1a1a1a', borderRadius: 10, padding: 16, border: `1px solid ${colore}44`, marginBottom: 16 }}>
      <h3 style={{ color: colore, margin: '0 0 14px', fontSize: 15, letterSpacing: 1 }}>
        {tipo === 'fondo' ? '🟠 FONDO' : '🔵 OPACO'}
      </h3>

      {/* SELEZIONE RIGA SCHEDA */}
      <label style={lbl}>Seleziona riga dalla scheda {tipo.toUpperCase()}</label>
      <select value={rigaSelezionata} onChange={e => setRigaSelezionata(e.target.value)} style={{ ...inp, width: '100%', marginBottom: 10 }}>
        <option value="">— Scegli riga —</option>
        {righeScheda.filter(r => r.articolo || r.data).map(r => (
          <option key={r.id} value={String(r.id)}>
            {r.data} | {r.articolo} | {r.pz} pz | {r.kg} kg | {calcDurata(r.inizio, r.fine)}
          </option>
        ))}
      </select>

      {riga && (
        <div style={{ background: '#0d0d0d', borderRadius: 6, padding: 10, marginBottom: 12, fontSize: 12, color: '#aaa', display: 'flex', gap: 16, flexWrap: 'wrap' }}>
          <span>📦 <strong style={{ color: '#fff' }}>{riga.pz}</strong> pz</span>
          <span>👥 <strong style={{ color: '#fff' }}>{riga.persone}</strong> pers.</span>
          <span>⏱ <strong style={{ color: '#fff' }}>{ore.toFixed(2)}</strong> ore</span>
          <span>🎨 <strong style={{ color: '#fff' }}>{riga.kg}</strong> kg vernice</span>
        </div>
      )}

      {/* MISCELA */}
      <SelectProdotto value={vernice} onChange={setVernice} label="Vernice" />
      <SelectProdotto value={diluente} onChange={setDiluente} label="Diluente" />
      <label style={lbl}>% diluente: <strong style={{ color: colore }}>{percDiluente}%</strong> → {kgD.toFixed(2)} kg</label>
      <input type="range" min={0} max={100} value={percDiluente} onChange={e => setPercDiluente(Number(e.target.value))} style={{ width: '100%', marginBottom: 8 }} />
      <SelectProdotto value={catalizzatore} onChange={setCatalizzatore} label="Catalizzatore" />
      <label style={lbl}>% catalizzatore: <strong style={{ color: colore }}>{percCat}%</strong> → {kgC.toFixed(2)} kg</label>
      <input type="range" min={0} max={100} value={percCat} onChange={e => setPercCat(Number(e.target.value))} style={{ width: '100%', marginBottom: 8 }} />

      <label style={lbl}>Tariffa €/ora (ore calcolate: {ore.toFixed(2)}h)</label>
      <input type="number" step="0.5" value={tariffaOra} onChange={e => setTariffaOra(e.target.value)} style={{ ...inp, width: 120 }} placeholder="45.00" />

      {/* BOTTONI % VERNICE */}
      <label style={lbl}>% aggiuntiva sulla miscela vernice</label>
      <div style={{ display: 'flex', gap: 8, marginBottom: 8 }}>
        <button onClick={() => setPercVernice(0)} style={{ background: percVernice === 0 ? '#555' : '#222', border: '1px solid #555', color: '#fff', padding: '6px 12px', borderRadius: 6, cursor: 'pointer', fontWeight: 700 }}>
          Nessuna
        </button>
        <button onClick={() => setPercVernice(6)} style={{ background: percVernice === 6 ? '#e67e22' : '#222', border: '1px solid #e67e22', color: '#fff', padding: '6px 12px', borderRadius: 6, cursor: 'pointer', fontWeight: 700 }}>
          +6% Laccato
        </button>
        <button onClick={() => setPercVernice(2)} style={{ background: percVernice === 2 ? '#3498db' : '#222', border: '1px solid #3498db', color: '#fff', padding: '6px 12px', borderRadius: 6, cursor: 'pointer', fontWeight: 700 }}>
          +2% Trasparente
        </button>
      </div>

      <label style={lbl}>Imballo (€)</label>
      <input type="number" step="0.1" value={imballo} onChange={e => setImballo(e.target.value)} style={{ ...inp, width: 120 }} placeholder="0.00" />

      <label style={lbl}>Riparazione (€)</label>
      <input type="number" step="0.1" value={riparazione} onChange={e => setRiparazione(e.target.value)} style={{ ...inp, width: 120 }} placeholder="0.00" />

      {/* RIEPILOGO */}
      <div style={{ background: '#0d0d0d', borderRadius: 8, padding: 12, marginTop: 12 }}>
        <div style={riga2}><span>Vernice ({kgV.toFixed(2)} kg × {pV ? pV.prezzo.toFixed(2) : '?'}€)</span><span>{fmt(costoV)}</span></div>
        <div style={riga2}><span>Diluente ({kgD.toFixed(2)} kg × {pD ? pD.prezzo.toFixed(2) : '?'}€)</span><span>{fmt(costoD)}</span></div>
        <div style={riga2}><span>Catalizzatore ({kgC.toFixed(2)} kg × {pC ? pC.prezzo.toFixed(2) : '?'}€)</span><span>{fmt(costoC)}</span></div>
        {percVernice > 0 && <div style={{ ...riga2, color: '#f39c12' }}><span>+ {percVernice}% {percVernice === 6 ? 'laccato' : 'trasparente'}</span><span>{fmt(extraVernice)}</span></div>}
        <div style={riga2}><span>Personale ({ore.toFixed(2)}h × {persone} pers. × {tariffaOra || 0}€)</span><span>{fmt(costoPersonale)}</span></div>
        <div style={riga2}><span>Imballo</span><span>{fmt(costoImballo)}</span></div>
        <div style={riga2}><span>Riparazione</span><span>{fmt(costoRiparazione)}</span></div>
        <div style={{ ...riga2, borderTop: '1px solid #444', paddingTop: 6, marginTop: 4, color: colore, fontWeight: 700 }}>
          <span>TOTALE {tipo.toUpperCase()}</span><span>{fmt(totale)}</span>
        </div>
        <div style={{ ...riga2, color: '#f39c12', fontWeight: 800, fontSize: 15 }}>
          <span>💰 COSTO PER PEZZO ({pz} pz)</span><span>{fmt(totalePezzo)}</span>
        </div>
      </div>
    </div>
  );
}

// =============================================
// CALCOLATORE PRINCIPALE
// =============================================
function Calcolatore() {
  const [totFondo, setTotFondo] = useState(0);
  const [ppFondo, setPpFondo] = useState(0);
  const [pzFondo, setPzFondo] = useState(1);
  const [totOpaco, setTotOpaco] = useState(0);
  const [ppOpaco, setPpOpaco] = useState(0);
  const [pzOpaco, setPzOpaco] = useState(1);
  const [margine, setMargine] = useState(false);

  const totaleGenerale = totFondo + totOpaco;
  const extraMargine = margine ? totaleGenerale * 0.20 : 0;
  const totaleFinal = totaleGenerale + extraMargine;
  const pzTotali = Math.max(pzFondo, pzOpaco);
  const costoPerPezzoFinale = pzTotali > 0 ? totaleFinal / pzTotali : 0;

  return (
    <div>
      <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap' }}>
        <div style={{ flex: 1, minWidth: 320 }}>
          <BloccoCalcolatore tipo="fondo" colore="#e67e22"
            onTotaleChange={(t, pp, pz) => { setTotFondo(t); setPpFondo(pp); setPzFondo(pz); }} />
        </div>
        <div style={{ flex: 1, minWidth: 320 }}>
          <BloccoCalcolatore tipo="opaco" colore="#3498db"
            onTotaleChange={(t, pp, pz) => { setTotOpaco(t); setPpOpaco(pp); setPzOpaco(pz); }} />
        </div>
      </div>

      {/* TOTALE FINALE */}
      <div style={{ background: '#1a1a1a', borderRadius: 10, padding: 20, border: '2px solid #f39c12', marginTop: 8 }}>
        <h3 style={{ color: '#f39c12', margin: '0 0 14px', fontSize: 16, letterSpacing: 1 }}>🏆 TOTALE GENERALE</h3>
        <div style={riga2}><span>Totale FONDO</span><span style={{ color: '#e67e22' }}>{fmt(totFondo)}</span></div>
        <div style={riga2}><span>Totale OPACO</span><span style={{ color: '#3498db' }}>{fmt(totOpaco)}</span></div>
        <div style={{ ...riga2, borderTop: '2px solid #f39c12', paddingTop: 10, marginTop: 8, fontWeight: 800, fontSize: 18, color: '#f39c12' }}>
          <span>TOTALE</span><span>{fmt(totaleGenerale)}</span>
        </div>

        {/* BOTTONE +20% MARGINE */}
        <div style={{ margin: '12px 0 8px' }}>
          <button onClick={() => setMargine(!margine)} style={{
            background: margine ? '#2ecc71' : '#222', border: '1px solid #2ecc71',
            color: '#fff', padding: '8px 16px', borderRadius: 6, cursor: 'pointer', fontWeight: 700, fontSize: 14
          }}>
            {margine ? '✅ +20% Margine attivo' : '➕ +20% Margine'}
          </button>
        </div>
        {margine && <div style={{ ...riga2, color: '#2ecc71' }}><span>Margine 20%</span><span>{fmt(extraMargine)}</span></div>}

        <div style={{ ...riga2, fontWeight: 800, fontSize: 16, color: '#2ecc71', marginTop: 6 }}>
          <span>💰 COSTO PER PEZZO</span><span>{fmt(costoPerPezzoFinale)}</span>
        </div>
      </div>
    </div>
  );
}

// =============================================
// CATALOGO LISTINO
// =============================================
function CatalogoPrezzi() {
  const [filtro, setFiltro] = useState('');
  const [fornitore, setFornitore] = useState('TUTTI');
  const prodottiFiltrati = TUTTI_PRODOTTI.filter(p => {
    const matchF = fornitore === 'TUTTI' || p.fornitore === fornitore;
    const matchT = p.nome.toLowerCase().includes(filtro.toLowerCase()) || p.codice.toLowerCase().includes(filtro.toLowerCase());
    return matchF && matchT;
  });
  return (
    <div>
      <div style={{ display: 'flex', gap: 10, marginBottom: 14, flexWrap: 'wrap' }}>
        <input placeholder="🔍 Cerca codice o nome..." value={filtro} onChange={e => setFiltro(e.target.value)} style={{ ...inp, flex: 1, minWidth: 200 }} />
        {['TUTTI','BRUMAN','IVM','SOLVEPI'].map(f => (
          <button key={f} onClick={() => setFornitore(f)} style={{
            background: fornitore === f ? '#2ecc71' : '#222', border: '1px solid #444',
            color: fornitore === f ? '#000' : '#fff', padding: '6px 14px', borderRadius: 6, cursor: 'pointer', fontWeight: 700
          }}>{f}</button>
        ))}
      </div>
      <div style={{ overflowX: 'auto' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13 }}>
          <thead>
            <tr style={{ background: '#1a1a1a', color: '#2ecc71' }}>
              {['Fornitore','Codice','Descrizione','UM','Prezzo'].map(h => (
                <th key={h} style={{ padding: '8px 10px', textAlign: 'left' }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {prodottiFiltrati.map((p, i) => (
              <tr key={p.id} style={{ background: i % 2 === 0 ? '#111' : '#161616', borderBottom: '1px solid #222' }}>
                <td style={{ padding: '6px 10px', color: '#888', fontSize: 11 }}>{p.fornitore}</td>
                <td style={{ padding: '6px 10px', color: '#f39c12', fontFamily: 'monospace' }}>{p.codice}</td>
                <td style={{ padding: '6px 10px' }}>{p.nome}</td>
                <td style={{ padding: '6px 10px', color: '#888' }}>{p.um}</td>
                <td style={{ padding: '6px 10px', color: '#2ecc71', fontWeight: 700 }}>{p.prezzo.toFixed(2).replace('.', ',')} €</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div style={{ marginTop: 10, color: '#555', fontSize: 12 }}>{prodottiFiltrati.length} prodotti trovati</div>
    </div>
  );
}

// =============================================
// APP PRINCIPALE
// =============================================
export default function App() {
  const [tab, setTab] = useState('fondo');
  const [modalitaStampa, setModalitaStampa] = useState('app'); // 'app' o 'foglio'

  const stampaFoglio = () => {
    const colonneTH = ['Data','Articolo','Pz','Pers.','Inizio','Fine','Durata','Vernice','kg'];
    const righeVuote = [...Array(7)].map(() =>
      `<tr>${[...Array(9)].map(() => `<td>&nbsp;</td>`).join('')}</tr>`
    ).join('');
    const tabella = (titolo, colore) => `
      <h2 style="font-size:12px;border-bottom:2px solid ${colore};padding-bottom:3px;margin:10px 0 5px;color:${colore};">${titolo}</h2>
      <table>
        <thead><tr>${colonneTH.map(h => `<th>${h}</th>`).join('')}</tr></thead>
        <tbody>${righeVuote}</tbody>
      </table>`;
    const css = `
      @page { size: A4 landscape; margin: 6mm; }
      body { font-family: Arial; margin: 0; font-size: 10px; }
      table { width: 100%; border-collapse: collapse; }
      th { border: 1px solid #999; padding: 5px 3px; background: #eee; text-align: left; font-size: 9px; }
      td { border: 1px solid #999; padding: 12px 3px; font-size: 9px; }
      h1 { font-size: 14px; letter-spacing: 2px; margin: 0 0 4px; }
    `;
    const html = `<html><head><style>${css}</style></head><body>
      <h1>SCHEDE TEMPI</h1>
      ${tabella('FONDO','#e67e22')}
      ${tabella('OPACO','#3498db')}
    </body></html>`;

    const iframe = document.createElement('iframe');
    iframe.style.display = 'none';
    document.body.appendChild(iframe);
    iframe.contentDocument.open();
    iframe.contentDocument.write(html);
    iframe.contentDocument.close();
    setTimeout(() => {
      iframe.contentWindow.print();
      setTimeout(() => document.body.removeChild(iframe), 1000);
    }, 300);
  };
  const stampaApp = () => {
    document.body.classList.add('stampa-dati');
    setTimeout(() => { window.print(); document.body.classList.remove('stampa-dati'); }, 100);
  };

  const tabs = [
    { id: 'fondo',    label: '🟠 FONDO',   colore: '#e67e22' },
    { id: 'opaco',    label: '🔵 OPACO',   colore: '#3498db' },
    { id: 'prezzi',   label: '🟢 PREZZI',  colore: '#2ecc71' },
    { id: 'catalogo', label: '📋 LISTINO', colore: '#9b59b6' },
  ];
  return (
    <div style={{ minHeight: '100vh', background: '#0d0d0d', color: '#fff', fontFamily: 'Arial, sans-serif' }}>
      <div style={{ background: '#111', borderBottom: '2px solid #222', padding: '14px 20px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <h1 style={{ margin: 0, fontSize: 20, letterSpacing: 2, color: '#fff' }}>SCHEDE TEMPI</h1>
        <div style={{ display: 'flex', gap: 8 }}>
          <button onClick={stampaFoglio} style={{ background: '#555', border: 'none', color: '#fff', padding: '8px 14px', borderRadius: 6, cursor: 'pointer', fontSize: 13 }}>🖨 Foglio vuoto</button>
          <button onClick={stampaApp} style={{ background: '#e67e22', border: 'none', color: '#fff', padding: '8px 14px', borderRadius: 6, cursor: 'pointer', fontSize: 13 }}>📊 Stampa dati</button>
        </div>
      </div>
      <div style={{ display: 'flex', background: '#111', borderBottom: '1px solid #222' }}>
        {tabs.map(t => (
          <button key={t.id} onClick={() => setTab(t.id)} style={{
            background: tab === t.id ? t.colore + '22' : 'transparent',
            border: 'none', borderBottom: tab === t.id ? `3px solid ${t.colore}` : '3px solid transparent',
            color: tab === t.id ? t.colore : '#666',
            padding: '12px 20px', cursor: 'pointer', fontWeight: 700, fontSize: 14, letterSpacing: 1
          }}>{t.label}</button>
        ))}
      </div>
      <div style={{ padding: 20 }}>
        {tab === 'fondo'    && <Scheda tipo="fondo" colore="#e67e22" />}
        {tab === 'opaco'    && <Scheda tipo="opaco" colore="#3498db" />}
        {tab === 'prezzi'   && <Calcolatore />}
        {tab === 'catalogo' && <><h2 style={{ color: '#9b59b6', marginTop: 0, fontSize: 16 }}>Listino Prezzi 2026</h2><CatalogoPrezzi /></>}
      </div>

      {/* FOGLIO VUOTO - visibile solo in stampa foglio */}
      <div id="foglio-vuoto" style={{ display: 'none' }}>
        {['FONDO','OPACO'].map((tipo, ti) => (
          <div key={tipo} style={{ marginBottom: 24 }}>
            <h2 style={{ fontSize: 14, fontWeight: 700, borderBottom: '2px solid #000', paddingBottom: 4, marginBottom: 8 }}>
              {tipo}
            </h2>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 11 }}>
              <thead>
                <tr>
                  {['Data','Articolo','Pz','Pers.','Inizio','Fine','Durata','Vernice','kg'].map(h => (
                    <th key={h} style={{ border: '1px solid #999', padding: '5px 4px', textAlign: 'left', background: '#eee' }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {[...Array(10)].map((_, i) => (
                  <tr key={i}>
                    {[...Array(9)].map((_, j) => (
                      <td key={j} style={{ border: '1px solid #999', padding: '12px 4px' }}>&nbsp;</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ))}
      </div>

      <style>{`
        #foglio-vuoto { display: none; }
        .riga-vuota-stampa { display: none; }
        .riga-dati-stampa { display: table-row; }
        @media print {
          @page { margin: 6mm; size: A4 landscape; }
          body { background: white !important; color: black !important; margin: 0 !important; }
          button { display: none !important; }
          * { background: white !important; color: black !important; }
          input, select { border: 1px solid #999 !important; background: white !important; color: black !important; font-size: 8px !important; padding: 1px !important; }
          select { max-width: 55px !important; font-size: 8px !important; }
          th { background: #eee !important; color: black !important; border: 1px solid #ccc !important; padding: 3px 2px !important; font-size: 8px !important; }
          td { border: 1px solid #ddd !important; padding: 2px !important; font-size: 8px !important; }
          table { font-size: 8px !important; width: 100% !important; }
          .riga-vuota-stampa { display: table-row !important; }
          h1 { color: black !important; font-size: 13px !important; margin: 2px 0 4px !important; }
          h2 { font-size: 10px !important; margin: 6px 0 3px !important; }
        }
        body.stampa-foglio > div > div:not(#foglio-vuoto) { display: none !important; }
        body.stampa-foglio #foglio-vuoto { display: block !important; }
        body.stampa-dati .riga-dati-stampa input,
        body.stampa-dati .riga-dati-stampa select,
        body.stampa-dati .riga-dati-stampa td span { color: black !important; }
      `}</style>
    </div>
  );
}