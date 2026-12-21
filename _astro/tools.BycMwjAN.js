function r(e,t=`/`){if(/^(?:[\w+.-]+:|\/\/)/.test(e)||e.includes(`\\`)||e.split(/[/?#]/).some(e=>/^(?:\.|%2e){2}$/i.test(e)))throw Error(`Đường dẫn nội bộ không hợp lệ.`);return t.replace(/\/+$/,``)+`/`+e.replace(/^\/+/,``)}function i(e,t){let n=e.getAll(t);return n.length===1?n[0]:void 0}// Older cached tools may still import the retired sharing control.
function o(){return null}
export {i as n,r,o as t};
