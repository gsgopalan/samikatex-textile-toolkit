// Preliminary formulas; independent reference review required before release.
function positive(value, name) {
  if (typeof value !== 'number' || !Number.isFinite(value) || value <= 0) throw new RangeError(name + ' must be a positive finite number');
  return value;
}
function result(value) { return positive(value, 'result'); }
export function gsmFromArea(grams, areaM2) { return result(positive(grams,'grams') / positive(areaM2,'area')); }
export function gsmFromDimensions(grams, lengthM, widthM) { return gsmFromArea(grams, positive(lengthM,'length') * positive(widthM,'width')); }
export function weightKg(lengthM,widthM,gsm) { return result(positive(lengthM,'length') * positive(widthM,'width') * positive(gsm,'GSM') / 1000); }
export function lengthM(kg,widthM,gsm) { return result(positive(kg,'kg') * 1000 / (positive(widthM,'width') * positive(gsm,'GSM'))); }
export function widthM(kg,length,gsm) { return lengthM(kg,length,gsm); }
export function totalWeightKg(length,width,gsm,quantity) { if (!Number.isSafeInteger(quantity) || quantity < 1) throw new RangeError('quantity must be a positive safe integer'); return result(weightKg(length,width,gsm)*quantity); }
// Interpret normalized finite inputs by their shortest decimal representation.
function decimalFraction(value) {
 const [mantissa,exponent='0']=String(value).toLowerCase().split('e');
 const [whole,fraction='']=mantissa.split('.');
 const shift=Number(exponent)-fraction.length;
 const digits=BigInt(whole+fraction);
 return shift>=0?[digits*10n**BigInt(shift),1n]:[digits,10n**BigInt(-shift)];
}
export function quantityFromWeight(kg,length,width,gsm) { weightKg(length,width,gsm); positive(kg,'kg'); const [mass,l,w,d]=[kg,length,width,gsm].map(decimalFraction); const numerator=mass[0]*1000n*l[1]*w[1]*d[1]; const denominator=mass[1]*l[0]*w[0]*d[0]; const q=Number(numerator/denominator); if (!Number.isSafeInteger(q)) throw new RangeError('quantity exceeds safe range'); return q; }
export function weightedGsm(zones) { if (!Array.isArray(zones) || !zones.length) throw new RangeError('zones required'); let area=0, grams=0; for(const zone of zones){ const a=positive(zone.areaM2,'area'); area+=a; grams+=a*positive(zone.gsm,'GSM'); } return gsmFromArea(grams,area); }
