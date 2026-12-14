
import { LOKASI } from './constants.js';

export const db = {
  petugas: [],
  forms: {}
};

export const state = {
  role: 'ob',
  lokasi: LOKASI[0].v,
  bulan: new Date().getMonth(),
  tahun: new Date().getFullYear()
};

export let okPin = '';

export function setOkPin(pin) {
  okPin = pin;
}

export function formKey() {
  return state.lokasi + '|' + state.tahun + '|' + state.bulan;
}

export function newForm() {
  return {
    noForm: '',
    revisi: '0',
    tglTerbit: '',
    pj: '',
    ketua: '',
    ket: '',
    days: {}
  };
}

export function getForm() {
  const key = formKey();

  if (!db.forms[key]) {
    db.forms[key] = newForm();
  }

  return db.forms[key];
}