/* Canonical chord shapes, ordered from low E (6th string) to high E (1st). */
(() => {
    const definitions = {
        A:    { name: 'A', frets: [null, 0, 2, 2, 2, 0], fingers: [0, 0, 1, 2, 3, 0] },
        A7:   { name: 'A7', frets: [null, 0, 2, 0, 2, 0], fingers: [0, 0, 2, 0, 3, 0] },
        Am:   { name: 'Am', frets: [null, 0, 2, 2, 1, 0], fingers: [0, 0, 2, 3, 1, 0] },
        B:    { name: 'B', frets: [null, 2, 4, 4, 4, 2], fingers: [0, 1, 3, 4, 2, 1], barre: { fret: 2, from: 1, to: 5, finger: 1 } },
        Bb:   { name: 'Bb', frets: [null, 1, 3, 3, 3, 1], fingers: [0, 1, 3, 4, 2, 1], barre: { fret: 1, from: 1, to: 5, finger: 1 } },
        Bm:   { name: 'Bm', frets: [null, 2, 4, 4, 3, 2], fingers: [0, 1, 3, 4, 2, 1], barre: { fret: 2, from: 1, to: 5, finger: 1 } },
        C:    { name: 'C', frets: [null, 3, 2, 0, 1, 0], fingers: [0, 3, 2, 0, 1, 0] },
        'C#m':{ name: 'C#m', frets: [null, 4, 6, 6, 5, 4], fingers: [0, 1, 3, 4, 2, 1], barre: { fret: 4, from: 1, to: 5, finger: 1 } },
        D:    { name: 'D', frets: [null, null, 0, 2, 3, 2], fingers: [0, 0, 0, 1, 3, 2] },
        Dm:   { name: 'Dm', frets: [null, null, 0, 2, 3, 1], fingers: [0, 0, 0, 2, 3, 1] },
        Dm7:  { name: 'Dm7', frets: [null, null, 0, 2, 1, 1], fingers: [0, 0, 0, 2, 1, 1], barre: { fret: 1, from: 4, to: 5, finger: 1 } },
        E:    { name: 'E', frets: [0, 2, 2, 1, 0, 0], fingers: [0, 2, 3, 1, 0, 0] },
        E7:   { name: 'E7', frets: [0, 2, 0, 1, 0, 0], fingers: [0, 2, 0, 1, 0, 0] },
        Em:   { name: 'Em', frets: [0, 2, 2, 0, 0, 0], fingers: [0, 2, 3, 0, 0, 0] },
        F:    { name: 'F', frets: [1, 3, 3, 2, 1, 1], fingers: [1, 3, 4, 2, 1, 1], barre: { fret: 1, from: 0, to: 5, finger: 1 } },
        'F#': { name: 'F#', frets: [2, 4, 4, 3, 2, 2], fingers: [1, 3, 4, 2, 1, 1], barre: { fret: 2, from: 0, to: 5, finger: 1 } },
        'F#m':{ name: 'F#m', frets: [2, 4, 4, 2, 2, 2], fingers: [1, 3, 4, 1, 1, 1], barre: { fret: 2, from: 0, to: 5, finger: 1 } },
        G:    { name: 'G', frets: [3, 2, 0, 0, 0, 3], fingers: [3, 2, 0, 0, 0, 4] },
        Gm:   { name: 'Gm', frets: [3, 5, 5, 3, 3, 3], fingers: [1, 3, 4, 1, 1, 1], barre: { fret: 3, from: 0, to: 5, finger: 1 } },
        // D6/9: x-5-4-2-0-0 (D, F#, A, B, E); includes the 9th (E).
        'D6/9': { name: 'D6/9', frets: [null, 5, 4, 2, 0, 0], fingers: [0, 3, 2, 1, 0, 0] }
    };

    function get(name) { return definitions[name] || null; }
    function requireShape(name) {
        const chord = get(name);
        if (!chord) {
            const error = new Error(`Не задана аппликатура аккорда «${name}». Нужна проверенная аппликатура.`);
            console.error(error.message);
            return null;
        }
        return chord;
    }
    function midiNotes(name, baseMidi = [40, 45, 50, 55, 59, 64], capo = 0) {
        const chord = requireShape(name);
        return chord ? chord.frets.map((fret, index) => fret === null ? null : baseMidi[index] + fret + capo) : null;
    }
    function renderChordDiagram(name, options = {}) {
        const shape = requireShape(name);
        if (!shape) return null;
        const small = options.size === 'small';
        const width = small ? 100 : 240, height = small ? 118 : 340;
        const left = small ? 15 : 30, gap = small ? 14 : 36;
        const top = small ? 17 : 38, fretGap = small ? 18 : 54;
        const stringsBottom = top + fretGap * (small ? 4 : 5);
        const fretted = shape.frets.filter(fret => fret > 0);
        const firstFret = fretted.length && Math.min(...fretted) > 2 ? Math.min(...fretted) : 1;
        const right = left + gap * 5;
        const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
        svg.setAttribute('viewBox', `0 0 ${width} ${height}`);
        svg.setAttribute('role', 'img');
        svg.setAttribute('aria-label', `${shape.name}, аппликатура`);
        const add = (tag, attrs, text) => {
            const node = document.createElementNS(svg.namespaceURI, tag);
            Object.entries(attrs).forEach(([key, value]) => node.setAttribute(key, value));
            if (text !== undefined) node.textContent = text;
            svg.append(node); return node;
        };
        for (let i = 0; i < 6; i++) {
            const x = left + i * gap, fret = shape.frets[i], finger = shape.fingers[i];
            const passed = options.passedStrings?.has(i) || options.passedStrings?.includes?.(i);
            const active = options.activeStringIndex === i;
            const cls = `chord-string${passed ? ' chord-string-passed' : active ? ' chord-string-active' : ''}`;
            add('line', { x1:x, x2:x, y1:top, y2:stringsBottom, class:cls, 'data-string-index':i, stroke:'#aaaeb7', 'stroke-width':small ? 1 : 2 });
            if (fret === null) add('text', { x, y:top - 7, 'text-anchor':'middle', class:'diagram-muted', fill:'#b7bfce', 'font-size':small ? 9 : 15 }, '×');
            else if (fret === 0) add('circle', { cx:x, cy:top - 8, r:small ? 2.5 : 4, class:'diagram-open', fill:'none', stroke:'#d7dce0', 'stroke-width':1.5 });
            else {
                const y = top + (fret - firstFret + .5) * fretGap;
                add('circle', { cx:x, cy:y, r:small ? 5 : 11, class:`lesson-finger-dot${passed ? ' lesson-finger-passed' : active ? ' lesson-finger-active' : ''}`, fill:passed ? '#13c99d' : '#f2f3f5', stroke:'#16171a', 'stroke-width':1.5 });
                if (!small) add('text', { x, y:y + 4, 'text-anchor':'middle', class:'diagram-finger-number', fill:'#25262b', 'font-size':12, 'font-weight':800 }, finger ? String(finger) : '');
                else if (finger) add('text', { x, y:y + 2.5, 'text-anchor':'middle', fill:'#25262b', 'font-size':6, 'font-weight':800 }, String(finger));
            }
        }
        for (let f = 0; f <= (small ? 4 : 5); f++) add('line', { x1:left - 5, x2:right + 5, y1:top + f * fretGap, y2:top + f * fretGap, class:f === 0 && firstFret === 1 ? 'diagram-nut' : 'diagram-fret', stroke:f === 0 && firstFret === 1 ? '#f2f3f5' : '#777b84', 'stroke-width':f === 0 && firstFret === 1 ? 3 : 1 });
        if (firstFret > 1) add('text', { x:3, y:top + fretGap, fill:'#d5d6dc', 'font-size':small ? 7 : 12 }, String(firstFret));
        if (shape.barre) {
            const b=shape.barre, y=top+(b.fret-firstFret+.5)*fretGap;
            add('rect',{x:left+b.from*gap-(small?2:4),y:y-(small?3:6),width:(b.to-b.from)*gap+(small?4:8),height:small?6:12,rx:small?3:6,fill:'#f2f3f5',class:'barre-mark'});
            if (!small) add('text',{x:left+b.from*gap,y:y+4,'text-anchor':'middle',fill:'#25262b','font-size':12,'font-weight':800},String(b.finger));
        }
        return svg;
    }
    window.GuitarChords = Object.freeze({ get, requireShape, midiNotes, renderChordDiagram, definitions: Object.freeze(definitions) });
})();
