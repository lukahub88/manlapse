"use strict";

const fs = require("fs");
const vm = require("vm");

const offsetsPath = "offsets/1422.js";
const source = fs.readFileSync(offsetsPath, "utf8");

const sandbox = {
  window: {},
  module: undefined
};

vm.runInNewContext(source, sandbox, { filename: offsetsPath });

const krw = sandbox.window.KRW;
if (!krw) {
  throw new Error("offsets/1422.js nao publicou window.KRW");
}
if (krw.firmware !== "14.22") {
  throw new Error("Firmware incorreto: " + krw.firmware);
}
if (!krw.kernelData || !krw.allproc || !krw.rootvnode || !krw.securityFlags) {
  throw new Error("Offsets principais 14.22 ausentes");
}
if (!krw.kaslr || !krw.kaslr.window) {
  throw new Error("Mapa KASLR 14.22 ausente");
}

console.log("OK: pacote 14.22 carregado");
console.log("kernelData=" + krw.kernelData.toString(16));
console.log("allproc=" + krw.allproc.toString(16));
