function showSection(id) {
  document.querySelectorAll('.mod-section').forEach(s => s.classList.add('hidden'));
  document.getElementById(id).classList.remove('hidden');
}
function useUserSequence() {
  const len = Number(document.getElementById("seqLength").value);
  let seq = document.getElementById("seqInput").value.trim();

  // --- Validation ---
  if (seq.length !== len) {
    alert("Sequence length does not match! Enter exactly " + len + " bits.");
    return;
  }
  if (!/^[01]+$/.test(seq)) {
    alert("Only 0s and 1s allowed!");
    return;
  }

  // Convert characters → numbers
  const dataBits = seq.split("").map(Number);

  simulatePN(dataBits);
}

function simulateASK(M) {
  let msgAmp, msgFreq, carAmp, carFreq, prefix;
  
  if (M === 2) {
    msgAmp = +document.getElementById("msgAmp2").value;
    msgFreq = +document.getElementById("msgFreq2").value;
    carAmp = +document.getElementById("carAmp2").value;
    carFreq = +document.getElementById("carFreq2").value;
    prefix = "2";
  } else if (M === 4) {
    msgAmp = +document.getElementById("msgAmp4").value;
    msgFreq = +document.getElementById("msgFreq4").value;
    carAmp = +document.getElementById("carAmp4").value;
    carFreq = +document.getElementById("carFreq4").value;
    prefix = "4";
  } else {
    msgAmp = +document.getElementById("msgAmp8").value;
    msgFreq = +document.getElementById("msgFreq8").value;
    carAmp = +document.getElementById("carAmp8").value;
    carFreq = +document.getElementById("carFreq8").value;
    prefix = "8";
  }

  let fs = 10000;
  let bitDuration = 1 / msgFreq;
  let bitsPerSymbol = Math.log2(M);
  let totalSymbols = 5;
  let totalTime = totalSymbols * bitsPerSymbol * bitDuration;
  let t = Array.from({length: totalTime * fs}, (_, i) => i / fs);

  // Base sequences
  let sequences = {
    2: [1,0,1,0,1],
    4: [0,0,0,1,1,0,1,1,0,0],
    8: [0,0,0,0,0,1,0,1,0,0,1,1,1,0,0]
  };
  let dataBits = sequences[M];

  // Build digital input waveform (no amplitude variation)
  let data = [];
  for (let bit of dataBits) {
    for (let j = 0; j < bitDuration * fs; j++) data.push(bit * msgAmp);
  }

  // Map amplitudes
  let amplitudes = [];
  if (M === 2) amplitudes = [0, carAmp];
  else for (let k = 0; k < M; k++) amplitudes.push(k); // 0→M-1

  // Modulation
  let carrier = [], mod = [], demod = [];
  let symbolDuration = bitsPerSymbol * bitDuration;
  let index = 0;
  for (let s = 0; s < totalSymbols; s++) {
    let bits = dataBits.slice(s * bitsPerSymbol, (s + 1) * bitsPerSymbol);
    let A = amplitudes[parseInt(bits.join(""), 2)] || 0;
    for (let j = 0; j < symbolDuration * fs; j++) {
      let time = t[index++];
      let c = Math.sin(2 * Math.PI * carFreq * time);
      carrier.push(carAmp * c);
      mod.push(A * c);
     dd= demod.push(Math.abs(A * c));
     let dmod=[];

}

  // Plot signals
  Plotly.newPlot(`inputPlot${prefix}`, [{x:t, y:data, line:{color:'blue'}}],
    {title:"Input Binary Signal", height:250, margin:{t:30}});
  Plotly.newPlot(`carrierPlot${prefix}`, [{x:t, y:carrier, line:{color:'purple'}}],
    {title:"Carrier Signal", height:250, margin:{t:30}});
  Plotly.newPlot(`modPlot${prefix}`, [{x:t, y:mod, line:{color:'red'}}],
    {title:`${M}-ASK Modulated Signal`, height:250, margin:{t:30}});
  Plotly.newPlot(`demodPlot${prefix}`, [{x:t, y:data, line:{color:'green'}}],
    {title:"Demodulated Envelope", height:250, margin:{t:30}});
}


}
function simulaterandom() {
  const fs = 1000;          // sampling rate
  const bitDuration = 0.1;  // seconds per bit
  const carAmp = 5;         // carrier amplitude
  const carFreq = 20;       // carrier frequency

  // -----------------------------
  // 1. Generate random data bits
  // -----------------------------
  let dataBits = [1,1,0,1,0,1,0]; // Your given test sequence

  // Convert bitstream from [1,0,1,...] → [1,1,1,...0,0,0,...]
  let data = [];
  dataBits.forEach(bit => {
    for (let j = 0; j < bitDuration * fs; j++) data.push(bit);
  });

  // Time array
  let t = [];
  for (let i = 0; i < data.length; i++) t.push(i / fs);
// Carrier
const carrier = t.map(x => carAmp * Math.sin(2 * Math.PI * carFreq * x));

// Assign amplitude levels (0V to +8V)
const maxLevel = 8;
const mod = data.map((bit, i) => bit * carAmp * Math.sin(2 * Math.PI * carFreq * t[i]));

// Simple demodulation (amplitude detection)
const demod = mod.map(v => Math.abs(v));
  // Plot signals
  Plotly.newPlot("inputPlotPN", [{ x: t, y: data, line: { color: "blue" } }], { title: "Random Sequence (Input Binary Data)", height: 250 });
  Plotly.newPlot("carrierPlotPN", [{ x: t, y: carrier, line: { color: "purple" } }], { title: "Carrier Signal", height: 250 });
  Plotly.newPlot("modPlotPN", [{ x: t, y: mod, line: { color: "hotpink" } }], { title: "ASK Modulated Signal", height: 250 });
  Plotly.newPlot("demodPlotPN", [{ x: t, y: data, line: { color: "green" } }], { title: "Demodulated Output (Recovered Data)", height: 250 });

}
// Animation for transmission
document.getElementById("powerButton").addEventListener("click", () => {
  const line = document.getElementById("signalLine");
  line.style.width = "90%";
  document.getElementById("messageDisplay").innerText = "";
  setTimeout(() => {
    document.getElementById("messageDisplay").innerText = "Tomorrow is holiday!";
  }
  )})
 function simulatePN(dataBits) {
  const fs = 1000;
  const carAmp = 5;
  const carFreq = 20;
  const bitDuration = 0.1;

  const t = [];
  const inputSignal = [];
  const carrier = [];
  const mod = [];

  for (let i = 0; i < dataBits.length; i++) {
    for (let n = 0; n < fs * bitDuration; n++) {
      const time = i * bitDuration + n / fs;
      t.push(time);

      inputSignal.push(dataBits[i]);

      const car = carAmp * Math.sin(2 * Math.PI * carFreq * time);
      carrier.push(car);

      mod.push(dataBits[i] * car);
    }
  }

  // Plot input (blue)
  Plotly.newPlot("inputPlotPN", [{
    x: t,
    y: inputSignal,
    type: "scatter",
    line: { color: "blue", width: 2 }
  }], { title: "Input Sequence" });

  // Plot carrier (red)
  Plotly.newPlot("carrierPlotPN", [{
    x: t,
    y: carrier,
    type: "scatter",
    line: { color: "red", width: 2 }
  }], { title: "Carrier Signal" });

  // Plot modulated signal (green)
  Plotly.newPlot("modPlotPN", [{
    x: t,
    y: mod,
    type: "scatter",
    line: { color: "green", width: 2 }
  }], { title: "ASK Modulated Signal" });

  // --------------------------------------
  // ⭐ FIXED: Create demod variable here
  // --------------------------------------
  const demod = mod.map(v => Math.abs(v));

  // Plot demodulated (purple)
  Plotly.newPlot("demodPlotPN", [{
    x: t,
    y: inputSignal,
    type: "scatter",
    line: { color: "purple", width: 2 }
  }], { title: "Demodulated Signal" });
}
function useUserSequence() {
  const len = Number(document.getElementById("seqLength").value);
  let seq = document.getElementById("seqInput").value.trim();

  // Read user ASK values
  const msgAmp = Number(document.getElementById("msgAmpPN").value);
  const msgFreq = Number(document.getElementById("msgFreqPN").value);
  const carAmp = Number(document.getElementById("carAmpPN").value);
  const carFreq = Number(document.getElementById("carFreqPN").value);

  // Validation
  if (seq.length !== len) {
    alert("Sequence length does not match! Enter exactly " + len + " bits.");
    return;
  }
  if (!/^[01]+$/.test(seq)) {
    alert("Only 0s and 1s allowed!");
    return;
  }

  const dataBits = seq.split("").map(Number);

  simulatePN(dataBits, msgAmp, msgFreq, carAmp, carFreq);
}
function simulatePN(dataBits, msgAmp, msgFreq, carAmp, carFreq) {
  const fs = 100000;          // sampling frequency
  const bitDuration = 0.1;  // seconds per bit (100 ms)

  const t = [];
  const inputSignal = [];
  const carrier = [];
  const mod = [];

  for (let i = 0; i < dataBits.length; i++) {
    for (let n = 0; n < fs * bitDuration; n++) {
      const time = i * bitDuration + n / fs;
      t.push(time);

      // Square wave NRZ: +V for 1, -V for 0
      const msgValue = dataBits[i] === 1 ? msgAmp : -msgAmp;
      inputSignal.push(msgValue);

      // Carrier sine wave
      const car = carAmp * Math.sin(2 * Math.PI * carFreq * time);
      carrier.push(car);

      // ASK Modulation (amplitude changes according to the bit)
      mod.push(dataBits[i] === 1 ? car : 0);
    }
  }

  // Input – square wave (blue)
  Plotly.newPlot("inputPlotPN", [{
    x: t,
    y: inputSignal,
    type: "scatter",
    line: { color: "blue", width: 2 }
  }], { title: "Input Square Wave" });

  // Carrier (red)
  Plotly.newPlot("carrierPlotPN", [{
    x: t,
    y: carrier,
    type: "scatter",
    line: { color: "red", width: 2 }
  }], { title: "Carrier Signal" });

  // ASK Modulated (green)
  Plotly.newPlot("modPlotPN", [{
    x: t,
    y: mod,
    type: "scatter",
    line: { color: "green", width: 2 }
  }], { title: "ASK Modulated Signal" });

  // Demodulation (envelope detector)
  const demod = mod.map(v => Math.abs(v));

  // Demodulated (purple)
  Plotly.newPlot("demodPlotPN", [{
    x: t,
    y: inputSignal,
    type: "scatter",
    line: { color: "purple", width: 2 }
  }], { title: "Demodulated Signal" });
}
