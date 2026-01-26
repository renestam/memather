export const lessons = {
  'add': {
    a1s2ha2z: 'addition/01-intro',
    k9d2p0qa: ''
  },
  'mul': {
    a1s2ha2z: 'addition/01-intro',
    k9d2p0qa: ''
  },
  'squ': {
    a1s2ha2z: 'addition/01-intro',
    k9d2p0qa: ''
  }
};

import crypto from "crypto";

export function generateId() {
  return crypto.randomBytes(4).toString("hex"); // 8 chars
}
