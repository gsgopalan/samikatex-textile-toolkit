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
export function quantityFromWeight(kg,length,width,gsm) { const q=Math.floor(positive(kg,'kg')/weightKg(length,width,gsm)); if (!Number.isSafeInteger(q)) throw new RangeError('quantity exceeds safe range'); return q; }
export function weightedGsm(zones) { if (!Array.isArray(zones) || !zones.length) throw new RangeError('zones required'); let area=0, grams=0; for(const zone of zones){ const a=positive(zone.areaM2,'area'); area+=a; grams+=a*positive(zone.gsm,'GSM'); } return gsmFromArea(grams,area); }
