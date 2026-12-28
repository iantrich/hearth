/**
 * @license
 * Copyright 2019 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const Se = globalThis, yt = Se.ShadowRoot && (Se.ShadyCSS === void 0 || Se.ShadyCSS.nativeShadow) && "adoptedStyleSheets" in Document.prototype && "replace" in CSSStyleSheet.prototype, mn = Symbol(), Dt = /* @__PURE__ */ new WeakMap();
let gi = class {
  constructor(e, n, i) {
    if (this._$cssResult$ = !0, i !== mn) throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");
    this.cssText = e, this.t = n;
  }
  get styleSheet() {
    let e = this.o;
    const n = this.t;
    if (yt && e === void 0) {
      const i = n !== void 0 && n.length === 1;
      i && (e = Dt.get(n)), e === void 0 && ((this.o = e = new CSSStyleSheet()).replaceSync(this.cssText), i && Dt.set(n, e));
    }
    return e;
  }
  toString() {
    return this.cssText;
  }
};
const gn = (t) => new gi(typeof t == "string" ? t : t + "", void 0, mn), yi = (t, e) => {
  if (yt) t.adoptedStyleSheets = e.map((n) => n instanceof CSSStyleSheet ? n : n.styleSheet);
  else for (const n of e) {
    const i = document.createElement("style"), s = Se.litNonce;
    s !== void 0 && i.setAttribute("nonce", s), i.textContent = n.cssText, t.appendChild(i);
  }
}, Ot = yt ? (t) => t : (t) => t instanceof CSSStyleSheet ? ((e) => {
  let n = "";
  for (const i of e.cssRules) n += i.cssText;
  return gn(n);
})(t) : t;
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const { is: vi, defineProperty: bi, getOwnPropertyDescriptor: $i, getOwnPropertyNames: _i, getOwnPropertySymbols: wi, getPrototypeOf: xi } = Object, He = globalThis, Ht = He.trustedTypes, ki = Ht ? Ht.emptyScript : "", Ci = He.reactiveElementPolyfillSupport, se = (t, e) => t, Ne = { toAttribute(t, e) {
  switch (e) {
    case Boolean:
      t = t ? ki : null;
      break;
    case Object:
    case Array:
      t = t == null ? t : JSON.stringify(t);
  }
  return t;
}, fromAttribute(t, e) {
  let n = t;
  switch (e) {
    case Boolean:
      n = t !== null;
      break;
    case Number:
      n = t === null ? null : Number(t);
      break;
    case Object:
    case Array:
      try {
        n = JSON.parse(t);
      } catch {
        n = null;
      }
  }
  return n;
} }, vt = (t, e) => !vi(t, e), Lt = { attribute: !0, type: String, converter: Ne, reflect: !1, useDefault: !1, hasChanged: vt };
Symbol.metadata ??= Symbol("metadata"), He.litPropertyMetadata ??= /* @__PURE__ */ new WeakMap();
let W = class extends HTMLElement {
  static addInitializer(e) {
    this._$Ei(), (this.l ??= []).push(e);
  }
  static get observedAttributes() {
    return this.finalize(), this._$Eh && [...this._$Eh.keys()];
  }
  static createProperty(e, n = Lt) {
    if (n.state && (n.attribute = !1), this._$Ei(), this.prototype.hasOwnProperty(e) && ((n = Object.create(n)).wrapped = !0), this.elementProperties.set(e, n), !n.noAccessor) {
      const i = Symbol(), s = this.getPropertyDescriptor(e, i, n);
      s !== void 0 && bi(this.prototype, e, s);
    }
  }
  static getPropertyDescriptor(e, n, i) {
    const { get: s, set: a } = $i(this.prototype, e) ?? { get() {
      return this[n];
    }, set(r) {
      this[n] = r;
    } };
    return { get: s, set(r) {
      const l = s?.call(this);
      a?.call(this, r), this.requestUpdate(e, l, i);
    }, configurable: !0, enumerable: !0 };
  }
  static getPropertyOptions(e) {
    return this.elementProperties.get(e) ?? Lt;
  }
  static _$Ei() {
    if (this.hasOwnProperty(se("elementProperties"))) return;
    const e = xi(this);
    e.finalize(), e.l !== void 0 && (this.l = [...e.l]), this.elementProperties = new Map(e.elementProperties);
  }
  static finalize() {
    if (this.hasOwnProperty(se("finalized"))) return;
    if (this.finalized = !0, this._$Ei(), this.hasOwnProperty(se("properties"))) {
      const n = this.properties, i = [..._i(n), ...wi(n)];
      for (const s of i) this.createProperty(s, n[s]);
    }
    const e = this[Symbol.metadata];
    if (e !== null) {
      const n = litPropertyMetadata.get(e);
      if (n !== void 0) for (const [i, s] of n) this.elementProperties.set(i, s);
    }
    this._$Eh = /* @__PURE__ */ new Map();
    for (const [n, i] of this.elementProperties) {
      const s = this._$Eu(n, i);
      s !== void 0 && this._$Eh.set(s, n);
    }
    this.elementStyles = this.finalizeStyles(this.styles);
  }
  static finalizeStyles(e) {
    const n = [];
    if (Array.isArray(e)) {
      const i = new Set(e.flat(1 / 0).reverse());
      for (const s of i) n.unshift(Ot(s));
    } else e !== void 0 && n.push(Ot(e));
    return n;
  }
  static _$Eu(e, n) {
    const i = n.attribute;
    return i === !1 ? void 0 : typeof i == "string" ? i : typeof e == "string" ? e.toLowerCase() : void 0;
  }
  constructor() {
    super(), this._$Ep = void 0, this.isUpdatePending = !1, this.hasUpdated = !1, this._$Em = null, this._$Ev();
  }
  _$Ev() {
    this._$ES = new Promise((e) => this.enableUpdating = e), this._$AL = /* @__PURE__ */ new Map(), this._$E_(), this.requestUpdate(), this.constructor.l?.forEach((e) => e(this));
  }
  addController(e) {
    (this._$EO ??= /* @__PURE__ */ new Set()).add(e), this.renderRoot !== void 0 && this.isConnected && e.hostConnected?.();
  }
  removeController(e) {
    this._$EO?.delete(e);
  }
  _$E_() {
    const e = /* @__PURE__ */ new Map(), n = this.constructor.elementProperties;
    for (const i of n.keys()) this.hasOwnProperty(i) && (e.set(i, this[i]), delete this[i]);
    e.size > 0 && (this._$Ep = e);
  }
  createRenderRoot() {
    const e = this.shadowRoot ?? this.attachShadow(this.constructor.shadowRootOptions);
    return yi(e, this.constructor.elementStyles), e;
  }
  connectedCallback() {
    this.renderRoot ??= this.createRenderRoot(), this.enableUpdating(!0), this._$EO?.forEach((e) => e.hostConnected?.());
  }
  enableUpdating(e) {
  }
  disconnectedCallback() {
    this._$EO?.forEach((e) => e.hostDisconnected?.());
  }
  attributeChangedCallback(e, n, i) {
    this._$AK(e, i);
  }
  _$ET(e, n) {
    const i = this.constructor.elementProperties.get(e), s = this.constructor._$Eu(e, i);
    if (s !== void 0 && i.reflect === !0) {
      const a = (i.converter?.toAttribute !== void 0 ? i.converter : Ne).toAttribute(n, i.type);
      this._$Em = e, a == null ? this.removeAttribute(s) : this.setAttribute(s, a), this._$Em = null;
    }
  }
  _$AK(e, n) {
    const i = this.constructor, s = i._$Eh.get(e);
    if (s !== void 0 && this._$Em !== s) {
      const a = i.getPropertyOptions(s), r = typeof a.converter == "function" ? { fromAttribute: a.converter } : a.converter?.fromAttribute !== void 0 ? a.converter : Ne;
      this._$Em = s;
      const l = r.fromAttribute(n, a.type);
      this[s] = l ?? this._$Ej?.get(s) ?? l, this._$Em = null;
    }
  }
  requestUpdate(e, n, i, s = !1, a) {
    if (e !== void 0) {
      const r = this.constructor;
      if (s === !1 && (a = this[e]), i ??= r.getPropertyOptions(e), !((i.hasChanged ?? vt)(a, n) || i.useDefault && i.reflect && a === this._$Ej?.get(e) && !this.hasAttribute(r._$Eu(e, i)))) return;
      this.C(e, n, i);
    }
    this.isUpdatePending === !1 && (this._$ES = this._$EP());
  }
  C(e, n, { useDefault: i, reflect: s, wrapped: a }, r) {
    i && !(this._$Ej ??= /* @__PURE__ */ new Map()).has(e) && (this._$Ej.set(e, r ?? n ?? this[e]), a !== !0 || r !== void 0) || (this._$AL.has(e) || (this.hasUpdated || i || (n = void 0), this._$AL.set(e, n)), s === !0 && this._$Em !== e && (this._$Eq ??= /* @__PURE__ */ new Set()).add(e));
  }
  async _$EP() {
    this.isUpdatePending = !0;
    try {
      await this._$ES;
    } catch (n) {
      Promise.reject(n);
    }
    const e = this.scheduleUpdate();
    return e != null && await e, !this.isUpdatePending;
  }
  scheduleUpdate() {
    return this.performUpdate();
  }
  performUpdate() {
    if (!this.isUpdatePending) return;
    if (!this.hasUpdated) {
      if (this.renderRoot ??= this.createRenderRoot(), this._$Ep) {
        for (const [s, a] of this._$Ep) this[s] = a;
        this._$Ep = void 0;
      }
      const i = this.constructor.elementProperties;
      if (i.size > 0) for (const [s, a] of i) {
        const { wrapped: r } = a, l = this[s];
        r !== !0 || this._$AL.has(s) || l === void 0 || this.C(s, void 0, a, l);
      }
    }
    let e = !1;
    const n = this._$AL;
    try {
      e = this.shouldUpdate(n), e ? (this.willUpdate(n), this._$EO?.forEach((i) => i.hostUpdate?.()), this.update(n)) : this._$EM();
    } catch (i) {
      throw e = !1, this._$EM(), i;
    }
    e && this._$AE(n);
  }
  willUpdate(e) {
  }
  _$AE(e) {
    this._$EO?.forEach((n) => n.hostUpdated?.()), this.hasUpdated || (this.hasUpdated = !0, this.firstUpdated(e)), this.updated(e);
  }
  _$EM() {
    this._$AL = /* @__PURE__ */ new Map(), this.isUpdatePending = !1;
  }
  get updateComplete() {
    return this.getUpdateComplete();
  }
  getUpdateComplete() {
    return this._$ES;
  }
  shouldUpdate(e) {
    return !0;
  }
  update(e) {
    this._$Eq &&= this._$Eq.forEach((n) => this._$ET(n, this[n])), this._$EM();
  }
  updated(e) {
  }
  firstUpdated(e) {
  }
};
W.elementStyles = [], W.shadowRootOptions = { mode: "open" }, W[se("elementProperties")] = /* @__PURE__ */ new Map(), W[se("finalized")] = /* @__PURE__ */ new Map(), Ci?.({ ReactiveElement: W }), (He.reactiveElementVersions ??= []).push("2.1.2");
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const bt = globalThis, Ut = (t) => t, Pe = bt.trustedTypes, zt = Pe ? Pe.createPolicy("lit-html", { createHTML: (t) => t }) : void 0, yn = "$lit$", H = `lit$${Math.random().toFixed(9).slice(2)}$`, vn = "?" + H, Ei = `<${vn}>`, V = document, le = () => V.createComment(""), ce = (t) => t === null || typeof t != "object" && typeof t != "function", $t = Array.isArray, Ai = (t) => $t(t) || typeof t?.[Symbol.iterator] == "function", qe = `[ 	
\f\r]`, ne = /<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g, Gt = /-->/g, Bt = />/g, F = RegExp(`>|${qe}(?:([^\\s"'>=/]+)(${qe}*=${qe}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`, "g"), Ft = /'/g, jt = /"/g, bn = /^(?:script|style|textarea|title)$/i, $n = (t) => (e, ...n) => ({ _$litType$: t, strings: e, values: n }), o = $n(1), k = $n(2), I = Symbol.for("lit-noChange"), u = Symbol.for("lit-nothing"), Vt = /* @__PURE__ */ new WeakMap(), j = V.createTreeWalker(V, 129);
function _n(t, e) {
  if (!$t(t) || !t.hasOwnProperty("raw")) throw Error("invalid template strings array");
  return zt !== void 0 ? zt.createHTML(e) : e;
}
const Si = (t, e) => {
  const n = t.length - 1, i = [];
  let s, a = e === 2 ? "<svg>" : e === 3 ? "<math>" : "", r = ne;
  for (let l = 0; l < n; l++) {
    const c = t[l];
    let d, h, p = -1, g = 0;
    for (; g < c.length && (r.lastIndex = g, h = r.exec(c), h !== null); ) g = r.lastIndex, r === ne ? h[1] === "!--" ? r = Gt : h[1] !== void 0 ? r = Bt : h[2] !== void 0 ? (bn.test(h[2]) && (s = RegExp("</" + h[2], "g")), r = F) : h[3] !== void 0 && (r = F) : r === F ? h[0] === ">" ? (r = s ?? ne, p = -1) : h[1] === void 0 ? p = -2 : (p = r.lastIndex - h[2].length, d = h[1], r = h[3] === void 0 ? F : h[3] === '"' ? jt : Ft) : r === jt || r === Ft ? r = F : r === Gt || r === Bt ? r = ne : (r = F, s = void 0);
    const m = r === F && t[l + 1].startsWith("/>") ? " " : "";
    a += r === ne ? c + Ei : p >= 0 ? (i.push(d), c.slice(0, p) + yn + c.slice(p) + H + m) : c + H + (p === -2 ? l : m);
  }
  return [_n(t, a + (t[n] || "<?>") + (e === 2 ? "</svg>" : e === 3 ? "</math>" : "")), i];
};
class de {
  constructor({ strings: e, _$litType$: n }, i) {
    let s;
    this.parts = [];
    let a = 0, r = 0;
    const l = e.length - 1, c = this.parts, [d, h] = Si(e, n);
    if (this.el = de.createElement(d, i), j.currentNode = this.el.content, n === 2 || n === 3) {
      const p = this.el.content.firstChild;
      p.replaceWith(...p.childNodes);
    }
    for (; (s = j.nextNode()) !== null && c.length < l; ) {
      if (s.nodeType === 1) {
        if (s.hasAttributes()) for (const p of s.getAttributeNames()) if (p.endsWith(yn)) {
          const g = h[r++], m = s.getAttribute(p).split(H), y = /([.?@])?(.*)/.exec(g);
          c.push({ type: 1, index: a, name: y[2], strings: m, ctor: y[1] === "." ? Ri : y[1] === "?" ? Mi : y[1] === "@" ? Ni : Le }), s.removeAttribute(p);
        } else p.startsWith(H) && (c.push({ type: 6, index: a }), s.removeAttribute(p));
        if (bn.test(s.tagName)) {
          const p = s.textContent.split(H), g = p.length - 1;
          if (g > 0) {
            s.textContent = Pe ? Pe.emptyScript : "";
            for (let m = 0; m < g; m++) s.append(p[m], le()), j.nextNode(), c.push({ type: 2, index: ++a });
            s.append(p[g], le());
          }
        }
      } else if (s.nodeType === 8) if (s.data === vn) c.push({ type: 2, index: a });
      else {
        let p = -1;
        for (; (p = s.data.indexOf(H, p + 1)) !== -1; ) c.push({ type: 7, index: a }), p += H.length - 1;
      }
      a++;
    }
  }
  static createElement(e, n) {
    const i = V.createElement("template");
    return i.innerHTML = e, i;
  }
}
function X(t, e, n = t, i) {
  if (e === I) return e;
  let s = i !== void 0 ? n._$Co?.[i] : n._$Cl;
  const a = ce(e) ? void 0 : e._$litDirective$;
  return s?.constructor !== a && (s?._$AO?.(!1), a === void 0 ? s = void 0 : (s = new a(t), s._$AT(t, n, i)), i !== void 0 ? (n._$Co ??= [])[i] = s : n._$Cl = s), s !== void 0 && (e = X(t, s._$AS(t, e.values), s, i)), e;
}
class Ti {
  constructor(e, n) {
    this._$AV = [], this._$AN = void 0, this._$AD = e, this._$AM = n;
  }
  get parentNode() {
    return this._$AM.parentNode;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  u(e) {
    const { el: { content: n }, parts: i } = this._$AD, s = (e?.creationScope ?? V).importNode(n, !0);
    j.currentNode = s;
    let a = j.nextNode(), r = 0, l = 0, c = i[0];
    for (; c !== void 0; ) {
      if (r === c.index) {
        let d;
        c.type === 2 ? d = new ue(a, a.nextSibling, this, e) : c.type === 1 ? d = new c.ctor(a, c.name, c.strings, this, e) : c.type === 6 && (d = new Pi(a, this, e)), this._$AV.push(d), c = i[++l];
      }
      r !== c?.index && (a = j.nextNode(), r++);
    }
    return j.currentNode = V, s;
  }
  p(e) {
    let n = 0;
    for (const i of this._$AV) i !== void 0 && (i.strings !== void 0 ? (i._$AI(e, i, n), n += i.strings.length - 2) : i._$AI(e[n])), n++;
  }
}
class ue {
  get _$AU() {
    return this._$AM?._$AU ?? this._$Cv;
  }
  constructor(e, n, i, s) {
    this.type = 2, this._$AH = u, this._$AN = void 0, this._$AA = e, this._$AB = n, this._$AM = i, this.options = s, this._$Cv = s?.isConnected ?? !0;
  }
  get parentNode() {
    let e = this._$AA.parentNode;
    const n = this._$AM;
    return n !== void 0 && e?.nodeType === 11 && (e = n.parentNode), e;
  }
  get startNode() {
    return this._$AA;
  }
  get endNode() {
    return this._$AB;
  }
  _$AI(e, n = this) {
    e = X(this, e, n), ce(e) ? e === u || e == null || e === "" ? (this._$AH !== u && this._$AR(), this._$AH = u) : e !== this._$AH && e !== I && this._(e) : e._$litType$ !== void 0 ? this.$(e) : e.nodeType !== void 0 ? this.T(e) : Ai(e) ? this.k(e) : this._(e);
  }
  O(e) {
    return this._$AA.parentNode.insertBefore(e, this._$AB);
  }
  T(e) {
    this._$AH !== e && (this._$AR(), this._$AH = this.O(e));
  }
  _(e) {
    this._$AH !== u && ce(this._$AH) ? this._$AA.nextSibling.data = e : this.T(V.createTextNode(e)), this._$AH = e;
  }
  $(e) {
    const { values: n, _$litType$: i } = e, s = typeof i == "number" ? this._$AC(e) : (i.el === void 0 && (i.el = de.createElement(_n(i.h, i.h[0]), this.options)), i);
    if (this._$AH?._$AD === s) this._$AH.p(n);
    else {
      const a = new Ti(s, this), r = a.u(this.options);
      a.p(n), this.T(r), this._$AH = a;
    }
  }
  _$AC(e) {
    let n = Vt.get(e.strings);
    return n === void 0 && Vt.set(e.strings, n = new de(e)), n;
  }
  k(e) {
    $t(this._$AH) || (this._$AH = [], this._$AR());
    const n = this._$AH;
    let i, s = 0;
    for (const a of e) s === n.length ? n.push(i = new ue(this.O(le()), this.O(le()), this, this.options)) : i = n[s], i._$AI(a), s++;
    s < n.length && (this._$AR(i && i._$AB.nextSibling, s), n.length = s);
  }
  _$AR(e = this._$AA.nextSibling, n) {
    for (this._$AP?.(!1, !0, n); e !== this._$AB; ) {
      const i = Ut(e).nextSibling;
      Ut(e).remove(), e = i;
    }
  }
  setConnected(e) {
    this._$AM === void 0 && (this._$Cv = e, this._$AP?.(e));
  }
}
class Le {
  get tagName() {
    return this.element.tagName;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  constructor(e, n, i, s, a) {
    this.type = 1, this._$AH = u, this._$AN = void 0, this.element = e, this.name = n, this._$AM = s, this.options = a, i.length > 2 || i[0] !== "" || i[1] !== "" ? (this._$AH = Array(i.length - 1).fill(new String()), this.strings = i) : this._$AH = u;
  }
  _$AI(e, n = this, i, s) {
    const a = this.strings;
    let r = !1;
    if (a === void 0) e = X(this, e, n, 0), r = !ce(e) || e !== this._$AH && e !== I, r && (this._$AH = e);
    else {
      const l = e;
      let c, d;
      for (e = a[0], c = 0; c < a.length - 1; c++) d = X(this, l[i + c], n, c), d === I && (d = this._$AH[c]), r ||= !ce(d) || d !== this._$AH[c], d === u ? e = u : e !== u && (e += (d ?? "") + a[c + 1]), this._$AH[c] = d;
    }
    r && !s && this.j(e);
  }
  j(e) {
    e === u ? this.element.removeAttribute(this.name) : this.element.setAttribute(this.name, e ?? "");
  }
}
class Ri extends Le {
  constructor() {
    super(...arguments), this.type = 3;
  }
  j(e) {
    this.element[this.name] = e === u ? void 0 : e;
  }
}
class Mi extends Le {
  constructor() {
    super(...arguments), this.type = 4;
  }
  j(e) {
    this.element.toggleAttribute(this.name, !!e && e !== u);
  }
}
class Ni extends Le {
  constructor(e, n, i, s, a) {
    super(e, n, i, s, a), this.type = 5;
  }
  _$AI(e, n = this) {
    if ((e = X(this, e, n, 0) ?? u) === I) return;
    const i = this._$AH, s = e === u && i !== u || e.capture !== i.capture || e.once !== i.once || e.passive !== i.passive, a = e !== u && (i === u || s);
    s && this.element.removeEventListener(this.name, this, i), a && this.element.addEventListener(this.name, this, e), this._$AH = e;
  }
  handleEvent(e) {
    typeof this._$AH == "function" ? this._$AH.call(this.options?.host ?? this.element, e) : this._$AH.handleEvent(e);
  }
}
class Pi {
  constructor(e, n, i) {
    this.element = e, this.type = 6, this._$AN = void 0, this._$AM = n, this.options = i;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  _$AI(e) {
    X(this, e);
  }
}
const Ii = bt.litHtmlPolyfillSupport;
Ii?.(de, ue), (bt.litHtmlVersions ??= []).push("3.3.3");
const Di = (t, e, n) => {
  const i = n?.renderBefore ?? e;
  let s = i._$litPart$;
  if (s === void 0) {
    const a = n?.renderBefore ?? null;
    i._$litPart$ = s = new ue(e.insertBefore(le(), a), a, void 0, n ?? {});
  }
  return s._$AI(t), s;
};
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const _t = globalThis;
let ae = class extends W {
  constructor() {
    super(...arguments), this.renderOptions = { host: this }, this._$Do = void 0;
  }
  createRenderRoot() {
    const e = super.createRenderRoot();
    return this.renderOptions.renderBefore ??= e.firstChild, e;
  }
  update(e) {
    const n = this.render();
    this.hasUpdated || (this.renderOptions.isConnected = this.isConnected), super.update(e), this._$Do = Di(n, this.renderRoot, this.renderOptions);
  }
  connectedCallback() {
    super.connectedCallback(), this._$Do?.setConnected(!0);
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this._$Do?.setConnected(!1);
  }
  render() {
    return I;
  }
};
ae._$litElement$ = !0, ae.finalized = !0, _t.litElementHydrateSupport?.({ LitElement: ae });
const Oi = _t.litElementPolyfillSupport;
Oi?.({ LitElement: ae });
(_t.litElementVersions ??= []).push("4.2.2");
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const Hi = { attribute: !0, type: String, converter: Ne, reflect: !1, hasChanged: vt }, Li = (t = Hi, e, n) => {
  const { kind: i, metadata: s } = n;
  let a = globalThis.litPropertyMetadata.get(s);
  if (a === void 0 && globalThis.litPropertyMetadata.set(s, a = /* @__PURE__ */ new Map()), i === "setter" && ((t = Object.create(t)).wrapped = !0), a.set(n.name, t), i === "accessor") {
    const { name: r } = n;
    return { set(l) {
      const c = e.get.call(this);
      e.set.call(this, l), this.requestUpdate(r, c, t, !0, l);
    }, init(l) {
      return l !== void 0 && this.C(r, void 0, t, l), l;
    } };
  }
  if (i === "setter") {
    const { name: r } = n;
    return function(l) {
      const c = this[r];
      e.call(this, l), this.requestUpdate(r, c, t, !0, l);
    };
  }
  throw Error("Unsupported decorator location: " + i);
};
function pe(t) {
  return (e, n) => typeof n == "object" ? Li(t, e, n) : ((i, s, a) => {
    const r = s.hasOwnProperty(a);
    return s.constructor.createProperty(a, i), r ? Object.getOwnPropertyDescriptor(s, a) : void 0;
  })(t, e, n);
}
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
function Ui(t) {
  return pe({ ...t, state: !0, attribute: !1 });
}
function zi(t) {
  return t && typeof t == "object" ? t : null;
}
class S extends Error {
  constructor(e, n, i, s = []) {
    super(n), this.code = e, this.field = i, this.problems = s, this.name = "HearthError";
  }
}
const Gi = /^([A-Za-z_][\w.]*): /;
function qt(t) {
  if (t instanceof S) return t;
  const e = t ?? {}, n = typeof e.message == "string" ? e.message : String(t);
  if (typeof e.code == "string" && e.code) {
    const i = e.code === "invalid" ? Gi.exec(n)?.[1] : void 0;
    return new S(e.code, n, i);
  }
  return typeof e.code == "number" ? new S("offline", n) : t instanceof Error ? new S("unknown_error", n) : new S("offline", n);
}
class Bi {
  /** `auth` is read when an upload starts, because Home Assistant swaps it when the token refreshes. */
  constructor(e, n = () => {
  }) {
    this.conn = e, this.auth = n;
  }
  async send(e) {
    try {
      return await this.conn.sendMessagePromise(e);
    } catch (n) {
      throw qt(n);
    }
  }
  status() {
    return this.send({ type: "hearth_crm/crm/status" });
  }
  createCrm() {
    return this.send({ type: "hearth_crm/crm/create" });
  }
  snapshot() {
    return this.send({ type: "hearth_crm/snapshot" });
  }
  /**
   * Calls onChange for every change event, with the notice ({source, entity, entity_id, action}).
   * Resolves to an unsubscribe function.
   */
  async subscribe(e) {
    try {
      return await this.conn.subscribeMessage((n) => e(zi(n)), { type: "hearth_crm/subscribe" }, { resubscribe: !1 });
    } catch (n) {
      throw qt(n);
    }
  }
  create(e, n) {
    return this.send({ type: "hearth_crm/create", kind: e, fields: n });
  }
  update(e, n, i) {
    return this.send({ type: "hearth_crm/update", kind: e, entity_id: n, changes: i });
  }
  remove(e, n) {
    return this.send({ type: "hearth_crm/delete", kind: e, entity_id: n });
  }
  reminderComplete(e) {
    return this.send({ type: "hearth_crm/reminder/complete", entity_id: e });
  }
  /** `data` is the photo as base64, with no data: prefix. */
  setPhoto(e, n, i) {
    return this.send({ type: "hearth_crm/photo/set", kind: e, entity_id: n, data: i });
  }
  clearPhoto(e, n) {
    return this.send({ type: "hearth_crm/photo/clear", kind: e, entity_id: n });
  }
  /** Replaces the group's members with exactly `personIds`. */
  setGroupMembers(e, n) {
    return this.send({ type: "hearth_crm/group/set_members", group_id: e, person_ids: n });
  }
  settingsGet() {
    return this.send({ type: "hearth_crm/settings/get" });
  }
  settingsSet(e) {
    return this.send({ type: "hearth_crm/settings/set", changes: { me_person_id: e } });
  }
  notificationsGet() {
    return this.send({ type: "hearth_crm/notifications/get" });
  }
  /** Only what is mentioned changes. */
  notificationsSet(e) {
    return this.send({ type: "hearth_crm/notifications/set", changes: e });
  }
  /** Refused with code `no_phone` when the owner has no Companion app device. */
  notificationsTest() {
    return this.send({ type: "hearth_crm/notifications/test" });
  }
  googleStatus() {
    return this.send({ type: "hearth_crm/google/status" });
  }
  /** Refused with code `cutover_not_confirmed` until the CRM's cutover is confirmed. */
  googleSetEnabled(e) {
    return this.send({ type: "hearth_crm/google/set_enabled", enabled: e });
  }
  googleSyncNow() {
    return this.send({ type: "hearth_crm/google/sync_now" });
  }
  /** A dry run: local only, no Google call and nothing written. */
  googlePreview() {
    return this.send({ type: "hearth_crm/google/preview" });
  }
  /** Forgets the person's Google link, so the next run creates a fresh contact. */
  googleClearContact(e) {
    return this.send({ type: "hearth_crm/google/clear_contact", entity_id: e });
  }
  async exportBundle(e) {
    return (await this.send({
      type: "call_service",
      domain: "hearth_crm",
      service: "export",
      service_data: { config_entry_id: e },
      return_response: !0
    })).response;
  }
  /**
   * Uploads a bundle into the caller's own CRM (the server picks it from the token's user).
   * Refusals reject with a HearthError whose code is the server's `reason`.
   */
  async importBundle(e, n) {
    const i = this.auth();
    if (!i) throw new S("unknown_error", "Not signed in to Home Assistant.");
    const s = new FormData();
    s.append("file", e, e.name), s.append("replace_existing", n ? "true" : "false");
    let a;
    try {
      i.expired && await i.refreshAccessToken(), a = await fetch("/api/hearth_crm/import", {
        method: "POST",
        headers: { Authorization: `Bearer ${i.data.access_token}` },
        body: s
      });
    } catch (l) {
      throw new S("offline", l instanceof Error ? l.message : String(l));
    }
    if (a.ok) return await a.json();
    let r = null;
    try {
      r = await a.json();
    } catch {
    }
    if (typeof r?.reason == "string") {
      const l = Array.isArray(r.problems) ? r.problems.filter((c) => typeof c == "string") : [];
      throw new S(r.reason, typeof r.message == "string" ? r.message : r.reason, void 0, l);
    }
    throw new S("import_failed", "Import failed unexpectedly; see the Home Assistant log.");
  }
}
const _ = "/hearth";
function Fi(t) {
  const e = t.split("/").filter(Boolean).map(ji), [n, i, s] = e;
  switch (n) {
    case void 0:
      return { name: "home" };
    case "search":
      return { name: "search" };
    case "reach-out":
      return { name: "reachOut" };
    case "add":
      return { name: "add" };
    case "birthdays":
      return { name: "birthdays" };
    case "interactions":
      return { name: "interactions" };
    case "settings":
      return { name: "settings" };
    case "person":
      if (i && s === "edit") return { name: "personEdit", id: i };
      if (i && s === "reminder" && e[3] === "new") return { name: "reminderNew", personId: i };
      if (i && s === "relationship") {
        const a = e[3];
        if (a) return { name: "relationship", personId: i, relId: a === "new" ? null : a };
      }
      if (i) return { name: "person", id: i, sheet: s === "log" ? "log" : null };
      break;
    // Record ids are never "new".
    case "household":
      if (i === "new") return { name: "householdNew" };
      if (i && s === "edit") return { name: "householdEdit", id: i };
      if (i) return { name: "household", id: i };
      break;
    case "group":
      if (i === "new") return { name: "groupNew" };
      if (i && s === "edit") return { name: "groupEdit", id: i };
      if (i) return { name: "group", id: i };
      break;
    case "reminder":
      if (i === "new") return { name: "reminderNewAny" };
      if (i) return { name: "reminder", id: i };
      break;
    case "interaction":
      if (i && s === "reminder" && e[3] === "new") return { name: "interactionReminderNew", interactionId: i };
      if (i) return { name: "interaction", id: i, sheet: s === "edit" ? "edit" : null };
      break;
  }
  return { name: "home" };
}
function ji(t) {
  try {
    return decodeURIComponent(t);
  } catch {
    return t;
  }
}
const R = encodeURIComponent, f = {
  home: () => _,
  search: () => `${_}/search`,
  reachOut: () => `${_}/reach-out`,
  add: () => `${_}/add`,
  birthdays: () => `${_}/birthdays`,
  interactions: () => `${_}/interactions`,
  settings: () => `${_}/settings`,
  person: (t) => `${_}/person/${R(t)}`,
  logInteraction: (t) => `${_}/person/${R(t)}/log`,
  editPerson: (t) => `${_}/person/${R(t)}/edit`,
  newRelationship: (t) => `${_}/person/${R(t)}/relationship/new`,
  relationship: (t, e) => `${_}/person/${R(t)}/relationship/${R(e)}`,
  household: (t) => `${_}/household/${R(t)}`,
  newHousehold: () => `${_}/household/new`,
  editHousehold: (t) => `${_}/household/${R(t)}/edit`,
  group: (t) => `${_}/group/${R(t)}`,
  newGroup: () => `${_}/group/new`,
  editGroup: (t) => `${_}/group/${R(t)}/edit`,
  interaction: (t) => `${_}/interaction/${R(t)}`,
  editInteraction: (t) => `${_}/interaction/${R(t)}/edit`,
  reminder: (t) => `${_}/reminder/${R(t)}`,
  newReminderAny: () => `${_}/reminder/new`,
  newReminder: (t) => `${_}/person/${R(t)}/reminder/new`,
  newInteractionReminder: (t) => `${_}/interaction/${R(t)}/reminder/new`
};
function Vi(t) {
  return t === _ || t.startsWith(`${_}/`) || t.startsWith(`${_}?`);
}
function qi(t) {
  switch (t.name) {
    case "home":
    case "search":
    case "reachOut":
    case "add":
      return t.name;
    default:
      return null;
  }
}
const tt = "hearthDepth";
function nt() {
  const t = history.state?.[tt];
  return typeof t == "number" ? t : 0;
}
function G(t, e = !1) {
  e ? history.replaceState({ [tt]: nt() }, "", t) : history.pushState({ [tt]: nt() + 1 }, "", t), window.dispatchEvent(new Event("location-changed"));
}
function O(t) {
  nt() > 0 ? history.back() : G(t, !0);
}
/**
 * @license
 * Copyright 2018 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const Yt = (t) => t ?? u;
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const Y = { ATTRIBUTE: 1, PROPERTY: 3, BOOLEAN_ATTRIBUTE: 4 }, wn = (t) => (...e) => ({ _$litDirective$: t, values: e });
let xn = class {
  constructor(e) {
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  _$AT(e, n, i) {
    this._$Ct = e, this._$AM = n, this._$Ci = i;
  }
  _$AS(e, n) {
    return this.update(e, n);
  }
  update(e, n) {
    return this.render(...n);
  }
};
/**
 * @license
 * Copyright 2020 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const Yi = (t) => t.strings === void 0, Ki = {}, kn = (t, e = Ki) => t._$AH = e;
/**
 * @license
 * Copyright 2021 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const Wi = wn(class extends xn {
  constructor() {
    super(...arguments), this.key = u;
  }
  render(t, e) {
    return this.key = t, e;
  }
  update(t, [e, n]) {
    return e !== this.key && (kn(t), this.key = e), n;
  }
});
function wt(t) {
  return /* @__PURE__ */ new Date(`${t}T00:00:00Z`);
}
const Ji = new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric", timeZone: "UTC" }), Xi = new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric", year: "numeric", timeZone: "UTC" }), Zi = new Intl.DateTimeFormat("en-US", { month: "long", day: "numeric", year: "numeric", timeZone: "UTC" }), Ie = (t) => Ji.format(wt(t)), Qi = (t) => Xi.format(wt(t)), Cn = (t) => Zi.format(wt(t));
function es(t, e, n, i = !1) {
  if (e) return Ie(t);
  if (i) {
    const a = t.slice(0, 4);
    return n === null ? a : `${a} - ~${n}`;
  }
  const s = `${Ie(t)}, ${t.slice(0, 4)}`;
  return n === null ? s : `${s} - ${n}`;
}
function ts(t) {
  return t === 0 ? "Today" : `In ${t} ${t === 1 ? "day" : "days"}`;
}
function ns(t) {
  return t.trim().split(/\s+/).slice(0, 2).map((e) => e.charAt(0)).join("").toUpperCase();
}
function fe(t, e, n = `${e}s`) {
  return `${t} ${t === 1 ? e : n}`;
}
const is = new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric" });
function ss(t) {
  if (!t || t.messages_total === 0) return null;
  const e = [`${fe(t.messages_30d, "text")} in 30 days`, `${t.messages_365d} in a year`];
  return t.last_message_at && e.push(`last ${is.format(new Date(t.last_message_at))}`), e.join(" · ");
}
const A = (t) => k`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${t}</svg>`, be = (t) => k`<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">${t}</svg>`, w = {
  home: A(k`<path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z"/>`),
  search: A(k`<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>`),
  mic: be(k`<path d="M12 14a3 3 0 0 0 3-3V5a3 3 0 0 0-6 0v6a3 3 0 0 0 3 3zm5-3a5 5 0 0 1-10 0H5a7 7 0 0 0 6 6.92V21h2v-3.08A7 7 0 0 0 19 11z"/>`),
  bell: A(k`<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/>`),
  plusCircle: A(k`<circle cx="12" cy="12" r="9"/><path d="M12 8v8M8 12h8"/>`),
  plus: A(k`<path d="M12 5v14M5 12h14"/>`),
  star: A(k`<path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z"/>`),
  starFill: be(k`<path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z"/>`),
  phone: A(k`<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.5c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z"/>`),
  message: A(k`<path d="M21 12a8.5 8.5 0 0 1-12.4 7.6L3 21l1.4-5.6A8.5 8.5 0 1 1 21 12z"/>`),
  envelope: A(k`<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>`),
  mapPin: A(k`<path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>`),
  globe: A(k`<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>`),
  linkedIn: be(k`<path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9.5h4V21H3zM9.5 9.5h3.8v1.6h.1c.5-1 1.8-2 3.8-2 4 0 4.8 2.6 4.8 6V21h-4v-5.2c0-1.2 0-2.8-1.7-2.8s-2 1.3-2 2.7V21h-4z"/>`),
  facebook: be(k`<path d="M14 8.5V6.8c0-.8.2-1.3 1.4-1.3H17V2.2C16.7 2.1 15.7 2 14.6 2 12.2 2 10.6 3.4 10.6 6.1v2.4H8v3.3h2.6V22H14V11.8h2.6l.4-3.3z"/>`),
  instagram: A(k`<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="0.6" fill="currentColor"/>`),
  pencil: A(k`<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/>`),
  trash: A(k`<path d="M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6"/>`),
  back: A(k`<path d="m15 18-6-6 6-6"/>`),
  refresh: A(k`<path d="M21 12a9 9 0 1 1-2.6-6.4"/><path d="M21 3v6h-6"/>`),
  gear: A(k`<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>`),
  menu: A(k`<path d="M4 6h16M4 12h16M4 18h16"/>`),
  close: A(k`<path d="M6 6l12 12M18 6 6 18"/>`)
};
function C(t, e, n = 42) {
  const i = Math.round(n * 15 / 42);
  return o`<span class="avatar" style="width:${n}px;height:${n}px;font-size:${i}px">
    ${ns(t)}
    ${e ? Wi(
    e,
    o`<img src=${e} alt="" loading="lazy" @error=${(s) => s.target.classList.add("broken")} />`
  ) : u}
  </span>`;
}
function as(t, e = 42, n = 3) {
  const i = t.slice(0, n), s = t.length - i.length, a = Math.round(e / 3);
  return o`<span class="stack" aria-hidden="true">
    ${i.map(
    (r, l) => o`<span style="margin-left:${l === 0 ? 0 : -a}px;z-index:${i.length - l};display:inline-flex"
          >${C(r.name, r.photo_url, e)}</span
        >`
  )}
    ${s > 0 ? o`<span style="margin-left:${-a}px;z-index:${i.length + 1};display:inline-flex"
          ><span class="avatar" style="width:${e}px;height:${e}px;font-size:${Math.round(e * 15 / 42)}px;box-shadow:0 0 0 2px var(--surface)"
            >+${s}</span
          ></span
        >` : u}
  </span>`;
}
function it(t, e) {
  const n = t.contact_status, i = e ?? t.how_i_know_them?.trim() ?? "", s = n.days_since_contact === null ? "—" : `${n.days_since_contact}d ago`;
  return o`<a class="row" href=${f.person(t.id)}>
    ${C(t.name, t.photo_url)}
    <span class="main">
      <div class="name">${t.name}${t.favorite ? o`<span class="star">${w.starFill}</span>` : u}</div>
      ${i ? o`<div class="sub">${i}</div>` : u}
    </span>
    <span class="meta ${n.urgency === "overdue" ? "danger" : ""}">${s}</span>
  </a>`;
}
function rs(t) {
  return t.href ? o`<a
      class="icon-btn ${t.className ?? ""}"
      href=${t.href}
      target=${Yt(t.external ? "_blank" : void 0)}
      rel=${Yt(t.external ? "noopener noreferrer" : void 0)}
      aria-label=${t.label}
      title=${t.label}
      >${t.icon}</a
    >` : o`<button
    class="icon-btn ${t.className ?? ""}"
    @click=${t.onClick}
    ?disabled=${t.disabled ?? !1}
    aria-label=${t.label}
    title=${t.label}
  >
    ${t.icon}
  </button>`;
}
const os = (t) => o`<div class="label list-label">${t}</div>`;
/**
 * @license
 * Copyright 2020 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const x = wn(class extends xn {
  constructor(t) {
    if (super(t), t.type !== Y.PROPERTY && t.type !== Y.ATTRIBUTE && t.type !== Y.BOOLEAN_ATTRIBUTE) throw Error("The `live` directive is not allowed on child or event bindings");
    if (!Yi(t)) throw Error("`live` bindings can only contain a single expression");
  }
  render(t) {
    return t;
  }
  update(t, [e]) {
    if (e === I || e === u) return e;
    const n = t.element, i = t.name;
    if (t.type === Y.PROPERTY) {
      if (e === n[i]) return I;
    } else if (t.type === Y.BOOLEAN_ATTRIBUTE) {
      if (!!e === n.hasAttribute(i)) return I;
    } else if (t.type === Y.ATTRIBUTE && n.getAttribute(i) === e + "") return I;
    return kn(t), e;
  }
});
function q(t, e) {
  return {
    get: (n) => (t.drafts.get(e) ?? {})[n],
    set: (n, i) => t.drafts.patch(e, { [n]: i }),
    error: (n) => En(t.writeError, n)
  };
}
function En(t, e) {
  const n = t?.field;
  if (!t || !n || n !== e && !n.startsWith(`${e}.`)) return null;
  const i = `${n}: `;
  return t.message.startsWith(i) ? t.message.slice(i.length) : t.message;
}
const U = (t) => `field-${t.replace(/_/g, "-")}`, me = (t, e) => {
  const n = t.get(e);
  return typeof n == "string" ? n : "";
}, De = (t) => t.target.value;
function Q(t, e) {
  const n = t.error(e);
  return n ? o`<div class="field-error" role="alert" data-error-for=${e}>${n}</div>` : u;
}
function M(t, e, n, i = {}) {
  return o`<label class="field">
    <span>${n}</span>
    <input
      id=${U(e)}
      name=${e}
      class="input"
      type=${i.type ?? "text"}
      autocomplete=${i.autocomplete ?? "off"}
      maxlength=${i.maxlength ?? 200}
      placeholder=${i.placeholder ?? ""}
      ?required=${i.required ?? !1}
      aria-invalid=${t.error(e) ? "true" : "false"}
      .value=${x(me(t, e))}
      @input=${(s) => t.set(e, De(s))}
    />
    ${Q(t, e)}
  </label>`;
}
function Z(t, e, n, i) {
  return o`<label class="field">
    <span>${n}</span>
    <textarea
      id=${U(e)}
      name=${e}
      class="input"
      maxlength=${i}
      aria-invalid=${t.error(e) ? "true" : "false"}
      .value=${x(me(t, e))}
      @input=${(s) => t.set(e, s.target.value)}
    ></textarea>
    ${Q(t, e)}
  </label>`;
}
function $e(t, e, n) {
  return o`<label class="field">
    <span>${n}</span>
    <input
      id=${U(e)}
      name=${e}
      class="input"
      type="url"
      inputmode="url"
      autocapitalize="off"
      autocomplete="off"
      maxlength="500"
      placeholder="https://"
      aria-invalid=${t.error(e) ? "true" : "false"}
      .value=${x(me(t, e))}
      @input=${(i) => t.set(e, De(i))}
    />
    ${Q(t, e)}
  </label>`;
}
function st(t, e, n) {
  return M(t, e, n, { maxlength: 1e3 });
}
const An = "Enter a 4-digit year (1800–2100).";
function he(t) {
  const e = t.trim();
  if (!/^\d{4}$/.test(e)) return !1;
  const n = Number(e);
  return n >= 1800 && n <= 2100;
}
function ls(t, e, n, i, s) {
  const a = me(t, e), r = t.get(s) === !0;
  return o`<label class="field">
      <span>${n}</span>
      ${r ? o`<input
            id=${U(e)}
            name=${e}
            class="input"
            type="number"
            inputmode="numeric"
            min="1800"
            max="2100"
            step="1"
            placeholder="YYYY"
            aria-invalid=${t.error(e) ? "true" : "false"}
            .value=${x(a)}
            @input=${(l) => t.set(e, De(l))}
          />` : o`<input
            id=${U(e)}
            name=${e}
            class="input"
            type="date"
            aria-invalid=${t.error(e) ? "true" : "false"}
            .value=${x(a)}
            @input=${(l) => {
    const c = De(l);
    t.set(e, c), c || t.set(i, !1);
  }}
          />`}
      ${Q(t, e)}
    </label>
    ${o`<label class="check">
          <input
            id=${U(s)}
            name=${s}
            type="checkbox"
            .checked=${x(r)}
            @change=${(l) => {
    const c = l.target.checked, d = t.get(i) === !0;
    if (t.set(s, c), c) {
      t.set(i, !1);
      const h = !d && /^\d{4}-\d{2}-\d{2}$/.test(a) ? a.slice(0, 4) : "";
      t.set(e, h);
    } else
      t.set(e, "");
  }}
          />
          Year only
        </label>`}
    ${a && !r ? at(t, i, "Year unknown") : u}`;
}
function at(t, e, n) {
  return o`<label class="check">
      <input
        id=${U(e)}
        name=${e}
        type="checkbox"
        .checked=${x(t.get(e) === !0)}
        @change=${(i) => t.set(e, i.target.checked)}
      />
      ${n}
    </label>
    ${Q(t, e)}`;
}
function xt(t, e, n, i) {
  const s = me(t, e);
  return o`<label class="field">
    <span>${n}</span>
    <select
      id=${U(e)}
      name=${e}
      class="input"
      aria-invalid=${t.error(e) ? "true" : "false"}
      .value=${x(s)}
      @change=${(a) => t.set(e, a.target.value)}
    >
      ${i.map((a) => o`<option value=${a.value} ?selected=${a.value === s}>${a.label}</option>`)}
    </select>
    ${Q(t, e)}
  </label>`;
}
const cs = () => ({
  name: "",
  phone: "",
  email: "",
  how_i_know_them: "",
  has_birthday: !1,
  birthday: "",
  birth_year_unknown: !1,
  birth_date_unknown: !1
}), ds = { name: 200, phone: 50, email: 500, how_i_know_them: 2e3 }, Ye = (t) => t.trim() || null, Kt = "add-person";
function hs(t) {
  const e = t.drafts.open(Kt, f.add(), cs), n = (c) => t.drafts.patch(Kt, c), i = e.has_birthday && e.birth_date_unknown && e.birthday.trim() !== "" && !he(e.birthday), s = !e.has_birthday || (e.birth_date_unknown ? he(e.birthday) : e.birthday !== ""), a = e.name.trim() !== "" && s, r = (c, d, h = "text", p = "off") => o`<label class="field">
      <span>${d}</span>
      <input
        id=${`add-${c.replace(/_/g, "-")}`}
        class="input"
        type=${h}
        autocomplete=${p}
        maxlength=${ds[c]}
        .value=${x(e[c])}
        @input=${(g) => n({ [c]: g.target.value })}
      />
    </label>`, l = async () => {
    if (!a) return;
    const c = await t.addPerson({
      name: e.name,
      phone: Ye(e.phone),
      email: Ye(e.email),
      how_i_know_them: Ye(e.how_i_know_them),
      birthday: e.has_birthday ? e.birth_date_unknown ? `${e.birthday.trim()}-01-01` : e.birthday : null,
      birth_year_unknown: e.has_birthday && !e.birth_date_unknown && e.birth_year_unknown,
      birth_date_unknown: e.has_birthday && e.birth_date_unknown
    });
    c && G(f.person(c));
  };
  return {
    title: "Add person",
    back: !1,
    actions: [],
    body: o`<div class="page form">
      ${r("name", "Name")} ${r("phone", "Phone", "tel", "tel")} ${r("email", "Email", "email", "email")}
      ${r("how_i_know_them", "How I know them")}
      <label class="check">
        <input type="checkbox" .checked=${x(e.has_birthday)} @change=${(c) => n({ has_birthday: c.target.checked })} />
        Has a known birthday
      </label>
      ${e.has_birthday ? o`<label class="field">
              <span>Birthday</span>
              ${e.birth_date_unknown ? o`<input
                    id="add-birthday"
                    class="input"
                    type="number"
                    inputmode="numeric"
                    min="1800"
                    max="2100"
                    step="1"
                    placeholder="YYYY"
                    aria-invalid=${i ? "true" : "false"}
                    .value=${x(e.birthday)}
                    @input=${(c) => n({ birthday: c.target.value })}
                  />` : o`<input
                    id="add-birthday"
                    class="input"
                    type="date"
                    .value=${x(e.birthday)}
                    @input=${(c) => n({ birthday: c.target.value })}
                  />`}
              ${i ? o`<div class="field-error" role="alert" data-error-for="birthday">${An}</div>` : u}
            </label>
            <label class="check">
              <input
                id="add-birth-date-unknown"
                type="checkbox"
                .checked=${x(e.birth_date_unknown)}
                @change=${(c) => {
      if (c.target.checked) {
        const h = !e.birth_year_unknown && /^\d{4}-\d{2}-\d{2}$/.test(e.birthday) ? e.birthday.slice(0, 4) : "";
        n({ birth_date_unknown: !0, birth_year_unknown: !1, birthday: h });
      } else
        n({ birth_date_unknown: !1, birthday: "" });
    }}
              />
              Year only
            </label>
            ${e.birth_date_unknown ? u : o`<label class="check">
                  <input
                    id="add-birth-year-unknown"
                    type="checkbox"
                    .checked=${x(e.birth_year_unknown)}
                    @change=${(c) => n({ birth_year_unknown: c.target.checked })}
                  />
                  Year unknown
                </label>`}` : u}
      <button class="btn" ?disabled=${!a || t.busy} @click=${l}>Save</button>
    </div>`
  };
}
const us = new Intl.Collator("en", { numeric: !0, sensitivity: "base" });
function z(t, e) {
  return us.compare(t, e);
}
function rt(t, e) {
  return z(t.name, e.name);
}
function Ue(t) {
  return t.trim().split(/\s+/)[0] ?? "";
}
function ee(t) {
  return t.name_status !== "needs_name" && t.name_status !== "not_a_household" && !!t.name;
}
function D(t) {
  return ee(t) ? t.name : t.name_status === "not_a_household" ? "Not a household" : "Needs a name";
}
function kt(t, e) {
  const n = D(t);
  if (ee(t)) return n;
  const i = t.member_ids.map((s) => e.find((a) => a.id === s)).filter((s) => !!s).map((s) => Ue(s.name)).filter(Boolean);
  return i.length ? `${n} (${i.join(", ")})` : n;
}
function Sn(t, e) {
  return t.filter(
    (n) => n.days_until_birthday !== null && (e === void 0 || n.days_until_birthday <= e)
  ).sort((n, i) => n.days_until_birthday - i.days_until_birthday || z(n.name, i.name));
}
const ps = /^(\d{4})-(\d{2})-(\d{2})$/, fs = 864e5;
function ms(t) {
  const e = ps.exec(t);
  if (!e) throw new Error(`Not a calendar day: ${t}`);
  return Date.UTC(Number(e[1]), Number(e[2]) - 1, Number(e[3]));
}
function gs(t, e) {
  return new Date(ms(t) + e * fs).toISOString().slice(0, 10);
}
const ys = 6;
function vs(t) {
  return t.filter((e) => e.favorite).slice(0, ys);
}
function Tn(t, e, n) {
  const i = new Set(e.map((a) => a.id)), { since: s } = n;
  return t.filter((a) => (s === void 0 || a.date >= s) && a.person_ids.some((r) => i.has(r))).sort(Rn).slice(0, n.limit);
}
function bs(t, e) {
  return t.filter((n) => n.person_ids.includes(e)).sort(Rn);
}
function Rn(t, e) {
  return t.date === e.date ? 0 : t.date > e.date ? -1 : 1;
}
function ze(t, e) {
  const n = /* @__PURE__ */ new Map();
  for (const i of e) n.has(i.id) || n.set(i.id, i);
  return t.person_ids.flatMap((i) => {
    const s = n.get(i);
    return s ? [s] : [];
  });
}
function $s(t) {
  const e = (s) => Ue(s.name) || s.name, [n, i] = t;
  return n ? i ? t.length === 2 ? `${e(n)} & ${e(i)}` : `${e(n)} and ${t.length - 1} others` : n.name : "";
}
function $(t) {
  if (!t.snapshot) throw new Error("No snapshot to draw from");
  return t.snapshot;
}
function B(t) {
  return { title: null, back: !0, actions: [], body: o`<div class="empty">This ${t} no longer exists.</div>` };
}
const ge = {
  title: null,
  back: !0,
  actions: [],
  body: o`<div class="center"><div><div class="spinner"></div></div></div>`
};
function Mn(t, e) {
  const n = e.length === 1 ? e[0] : void 0, i = o`${as(e)}<span class="name" style="flex:1;min-width:0"
      >${$s(e)}</span
    >`;
  return o`<div class="row" style="flex-direction:column;align-items:stretch;gap:2px">
    <a
      href=${n ? f.person(n.id) : f.interaction(t.id)}
      style="display:flex;align-items:center;gap:12px"
      >${i}</a
    >
    <a href=${f.interaction(t.id)} style="display:flex;gap:12px">
      <span class="sub" style="flex:1">${t.summary}</span>
      <span class="meta">${Ie(t.date)}</span>
    </a>
  </div>`;
}
function _s(t) {
  return o`<a class="row" href=${f.person(t.id)}>
    ${C(t.name, t.photo_url)}
    <span class="main">
      <div class="name">${t.name}</div>
      <div class="sub">${ts(t.days_until_birthday ?? 0)}</div>
    </span>
  </a>`;
}
function ws(t) {
  const { people: e, interactions: n, today: i } = $(t), s = vs(e), a = Sn(e, 30).slice(0, 3), r = Tn(n, e, { since: gs(i, -30), limit: 10 });
  return {
    title: "Hearth",
    back: !1,
    actions: [{ icon: w.gear, label: "Settings", href: f.settings() }],
    body: o`<div class="page">
      ${s.length ? o`<div class="list favorites" style="display:grid;grid-template-columns:repeat(3,1fr);gap:16px 12px;padding:16px">
            ${s.map(
      (l) => o`<a href=${f.person(l.id)} style="display:grid;justify-items:center;gap:6px;min-width:0">
                ${C(l.name, l.photo_url, 56)}
                <span class="fav-name" style="font-weight:600;font-size:12px;max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap"
                  >${Ue(l.name)}</span
                >
              </a>`
    )}
          </div>` : u}

      <div class="section">
        <div class="section-head"><h2>Upcoming</h2><a href=${f.birthdays()}>See all</a></div>
        <div class="list">
          ${a.length ? a.map(_s) : o`<div class="empty">No birthdays in the next 30 days.</div>`}
        </div>
      </div>

      <div class="section">
        <!-- "See more", not "See all": that list caps at 25. -->
        <div class="section-head"><h2>Recent</h2><a href=${f.interactions()}>See more</a></div>
        <div class="list">
          ${r.length ? r.map((l) => Mn(l, ze(l, e))) : o`<div class="empty">Nothing logged in the last 30 days.</div>`}
        </div>
      </div>
    </div>`
  };
}
function xs(t) {
  const e = Sn($(t).people);
  return {
    title: "Birthdays",
    back: !0,
    actions: [],
    body: o`<div class="page list">
      ${e.length ? e.map((n) => {
      const i = n.days_until_birthday ?? 0;
      return o`<a class="row" href=${f.person(n.id)}>
              ${C(n.name, n.photo_url)}
              <span class="main"><div class="name">${n.name}</div></span>
              <span class="meta">${i === 0 ? "Today" : `${i}d`}</span>
            </a>`;
    }) : o`<div class="empty">No birthdays yet.</div>`}
    </div>`
  };
}
function ks(t) {
  const { people: e, interactions: n } = $(t), i = Tn(n, e, { limit: 25 });
  return {
    title: "Recent",
    back: !0,
    actions: [],
    body: o`<div class="page list">
      ${i.length ? i.map((s) => Mn(s, ze(s, e))) : o`<div class="empty">No interactions yet.</div>`}
    </div>`
  };
}
function N(t) {
  return o`<div class="sheet-backdrop" style="align-items:center">
    <div class="dialog" role="alertdialog" aria-label=${t.title}>
      <div class="h-serif" style="font-size:17px">${t.title}</div>
      ${t.lines.map((e) => o`<div class="muted" style="font-size:12.5px">${e}</div>`)}
      <div class="actions">
        <button class="btn secondary" @click=${t.onCancel}>Cancel</button>
        <button class="btn danger" ?disabled=${t.busy ?? !1} @click=${t.onConfirm}>${t.confirmLabel}</button>
      </div>
    </div>
  </div>`;
}
function Wt(t) {
  return t.birthday && !t.birth_year_unknown ? t.birthday : null;
}
function Nn(t, e) {
  const n = Wt(t), i = Wt(e);
  return n && i && n !== i ? n < i ? -1 : 1 : n && !i ? -1 : !n && i ? 1 : z(t.name, e.name);
}
const Pn = [
  "Grandparent",
  "Parent",
  "Parent-in-law",
  "Pibling",
  "Spouse",
  "Partner",
  "Ex-Spouse",
  "Sibling",
  "Sibling-in-law",
  "Child",
  "Child-in-law",
  "Nibling",
  "Grandchild",
  "Friend",
  "College Friend",
  "Neighbor",
  "Coworker",
  "Former Coworker",
  "Mentor",
  "Mentee",
  "Employer",
  "Employee",
  "Extended Family",
  "In-Law",
  "Other"
], Cs = new Map(Pn.map((t, e) => [t, e]));
function Jt(t) {
  return (t === null ? void 0 : Cs.get(t)) ?? Pn.length;
}
function Es(t) {
  return [...t].sort((e, n) => {
    const i = Jt(e.connectionType) - Jt(n.connectionType);
    return i !== 0 ? i : Nn(e.person, n.person);
  });
}
const re = { parent: 0, unplaced: 1, child: 2 };
function As(t, e) {
  const n = new Set(t), i = /* @__PURE__ */ new Set(), s = /* @__PURE__ */ new Set(), a = (l, c) => {
    c === "Parent" ? i.add(l) : c === "Child" && s.add(l);
  };
  for (const l of e)
    !n.has(l.person_a_id) || !n.has(l.person_b_id) || (a(l.person_b_id, l.type), a(l.person_a_id, l.inverse_type));
  const r = /* @__PURE__ */ new Map();
  for (const l of t)
    i.has(l) ? r.set(l, re.parent) : s.has(l) ? r.set(l, re.child) : r.set(l, re.unplaced);
  return r;
}
function Ct(t, e, n, i) {
  const s = As(e, n);
  return [...t].sort((a, r) => {
    const l = i(a), c = i(r), d = s.get(l.id) ?? re.unplaced, h = s.get(c.id) ?? re.unplaced;
    return d !== h ? d - h : Nn(l, c);
  });
}
function Ge(t, e) {
  return t.person_a_id === t.person_b_id ? null : t.person_a_id === e ? { otherId: t.person_b_id, type: t.type } : t.person_b_id === e ? { otherId: t.person_a_id, type: t.inverse_type } : null;
}
function Ss(t) {
  return t.householdMembers.length === 0 && t.others.length === 0 && t.groups.length === 0;
}
function Ts(t, e) {
  const { people: n, households: i, groups: s, relationships: a, excludedId: r } = e, l = /* @__PURE__ */ new Map();
  for (const b of n) l.has(b.id) || l.set(b.id, b);
  const c = /* @__PURE__ */ new Map(), d = [];
  for (const b of a) {
    const v = Ge(b, t);
    !v || v.otherId === r || c.has(v.otherId) || (c.set(v.otherId, { type: v.type, relationshipId: b.id }), d.push(v.otherId));
  }
  const h = (b) => {
    const v = l.get(b), T = c.get(b);
    return v ? { person: v, connectionType: T?.type ?? null, relationshipId: T?.relationshipId ?? null } : null;
  }, p = /* @__PURE__ */ new Set([t]), g = i.find((b) => b.member_ids.includes(t)) ?? null, m = [];
  for (const b of g?.member_ids ?? []) {
    if (b === r || p.has(b)) continue;
    p.add(b);
    const v = h(b);
    v && m.push(v);
  }
  const y = Ct(m, g?.member_ids ?? [], a, (b) => b.person), E = Es(
    d.filter((b) => !p.has(b)).map(h).filter((b) => b !== null)
  );
  return {
    // Dropped when nobody is left to list under it, so the view never draws a household
    // heading over an empty group.
    household: y.length === 0 ? null : g,
    householdMembers: y,
    others: E,
    groups: s.filter((b) => b.member_ids.includes(t)).sort((b, v) => z(b.name, v.name))
  };
}
function Et(t, e, n) {
  const i = [...e].sort(rt);
  if (t === "") return { direct: i, connected: [] };
  const s = t.toLocaleLowerCase(), a = i.filter((h) => h.name.toLocaleLowerCase().includes(s)), r = new Map(a.map((h) => [h.id, h])), l = /* @__PURE__ */ new Map();
  for (const h of i) l.has(h.id) || l.set(h.id, h);
  const c = [], d = new Set(r.keys());
  for (const h of n) {
    const p = [h.person_a_id, h.person_b_id].find((E) => r.has(E));
    if (p === void 0) continue;
    const g = Ge(h, p);
    if (!g || d.has(g.otherId)) continue;
    d.add(g.otherId);
    const m = l.get(g.otherId), y = r.get(p);
    !m || !y || c.push({ person: m, reason: `${g.type} of ${y.name}` });
  }
  return { direct: a, connected: c.sort((h, p) => rt(h.person, p.person)) };
}
const Rs = 8, Ms = 200;
function ye(t, e) {
  const { people: n, relationships: i } = $(t), s = `picker:${e.id}`, a = t.drafts.open(s, e.path, () => ({ query: "" })).query, r = e.selected ?? [], l = /* @__PURE__ */ new Set([...e.exclude ?? [], ...r]), c = r.map((y) => n.find((E) => E.id === y)).filter((y) => !!y), d = a.trim(), h = [];
  if (d) {
    const y = Et(d, n, i);
    for (const E of y.direct) h.push({ person: E });
    for (const E of y.connected) h.push(E);
  }
  const p = h.filter((y) => !l.has(y.person.id)).slice(0, Rs), g = (y) => {
    t.drafts.patch(s, { query: "" }), e.onPick(y);
  }, m = () => {
    t.drafts.patch(s, { query: "" }), e.onCreate?.(d);
  };
  return o`<div class="field person-picker">
    <label for=${e.id}><span>${e.label}</span></label>
    ${c.length ? o`<div class="chips">
          ${c.map(
    (y) => o`<span class="chip">
              ${C(y.name, y.photo_url, 18)} ${y.name}
              ${e.onRemove ? o`<button
                    class="chip-remove"
                    aria-label=${`Remove ${y.name}`}
                    title=${`Remove ${y.name}`}
                    ?disabled=${e.disabled ?? !1}
                    @click=${() => e.onRemove(y.id)}
                  >
                    ×
                  </button>` : u}
            </span>`
  )}
        </div>` : u}
    <input
      id=${e.id}
      class="input"
      type="search"
      placeholder="Search people"
      autocomplete="off"
      .value=${x(a)}
      @input=${(y) => t.drafts.patch(s, { query: y.target.value })}
    />
    ${d ? o`<div class="list">
          ${p.length ? p.map(
    ({ person: y, reason: E }) => o`<button
                  class="row picker-choice"
                  ?disabled=${e.disabled ?? !1}
                  @click=${() => g(y.id)}
                >
                  ${C(y.name, y.photo_url)}
                  <span class="main">
                    <div class="name">${y.name}</div>
                    ${E ? o`<div class="sub">${E}</div>` : u}
                  </span>
                </button>`
  ) : o`<div class="empty">No one matches “${d}”.</div>`}
          ${e.onCreate ? o`<button
                class="row picker-create"
                ?disabled=${(e.disabled ?? !1) || d.length > Ms}
                @click=${m}
              >
                <span class="main"><div class="name accent">Create “${d}”</div></span>
              </button>` : u}
        </div>` : u}
  </div>`;
}
const Ns = "08:00", Ps = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
function Be(t) {
  const [e, n, i] = t.split("-").map(Number);
  return [e, n, i];
}
function In(t, e, n) {
  return `${String(t).padStart(4, "0")}-${String(e).padStart(2, "0")}-${String(n).padStart(2, "0")}`;
}
function Xt(t, e) {
  const [n, i, s] = Be(t), a = new Date(Date.UTC(n, i - 1, s + e));
  return In(a.getUTCFullYear(), a.getUTCMonth() + 1, a.getUTCDate());
}
function Ke(t, e) {
  const [n, i, s] = Be(t), a = n * 12 + (i - 1) + e, r = Math.floor(a / 12), l = a % 12 + 1, c = new Date(Date.UTC(r, l, 0)).getUTCDate();
  return In(r, l, Math.min(s, c));
}
function Is(t, e) {
  let n;
  switch (t) {
    case "someday":
      return null;
    case "tomorrow":
      n = Xt(e, 1);
      break;
    case "next_week": {
      const [i, s, a] = Be(e), r = new Date(Date.UTC(i, s - 1, a)).getUTCDay();
      n = Xt(e, (8 - r) % 7 || 7);
      break;
    }
    case "month":
      n = Ke(e, 1);
      break;
    case "quarter":
      n = Ke(e, 3);
      break;
    case "year":
      n = Ke(e, 12);
      break;
  }
  return `${n}T${Ns}`;
}
function At(t, e) {
  return t === 1 ? `Every ${e}` : `Every ${t} ${e}s`;
}
function Zt(t) {
  const [, e, n] = Be(t);
  return `${Ps[e - 1]} ${n}`;
}
function Ds(t) {
  const [e, n] = t.split(":").map(Number);
  return `${e % 12 || 12}:${String(n).padStart(2, "0")} ${e < 12 ? "AM" : "PM"}`;
}
function Dn(t, e) {
  return t.due_date ? t.state === "overdue" ? `Overdue · ${Zt(t.due_date)}` : t.state === "due_today" || t.due_date === e ? t.due_time ? `Today ${Ds(t.due_time)}` : "Today" : Zt(t.due_date) : "Someday";
}
function Os(t) {
  const e = t.filter((s) => s.state !== "done"), n = (s) => `${s.due_date ?? ""}T${s.due_time ?? ""}`, i = (s, a) => n(s).localeCompare(n(a));
  return {
    due: e.filter((s) => s.state === "overdue" || s.state === "due_today").sort(i),
    upcoming: e.filter((s) => s.state === "upcoming").sort(i),
    someday: e.filter((s) => s.state === "someday")
  };
}
const St = "08:00", Hs = 2e4, ot = 999, Ls = [
  { pick: "tomorrow", label: "Tomorrow" },
  { pick: "next_week", label: "Next week" },
  { pick: "month", label: "In a month" },
  { pick: "quarter", label: "In a quarter" },
  { pick: "year", label: "In a year" },
  { pick: "someday", label: "Someday" },
  { pick: "custom", label: "Custom" }
], Us = { day: "Days", week: "Weeks", month: "Months", year: "Years" };
function On() {
  return { note: "", pick: null, date: "", time: St, repeat_every: "1", repeat_unit: "" };
}
function zs(t) {
  return {
    note: t.note ?? "",
    pick: t.due_date ? "custom" : "someday",
    date: t.due_date ?? "",
    time: t.due_time ?? St,
    repeat_every: String(t.repeat_every ?? 1),
    repeat_unit: t.repeat_unit ?? ""
  };
}
function Hn(t) {
  const e = Number(t);
  return Number.isInteger(e) && e >= 1 && e <= ot ? e : null;
}
function oe(t) {
  if (!t.pick) return null;
  const e = t.note.trim() || null;
  if (t.pick === "someday") return { note: e, due_at: null, repeat_every: null, repeat_unit: null };
  if (!t.date || !t.time) return null;
  const n = `${t.date}T${t.time}`;
  if (!t.repeat_unit) return { note: e, due_at: n, repeat_every: null, repeat_unit: null };
  const i = Hn(t.repeat_every);
  return i === null ? null : { note: e, due_at: n, repeat_every: i, repeat_unit: t.repeat_unit };
}
function Gs(t, e) {
  return {
    get: (n) => (t.get(e) ?? {})[n],
    set: (n, i) => t.set(e, { ...t.get(e) ?? {}, [n]: i }),
    error: (n) => t.error(n)
  };
}
function Ln(t, e, n, i = !1) {
  const s = t.get("pick"), a = (p) => {
    if (t.set("pick", p), p === "custom") return;
    const g = Is(p, e);
    t.set("date", g ? g.slice(0, 10) : ""), t.set("time", g ? g.slice(11) : St), t.set("repeat_unit", "");
  }, r = String(t.get("repeat_unit") ?? ""), l = String(t.get("repeat_every") ?? ""), c = Hn(l), d = (p) => String(t.get(p) ?? ""), h = (p) => (g) => t.set(p, g.target.value);
  return o`${Z(t, "note", "Note", Hs)}
    <div class="field">
      <span>Remind me</span>
      <div class="pills" style="flex-wrap:wrap">
        ${Ls.map(
    (p) => o`<button
            class="pill ${s === p.pick ? "on" : ""}"
            aria-pressed=${s === p.pick ? "true" : "false"}
            ?disabled=${i}
            @click=${() => a(p.pick)}
          >
            ${p.label}
          </button>`
  )}
      </div>
    </div>
    ${s === "custom" ? o`<label class="field">
            <span>Date</span>
            <input id="field-date" name="date" class="input" type="date" .value=${x(d("date"))} @input=${h("date")} />
          </label>
          <label class="field">
            <span>Time</span>
            <input id="field-time" name="time" class="input" type="time" .value=${x(d("time"))} @input=${h("time")} />
          </label>
          ${xt(t, "repeat_unit", "Repeat", [
    { value: "", label: "Doesn't repeat" },
    ...n.map((p) => ({ value: p, label: Us[p] ?? p }))
  ])}
          ${r ? o`<label class="field">
                <span>Every</span>
                <input id="field-repeat-every" name="repeat_every" class="input" type="number" inputmode="numeric" min="1" max=${ot}
                  aria-invalid=${c === null ? "true" : "false"} .value=${x(l)} @input=${h("repeat_every")} />
                <div class="muted" style="font-size:12px">${c === null ? `A number from 1 to ${ot}` : At(c, r)}</div>
              </label>` : u}` : u}`;
}
const Bs = "https://claude.ai/new";
function Fs(t, e, n, i) {
  return t.drafts.open(e, n, () => {
    const { interaction_types: s, today: a } = $(t);
    return {
      type: i?.type ?? s[0] ?? "",
      date: i?.date ?? a,
      summary: i?.summary ?? "",
      notes: i?.notes ?? "",
      reminder: null
    };
  });
}
const Qt = (t) => ({
  type: t.type,
  date: t.date,
  summary: t.summary.trim(),
  notes: t.notes.trim() || null
});
function Un(t, e, n) {
  const i = n ? `edit:${n.id}` : `log:${e.id}`, s = Fs(t, i, n ? f.editInteraction(n.id) : f.logInteraction(e.id), n), a = $(t).interaction_types, r = () => {
    t.drafts.drop(i), O(n ? f.interaction(n.id) : f.person(e.id));
  }, l = (m) => t.drafts.patch(i, m), c = !s.reminder || oe(s.reminder) !== null && $(t).people.some((m) => m.id === s.reminder?.person), d = s.summary.trim() !== "" && s.date !== "" && s.type !== "" && c, h = (m) => En(t.writeError, m), p = (m) => {
    const y = h(m);
    return y ? o`<div class="field-error" role="alert" data-error-for=${m}>${y}</div>` : u;
  }, g = async () => {
    if (!d) return;
    const m = Qt(s), y = t.drafts.base(i);
    if (n) {
      await t.updateInteraction(n.id, m, y && Qt(y)) && r();
      return;
    }
    const E = await t.createInteraction({ person_ids: [e.id], ...m });
    if (E === null) return;
    const b = s.reminder && oe(s.reminder);
    b && s.reminder && await t.addReminder({ person_id: s.reminder.person, interaction_id: E, ...b }), r();
  };
  return o`<div class="sheet-backdrop" @click=${(m) => m.target === m.currentTarget && r()}>
    <div class="sheet" role="dialog" aria-label=${n ? "Edit interaction" : "Log interaction"}>
      <div class="topbar">
        <button class="icon-btn" style="padding:0 12px" @click=${r}>Cancel</button>
        <span class="title" style="text-align:center">${n ? "Edit" : "Log"}</span>
        <button class="icon-btn accent" style="padding:0 12px;font-weight:600" ?disabled=${!d || t.busy} @click=${g}>
          Save
        </button>
      </div>
      <div class="sheet-body">
        <div class="form">
          <div class="field">
            <span>Person</span>
            <div style="display:flex;align-items:center;gap:10px">${C(e.name, e.photo_url, 26)} ${e.name}</div>
          </div>
          <div class="field">
            <span>Type</span>
            <div class="pills">
              ${a.map(
    (m) => o`<button
                  class="pill ${s.type === m ? "on" : ""}"
                  aria-pressed=${s.type === m ? "true" : "false"}
                  @click=${() => l({ type: m })}
                >
                  ${m}
                </button>`
  )}
            </div>
          </div>
          <label class="field">
            <span>Date</span>
            <input id="log-date" class="input" type="date" required .value=${x(s.date)}
              @input=${(m) => l({ date: m.target.value })} />
          </label>
          <label class="field">
            <span>Summary</span>
            <input id="log-summary" class="input" maxlength="300" aria-invalid=${h("summary") ? "true" : "false"}
              .value=${x(s.summary)} @input=${(m) => l({ summary: m.target.value })} />
            ${p("summary")}
          </label>
          <label class="field">
            <span>Notes</span>
            <textarea id="log-notes" class="input" maxlength="20000" aria-invalid=${h("notes") ? "true" : "false"}
              .value=${x(s.notes)} @input=${(m) => l({ notes: m.target.value })}></textarea>
            ${p("notes")}
          </label>
          ${js(t, i, s, n, e)}
          <a href=${Bs} target="_blank" rel="noopener noreferrer" style="display:grid;justify-items:center;gap:8px;padding:8px 0">
            <span class="action primary" style="width:44px;height:44px;border-radius:50%">${w.mic}</span>
            <span class="muted" style="font-size:11.5px">Or tell Claude about it, and it logs it in Hearth for you.</span>
          </a>
        </div>
      </div>
    </div>
  </div>`;
}
function js(t, e, n, i, s) {
  if (i) return u;
  const a = (p) => t.drafts.patch(e, { reminder: p });
  if (!n.reminder) return o`<button class="btn secondary" @click=${() => a({ ...On(), person: s.id })}>Add reminder</button>`;
  const { people: r, today: l, reminder_units: c } = $(t), d = Gs(q(t, e), "reminder"), h = r.find((p) => p.id === n.reminder?.person);
  return o`<div class="label">Reminder</div>
    ${ye(t, {
    id: "log-reminder-person",
    label: "For",
    path: f.logInteraction(s.id),
    selected: h ? [h.id] : [],
    onPick: (p) => d.set("person", p),
    onRemove: () => d.set("person", ""),
    disabled: t.busy
  })}
    ${Ln(d, l, c, t.busy)}
    <button class="btn secondary" @click=${() => a(null)}>Remove reminder</button>`;
}
function zn(t, e, n, i) {
  const s = e.state !== "done", a = s ? Dn(e, n) : "Done", r = e.repeat_every && e.repeat_unit ? ` · ${At(e.repeat_every, e.repeat_unit)}` : "";
  return o`<div class="row reminder-row">
    ${i ? C(i.name, i.photo_url) : u}
    <a class="main" href=${f.reminder(e.id)}>
      ${i ? o`<div class="sub">${i.name}</div>` : u}
      <div class="name">${e.note || "Reminder"}</div>
      <div class="sub" style=${e.state === "overdue" ? "color:var(--danger)" : ""}>${a}${r}</div>
    </a>
    ${s ? o`<button class="pill" aria-label=${`Done: ${e.note || "Reminder"}`} ?disabled=${t.busy} @click=${() => void t.completeReminder(e.id)}>Done</button>` : u}
  </div>`;
}
function Gn(t, e, n, i) {
  if (!e.length) return u;
  const { today: s } = $(t);
  return o`<div class="label" style=${n}>Reminders</div>
    <div class="card" style=${i}>${e.map((a) => zn(t, a, s))}</div>`;
}
function Vs(t, e, n) {
  return [
    n ? { icon: w.pencil, label: "Edit", href: f.editInteraction(e.id) } : { icon: w.pencil, label: "Edit", disabled: !0 },
    {
      icon: w.trash,
      label: "Delete interaction",
      onClick: () => t.drafts.put(Tt(e.id), f.interaction(e.id), {})
    }
  ];
}
const Tt = (t) => `confirm-delete:interaction:${t}`;
function qs(t, e, n) {
  const i = Tt(e.id);
  return N({
    title: "Delete this interaction?",
    lines: [`“${e.summary}” on ${Cn(e.date)} is removed for good. This can't be undone.`],
    confirmLabel: "Delete",
    busy: t.busy,
    onCancel: () => t.drafts.drop(i),
    onConfirm: async () => {
      await t.deleteInteraction(e.id) && (t.drafts.drop(i), O(n ? f.person(n.id) : f.home()));
    }
  });
}
function Bn(t, e, n) {
  const { interactions: i, people: s, reminders: a } = $(t), r = i.find((d) => d.id === e);
  if (!r) return B("interaction");
  const l = ze(r, s), c = l[0];
  return {
    title: null,
    back: !0,
    actions: Vs(t, r, c),
    body: o`<div class="page" style="padding:20px;display:grid;gap:18px">
      ${l.length ? o`<div style="display:grid;gap:12px">
            ${l.length > 1 ? o`<div class="label">People</div>` : u}
            ${l.map(
      (d) => o`<a href=${f.person(d.id)} style="display:flex;align-items:center;gap:12px">
                ${C(d.name, d.photo_url)}<span class="accent" style="font-weight:600;font-size:15px">${d.name}</span>
              </a>`
    )}
          </div>` : u}
      <div>
        <div class="label">${Cn(r.date)}</div>
        <div class="mono accent" style="font-size:10.5px">${r.type}</div>
      </div>
      <div class="h-serif" style="font-size:19px">${r.summary}</div>
      ${r.notes ? o`<div><div class="label" style="margin-bottom:6px">Notes</div><div style="white-space:pre-wrap">${r.notes}</div></div>` : u}
      <div>
        ${Gn(t, a.filter((d) => d.interaction_id === r.id), "margin-bottom:6px", "margin:0;padding:0")}
        <a class="accent" href=${f.newInteractionReminder(r.id)} style="display:block;font-size:12.5px;padding:8px 0">Add reminder</a>
      </div>
    </div>`,
    overlay: o`${n === "edit" && c ? Un(t, c, r) : u}${t.drafts.get(Tt(e)) ? qs(t, r, c) : u}`
  };
}
const Fn = "That file isn't a photo Hearth can use.", Ys = 4e6;
class ie extends Error {
  constructor(e = Fn) {
    super(e), this.name = "PhotoUnusable";
  }
}
const jn = {
  decode: (t) => createImageBitmap(t, { imageOrientation: "from-image" }),
  async encode(t, e, n, i) {
    const s = t;
    if (typeof OffscreenCanvas < "u") {
      const r = new OffscreenCanvas(e, n);
      return en(r.getContext("2d"), s, e, n), r.convertToBlob({ type: "image/jpeg", quality: i });
    }
    const a = document.createElement("canvas");
    return a.width = e, a.height = n, en(a.getContext("2d"), s, e, n), new Promise(
      (r, l) => a.toBlob((c) => c ? r(c) : l(new Error("encoding failed")), "image/jpeg", i)
    );
  }
};
function en(t, e, n, i) {
  if (!t) throw new Error("no 2d canvas");
  t.fillStyle = "white", t.fillRect(0, 0, n, i), t.drawImage(e, 0, 0, n, i);
}
function Ks(t) {
  let e = "";
  for (let i = 0; i < t.length; i += 32768) e += String.fromCharCode(...t.subarray(i, i + 32768));
  return btoa(e);
}
async function Ws(t, e = 1024, n = 0.85, i = jn) {
  let s;
  try {
    s = await i.decode(t);
  } catch {
    throw new ie();
  }
  try {
    const { width: a, height: r } = s;
    if (!(a > 0 && r > 0)) throw new ie();
    const l = Math.min(1, e / Math.max(a, r)), c = Math.max(1, Math.round(a * l)), d = Math.max(1, Math.round(r * l));
    let h;
    try {
      h = await i.encode(s, c, d, n);
    } catch {
      throw new ie();
    }
    let p;
    try {
      p = Ks(new Uint8Array(await h.arrayBuffer()));
    } catch {
      throw new ie();
    }
    if (p.length > Ys) throw new ie();
    return p;
  } finally {
    s.close?.();
  }
}
async function Js(t, e, n, i, s = jn) {
  if (t.shrinkingPhoto) return !1;
  let a;
  t.setShrinkingPhoto(!0);
  try {
    a = await Ws(i, 1024, 0.85, s);
  } catch {
    return t.showToast(Fn), !1;
  } finally {
    t.setShrinkingPhoto(!1);
  }
  return t.setPhoto(e, n, a);
}
function Vn(t, e, n, i) {
  return o`<input class="file-input" type="file" accept="image/*" ?disabled=${i} @change=${(a) => {
    const r = a.target, l = r.files?.[0];
    r.value = "", l && Js(t, e, n, l);
  }} />`;
}
const qn = (t) => t.busy || t.shrinkingPhoto;
function Rt(t, e) {
  const { kind: n, id: i, name: s, photoUrl: a } = e, r = qn(t);
  return o`<div class="photo-picker">
    ${C(s, a, 76)}
    <div class="actions">
      <label class="btn secondary file-btn" aria-disabled=${r ? "true" : "false"}>
        ${t.shrinkingPhoto ? "Preparing photo…" : a ? "Change photo" : "Add photo"} ${Vn(t, n, i, r)}
      </label>
      ${a ? o`<button class="btn secondary" ?disabled=${r} @click=${() => void t.clearPhoto(n, i)}>Remove photo</button>` : u}
    </div>
  </div>`;
}
function Xs(t, e, n = 76) {
  const { kind: i, id: s, name: a, photoUrl: r } = e, l = qn(t), c = r ? "Change photo" : "Add photo";
  return o`<label class="file-btn photo-tap" aria-label=${c} title=${c} aria-disabled=${l ? "true" : "false"}>
    ${C(a, r, n)} ${Vn(t, i, s, l)}
  </label>`;
}
function Mt(t, e) {
  const n = /* @__PURE__ */ new Map();
  for (const a of e) n.has(a.id) || n.set(a.id, a);
  const i = /* @__PURE__ */ new Set(), s = [];
  for (const a of t) {
    if (i.has(a)) continue;
    i.add(a);
    const r = n.get(a);
    r && s.push(r);
  }
  return s.sort(rt);
}
const Yn = (t) => `edit:group:${t}`, _e = "edit:group:new", lt = (t) => `confirm-delete:group:${t}`, We = (t, e) => o`<div class="label form-section">${t}</div>
    ${e}`;
function Kn(t, e, n) {
  const i = q(t, e), s = { ...i, error: (a) => a === "name" && n ? "Enter a name." : i.error(a) };
  return o`${M(s, "name", "Name", { required: !0, maxlength: 200 })}
  ${Z(s, "description", "Description", 2e4)}`;
}
function Zs(t) {
  const n = !t.drafts.open(_e, f.newGroup(), () => ({ name: "", description: "" })).name.trim(), i = async () => {
    const s = t.drafts.get(_e);
    if (!s || !s.name.trim()) return;
    const a = await t.save("contact_group", null, { ...s });
    a && (t.drafts.drop(_e), G(f.editGroup(a.id), !0));
  };
  return {
    title: "New group",
    back: !0,
    actions: [],
    body: o`<div class="page form">
      ${Kn(t, _e, n)}
      <button class="btn" ?disabled=${n || t.busy} @click=${i}>Create group</button>
    </div>`
  };
}
function Qs(t, e) {
  const n = Mt(e.member_ids, $(t).people);
  return ye(t, {
    id: "group-members",
    label: "Add a member",
    path: f.editGroup(e.id),
    selected: n.map((i) => i.id),
    // Built from store.groupMembers, so a change made before the last one reaches the snapshot isn't undone.
    onPick: (i) => void t.setGroupMembers(e.id, [...t.groupMembers(e.id).filter((s) => s !== i), i]),
    onRemove: (i) => void t.setGroupMembers(e.id, t.groupMembers(e.id).filter((s) => s !== i)),
    disabled: t.busy
  });
}
function ea(t, e) {
  const n = lt(e.id), i = e.member_ids.length;
  return N({
    title: `Delete ${e.name}?`,
    lines: [`${i} ${i === 1 ? "person stays" : "people stay"}; they just leave this group.`, "This can't be undone."],
    confirmLabel: "Delete group",
    busy: t.busy,
    onCancel: () => t.drafts.drop(n),
    onConfirm: async () => {
      await t.remove("contact_group", e.id) && (t.drafts.drop(n), t.drafts.drop(Yn(e.id)), t.setSearch({ chip: "groups" }), G(f.search(), !0));
    }
  });
}
function ta(t, e) {
  const n = $(t).groups.find((c) => c.id === e);
  if (!n) return t.isArriving(e) ? ge : B("group");
  const i = Yn(e), s = f.editGroup(e), r = !t.drafts.open(i, s, () => ({ name: n.name, description: n.description ?? "" })).name.trim(), l = async () => {
    const c = t.drafts.get(i), d = t.drafts.base(i);
    !c || !d || !c.name.trim() || await t.save("contact_group", e, { ...c }, { ...d }) && (t.drafts.drop(i), O(f.group(e)));
  };
  return {
    title: "Edit group",
    back: !0,
    actions: [],
    body: o`<div class="page form">
      ${We("Photo", Rt(t, { kind: "contact_group", id: e, name: n.name, photoUrl: n.photo_url }))}
      ${We("Details", Kn(t, i, r))}
      <button class="btn" ?disabled=${r || t.busy} @click=${l}>Save</button>
      ${We("Members", Qs(t, n))}
      <button class="btn danger" style="margin-top:24px" ?disabled=${t.busy} @click=${() => t.drafts.put(lt(e), s, {})}>
        Delete group
      </button>
    </div>`,
    overlay: t.drafts.get(lt(e)) ? ea(t, n) : void 0
  };
}
const Wn = (t) => ({
  name: t.trim(),
  phone: null,
  email: null,
  how_i_know_them: null,
  birthday: null,
  birth_year_unknown: !1,
  birth_date_unknown: !1
}), na = "Name (leave blank to use the generated name)", Jn = (t) => `edit:household:${t}`, we = "edit:household:new", Fe = (t) => `confirm-delete:household:${t}`, je = (t) => `confirm-dissolve:household:${t}`, Ve = (t) => `confirm-move:household:${t}`, Je = (t, e) => o`<div class="label form-section">${t}</div>
    ${e}`, ct = (t) => ({ name_override: t.name_override, address: t.address, notes: t.notes });
function Xn(t, e) {
  const n = M(t, "name_override", na, { maxlength: 200 });
  return o`${e ? o`<div class="highlight">${n}</div>` : n} ${st(t, "address", "Address")}
  ${Z(t, "notes", "Notes", 2e4)}`;
}
function ia(t) {
  const e = f.newHousehold();
  t.drafts.open(we, e, () => ({ name_override: "", address: "", notes: "" }));
  const n = async () => {
    const i = t.drafts.get(we);
    if (!i) return;
    const s = await t.save("household", null, ct(i));
    s && (t.drafts.drop(we), G(f.editHousehold(s.id), !0));
  };
  return {
    title: "New household",
    back: !0,
    actions: [],
    body: o`<div class="page form">
      ${Xn(q(t, we), !1)}
      <button class="btn" ?disabled=${t.busy} @click=${n}>Create household</button>
    </div>`
  };
}
function sa(t, e) {
  const n = f.editHousehold(e.id);
  let i = u;
  switch (e.name_status) {
    case "generated":
      i = o`<div class="muted" style="font-size:12.5px">Named from its members.</div>`;
      break;
    case "override":
      i = o`<div class="muted" style="font-size:12.5px">The name you gave it.</div>`;
      break;
    case "needs_name":
      i = o`<div class="warning household-status" style="font-size:12.5px">This household needs a name</div>`;
      break;
    case "not_a_household":
      i = o`<div class="warning household-status" style="font-size:12.5px">
          This isn't a household any more (one adult, no children)
        </div>
        <button
          class="btn secondary"
          style="justify-self:start"
          ?disabled=${t.busy}
          @click=${() => t.drafts.put(je(e.id), n, {})}
        >
          Dissolve household
        </button>`;
      break;
  }
  return o`<div style="display:grid;gap:6px">
    <div class="h-serif members-title ${ee(e) ? "" : "muted"}" style="font-size:21px">${D(e)}</div>
    ${i}
  </div>`;
}
const dt = (t, e, n) => t.save("person", e, { household_id: n });
function aa(t, e) {
  const { people: n, relationships: i } = $(t), s = Ct(Mt(e.member_ids, n), e.member_ids, i, (l) => l), a = f.editHousehold(e.id), r = (l) => {
    const c = n.find((d) => d.id === l);
    if (c?.household_id && c.household_id !== e.id) {
      t.drafts.put(Ve(e.id), a, { personId: l });
      return;
    }
    dt(t, l, e.id);
  };
  return ye(t, {
    id: "household-members",
    label: "Add a member",
    path: a,
    selected: s.map((l) => l.id),
    onPick: r,
    onRemove: (l) => void dt(t, l, null),
    // A new person goes straight into this household, so they needn't be in the snapshot first.
    onCreate: (l) => void t.addPerson({ ...Wn(l), household_id: e.id }),
    disabled: t.busy
  });
}
function ra(t, e, n) {
  const i = Ve(e.id), s = $(t), a = s.households.find((l) => l.id === n.household_id), r = a ? kt(a, s.people) : "their household";
  return N({
    title: `Move ${n.name} from ${r} to this household?`,
    lines: ["A person can only be in one household."],
    confirmLabel: "Move",
    busy: t.busy,
    onCancel: () => t.drafts.drop(i),
    onConfirm: async () => {
      await dt(t, n.id, e.id) && t.drafts.drop(i);
    }
  });
}
const oa = (t) => `${t} ${t === 1 ? "person stays" : "people stay"}; they just won't have a household.`;
function Zn(t, e) {
  for (const n of [Jn(e), Fe(e), je(e), Ve(e)]) t.drafts.drop(n);
  t.setSearch({ chip: "households" }), G(f.search(), !0);
}
function la(t, e) {
  const n = Fe(e.id);
  return N({
    title: `Delete ${D(e)}?`,
    lines: [oa(e.member_ids.length), "This can't be undone."],
    confirmLabel: "Delete household",
    busy: t.busy,
    onCancel: () => t.drafts.drop(n),
    onConfirm: async () => {
      await t.remove("household", e.id) && Zn(t, e.id);
    }
  });
}
function ca(t, e) {
  const n = je(e.id);
  return N({
    title: "Dissolve this household?",
    lines: ["Members stay; they just won't have a household."],
    confirmLabel: "Dissolve household",
    busy: t.busy,
    onCancel: () => t.drafts.drop(n),
    onConfirm: async () => {
      await t.remove("household", e.id) && Zn(t, e.id);
    }
  });
}
function da(t, e) {
  const n = e.id;
  if (t.drafts.get(Fe(n))) return la(t, e);
  if (t.drafts.get(je(n))) return ca(t, e);
  const i = t.drafts.get(Ve(n)), s = i && $(t).people.find((a) => a.id === i.personId);
  return s ? ra(t, e, s) : void 0;
}
function ha(t, e) {
  const n = $(t).households.find((r) => r.id === e);
  if (!n) return t.isArriving(e) ? ge : B("household");
  const i = Jn(e), s = f.editHousehold(e);
  t.drafts.open(i, s, () => ({
    name_override: n.name_override ?? "",
    address: n.address?.formatted ?? "",
    notes: n.notes ?? ""
  }));
  const a = async () => {
    const r = t.drafts.get(i), l = t.drafts.base(i);
    !r || !l || await t.save("household", e, ct(r), ct(l)) && (t.drafts.drop(i), O(f.household(e)));
  };
  return {
    title: "Edit household",
    back: !0,
    actions: [],
    body: o`<div class="page form">
      ${sa(t, n)}
      ${Je("Photo", Rt(t, { kind: "household", id: e, name: D(n), photoUrl: n.photo_url }))}
      ${Je("Details", Xn(q(t, i), n.name_status === "needs_name"))}
      <button class="btn" ?disabled=${t.busy} @click=${a}>Save</button>
      ${Je("Members", aa(t, n))}
      <button class="btn danger" style="margin-top:24px" ?disabled=${t.busy} @click=${() => t.drafts.put(Fe(e), s, {})}>
        Delete household
      </button>
    </div>`,
    overlay: da(t, n)
  };
}
function Qn(t, e, n, i) {
  const { people: s, relationships: a } = $(t), r = Mt(n, s), l = i ? Ct(r, n, a, (c) => c) : r;
  return {
    title: null,
    back: !0,
    actions: [{ icon: w.pencil, label: "Edit", href: e.editHref }],
    body: o`<div class="page">
      <div style="padding:16px">
        <div class="h-serif members-title ${e.muted ? "muted" : ""}" style="font-size:21px">${e.title}</div>
        ${e.subtitle ? o`<div class="muted" style="font-size:12.5px;margin-top:4px">${e.subtitle}</div>` : u}
        ${e.prompt ? o`<a class="warning name-prompt" style="display:block;font-size:12.5px;margin-top:4px" href=${e.prompt.href}>${e.prompt.text}</a>` : u}
        <!-- The members actually shown, not the raw id count. -->
        <div class="label" style="margin-top:6px">${fe(l.length, "member").toUpperCase()}</div>
      </div>
      <div class="list">${l.map((c) => it(c))}</div>
    </div>`
  };
}
function ua(t, e) {
  const n = $(t).households.find((r) => r.id === e);
  if (!n) return B("household");
  const i = f.editHousehold(e), s = n.name_status === "needs_name" ? { text: "This household needs a name. Name it", href: i } : n.name_status === "not_a_household" ? { text: "This isn't a household any more. Review it", href: i } : null, a = { title: D(n), muted: !ee(n), subtitle: null, prompt: s, editHref: i };
  return Qn(t, a, n.member_ids, !0);
}
function pa(t, e) {
  const n = $(t).groups.find((i) => i.id === e);
  return n ? Qn(t, { title: n.name, muted: !1, subtitle: n.description, prompt: null, editHref: f.editGroup(e) }, n.member_ids, !1) : B("group");
}
function ei(t) {
  if (!t) return null;
  if (t.startsWith("+")) {
    const n = t.slice(1).replace(/\D/g, "");
    return n.length >= 8 ? `+${n}` : null;
  }
  const e = t.replace(/\D/g, "");
  return e.length === 10 ? `+1${e}` : e.length === 11 && e.startsWith("1") ? `+${e}` : null;
}
function fa(t) {
  const e = ei(t);
  return e ? `tel:${e}` : null;
}
function ma(t) {
  const e = ei(t);
  return e ? `sms:${e}` : null;
}
function ga(t) {
  const e = t?.trim() ?? "";
  return e === "" || /\s/.test(e) ? null : `mailto:${e}`;
}
function tn(t) {
  return t ? typeof t.lat == "number" && typeof t.lon == "number" ? !0 : (t.formatted?.trim() ?? "") !== "" : !1;
}
function ya(t, e) {
  return tn(t.address) ? t.address : tn(e?.address) ? e.address : null;
}
function va(t, e) {
  const n = ya(t, e);
  if (!n) return null;
  const i = n.formatted ?? "";
  return typeof n.lat == "number" && typeof n.lon == "number" ? `https://maps.apple.com/?ll=${n.lat},${n.lon}&q=${encodeURIComponent(i)}` : i ? `https://maps.apple.com/?q=${encodeURIComponent(i)}` : null;
}
function xe(t) {
  const e = t?.trim() ?? "";
  if (!e) return null;
  try {
    const n = new URL(e);
    return n.protocol === "http:" || n.protocol === "https:" ? n.href : null;
  } catch {
    return null;
  }
}
const ba = "/config/integrations/integration/hearth_crm", ti = "contact missing", ni = "create uncertain", Te = "confirm-google-enable", Re = "confirm-google-clear";
function ii(t) {
  switch (t) {
    case ti:
      return "This contact was deleted in Google.";
    case ni:
      return "Hearth couldn't confirm whether Google created this contact.";
    default:
      return t;
  }
}
function si(t) {
  switch (t.stopped_reason) {
    case "auth":
      return "Google needs you to sign in again (Settings → Devices & services → Hearth).";
    case "rate_limited":
      return "Google asked Hearth to slow down; it will continue on the next sweep.";
    case "api_disabled":
      return "The Google People API isn't enabled or Hearth lacks permission. Enable the People API for your Google Cloud project, or reconnect (Settings → Devices & services → Hearth → Reconfigure).";
    case "disabled":
      return "Stopped because the sync was switched off.";
    case "account_mismatch":
      return "These contacts weren't found in the connected Google account. Is it the same account the contacts were first synced to? Nothing was changed.";
    default:
      return null;
  }
}
function $a(t) {
  const e = new Date(t);
  return Number.isNaN(e.getTime()) ? t : e.toLocaleString();
}
function ai(t) {
  const e = [`${t.created} created`, `${t.updated} updated`];
  return t.photos && e.push(`${t.photos} photos`), t.errors && e.push(`${t.errors} with errors`), t.missing && e.push(`${t.missing} missing in Google`), t.pending && e.push(`${t.pending} still to do`), e.join(", ");
}
function _a() {
  return o`<div class="card" style="padding:13px;display:grid;gap:10px">
    <div class="muted" style="font-size:12.5px">
      Hearth can keep your contacts in your Google account up to date. It's optional, and Hearth works the same without it.
    </div>
    <div class="muted" style="font-size:12.5px">
      To connect: Settings → Devices & services → Hearth → Reconfigure.
    </div>
    <a class="accent" style="font-size:12.5px" href=${ba} target="_blank" rel="noopener noreferrer">Open Hearth in Home Assistant</a>
  </div>`;
}
function wa(t) {
  const { counts: e, last_run: n } = t, i = n ? si(n) : null;
  return o`<div id="google-status" style="display:grid;gap:4px;font-size:12.5px">
    <div>
      ${e.synced} synced, ${e.pending} waiting, ${e.skipped} skipped${e.missing ? o`, ${e.missing} missing in Google` : u}${e.errors ? o`, ${e.errors} with errors` : u}
    </div>
    ${t.running ? o`<div class="muted">Syncing now…</div>` : u}
    ${n && !n.dry_run ? o`<div class="muted">Last run ${$a(n.started_at)}: ${ai(n)}</div>` : o`<div class="muted">No sync has run yet.</div>`}
    ${i ? o`<div role="alert">${i}</div>` : u}
    ${t.last_error ? o`<div role="alert">The last run failed: ${t.last_error}</div>` : u}
  </div>`;
}
function xa(t, e) {
  const n = !e.cutover_confirmed && !e.enabled, i = (s) => {
    const a = s.target;
    a.checked ? (a.checked = !1, t.drafts.put(Te, f.settings(), {})) : t.setGoogleEnabled(!1);
  };
  return o`<div style="display:grid;gap:4px">
    <label class="check">
      <input
        id="google-enable"
        type="checkbox"
        role="switch"
        ?disabled=${n || t.busy}
        aria-describedby=${n ? "google-enable-why" : u}
        .checked=${x(e.enabled)}
        @change=${i}
      />
      <span>Keep Google Contacts up to date</span>
    </label>
    ${n ? o`<div class="muted" id="google-enable-why" style="font-size:12.5px">
          Available once cutover is confirmed, so test edits in Hearth never reach your Google account. Run the Hearth “Confirm cutover” action (Developer tools → Actions) once your import is final. You can still preview below.
        </div>` : u}
  </div>`;
}
function ka(t) {
  const e = t.created - t.would_create.length;
  return o`<div id="google-preview" role="status" style="display:grid;gap:6px;font-size:12.5px">
    <div>
      Would create ${t.created}, update ${t.updated}, skip ${t.skipped}${t.photos ? `, and ${t.photos} ${t.photos === 1 ? "photo" : "photos"} to upload` : u}
    </div>
    ${t.would_create.length ? o`<div class="muted">Would create:</div>
          <ul style="margin:0;padding-left:18px">
            ${t.would_create.map((n) => o`<li>${n}</li>`)}
          </ul>
          ${e > 0 ? o`<div class="muted" id="google-preview-more">and ${e} more</div>` : u}` : u}
  </div>`;
}
function Ca(t) {
  const e = si(t);
  return o`<div id="google-sync-result" role="status" style="display:grid;gap:4px;font-size:12.5px">
    <div>Sync finished: ${ai(t)}</div>
    ${e ? o`<div>${e}</div>` : u}
  </div>`;
}
function Ea(t) {
  return $(t).people.filter((e) => e.google_sync_error);
}
function Aa(t) {
  const e = Ea(t);
  return e.length ? o`<div id="google-problems" style="display:grid;gap:10px">
    <div class="label" style="padding:0">Needs attention</div>
    ${e.map((n) => {
    const i = n.google_sync_error, s = i === ni && !n.google_contact_id, a = s || i === ti && !!n.google_contact_id;
    return o`<div class="google-problem" style="display:flex;align-items:center;gap:10px">
        <span style="flex:1;min-width:0">
          <a href=${f.person(n.id)} style="font-weight:600">${n.name}</a>
          <div class="muted" style="font-size:12.5px">${ii(i)}</div>
        </span>
        ${a ? o`<button
              class="btn secondary"
              ?disabled=${t.busy}
              @click=${() => t.drafts.put(Re, f.settings(), { personId: n.id, uncertain: s })}
            >
              Create a new contact
            </button>` : u}
      </div>`;
  })}
  </div>` : u;
}
function Sa(t) {
  const { status: e, loadError: n, preview: i, lastSync: s, working: a } = t.google;
  return e ? e.connected ? o`<div class="card" style="padding:13px;display:grid;gap:12px">
    ${n ? o`<div class="muted" id="google-refresh-error" role="status" style="font-size:12.5px">Couldn't refresh Google status</div>` : u}
    ${wa(e)} ${xa(t, e)}
    <div class="actions" style="display:flex;gap:8px;flex-wrap:wrap">
      <button class="btn secondary" id="google-preview-btn" ?disabled=${t.busy || a !== null} @click=${() => void t.previewGoogle()}>
        ${a === "preview" ? "Previewing…" : "Preview"}
      </button>
      <button
        class="btn"
        id="google-sync-btn"
        ?disabled=${t.busy || a !== null || !e.enabled}
        @click=${() => void t.syncGoogleNow()}
      >
        ${a === "sync" ? "Syncing…" : "Sync now"}
      </button>
    </div>
    ${i ? ka(i) : u} ${s ? Ca(s) : u} ${Aa(t)}
  </div>` : _a() : o`<div class="card" style="padding:13px">
      <div class="muted" style="font-size:12.5px">${n ? `Couldn't load the Google sync status: ${n}` : "Loading…"}</div>
    </div>`;
}
function Ta(t) {
  if (t.drafts.get(Te))
    return N({
      title: "Turn on Google sync?",
      lines: ["Contacts will be created and updated in your Google account. Hearth never deletes a Google contact."],
      confirmLabel: "Turn on",
      busy: t.busy,
      onCancel: () => t.drafts.drop(Te),
      onConfirm: () => {
        t.drafts.drop(Te), t.setGoogleEnabled(!0);
      }
    });
  const e = t.drafts.get(Re);
  if (e)
    return N({
      title: "Create a new contact?",
      lines: [
        e.uncertain ? "Hearth couldn't confirm whether Google created this contact. Check Google Contacts for a stray copy first; a new one will be created." : "A new contact will be created in Google. The old one is not touched."
      ],
      confirmLabel: "Create new contact",
      busy: t.busy,
      onCancel: () => t.drafts.drop(Re),
      onConfirm: () => {
        t.drafts.drop(Re), t.clearGoogleContact(e.personId);
      }
    });
}
function ke(t, e, n) {
  return o`<a class="action" href=${n} target="_blank" rel="noopener noreferrer" aria-label=${e} title=${e}
    >${t}</a
  >`;
}
function Ra(t, e) {
  const n = fa(t.phone), i = ma(t.phone), s = ga(t.email), a = va(t, e);
  return o`<div class="actions-row">
    <a class="action primary" href=${f.logInteraction(t.id)} aria-label="Log interaction" title="Log interaction"
      >${w.plus}</a
    >
    <a class="action" href=${f.newReminder(t.id)} aria-label="Add reminder" title="Add reminder">${w.bell}</a>
    ${n ? ke(w.phone, "Call", n) : u} ${i ? ke(w.message, "Message", i) : u}
    ${s ? ke(w.envelope, "Email", s) : u} ${a ? ke(w.mapPin, "Map", a) : u}
  </div>`;
}
function Ma(t, e) {
  const n = e.person;
  return o`<div style="display:flex;align-items:center;gap:10px;padding:6px 0">
    <a class="connection" href=${f.person(n.id)} style="display:flex;align-items:center;gap:10px;flex:1;min-width:0">
      ${C(n.name, n.photo_url, 28)}
      <span style="flex:1;font-weight:600;font-size:13px">${n.name}</span>
    </a>
    ${e.connectionType && e.relationshipId ? o`<a
          class="connection-type mono muted"
          style="font-size:9px;padding:6px 0 6px 8px"
          href=${f.relationship(t, e.relationshipId)}
          aria-label=${`Edit relationship with ${n.name}`}
          >${e.connectionType.toUpperCase()}</a
        >` : u}
  </div>`;
}
const nn = o`<div style="border-top:1px solid var(--border);margin:9px 0"></div>`;
function Na(t) {
  const e = ee(t);
  return o`<a href=${f.household(t.id)} style="display:flex;justify-content:space-between;padding-bottom:2px">
    <span class="mono household-name ${e ? "accent" : "muted"}" style="font-size:9.5px"
      >${e ? D(t).toUpperCase() : D(t)}</span
    >
    <span class="mono muted" style="font-size:9px">HOUSEHOLD</span>
  </a>`;
}
function Pa(t, e) {
  const { people: n, households: i, groups: s, relationships: a, me_person_id: r } = e, l = Ts(t.id, { people: n, households: i, groups: s, relationships: a, excludedId: r }), c = (h) => Ma(t.id, h), d = o`<a class="accent add-relationship" href=${f.newRelationship(t.id)} style="display:block;font-size:12.5px;padding:8px 20px 18px"
    >Add relationship</a
  >`;
  return Ss(l) ? o`<div class="label" style="padding:0 20px 8px">Connections</div>${d}` : o`<div class="label" style="padding:0 20px 8px">Connections</div>
    <div class="card">
      ${l.household ? o`${Na(l.household)} ${l.householdMembers.map(c)}` : u}
      ${l.others.length ? o`${l.household ? o`${nn}<div class="mono muted" style="font-size:9.5px">ELSEWHERE</div>` : u}
          ${l.others.map(c)}` : u}
      ${l.groups.length ? o`${l.household || l.others.length ? nn : u}
            <div class="mono muted" style="font-size:9.5px;padding-bottom:5px">GROUPS</div>
            <div class="chips">
              ${l.groups.map(
    (h) => o`<a class="chip" href=${f.group(h.id)}
                    >${h.name}<span class="mono muted" style="font-size:8.5px">${h.member_ids.length}</span></a
                  >`
  )}
            </div>` : u}
    </div>
    ${d}`;
}
function Ia(t) {
  const n = [
    [xe(t.website), w.globe, "Website"],
    [xe(t.linkedin), w.linkedIn, "LinkedIn profile"],
    [xe(t.facebook), w.facebook, "Facebook profile"],
    [xe(t.instagram), w.instagram, "Instagram profile"]
  ].filter(([i]) => i);
  return n.length ? o`<div style="display:flex;gap:14px;padding:0 20px 18px">
    ${n.map(
    ([i, s, a]) => o`<a class="accent" style="width:22px;height:22px;display:inline-flex" href=${i ?? ""} target="_blank" rel="noopener noreferrer" aria-label=${a} title=${a}
          >${s}</a
        >`
  )}
  </div>` : u;
}
function Da(t) {
  return t.length ? o`<div class="label" style="padding:0 20px 8px">Timeline</div>
    <div style="display:grid;gap:16px;padding:0 20px 20px">
      ${t.map(
    (e) => o`<a href=${f.interaction(e.id)} style="display:flex;gap:12px;align-items:flex-start">
          <span style="width:11px;height:11px;border:2px solid var(--accent);border-radius:50%;margin-top:3px;flex:none"></span>
          <span>
            <div class="mono muted" style="font-size:9.5px">${Qi(e.date).toUpperCase()} · ${e.type.toUpperCase()}</div>
            <div style="font-weight:600;font-size:13px">${e.summary}</div>
          </span>
        </a>`
  )}
    </div>` : u;
}
function Nt(t, e, n) {
  const i = $(t), s = i.people.find((d) => d.id === e);
  if (!s) return t.isArriving(e) ? ge : B("person");
  const a = s.household_id ? i.households.find((d) => d.id === s.household_id) ?? null : null, r = [s.occupation, s.employer].filter(Boolean).join(" - "), l = s.how_i_know_them?.trim(), c = ss(s.message_stats);
  return {
    title: null,
    back: !0,
    actions: [
      { icon: w.pencil, label: "Edit", href: f.editPerson(s.id) },
      {
        icon: s.favorite ? w.starFill : w.star,
        label: s.favorite ? "Remove from favorites" : "Add to favorites",
        className: s.favorite ? "accent" : "muted",
        onClick: () => void t.toggleFavorite(s)
      }
    ],
    body: o`<div class="page">
      <div style="display:grid;justify-items:center;gap:6px;padding:8px 20px 18px;text-align:center">
        ${Xs(t, { kind: "person", id: s.id, name: s.name, photoUrl: s.photo_url })}
        <div class="h-serif" style="font-size:21px">${s.name}</div>
        ${r ? o`<div class="muted" style="font-size:12.5px">${r}</div>` : u}
        ${l ? o`<div class="muted" style="font-size:12.5px">${l}</div>` : u}
        ${s.birthday ? o`<div class="muted" style="font-size:12.5px">${es(s.birthday, s.birth_year_unknown, s.age, !!s.birth_date_unknown)}</div>` : u}
        ${c ? o`<div class="muted" style="font-size:12px">${c}</div>` : u}
        ${s.close_friend ? o`<div class="mono accent" style="font-size:10px;padding:4px 12px;border:1px dashed var(--thread);border-radius:999px;margin-top:4px">
              ◆ Close Friend rotation
            </div>` : u}
      </div>
      ${s.google_sync_error ? o`<a class="notice google-error" href=${f.settings()} style="display:block">Google sync: ${ii(s.google_sync_error)}</a>` : u}
      ${Ra(s, a)}
      ${s.relationship_summary ? o`<div class="label" style="padding:0 20px 8px">Relationship summary</div>
            <div class="card" style="border-left:3px solid var(--accent);padding:14px;font-size:12.5px;white-space:pre-wrap">${s.relationship_summary}</div>` : u}
      ${Gn(t, i.reminders.filter((d) => d.person_id === s.id && d.state !== "done"), "padding:0 20px 8px", "padding:0")}
      ${Pa(s, i)} ${Ia(s)} ${Da(bs(i.interactions, s.id))}
    </div>`,
    overlay: n === "log" ? Un(t, s, null) : void 0
  };
}
const ht = "new", ri = [
  "name",
  "how_i_know_them",
  "occupation",
  "employer",
  "phone",
  "phone2",
  "email",
  "email2",
  "website",
  "linkedin",
  "facebook",
  "instagram",
  "notes",
  "relationship_summary"
], Oa = ["favorite", "close_friend"], Pt = (t) => `edit:person:${t}`, ut = (t) => `confirm-delete:person:${t}`;
function Ha(t, e) {
  return t.groups.filter((n) => n.member_ids.includes(e)).map((n) => n.id);
}
function La(t, e) {
  const n = Object.fromEntries(ri.map((s) => [s, t[s] ?? ""])), i = !!t.birth_date_unknown;
  return {
    ...n,
    favorite: t.favorite,
    close_friend: t.close_friend,
    birthday: t.birthday ? i ? t.birthday.slice(0, 4) : t.birthday : "",
    birth_year_unknown: t.birth_year_unknown,
    birth_date_unknown: i,
    address: t.address?.formatted ?? "",
    school: t.school?.formatted ?? "",
    household_id: t.household_id ?? "",
    group_ids: Ha(e, t.id),
    saving: !1
  };
}
function sn(t, e) {
  const n = {};
  for (const i of ri) n[i] = t[i];
  for (const i of Oa) n[i] = t[i];
  if (t.birth_date_unknown) {
    const i = t.birthday.trim(), s = he(i);
    n.birthday = s ? `${i}-01-01` : "", n.birth_year_unknown = !1, n.birth_date_unknown = s;
  } else
    n.birthday = t.birthday, n.birth_year_unknown = t.birthday !== "" && t.birth_year_unknown, n.birth_date_unknown = !1;
  return n.address = t.address, n.school = t.school, n.household_id = e, n;
}
function Ua(t, e) {
  const n = t.relationships.filter((d) => d.person_a_id === e || d.person_b_id === e).length, i = t.groups.filter((d) => d.member_ids.includes(e)).length, s = t.interactions.filter((d) => d.person_ids.includes(e)), a = s.filter((d) => d.person_ids.every((h) => h === e)).length, r = s.length - a, l = t.reminders.filter((d) => d.person_id === e).length, c = (d, h, p) => `${d} ${d === 1 ? h : p}`;
  return `Also removes ${c(n, "relationship", "relationships")} and ${c(i, "group membership", "group memberships")}. ${c(a, "interaction with only them is", "interactions with only them are")} deleted; ${c(r, "shared interaction keeps", "shared interactions keep")} the other people.` + (l ? ` ${c(l, "reminder about them is", "reminders about them are")} deleted.` : "");
}
function za(t, e) {
  const n = e.household_id ? t.households.find((i) => i.id === e.household_id) : void 0;
  return n ? [`They leave ${kt(n, t.people)}.`] : [];
}
function Ga(t, e) {
  const n = ut(e.id), i = $(t);
  return N({
    title: `Delete ${e.name}?`,
    lines: [Ua(i, e.id), ...za(i, e), "This can't be undone."],
    confirmLabel: "Delete",
    busy: t.busy,
    onCancel: () => t.drafts.drop(n),
    onConfirm: async () => {
      await t.remove("person", e.id) && (t.drafts.drop(n), t.drafts.drop(Pt(e.id)), G(f.home(), !0));
    }
  });
}
async function Ba(t, e) {
  const n = Pt(e.id), i = t.drafts.get(n), s = t.drafts.base(n);
  if (!(!i || !s || i.saving || !i.name.trim()) && !(i.birth_date_unknown && i.birthday.trim() !== "" && !he(i.birthday))) {
    t.drafts.patch(n, { saving: !0 });
    try {
      let a = i.household_id || null;
      if (a === ht) {
        const l = await t.save("household", null, {});
        if (!l) return;
        a = l.id, t.drafts.patch(n, { household_id: a });
      }
      const r = sn(s, s.household_id || null);
      if (!await t.save("person", e.id, sn(i, a), r)) return;
      for (const l of $(t).groups) {
        const c = i.group_ids.includes(l.id);
        if (s.group_ids.includes(l.id) === c) continue;
        const d = t.groupMembers(l.id);
        if (d.includes(e.id) === c) continue;
        const h = c ? [...d, e.id] : d.filter((p) => p !== e.id);
        if (!await t.setGroupMembers(l.id, h)) return;
      }
      t.drafts.drop(n), O(f.person(e.id));
    } finally {
      t.drafts.patch(n, { saving: !1 });
    }
  }
}
const P = (t, e) => o`<div class="label form-section">${t}</div>
    ${e}`;
function Fa(t, e) {
  const n = t.households.map((i) => ({ value: i.id, label: kt(i, t.people) })).sort((i, s) => z(i.label, s.label));
  return e && e !== ht && !n.some((i) => i.value === e) && n.push({ value: e, label: "New household" }), [{ value: "", label: "None" }, ...n, { value: ht, label: "New household…" }];
}
function ja(t, e, n, i) {
  if (!n.groups.length) return o`<div class="muted" style="font-size:12.5px">No groups yet.</div>`;
  const s = [...n.groups].sort((r, l) => z(r.name, l.name)), a = (r, l) => {
    const c = t.drafts.get(e)?.group_ids ?? [], d = l ? [...c.filter((h) => h !== r), r] : c.filter((h) => h !== r);
    t.drafts.patch(e, { group_ids: d });
  };
  return o`<div role="group" aria-label="Groups">
    ${s.map(
    (r) => o`<label class="check">
        <input
          type="checkbox"
          data-group=${r.id}
          .checked=${x(i.includes(r.id))}
          @change=${(l) => a(r.id, l.target.checked)}
        />
        ${r.name}
      </label>`
  )}
  </div>`;
}
function Va(t, e) {
  const n = $(t), i = n.people.find((g) => g.id === e);
  if (!i) return t.isArriving(e) ? ge : B("person");
  const s = Pt(e), a = f.editPerson(e), r = t.drafts.open(s, a, () => La(i, n)), l = !r.name.trim(), c = r.birth_date_unknown && r.birthday.trim() !== "" && !he(r.birthday), d = q(t, s), h = {
    ...d,
    error: (g) => g === "name" && l ? "Enter a name." : g === "birthday" && c ? An : d.error(g)
  }, p = l || c || r.saving || t.busy;
  return {
    title: "Edit person",
    back: !0,
    actions: [],
    body: o`<div class="page form">
      ${P("Photo", Rt(t, { kind: "person", id: e, name: i.name, photoUrl: i.photo_url }))}
      ${P(
      "Basics",
      o`${M(h, "name", "Name", { required: !0, maxlength: 200 })}
        ${M(h, "how_i_know_them", "How I know them", { maxlength: 2e3 })}
        ${M(h, "occupation", "Occupation", { maxlength: 300 })} ${M(h, "employer", "Employer", { maxlength: 300 })}`
    )}
      ${P(
      "Contact",
      o`${M(h, "phone", "Phone", { type: "tel", autocomplete: "tel", maxlength: 50 })}
        ${M(h, "phone2", "Phone 2", { type: "tel", maxlength: 50 })}
        ${M(h, "email", "Email", { type: "email", autocomplete: "email", maxlength: 500 })}
        ${M(h, "email2", "Email 2", { type: "email", maxlength: 500 })}`
    )}
      ${P("Dates", ls(h, "birthday", "Birthday", "birth_year_unknown", "birth_date_unknown"))}
      ${P(
      "Flags",
      o`${at(h, "favorite", "Favorite")} ${at(h, "close_friend", "Close friend")}`
    )}
      ${P("Places", o`${st(h, "address", "Address")} ${st(h, "school", "School")}`)}
      ${P(
      "Links",
      o`${$e(h, "website", "Website")} ${$e(h, "linkedin", "LinkedIn")} ${$e(h, "facebook", "Facebook")}
        ${$e(h, "instagram", "Instagram")}`
    )}
      ${P(
      "Notes and summary",
      o`${Z(h, "notes", "Notes", 2e4)} ${Z(h, "relationship_summary", "Relationship summary", 2e4)}`
    )}
      ${P("Household", xt(h, "household_id", "Household", Fa(n, r.household_id)))}
      ${P("Groups", ja(t, s, n, r.group_ids))}
      <button class="btn" ?disabled=${p} @click=${() => void Ba(t, i)}>Save</button>
      <button
        class="btn danger"
        style="margin-top:24px"
        ?disabled=${t.busy}
        @click=${() => t.drafts.put(ut(e), a, {})}
      >
        Delete person
      </button>
    </div>`,
    overlay: t.drafts.get(ut(e)) ? Ga(t, i) : void 0
  };
}
const qa = (t, e) => `edit:relationship:${t}:${e ?? "new"}`, pt = (t) => `confirm-delete:relationship:${t}`;
function Ya(t, e, n) {
  const i = Nt(t, e, null), s = $(t), a = s.people.find((c) => c.id === e);
  if (!a) return i;
  let r, l = null;
  return n !== null && (r = s.relationships.find((c) => c.id === n), l = r ? Ge(r, e) : null, !r || !l) ? i : { ...i, overlay: Ka(t, a, r ?? null, l) };
}
function Ka(t, e, n, i) {
  const s = $(t), a = n?.id ?? null, r = qa(e.id, a), l = n ? f.relationship(e.id, n.id) : f.newRelationship(e.id), c = t.drafts.open(r, l, () => ({
    other: i?.otherId ?? "",
    type: i?.type ?? "",
    notes: n?.notes ?? ""
  })), d = s.people.find((v) => v.id === c.other), h = s.relationships.flatMap((v) => {
    const T = Ge(v, e.id);
    return T && T.otherId !== i?.otherId ? [T.otherId] : [];
  }), p = [{ value: "", label: "Choose…" }, ...s.connection_types.map((v) => ({ value: v, label: v }))];
  c.type && !s.connection_types.includes(c.type) && p.push({ value: c.type, label: c.type });
  const g = () => {
    t.drafts.drop(r), O(f.person(e.id));
  }, m = !!d && c.type !== "", y = async () => {
    const v = t.drafts.get(r), T = t.drafts.base(r);
    if (!v || !T || !v.other || !v.type) return;
    const fi = v.other !== T.other || v.type !== T.type, It = { person_a_id: e.id, person_b_id: v.other, type: v.type };
    (await t.save(
      "relationship",
      a,
      { ...It, notes: v.notes },
      fi ? { notes: T.notes } : { ...It, notes: T.notes }
    ) || a && !$(t).relationships.some((mi) => mi.id === a)) && g();
  }, E = q(t, r), b = Ue(e.name);
  return o`<div class="sheet-backdrop" @click=${(v) => v.target === v.currentTarget && g()}>
    <div class="sheet" role="dialog" aria-label=${n ? "Edit relationship" : "Add relationship"}>
      <div class="topbar">
        <button class="icon-btn" style="padding:0 12px" @click=${g}>Cancel</button>
        <span class="title" style="text-align:center">${n ? "Relationship" : "Add relationship"}</span>
        <button class="icon-btn accent" style="padding:0 12px;font-weight:600" ?disabled=${!m || t.busy} @click=${y}>
          Save
        </button>
      </div>
      <div class="sheet-body">
        <div class="form">
          ${ye(t, {
    id: "relationship-person",
    label: "Person",
    path: l,
    exclude: [e.id, ...h],
    selected: d ? [d.id] : [],
    onPick: (v) => t.drafts.patch(r, { other: v }),
    onRemove: () => t.drafts.patch(r, { other: "" }),
    // Just a name: the rest can be filled in from their own screen later.
    onCreate: async (v) => {
      const T = await t.addPerson(Wn(v));
      T && t.drafts.patch(r, { other: T });
    },
    disabled: t.busy
  })}
          <div class="muted" style="font-size:12.5px">${d ? d.name : "Someone"} is ${b}'s</div>
          ${xt(E, "type", "Type", p)} ${Z(E, "notes", "Notes", 2e4)}
          ${n ? o`<button
                class="btn danger"
                style="margin-top:12px"
                ?disabled=${t.busy}
                @click=${() => t.drafts.put(pt(n.id), l, {})}
              >
                Remove relationship
              </button>` : u}
        </div>
      </div>
    </div>
  </div>
  ${n && t.drafts.get(pt(n.id)) ? Wa(t, e, s.people.find((v) => v.id === i?.otherId), n, g) : u}`;
}
function Wa(t, e, n, i, s) {
  const a = pt(i.id), r = n?.name ?? "them";
  return N({
    title: `Remove the link between ${e.name} and ${r}?`,
    lines: ["Both people stay in Hearth. Only this relationship is removed. This can't be undone."],
    confirmLabel: "Remove",
    busy: t.busy,
    onCancel: () => t.drafts.drop(a),
    onConfirm: async () => {
      await t.remove("relationship", i.id) && (t.drafts.drop(a), s());
    }
  });
}
function an(t, e) {
  const n = t.contact_status, i = e ? "var(--danger)" : "var(--warning)";
  return o`<a class="row" href=${f.person(t.id)}>
    <span style="width:3px;height:36px;border-radius:2px;background:${i};flex:none"></span>
    ${C(t.name, t.photo_url)}
    <span class="main">
      <div class="name">${t.name}</div>
      <div class="sub">${n.last_contacted ? `Last: ${Ie(n.last_contacted)}` : "No interactions yet"}</div>
    </span>
    <span class="meta" style="color:${i}">${n.days_since_contact === null ? "—" : `${n.days_since_contact}d`}</span>
  </a>`;
}
const rn = (t, e) => (t.contact_status.days_since_contact ?? 1 / 0) - (e.contact_status.days_since_contact ?? 1 / 0), Ja = 10;
function Xa(t) {
  const { people: e, reminders: n, today: i } = $(t), { due: s, upcoming: a, someday: r } = Os(n), l = new Map(e.map((p) => [p.id, p])), c = (p) => p.map((g) => zn(t, g, i, l.get(g.person_id))), d = (p, g) => g.length ? o`<div class="label list-label">${p}</div><div class="list">${c(g)}</div>` : u, h = !s.length && !a.length && !r.length;
  return o`<div style="display:flex;align-items:center;justify-content:space-between;padding:10px 16px 2px 0">
      <div class="label list-label" style="font-size:12px">Reminders</div>
      <a class="pill" href=${f.newReminderAny()}>Add reminder</a>
    </div>
    ${h ? o`<div class="empty">No reminders.</div>` : u}
    ${d("Due", s)} ${d("Upcoming", a.slice(0, Ja))}
    ${r.length ? o`<details class="someday">
          <summary class="label list-label">Someday · ${r.length}</summary>
          <div class="list">${c(r)}</div>
        </details>` : u}`;
}
function Me(t) {
  const e = $(t).people.filter((s) => s.close_friend), n = e.filter((s) => s.contact_status.urgency === "overdue").sort(rn), i = e.filter((s) => s.contact_status.urgency === "due_soon").sort(rn);
  return {
    title: "Reach out",
    back: !1,
    actions: [],
    body: o`<div class="page">
      ${Xa(t)}
      <div class="reach-card">
        <div class="mono accent" style="font-size:10px">CLOSE FRIEND ROTATION · ~6WK CADENCE</div>
        <div class="h-serif" style="font-size:17px;margin-top:6px">${fe(n.length, "person", "people")} overdue</div>
      </div>
      ${n.length ? o`<div class="label list-label">Overdue</div>
            <div class="list">${n.map((s) => an(s, !0))}</div>` : u}
      ${i.length ? o`<div class="label list-label">Due soon</div>
            <div class="list">${i.map((s) => an(s, !1))}</div>` : u}
      ${!n.length && !i.length ? o`<div class="empty">Everyone's been in touch recently.</div>` : u}
    </div>`
  };
}
function Za(t, e) {
  const n = $(t);
  switch (e.name) {
    case "reminderNewAny": {
      const i = f.newReminderAny();
      return { ...Me(t), overlay: Ce(t, { key: "reminder:new:any", path: i, closeTo: f.reachOut(), person: null, locked: !1, interaction: null, existing: null }) };
    }
    case "reminderNew": {
      const i = Nt(t, e.personId, null), s = n.people.find((r) => r.id === e.personId);
      if (!s) return i;
      const a = f.newReminder(s.id);
      return { ...i, overlay: Ce(t, { key: `reminder:new:person:${s.id}`, path: a, closeTo: f.person(s.id), person: s, locked: !0, interaction: null, existing: null }) };
    }
    case "interactionReminderNew": {
      const i = Bn(t, e.interactionId, null), s = n.interactions.find((l) => l.id === e.interactionId);
      if (!s) return i;
      const a = ze(s, n.people)[0] ?? null, r = f.newInteractionReminder(s.id);
      return {
        ...i,
        overlay: Ce(t, { key: `reminder:new:interaction:${s.id}`, path: r, closeTo: f.interaction(s.id), person: a, locked: !1, interaction: s, existing: null })
      };
    }
    case "reminder": {
      const i = n.reminders.find((l) => l.id === e.id);
      if (!i) return t.isArriving(e.id) ? ge : B("reminder");
      const s = n.people.find((l) => l.id === i.person_id) ?? null, a = i.interaction_id ? n.interactions.find((l) => l.id === i.interaction_id) ?? null : null, r = { key: `edit:reminder:${i.id}`, path: f.reminder(i.id), closeTo: f.reachOut(), person: s, locked: !0, interaction: a, existing: i };
      return i.state === "done" || i.done_at ? { ...Me(t), overlay: Qa(t, r, i) } : { ...Me(t), overlay: Ce(t, r) };
    }
  }
}
const J = (t) => `confirm-delete:reminder:${t}`;
function Ce(t, e) {
  const n = $(t), { key: i, path: s, existing: a, interaction: r } = e, l = t.drafts.open(i, s, () => ({
    ...a ? zs(a) : On(),
    person: e.person?.id ?? a?.person_id ?? ""
  })), c = e.locked ? e.person : n.people.find((m) => m.id === l.person) ?? null, d = () => {
    t.drafts.drop(i), O(e.closeTo);
  }, h = !!c && oe(l) !== null, p = async () => {
    const m = t.drafts.get(i), y = m && oe(m);
    if (!m || !y || !c) return;
    if (a) {
      const b = t.drafts.base(i);
      await t.updateReminder(a.id, y, (b && oe(b)) ?? void 0) && d();
      return;
    }
    await t.addReminder({ person_id: c.id, interaction_id: r?.id ?? null, ...y }) && d();
  }, g = q(t, i);
  return o`<div class="sheet-backdrop" @click=${(m) => m.target === m.currentTarget && d()}>
      <div class="sheet" role="dialog" aria-label=${a ? "Edit reminder" : "Add reminder"}>
        <div class="topbar">
          <button class="icon-btn" style="padding:0 12px" @click=${d}>Cancel</button>
          <span class="title" style="text-align:center">${a ? "Reminder" : "Add reminder"}</span>
          <button class="icon-btn accent" style="padding:0 12px;font-weight:600" ?disabled=${!h || t.busy} @click=${p}>
            Save
          </button>
        </div>
        <div class="sheet-body">
          <div class="form">
            ${e.locked ? o`<div class="field">
                  <span>Person</span>
                  ${c ? o`<div style="display:flex;align-items:center;gap:10px">${C(c.name, c.photo_url, 26)} ${c.name}</div>` : o`<div class="muted">No longer in Hearth</div>`}
                </div>` : ye(t, {
    id: "reminder-person",
    label: "Person",
    path: s,
    selected: c ? [c.id] : [],
    onPick: (m) => t.drafts.patch(i, { person: m }),
    onRemove: () => t.drafts.patch(i, { person: "" }),
    disabled: t.busy
  })}
            ${r ? o`<div class="muted" style="font-size:12.5px">From: ${r.summary}</div>` : u}
            ${Ln(g, n.today, n.reminder_units, t.busy)}
            ${a ? o`<button
                  class="btn danger"
                  style="margin-top:12px"
                  ?disabled=${t.busy}
                  @click=${() => t.drafts.put(J(a.id), s, {})}
                >
                  Delete reminder
                </button>` : u}
          </div>
        </div>
      </div>
    </div>
    ${a && t.drafts.get(J(a.id)) ? oi(t, a, c, d) : u}`;
}
function Qa(t, e, n) {
  const { path: i, person: s, interaction: a } = e, r = () => {
    t.drafts.drop(J(n.id)), O(e.closeTo);
  }, l = $(t).today, c = n.repeat_every && n.repeat_unit ? ` · ${At(n.repeat_every, n.repeat_unit)}` : "";
  return o`<div class="sheet-backdrop" @click=${(d) => d.target === d.currentTarget && r()}>
      <div class="sheet" role="dialog" aria-label="Done reminder">
        <div class="topbar">
          <button class="icon-btn" style="padding:0 12px" @click=${r}>Close</button>
          <span class="title" style="text-align:center">Reminder</span>
          <span style="padding:0 12px"></span>
        </div>
        <div class="sheet-body">
          <div class="form">
            <div class="field">
              <span>Person</span>
              ${s ? o`<div style="display:flex;align-items:center;gap:10px">${C(s.name, s.photo_url, 26)} ${s.name}</div>` : o`<div class="muted">No longer in Hearth</div>`}
            </div>
            ${a ? o`<div class="muted" style="font-size:12.5px">From: ${a.summary}</div>` : u}
            <div class="field"><span>Note</span><div>${n.note ?? o`<span class="muted">No note</span>`}</div></div>
            <div class="field"><span>Due</span><div>${Dn(n, l)}${c}</div></div>
            <div class="field"><span>Status</span><div>Done</div></div>
            <button
              class="btn danger"
              style="margin-top:12px"
              ?disabled=${t.busy}
              @click=${() => t.drafts.put(J(n.id), i, {})}
            >
              Delete reminder
            </button>
          </div>
        </div>
      </div>
    </div>
    ${t.drafts.get(J(n.id)) ? oi(t, n, s, r) : u}`;
}
function oi(t, e, n, i) {
  const s = J(e.id), a = e.note ? `“${e.note}”` : "This reminder";
  return N({
    title: "Delete this reminder?",
    lines: [`${a}${n ? ` for ${n.name}` : ""} is removed for good. This can't be undone.`],
    confirmLabel: "Delete",
    busy: t.busy,
    onCancel: () => t.drafts.drop(s),
    onConfirm: async () => {
      await t.deleteReminder(e.id) && (t.drafts.drop(s), i());
    }
  });
}
const er = [
  ["people", "People"],
  ["households", "Households"],
  ["groups", "Groups"]
], on = (t, e) => e === "" || t.toLocaleLowerCase().includes(e.toLocaleLowerCase());
function tr(t) {
  const e = D(t);
  return o`<a class="row" href=${f.household(t.id)}>
    ${C(e, t.photo_url)}
    <span class="main"><div class="name ${ee(t) ? "" : "muted"}">${e}</div></span>
    <span class="meta">${fe(t.member_ids.length, "member")}</span>
  </a>`;
}
function nr(t) {
  return o`<a class="row" href=${f.group(t.id)}>
    ${C(t.name, t.photo_url)}
    <span class="main">
      <div class="name">${t.name}</div>
      ${t.description ? o`<div class="sub">${t.description}</div>` : u}
    </span>
    <span class="meta">${fe(t.member_ids.length, "member")}</span>
  </a>`;
}
function ir(t) {
  const { people: e, households: n, groups: i, relationships: s } = $(t), a = t.search.text.trim();
  switch (t.search.chip) {
    case "people": {
      const r = Et(a, e, s);
      return o`${r.direct.map((l) => it(l))}
      ${r.connected.length ? o`${os("Connected")} ${r.connected.map((l) => it(l.person, l.reason))}` : u}
      ${r.direct.length + r.connected.length === 0 ? o`<div class="empty">No one matches “${a}”.</div>` : u}`;
    }
    case "households":
      return n.map((r) => ({ h: r, name: D(r) })).filter(({ name: r }) => on(r, a)).sort((r, l) => z(r.name, l.name)).map(({ h: r }) => tr(r));
    case "groups":
      return i.filter((r) => on(r.name, a)).sort((r, l) => z(r.name, l.name)).map(nr);
  }
}
function sr(t) {
  if (t === "people") return u;
  const [e, n] = t === "households" ? ["New household", f.newHousehold()] : ["New group", f.newGroup()];
  return o`<div style="padding:0 16px 8px"><a class="btn secondary new-record" style="display:inline-flex;align-items:center" href=${n}>${e}</a></div>`;
}
function ar(t) {
  const { text: e, chip: n } = t.search;
  return {
    title: null,
    back: !1,
    actions: [],
    body: o`<div class="page">
      <div style="padding:10px 16px 0">
        <input
          id="search-field"
          class="input"
          type="search"
          placeholder="Search"
          aria-label="Search"
          autocomplete="off"
          .value=${x(e)}
          @input=${(i) => t.setSearch({ text: i.target.value })}
        />
      </div>
      <div class="pills" style="padding:8px 16px">
        ${er.map(
      ([i, s]) => o`<button
            class="pill mono ${n === i ? "on" : ""}"
            aria-pressed=${n === i ? "true" : "false"}
            @click=${() => t.setSearch({ chip: i })}
          >
            ${s}
          </button>`
    )}
      </div>
      ${sr(n)}
      <div class="list">${ir(t)}</div>
    </div>`
  };
}
const rr = new URL(import.meta.url).searchParams.get("v"), or = [
  {
    kind: "birthdays",
    id: "notify-birthdays",
    label: "Birthdays",
    help: "On the day, with their age when it's known. Tapping it opens a text to them."
  },
  {
    kind: "log_reminder",
    id: "notify-log",
    label: "Log reminder",
    help: "A reminder if you haven't logged an interaction today."
  },
  // No time: each reminder notifies when it comes due.
  { kind: "reminders", id: "notify-reminders", label: "Reminders", help: "A notification when a reminder you set comes due." }
];
function lr(t) {
  const { status: e, loadError: n, testing: i } = t.notifications;
  if (!e)
    return o`<div class="card" style="padding:13px">
      <div class="muted" style="font-size:12.5px">${n ? `Couldn't load the notification settings: ${n}` : "Loading…"}</div>
    </div>`;
  const s = e.devices === 0;
  return o`<div class="card" style="padding:13px;display:grid;gap:14px">
    ${s ? o`<div class="muted" id="notify-no-phone" role="status" style="font-size:12.5px">
          No phone is set up for notifications. Install the Home Assistant Companion app and sign in as yourself.
        </div>` : u}
    ${or.map(({ kind: a, id: r, label: l, help: c }) => {
    const d = e.settings[a];
    return o`<div style="display:grid;gap:6px">
        <label class="check">
          <input
            id=${r}
            type="checkbox"
            role="switch"
            ?disabled=${t.busy}
            .checked=${x(d.enabled)}
            @change=${(h) => void t.setNotification(a, { enabled: h.target.checked })}
          />
          <span>${l}</span>
        </label>
        <div class="muted" style="font-size:12.5px">${c}</div>
        ${d.time === void 0 ? u : o`<label class="field">
          <span>Time</span>
          <input
            id=${`${r}-time`}
            class="input"
            type="time"
            step="60"
            ?disabled=${t.busy}
            .value=${x(d.time)}
            @change=${(h) => {
      const p = h.target.value;
      p && t.setNotification(a, { time: p });
    }}
          />
        </label>`}
      </div>`;
  })}
    <button class="btn secondary" id="notify-test" ?disabled=${t.busy || i || s} @click=${() => void t.sendTestNotification()}>
      ${i ? "Sending…" : "Send a test"}
    </button>
  </div>`;
}
const cr = 8, Ee = "me-picker";
function dr(t) {
  const { people: e, relationships: n, me_person_id: i } = $(t), s = i ? e.find((h) => h.id === i) : void 0, a = t.drafts.get(Ee)?.query ?? null, r = () => t.drafts.drop(Ee), l = async (h) => {
    await t.setMe(h) && r();
  }, c = o`<div style="display:flex;align-items:center;gap:12px">
    ${s ? o`${C(s.name, s.photo_url, 36)}<span style="flex:1;font-weight:600">${s.name}</span>` : o`<span class="muted" style="flex:1">Not set</span>`}
    ${a === null ? o`<button class="btn secondary" @click=${() => t.drafts.put(Ee, f.settings(), { query: "" })}>Change</button>
          ${s ? o`<button class="btn secondary" ?disabled=${t.busy} @click=${() => l(null)}>Clear</button>` : u}` : u}
  </div>`;
  if (a === null) return o`<div class="card" style="padding:13px">${c}</div>`;
  const d = Et(a.trim(), e, n).direct.slice(0, cr);
  return o`<div class="card" style="padding:13px;display:grid;gap:10px">
    ${c}
    <input
      id="me-search"
      class="input"
      type="search"
      placeholder="Search people"
      aria-label="Search people"
      autocomplete="off"
      .value=${x(a)}
      @input=${(h) => t.drafts.patch(Ee, { query: h.target.value })}
    />
    <div class="list">
      ${d.length ? d.map(
    (h) => o`<button class="row me-choice" style="width:100%;text-align:left" ?disabled=${t.busy} @click=${() => l(h.id)}>
              ${C(h.name, h.photo_url)}<span class="main"><div class="name">${h.name}</div></span>
            </button>`
  ) : o`<div class="empty">No one matches “${a.trim()}”.</div>`}
    </div>
    <button class="btn secondary" @click=${r}>Cancel</button>
  </div>`;
}
function hr(t) {
  switch (t.reason) {
    case "local_changes":
      return "Your Hearth has changes made here since the last import. Importing replaces everything in it.";
    case "cutover_confirmed":
      return "Imports are turned off because this Hearth is now your main copy.";
    case "invalid":
      return "That file can't be imported.";
    case "too_large":
      return "That file is too large to import.";
    case "no_crm":
      return "You don't have a Hearth to import into yet.";
    default:
      return "That file couldn't be read as a Hearth bundle.";
  }
}
const Oe = "confirm-import";
function ur(t, e) {
  return N({
    title: `Import ${e.name}?`,
    lines: ["Everything in your Hearth is replaced by what's in this file."],
    confirmLabel: "Import",
    busy: t.busy,
    onCancel: () => t.drafts.drop(Oe),
    onConfirm: () => {
      t.drafts.drop(Oe), t.importBundle(e, !1);
    }
  });
}
function pr(t) {
  const e = t.importState, n = e.kind === "uploading", i = (s) => {
    const a = s.target, r = a.files?.[0];
    a.value = "", r && t.drafts.put(Oe, f.settings(), { file: r });
  };
  return o`<div class="card" style="padding:13px;display:grid;gap:10px">
    <div class="muted" style="font-size:12.5px">Replaces everything in your Hearth with a Hearth export (.zip).</div>
    <input
      id="import-file"
      type="file"
      accept=".zip,application/zip"
      aria-label="Choose a Hearth export to import"
      ?disabled=${t.busy}
      @change=${i}
    />
    ${n ? o`<div class="notice" role="status" style="margin:0">Uploading and importing…</div>` : u}
    ${e.kind === "done" ? o`<div class="notice" role="status" style="margin:0">${e.summary}</div>` : u}
    ${e.kind === "refused" ? o`<div role="alert" style="display:grid;gap:8px">
          <div>${hr(e)}</div>
          ${e.reason === "invalid" && e.problems.length ? o`<ul class="muted" style="margin:0;padding-left:18px;font-size:12.5px">
                ${e.problems.map((s) => o`<li>${s}</li>`)}
              </ul>` : u}
          ${e.reason === "local_changes" ? o`<div class="actions" style="display:flex;gap:8px">
                <button class="btn secondary" ?disabled=${t.busy} @click=${() => t.clearImport()}>Cancel</button>
                <button class="btn danger" ?disabled=${t.busy} @click=${() => void t.importBundle(e.file, !0)}>Replace everything</button>
              </div>` : u}
        </div>` : u}
  </div>`;
}
function fr(t) {
  const e = t.drafts.get(Oe);
  return {
    overlay: e ? ur(t, e.file) : Ta(t),
    title: "Settings",
    back: !0,
    actions: [],
    body: o`<div class="page">
      <div class="label" style="padding:16px 20px 8px">This is me</div>
      ${dr(t)}

      <div class="label" style="padding:0 20px 8px">Notifications</div>
      ${lr(t)}

      <div class="label" style="padding:0 20px 8px">Export</div>
      <div class="card" style="padding:13px;display:grid;gap:10px">
        <div class="muted" style="font-size:12.5px">Saves everything in your Hearth as one file in your Hearth exports folder.</div>
        <button class="btn" ?disabled=${t.busy} @click=${() => void t.exportNow()}>Export now</button>
      </div>

      <div class="label" style="padding:0 20px 8px">Import</div>
      ${pr(t)}

      <div class="label" style="padding:0 20px 8px">Google Contacts</div>
      ${Sa(t)}

      <div class="label" style="padding:0 20px 8px">About</div>
      <div class="card" style="padding:13px">Version ${rr ?? "unknown"}</div>
    </div>`
  };
}
const mr = "https://claude.ai/new", gr = "Offline. Showing what was last loaded; changes are paused.";
function yr(t, e) {
  switch (e.name) {
    case "home":
      return ws(t);
    case "search":
      return ar(t);
    case "reachOut":
      return Me(t);
    case "add":
      return hs(t);
    case "birthdays":
      return xs(t);
    case "interactions":
      return ks(t);
    case "settings":
      return fr(t);
    case "person":
      return Nt(t, e.id, e.sheet);
    case "personEdit":
      return Va(t, e.id);
    case "relationship":
      return Ya(t, e.personId, e.relId);
    case "household":
      return ua(t, e.id);
    case "householdNew":
      return ia(t);
    case "householdEdit":
      return ha(t, e.id);
    case "group":
      return pa(t, e.id);
    case "groupNew":
      return Zs(t);
    case "groupEdit":
      return ta(t, e.id);
    case "interaction":
      return Bn(t, e.id, e.sheet);
    case "reminder":
    case "reminderNewAny":
    case "reminderNew":
    case "interactionReminderNew":
      return Za(t, e);
  }
}
const ln = [
  { tab: "home", href: f.home(), icon: w.home, label: "Home" },
  { tab: "search", href: f.search(), icon: w.search, label: "Search" },
  { tab: "reachOut", href: f.reachOut(), icon: w.bell, label: "Reach out" },
  { tab: "add", href: f.add(), icon: w.plusCircle, label: "Add" }
];
function vr(t) {
  const e = (n) => o`<a href=${n.href} class=${t === n.tab ? "active" : ""} aria-label=${n.label} title=${n.label}
      aria-current=${t === n.tab ? "page" : "false"}>${n.icon}</a>`;
  return o`<nav class="tabbar">
    ${ln.slice(0, 2).map(e)}
    <a href=${mr} target="_blank" rel="noopener noreferrer" aria-label="Talk to Claude" title="Talk to Claude">${w.mic}</a>
    ${ln.slice(2).map(e)}
  </nav>`;
}
function li() {
  return o`<button class="icon-btn" aria-label="Menu" title="Menu" @click=${(e) => e.currentTarget.dispatchEvent(new Event("hass-toggle-menu", { bubbles: !0, composed: !0 }))}>${w.menu}</button>`;
}
function ci(t) {
  return t ? o`<div class="toast" role="status">${t}</div>` : u;
}
function br(t, e) {
  const n = e.narrow || t.back || t.title || t.actions.length;
  return o`<div class="shell">
    ${n ? o`<header class="topbar">
          ${e.narrow ? li() : u}
          ${t.back ? o`<button class="icon-btn" aria-label="Back" title="Back" @click=${() => O(f.home())}>
                ${w.back}
              </button>` : u}
          <span class="title">${t.title ?? ""}</span>
          ${t.actions.map(rs)}
          <button class="icon-btn muted" aria-label="Refresh" title="Refresh" ?disabled=${e.refreshing} @click=${e.onRefresh}>
            ${w.refresh}
          </button>
        </header>` : u}
    <main class="content" id="content">
      ${e.store.offline ? o`<div class="notice" role="status">${gr}</div>` : u} ${t.body}
    </main>
    ${vr(e.lastTab)} ${t.overlay ?? u} ${ci(e.toast)}
  </div>`;
}
function K(t, e) {
  return o`<div class="shell">
    ${e.narrow ? o`<header class="topbar">${li()}<span class="title">Hearth</span></header>` : u}
    <main class="content status">${t}</main>
    ${ci(e.toast)}
  </div>`;
}
const cn = (t) => t.length > 1 ? t.replace(/\/+$/, "") : t;
function $r(t, e) {
  const n = cn(t), i = cn(e);
  return n === i || n.startsWith(`${i}/`);
}
class _r {
  /** `onChange` is called after every change made by a user action (put, patch, drop). */
  constructor(e = () => {
  }) {
    this.onChange = e, this.entries = /* @__PURE__ */ new Map();
  }
  /**
   * The draft under `key`, started from `init()` when there is none. Screens call this while
   * drawing, so it doesn't call onChange. `path` is the form's path (an `href.*` value).
   */
  open(e, n, i) {
    const s = this.entries.get(e);
    if (s) return s.value;
    const a = i();
    return this.entries.set(e, { path: n, value: a, base: { ...a } }), a;
  }
  /** The values the draft under `key` opened with (or was last put with). */
  base(e) {
    return this.entries.get(e)?.base;
  }
  get(e) {
    return this.entries.get(e)?.value;
  }
  /** Starts or replaces a draft from a user action, such as opening a confirmation. */
  put(e, n, i) {
    this.entries.set(e, { path: n, value: i, base: { ...i } }), this.onChange();
  }
  /** Merges into the stored draft, not a render's copy: several inputs can land before a re-render. */
  patch(e, n) {
    const i = this.entries.get(e);
    i && (this.entries.set(e, { ...i, value: { ...i.value, ...n } }), this.onChange());
  }
  drop(e) {
    this.entries.delete(e) && this.onChange();
  }
  /** The route is now `path`: every draft whose form path it isn't on is dropped. Called before drawing. */
  leaveTo(e) {
    for (const [n, i] of this.entries) $r(e, i.path) || this.entries.delete(n);
  }
}
const wr = {
  person: ["address", "school"],
  household: ["address"]
}, di = (t, e) => wr[t]?.includes(e) ?? !1;
function hi(t, e) {
  switch (e) {
    case "person":
      return t.people;
    case "household":
      return t.households;
    case "contact_group":
      return t.groups;
    case "relationship":
      return t.relationships;
    case "interaction":
      return t.interactions;
    case "reminder":
      return t.reminders;
  }
}
function Xe(t, e, n) {
  return hi(t, e).find((i) => i.id === n);
}
function xr(t, e) {
  return ["person", "household", "contact_group", "relationship", "interaction", "reminder"].some((i) => hi(t, i).some((s) => s.id === e));
}
const ft = (t, e) => t === e || typeof t == "object" && typeof e == "object" && JSON.stringify(t) === JSON.stringify(e);
function mt(t, e, n) {
  if (typeof n != "string") return n;
  const i = n.trim();
  return di(t, e) ? i ? { formatted: i } : null : i || null;
}
function Ze(t, e) {
  return e ? Object.fromEntries(Object.entries(t).filter(([n, i]) => !(n in e) || !ft(i, e[n]))) : t;
}
function Qe(t, e, n) {
  const i = {};
  for (const [s, a] of Object.entries(n)) {
    if (a === void 0) continue;
    const r = e[s] ?? null;
    if (di(t, s) && typeof a == "string") {
      const c = (r?.formatted ?? "").trim();
      a.trim() !== c && (i[s] = mt(t, s, a));
      continue;
    }
    if (ft(a, r)) continue;
    const l = mt(t, s, a);
    ft(l, r) || (i[s] = l);
  }
  return i;
}
function dn(t, e) {
  const n = {};
  for (const [i, s] of Object.entries(e)) {
    const a = mt(t, i, s);
    a != null && (n[i] = a);
  }
  return n;
}
const ui = "You're offline. Changes are paused.", et = "Still saving…", gt = "That was already deleted.", hn = "hearth_crm:snapshot:";
function un(t) {
  return t.reminders && t.reminder_units ? t : { ...t, reminders: t.reminders ?? [], reminder_units: t.reminder_units ?? [] };
}
const kr = 250, Cr = 3500, pn = [2e3, 5e3, 1e4], Er = 1e4;
class Ar {
  constructor(e, n, i, s, a) {
    this.api = e, this.conn = n, this.userId = i, this.storage = s, this.onChange = a, this.phase = { kind: "loading" }, this.snapshot = null, this.entryId = null, this.offline = !1, this.lastError = null, this.createError = null, this.creating = !1, this.retrying = !1, this.search = { text: "", chip: "people" }, this.drafts = new _r(() => this.onChange()), this.busy = !1, this.shrinkingPhoto = !1, this.importState = { kind: "idle" }, this.google = { status: null, loadError: null, preview: null, lastSync: null, working: null }, this.notifications = { status: null, loadError: null, testing: !1 }, this.toast = null, this.writeError = null, this.subscription = null, this.connEpoch = 0, this.timer = null, this.retryTimer = null, this.retryAttempt = 0, this.generation = 0, this.stopped = !1, this.startRun = null, this.retryRun = null, this.toastTimer = null, this.fetchSeq = 0, this.arriving = null, this.pendingMembers = /* @__PURE__ */ new Map(), this.arrivingTimer = null, this.pendingFavorites = /* @__PURE__ */ new Map(), this.onSettings = !1, this.onDisconnected = () => {
      this.connEpoch++, this.subscription = null, this.offline = !0, this.onChange();
    }, this.onReady = () => {
      this.connEpoch++, this.retryAttempt = 0, this.load();
    }, this.onVisibilityChange = () => {
      document.visibilityState !== "visible" || this.offline || !this.snapshot || Sr(/* @__PURE__ */ new Date()) !== this.snapshot.today && this.refresh();
    };
  }
  get cacheKey() {
    return `${hn}${this.userId}`;
  }
  start() {
    return this.startRun ??= this.begin(), this.startRun;
  }
  async begin() {
    this.stopped = !1, this.removeOtherUsersCaches(), this.conn.addEventListener("disconnected", this.onDisconnected), this.conn.addEventListener("ready", this.onReady), document.addEventListener("visibilitychange", this.onVisibilityChange), await this.load();
  }
  stop() {
    this.startRun = null, this.stopped = !0, this.generation++, this.conn.removeEventListener("disconnected", this.onDisconnected), this.conn.removeEventListener("ready", this.onReady), document.removeEventListener("visibilitychange", this.onVisibilityChange), this.timer && clearTimeout(this.timer), this.timer = null, this.toastTimer && clearTimeout(this.toastTimer), this.toastTimer = null, this.stopArriving(), this.clearRetry(), this.dropSubscription();
  }
  /**
   * Create this user's CRM. A failure keeps the create screen up, with the reason in createError.
   * `creating` stays true through the follow-up load, so the button can't be pressed twice.
   */
  async createCrm() {
    if (!this.creating) {
      this.creating = !0, this.createError = null, this.onChange();
      try {
        await this.api.createCrm(), await this.load();
      } catch (e) {
        this.createError = L(e);
      } finally {
        this.creating = !1, this.onChange();
      }
    }
  }
  /** Load again from the start (status, subscribe, snapshot), as the error screen's Retry does. */
  retry() {
    return this.retryRun ? this.retryRun : (this.retryAttempt = 0, this.retrying = !0, this.onChange(), this.retryRun = this.load().finally(() => {
      this.retryRun = null, this.retrying = !1, this.onChange();
    }), this.retryRun);
  }
  setSearch(e) {
    this.search = { ...this.search, ...e }, this.onChange();
  }
  /**
   * The panel's route is now `path` (the full path, starting /hearth). Drafts for forms it has
   * left are dropped, and so is the last write's error. Called before drawing; no onChange.
   */
  routeChanged(e) {
    this.drafts.leaveTo(e), this.writeError = null, this.onSettings = e === `${_}/settings`, this.onSettings && this.phase.kind === "ready" && (this.loadGoogle(), this.loadNotifications()), this.importState.kind === "refused" && e !== `${_}/settings` && (this.importState = { kind: "idle" });
  }
  showToast(e) {
    this.toastTimer && clearTimeout(this.toastTimer), this.toast = e, this.onChange(), this.toastTimer = setTimeout(() => {
      this.toastTimer = null, this.toast = null, this.onChange();
    }, Cr);
  }
  // ---- Writes ----
  // Each waits for the server, then relies on the subscription's change notice to re-fetch the
  // snapshot. Only favorite is patched in by hand, so the star flips at once.
  /** Optimistic, like Thread's star: flips now, rolls back if the save fails. */
  async toggleFavorite(e) {
    if (this.refuseOffline()) return;
    const n = !e.favorite;
    this.pendingFavorites.set(e.id, n), this.patchFavorite(e.id, n), this.onChange();
    try {
      await this.api.update("person", e.id, { favorite: n }), this.pendingFavorites.delete(e.id);
    } catch (i) {
      this.pendingFavorites.delete(e.id), this.patchFavorite(e.id, e.favorite), this.showToast(Ae(i));
    }
  }
  async addInteraction(e) {
    return await this.createInteraction(e) !== null;
  }
  /** Saves a new interaction and resolves to its id (null if it failed), for a reminder linked to it. */
  async createInteraction(e) {
    const { person_ids: n, type: i, date: s, summary: a, notes: r } = e, l = await this.write(() => this.api.create("interaction", { person_ids: n, type: i, date: s, summary: a, notes: r }));
    return l ? l.value.id : null;
  }
  /**
   * Changes the interaction's own fields only, so the people on a shared one are kept. Only the
   * fields that differ from `base` (what the sheet opened with) and from the snapshot are sent, so
   * an imported summary over the edit limit doesn't block changing just the date. One deleted
   * elsewhere counts as done (with the deleted toast), so its sheet closes.
   */
  async updateInteraction(e, n, i) {
    const { type: s, date: a, summary: r, notes: l } = n, c = Ze({ type: s, date: a, summary: r, notes: l }, i ? { ...i } : void 0), d = this.snapshot ? Xe(this.snapshot, "interaction", e) : void 0, h = d ? Qe("interaction", d, c) : c;
    if (!Object.keys(h).length) return !0;
    const p = () => this.api.update("interaction", e, h);
    return await this.write(p, { ifGone: () => {
    } }) !== null;
  }
  deleteInteraction(e) {
    return this.remove("interaction", e);
  }
  /** Saves a new reminder and resolves to its id (null if it failed). See `save` for arriving. */
  async addReminder(e) {
    const n = { ...dn("reminder", { ...e }), due_at: e.due_at ?? null }, i = await this.write(() => this.api.create("reminder", n));
    return i ? (this.markArriving(i.value.id), i.value.id) : null;
  }
  /** Only the fields that differ from `base` and the snapshot are sent. See `updateInteraction`. */
  async updateReminder(e, n, i) {
    const s = Ze({ ...n }, i ? { ...i } : void 0), a = this.snapshot ? Xe(this.snapshot, "reminder", e) : void 0, r = a ? Qe("reminder", a, s) : s;
    if (!Object.keys(r).length) return !0;
    const l = () => this.api.update("reminder", e, r);
    return await this.write(l, { ifGone: () => {
    } }) !== null;
  }
  deleteReminder(e) {
    return this.remove("reminder", e);
  }
  /** Marks it done (a repeating one rolls to its next date on the server), then refreshes. */
  async completeReminder(e) {
    return await this.write(() => this.api.reminderComplete(e), { failure: "Couldn't mark it done", ifGone: () => {
    } }) ? (await this.refresh(), !0) : !1;
  }
  /** Saves a new person and resolves to their id (null if it failed). See `save` for arriving. */
  async addPerson(e) {
    const n = { name: e.name, phone: e.phone, email: e.email, how_i_know_them: e.how_i_know_them };
    return e.household_id && (n.household_id = e.household_id), e.birthday?.trim() && (n.birthday = e.birthday, e.birth_year_unknown ? n.birth_year_unknown = !0 : e.birth_date_unknown && (n.birth_date_unknown = !0)), (await this.save("person", null, n))?.id ?? null;
  }
  /**
   * Creates (id null) or updates a record from a form's fields; see storeWrites.ts for what is
   * sent. Resolves to the record's id, or null when refused or failed (with a toast).
   *
   * A new record's id is "arriving" until a snapshot fetched after the save lands, or for at
   * most ARRIVING_MS, so its screen can wait for it.
   *
   * Updating a record that was deleted elsewhere (gone from the snapshot, or `not_found` from the
   * server) toasts "That was already deleted." and resolves to null once the snapshot no longer
   * has it, so the form's screen redraws as "no longer exists".
   *
   * `base` is what an edit form opened with: only fields that differ from it are considered, so a
   * change made elsewhere while the form was open isn't reverted (see storeWrites.editedFields).
   */
  async save(e, n, i, s) {
    if (n === null) {
      const c = await this.write(() => this.api.create(e, dn(e, i)));
      return c ? (this.markArriving(c.value.id), { id: c.value.id }) : null;
    }
    const a = this.snapshot ? Xe(this.snapshot, e, n) : void 0;
    if (!a)
      return this.refuseOffline() || this.showToast(gt), null;
    const r = Qe(e, a, Ze(i, s));
    return Object.keys(r).length ? (await this.write(async () => (await this.api.update(e, n, r), !0), { ifGone: () => !1 }))?.value ? { id: n } : null : { id: n };
  }
  /** Deletes a record. One already deleted elsewhere counts as done, with the deleted toast. */
  async remove(e, n) {
    return await this.write(() => this.api.remove(e, n), { ifGone: () => {
    } }) !== null;
  }
  /** `base64` is the shrunk photo (forms/photoPicker.ts). */
  async setPhoto(e, n, i) {
    return await this.write(() => this.api.setPhoto(e, n, i)) !== null;
  }
  async clearPhoto(e, n) {
    return await this.write(() => this.api.clearPhoto(e, n)) !== null;
  }
  /**
   * Replaces the group's members with exactly `personIds`. A group deleted elsewhere gets the
   * deleted toast and a refetch, and resolves to false.
   *
   * The list sent is kept as the group's members (see `groupMembers`) until a snapshot catches up,
   * so a second change made before then builds on this one instead of undoing it.
   */
  async setGroupMembers(e, n) {
    const i = await this.write(async () => (await this.api.setGroupMembers(e, n), !0), {
      ifGone: () => !1
    });
    return i ? i.value ? (this.pendingMembers.set(e, { ids: [...n], afterSeq: this.fetchSeq }), this.snapshot && (this.snapshot = this.withPendingMembers(this.snapshot)), this.onChange(), !0) : (this.pendingMembers.delete(e), !1) : !1;
  }
  /** The group's members to build a membership write on: the last list sent, until a snapshot has it. */
  groupMembers(e) {
    const n = this.pendingMembers.get(e);
    return n ? [...n.ids] : [...this.snapshot?.groups.find((i) => i.id === e)?.member_ids ?? []];
  }
  withPendingMembers(e) {
    return this.pendingMembers.size ? {
      ...e,
      groups: e.groups.map((n) => {
        const i = this.pendingMembers.get(n.id);
        return i ? { ...n, member_ids: [...i.ids] } : n;
      })
    } : e;
  }
  /** Pending member lists end once a snapshot has them, or a fetch started after the write lands. */
  settlePendingMembers(e, n) {
    const i = (s, a) => s.length === a.length && s.every((r) => a.includes(r));
    for (const [s, a] of this.pendingMembers) {
      const r = e.groups.find((l) => l.id === s);
      (n > a.afterSeq || !r || i(r.member_ids, a.ids)) && this.pendingMembers.delete(s);
    }
  }
  setShrinkingPhoto(e) {
    this.shrinkingPhoto = e, this.onChange();
  }
  /** True for a record just created that isn't in the snapshot yet. */
  isArriving(e) {
    return this.arriving?.id === e;
  }
  markArriving(e) {
    this.stopArriving(), this.arriving = { id: e, afterSeq: this.fetchSeq }, this.arrivingTimer = setTimeout(() => {
      this.arrivingTimer = null, this.arriving?.id === e && (this.arriving = null, this.onChange());
    }, Er), this.onChange();
  }
  stopArriving() {
    this.arrivingTimer && clearTimeout(this.arrivingTimer), this.arrivingTimer = null, this.arriving = null;
  }
  /** Who "this is me" is; null clears it. */
  async setMe(e) {
    return await this.write(() => this.api.settingsSet(e)) !== null;
  }
  /** Writes an export bundle on the server and says where it went. */
  async exportNow() {
    const e = this.entryId;
    if (!e) return !1;
    const n = await this.write(() => this.api.exportBundle(e), { failure: "Couldn't export" });
    if (!n) return !1;
    const { path: i } = n.value, s = i.split(/[\\/]/).pop() || i;
    return this.showToast(`Saved ${s} to your Hearth exports folder.`), !0;
  }
  /**
   * Uploads a bundle into this user's Hearth. The result is in `importState`: the summary, or a
   * refusal the Settings card explains. A backup in progress is a toast, like any write; the
   * snapshot refetches by itself from the server's change notice.
   */
  async importBundle(e, n) {
    if (this.refuseOffline()) return !1;
    if (this.busy)
      return this.showToast(et), !1;
    this.busy = !0, this.importState = { kind: "uploading" }, this.onChange();
    try {
      const i = await this.api.importBundle(e, n);
      return this.importState = { kind: "done", summary: i.summary }, !0;
    } catch (i) {
      const s = i instanceof S ? i : null, a = s?.code ?? "unknown_error";
      return a === "local_changes" || a === "cutover_confirmed" || a === "invalid" || a === "too_large" || a === "bad_request" || a === "no_crm" ? this.importState = { kind: "refused", reason: a, message: s?.message ?? a, problems: s?.problems ?? [], file: e } : (this.importState = { kind: "idle" }, this.showToast(Ae(i, "Couldn't import"))), !1;
    } finally {
      this.busy = !1, this.onChange();
    }
  }
  clearImport() {
    this.importState = { kind: "idle" }, this.onChange();
  }
  // ---- Notifications ----
  /** Reloads the notification settings. Quiet when offline; a failure shows in the card. */
  async loadNotifications() {
    if (this.offline) return;
    const e = this.generation;
    try {
      const n = await this.api.notificationsGet();
      if (e !== this.generation) return;
      this.notifications = { ...this.notifications, status: n, loadError: null };
    } catch (n) {
      if (e !== this.generation) return;
      n instanceof S && n.code === "offline" ? this.offline = !0 : this.notifications = { ...this.notifications, loadError: L(n) };
    }
    this.onChange();
  }
  /** Changes one notification's switch or time; the server answers with the new settings. */
  async setNotification(e, n) {
    const i = await this.write(() => this.api.notificationsSet({ [e]: n }), { failure: "Couldn't change the notification" });
    return i ? (this.notifications = { ...this.notifications, status: i.value, loadError: null }, this.onChange(), !0) : !1;
  }
  /** Sends a sample notification to the owner's phone. A refusal (no phone) shows as a toast. */
  async sendTestNotification() {
    if (this.notifications.testing) return;
    this.notifications = { ...this.notifications, testing: !0 }, this.onChange();
    const e = await this.write(() => this.api.notificationsTest(), { failure: "Couldn't send the test" });
    this.notifications = { ...this.notifications, testing: !1 }, e && this.showToast(e.value.sent > 0 ? "Test sent. Check your phone." : "The test could not be delivered."), this.onChange();
  }
  // ---- Google Contacts sync ----
  /** Reloads the sync's status. Quiet when offline; a failure shows in the card, not a toast. */
  async loadGoogle() {
    if (this.offline) return;
    const e = this.generation;
    try {
      const n = await this.api.googleStatus();
      if (e !== this.generation) return;
      this.google = { ...this.google, status: n, loadError: null };
    } catch (n) {
      if (e !== this.generation) return;
      n instanceof S && n.code === "offline" ? this.offline = !0 : this.google = { ...this.google, loadError: L(n) };
    }
    this.onChange();
  }
  /** Switches the sync on or off. Refused before cutover, with the server's reason as a toast. */
  async setGoogleEnabled(e) {
    return await this.write(() => this.api.googleSetEnabled(e), { failure: "Couldn't change the Google sync" }) ? (await this.loadGoogle(), !0) : !1;
  }
  /** Counts what a sync would do, without calling Google or writing anything. */
  previewGoogle() {
    return this.runGoogle("preview", () => this.api.googlePreview(), "Couldn't preview");
  }
  /** Runs a sync and keeps its report. The server may take a while, so this doesn't hold `busy`. */
  syncGoogleNow() {
    return this.runGoogle("sync", () => this.api.googleSyncNow(), "Couldn't sync");
  }
  async runGoogle(e, n, i) {
    if (this.refuseOffline()) return !1;
    if (this.busy || this.google.working)
      return this.showToast(et), !1;
    this.google = { ...this.google, working: e }, this.onChange();
    const s = this.generation;
    let a = null;
    try {
      a = await n();
    } catch (r) {
      if (s !== this.generation) return !1;
      this.showToast(Ae(r, i));
    }
    return s !== this.generation || (this.google = e === "preview" ? { ...this.google, working: null, preview: a ?? this.google.preview } : { ...this.google, working: null, lastSync: a ?? this.google.lastSync, preview: a ? null : this.google.preview }, this.onChange(), await this.loadGoogle()), a !== null;
  }
  /** Forgets a person's Google link so the next run creates a new contact. */
  async clearGoogleContact(e) {
    return await this.write(() => this.api.googleClearContact(e), { ifGone: () => {
    } }) ? (await this.loadGoogle(), !0) : !1;
  }
  refuseOffline() {
    return this.offline ? (this.showToast(ui), !0) : !1;
  }
  /** Runs one write at a time. Resolves to null, with a toast, when refused or failed. */
  async write(e, n = {}) {
    if (this.refuseOffline()) return null;
    if (this.busy)
      return this.showToast(et), null;
    this.busy = !0, this.writeError = null, this.onChange();
    try {
      return { value: await e() };
    } catch (i) {
      const s = i instanceof S ? i : null;
      return n.ifGone && s?.code === "not_found" ? (this.showToast(gt), await this.refresh(), { value: n.ifGone() }) : (this.writeError = s, this.showToast(Ae(i, n.failure)), null);
    } finally {
      this.busy = !1, this.onChange();
    }
  }
  patchFavorite(e, n) {
    this.snapshot && (this.snapshot = {
      ...this.snapshot,
      people: this.snapshot.people.map((i) => i.id === e ? { ...i, favorite: n } : i)
    });
  }
  /** Re-fetch the snapshot now. Failures keep the data already shown. */
  async refresh() {
    const e = this.generation;
    try {
      const n = ++this.fetchSeq, i = await this.api.snapshot();
      if (e !== this.generation) return;
      this.accept(i, n);
    } catch (n) {
      if (e !== this.generation) return;
      const i = n instanceof S ? n : null;
      if (i?.code === "offline")
        this.offline = !0;
      else if (i?.code === "no_crm" || i?.code === "crm_not_loaded") {
        await this.load();
        return;
      } else {
        this.lastError = i ?? new S("unknown_error", L(n)), this.showToast(`Couldn't refresh: ${this.lastError.message}`);
        return;
      }
    }
    this.onChange();
  }
  /** Status, then subscribe and snapshot. Used for the first load and after every reconnect. */
  async load() {
    const e = ++this.generation;
    this.clearRetry(), this.google.working && (this.google = { ...this.google, working: null });
    try {
      const n = await this.api.status();
      if (e !== this.generation) return;
      if (this.entryId = n.entry_id, !n.has_crm)
        return this.removeCache(), this.show({ kind: "noCrm" });
      if (!n.loaded) {
        if (this.snapshot || (this.snapshot = this.readCache()), this.snapshot) return this.keepAndRetry();
        this.show({ kind: "notLoaded" }), this.scheduleRetry();
        return;
      }
      await this.dropSubscription();
      const i = this.connEpoch, s = await this.api.subscribe((l) => this.onNotice(l));
      if (e !== this.generation) {
        i === this.connEpoch && s().catch(() => {
        });
        return;
      }
      this.subscription = { unsubscribe: s, epoch: i };
      const a = ++this.fetchSeq, r = await this.api.snapshot();
      if (e !== this.generation) return;
      this.accept(r, a), this.phase = { kind: "ready" }, this.retryAttempt = 0, this.onChange(), this.onSettings && (this.loadGoogle(), this.loadNotifications());
    } catch (n) {
      if (e !== this.generation) return;
      this.fail(n);
    }
  }
  show(e) {
    this.phase = e, this.snapshot = null, this.offline = !1, this.onChange();
  }
  fail(e) {
    this.snapshot || (this.snapshot = this.readCache()), this.snapshot ? (this.offline = !0, this.phase = { kind: "ready" }, this.scheduleRetry()) : this.phase = { kind: "error", message: L(e) }, this.onChange();
  }
  keepAndRetry() {
    this.offline = !0, this.phase = { kind: "ready" }, this.scheduleRetry(), this.onChange();
  }
  scheduleRetry() {
    if (this.stopped) return;
    this.clearRetry();
    const e = pn[Math.min(this.retryAttempt, pn.length - 1)];
    this.retryAttempt++, this.retryTimer = setTimeout(() => {
      this.retryTimer = null, this.load();
    }, e);
  }
  clearRetry() {
    this.retryTimer && clearTimeout(this.retryTimer), this.retryTimer = null;
  }
  /** `seq` is the fetch's number from fetchSeq, taken when the request started. */
  accept(e, n) {
    const i = un(e), s = this.arriving;
    s && (n > s.afterSeq || xr(i, s.id)) && this.stopArriving();
    const a = this.pendingFavorites.size ? {
      ...i,
      people: i.people.map(
        (r) => this.pendingFavorites.has(r.id) ? { ...r, favorite: this.pendingFavorites.get(r.id) } : r
      )
    } : i;
    this.settlePendingMembers(i, n), this.snapshot = this.withPendingMembers(a), this.offline = !1, this.lastError = null;
    try {
      this.storage?.setItem(this.cacheKey, JSON.stringify(i));
    } catch {
    }
  }
  /**
   * On a shared browser, one user's CRM must not stay readable after another signs in, so only
   * the current user's copy is kept.
   */
  removeOtherUsersCaches() {
    try {
      const e = this.storage;
      if (!e) return;
      const n = [];
      for (let i = 0; i < e.length; i++) {
        const s = e.key(i);
        s?.startsWith(hn) && s !== this.cacheKey && n.push(s);
      }
      for (const i of n) e.removeItem(i);
    } catch {
    }
  }
  removeCache() {
    try {
      this.storage?.removeItem(this.cacheKey);
    } catch {
    }
  }
  readCache() {
    try {
      const e = this.storage?.getItem(this.cacheKey);
      if (!e) return null;
      const n = JSON.parse(e);
      return Array.isArray(n?.people) ? un(n) : null;
    } catch {
      return null;
    }
  }
  /** Every notice refetches the snapshot; one from the Google sync also reloads its status. */
  onNotice(e) {
    this.scheduleRefresh(), e?.entity === "google" && this.google.status && this.loadGoogle(), e?.entity === "notifications" && this.notifications.status && this.loadNotifications();
  }
  scheduleRefresh() {
    this.stopped || (this.timer && clearTimeout(this.timer), this.timer = setTimeout(() => {
      this.timer = null, this.refresh();
    }, kr));
  }
  async dropSubscription() {
    const e = this.subscription;
    if (this.subscription = null, !(!e || e.epoch !== this.connEpoch))
      try {
        await e.unsubscribe();
      } catch {
      }
  }
}
function Sr(t) {
  const e = (n) => String(n).padStart(2, "0");
  return `${t.getFullYear()}-${e(t.getMonth() + 1)}-${e(t.getDate())}`;
}
function Ae(t, e = "Couldn't save") {
  switch (t instanceof S ? t.code : null) {
    case "offline":
      return ui;
    case "backup_in_progress":
      return "Home Assistant is making a backup. Try again in a moment.";
    case "invalid":
      return L(t);
    case "not_found":
      return gt;
    case "import_failed":
    case "cutover_not_confirmed":
    case "sync_refused":
    case "sync_failed":
    case "not_blocked":
    case "no_phone":
      return L(t);
    default:
      return `${e}: ${L(t)}`;
  }
}
function L(t) {
  return t instanceof Error ? t.message : String(t);
}
const Tr = ':host{--bg: var(--primary-background-color, #fafafa);--surface: var(--card-background-color, var(--ha-card-background, #ffffff));--text: var(--primary-text-color, #212121);--text-2: var(--secondary-text-color, #727272);--border: var(--divider-color, rgba(0, 0, 0, .12));--accent: var(--primary-color, #03a9f4);--on-accent: var(--text-primary-color, #ffffff);--accent-soft: color-mix(in srgb, var(--accent) 16%, transparent);--hover: color-mix(in srgb, var(--text) 6%, transparent);--thread: var(--divider-color, rgba(0, 0, 0, .12));--danger: var(--error-color, #db4437);--warning: var(--warning-color, #ffa600);--scrim: var(--mdc-dialog-scrim-color, rgba(0, 0, 0, .32));--sans: var(--ha-font-family-body, var(--paper-font-body1_-_font-family, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif));--serif: var(--sans);--mono: var(--ha-font-family-code, ui-monospace, "SF Mono", Menlo, Consolas, monospace);--tabbar: 56px;position:relative;display:flex;flex-direction:column;height:100dvh;box-sizing:border-box;padding:var(--safe-area-inset-top, env(safe-area-inset-top, 0px)) var(--safe-area-content-inset-right, var(--safe-area-inset-right, env(safe-area-inset-right, 0px))) 0 var(--safe-area-content-inset-left, var(--safe-area-inset-left, env(safe-area-inset-left, 0px)));background:var(--bg);color:var(--text);font:14px/1.4 var(--sans);-webkit-font-smoothing:antialiased;-webkit-tap-highlight-color:transparent}*{box-sizing:border-box}button{font:inherit;color:inherit;background:none;border:0;padding:0;cursor:pointer}a{color:inherit;text-decoration:none}input,textarea{font:inherit;color:var(--text)}:focus-visible{outline:2px solid var(--accent);outline-offset:2px}.shell{display:flex;flex-direction:column;flex:1;min-height:0}.topbar{display:flex;align-items:center;gap:4px;min-height:48px;padding:0 8px;border-bottom:1px solid var(--border);background:var(--bg);flex:none}.topbar .title{flex:1;font:600 16px var(--serif);padding:0 8px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.icon-btn{display:inline-flex;align-items:center;justify-content:center;min-width:44px;min-height:44px;border-radius:10px;color:var(--text)}.icon-btn:hover{background:var(--hover)}.icon-btn.accent{color:var(--accent)}.icon-btn.muted{color:var(--text-2)}.icon-btn[disabled]{opacity:.4;cursor:default}.icon-btn svg{width:20px;height:20px}.content{flex:1;overflow-y:auto;overscroll-behavior:contain;padding-bottom:24px;position:relative}.content.status{padding-bottom:calc(24px + var(--safe-area-inset-bottom, env(safe-area-inset-bottom, 0px)))}.page{max-width:640px;margin:0 auto}.tabbar{flex:none;display:flex;height:calc(var(--tabbar) + var(--safe-area-inset-bottom, env(safe-area-inset-bottom, 0px)));padding-bottom:var(--safe-area-inset-bottom, env(safe-area-inset-bottom, 0px));border-top:1px solid var(--border);background:var(--bg)}.tabbar a,.tabbar button{flex:1;display:flex;align-items:center;justify-content:center;color:var(--text-2)}.tabbar .active{color:var(--accent)}.tabbar svg{width:22px;height:22px}.h-serif{font-family:var(--serif);font-weight:600}.mono{font-family:var(--mono)}.label{font:500 10.5px var(--mono);color:var(--text-2);letter-spacing:.02em;text-transform:uppercase}.muted{color:var(--text-2)}.accent{color:var(--accent)}.danger{color:var(--danger)}.warning{color:var(--warning)}.section{margin:16px 0 0}.section-head{display:flex;align-items:baseline;justify-content:space-between;padding:0 16px 6px}.section-head h2{margin:0;font:600 17px var(--serif)}.section-head a,.section-head button{font:600 12px var(--sans);color:var(--accent)}.list{background:var(--surface)}.row{display:flex;align-items:center;gap:12px;padding:8px 16px;min-height:56px;border-bottom:1px solid var(--border);width:100%;text-align:left}.row:last-child{border-bottom:0}.row:hover{background:var(--hover)}.row .main{flex:1;min-width:0}.row .name{font-weight:600;font-size:14.5px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.row .sub{font-size:12px;color:var(--text-2);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.row .meta{font:500 10.5px var(--mono);color:var(--text-2);flex:none}.row .star{color:var(--accent);display:inline-block;width:10px;height:10px;margin-left:6px;vertical-align:1px}svg{display:block;width:100%;height:100%}.list-label{padding:10px 16px 4px}.empty{padding:24px 16px;color:var(--text-2);text-align:center}.avatar{flex:none;border-radius:50%;overflow:hidden;display:inline-flex;align-items:center;justify-content:center;background:var(--accent-soft);color:var(--accent);font-family:var(--serif);font-weight:600;position:relative}.avatar img{width:100%;height:100%;object-fit:cover;position:absolute;inset:0}.avatar img.broken{display:none}.stack{display:inline-flex;flex:none}.stack .avatar{box-shadow:0 0 0 2px var(--surface)}.card{background:var(--surface);border-radius:14px;margin:0 16px 18px;padding:10px 13px}.reach-card{margin:16px;padding:16px;border-radius:16px;background:var(--surface);border:1px solid var(--border)}.chip{display:inline-flex;align-items:center;gap:6px;padding:4px 10px;border:1px solid var(--thread);border-radius:999px;font-size:10.5px;color:var(--accent)}.chips{display:flex;flex-wrap:wrap;gap:6px}.pills{display:flex;gap:7px;overflow-x:auto;padding:4px 0}.pill{flex:none;display:inline-flex;align-items:center;justify-content:center;min-height:36px;padding:6px 14px;border-radius:999px;background:var(--surface);color:var(--text-2);font:500 11.5px var(--sans)}.pill.on{background:var(--accent);color:var(--on-accent)}.pill.mono{font:500 11px var(--mono)}.pill.mono.on{background:var(--text);color:var(--bg)}.form{padding:8px 16px;display:grid;gap:16px}.field{display:grid;gap:6px}.field>span{font:500 10.5px var(--mono);color:var(--text-2);text-transform:uppercase}.input{width:100%;background:var(--surface);border:1px solid var(--border);border-radius:10px;padding:11px 12px;font-size:15px}.input:focus{border-color:var(--accent);outline:none}textarea.input{min-height:110px;resize:vertical}.check{display:flex;align-items:center;gap:10px;min-height:44px}.check input{width:20px;height:20px;accent-color:var(--accent)}.btn{min-height:44px;padding:0 18px;border-radius:12px;background:var(--accent);color:var(--on-accent);font-weight:600}.btn[disabled]{opacity:.4;cursor:default}.btn.danger{background:var(--danger);color:var(--on-accent)}.btn.secondary{background:var(--surface);color:var(--text);border:1px solid var(--thread)}.highlight .input{border-color:var(--warning);box-shadow:0 0 0 1px var(--warning)}.field-error{color:var(--danger);font-size:12px}.input[aria-invalid=true]{border-color:var(--danger)}select.input{appearance:auto}.chip-remove{margin-left:2px;min-width:24px;min-height:24px;color:var(--text-2);font-size:14px}.person-picker .chip{color:var(--text)}.photo-picker{display:grid;justify-items:center;gap:10px;padding:8px 0}.photo-picker .actions{display:flex;gap:8px}.file-btn{display:inline-flex;align-items:center;cursor:pointer;position:relative}.file-btn[aria-disabled=true]{opacity:.4;cursor:default}.file-btn:focus-within{outline:2px solid var(--accent);outline-offset:2px}.photo-tap{border-radius:50%}.file-input{position:absolute;width:1px;height:1px;opacity:0;pointer-events:none}.banner{margin:8px 16px;padding:8px 12px;border-radius:12px;background:var(--danger);color:var(--on-accent);font:500 11px var(--mono)}.notice{margin:8px 16px;padding:8px 12px;border-radius:12px;background:var(--accent-soft);color:var(--text);font:500 11px var(--mono)}.center{min-height:60vh;display:grid;place-items:center;text-align:center;padding:24px}.spinner{width:22px;height:22px;border:2px solid var(--thread);border-top-color:var(--accent);border-radius:50%;animation:spin .8s linear infinite;margin:0 auto 12px}@keyframes spin{to{transform:rotate(360deg)}}.sheet-backdrop{position:absolute;inset:0;background:var(--scrim);display:flex;align-items:center;justify-content:center;padding:16px;z-index:10}.sheet{background:var(--bg);width:100%;max-width:640px;max-height:100%;border-radius:16px;display:flex;flex-direction:column;overflow:hidden}.sheet .sheet-body{overflow-y:auto;padding-bottom:calc(16px + var(--safe-area-inset-bottom, env(safe-area-inset-bottom, 0px)))}.dialog{background:var(--surface);border-radius:16px;padding:20px;margin:auto 16px;max-width:360px;width:100%;display:grid;gap:14px;text-align:center}.dialog .actions{display:flex;gap:8px;justify-content:center}.toast{position:absolute;left:50%;transform:translate(-50%);bottom:calc(var(--tabbar) + 16px + var(--safe-area-inset-bottom, env(safe-area-inset-bottom, 0px)));background:var(--surface);color:var(--text);border:1px solid var(--border);padding:10px 16px;border-radius:12px;z-index:20;font-size:13px;box-shadow:0 2px 8px var(--scrim)}.actions-row{display:flex;gap:8px;padding:0 20px 18px}.action{width:54px;height:38px;border-radius:12px;background:var(--surface);color:var(--text);display:inline-flex;align-items:center;justify-content:center}.action svg{width:17px;height:17px}.action.primary{background:var(--accent);color:var(--on-accent)}';
function fn() {
  return o`<div class="center"><div class="spinner" role="progressbar" aria-label="Loading"></div></div>`;
}
function Rr(t) {
  return o`<div class="center">
    <div style="max-width:420px">
      <div class="h-serif" style="font-size:21px;margin-bottom:12px">Start your Hearth</div>
      <p class="muted">Your Hearth is private to you: other people on this Home Assistant get their own.</p>
      <button class="btn" ?disabled=${t.creating} aria-busy=${t.creating ? "true" : "false"} @click=${() => void t.createCrm()}>
        ${t.creating ? "Creating…" : "Create my Hearth"}
      </button>
      ${t.createError ? o`<p class="danger" role="alert">${t.createError}</p>` : u}
    </div>
  </div>`;
}
function Mr(t) {
  return o`<div class="center">
    <div style="max-width:420px">
      <p>Your Hearth didn't load. Check Settings → Devices &amp; services → Hearth.</p>
      ${pi(t)}
    </div>
  </div>`;
}
function pi(t) {
  return o`<button class="btn" ?disabled=${t.retrying} aria-busy=${t.retrying ? "true" : "false"} @click=${() => void t.retry()}>
    ${t.retrying ? "Retrying…" : "Retry"}
  </button>`;
}
function Nr(t, e) {
  return o`<div class="center">
    <div style="max-width:420px">
      <p>${e}</p>
      ${pi(t)}
    </div>
  </div>`;
}
function Pr(t) {
  const e = t instanceof Error ? `${t.name}: ${t.message}` : String(t);
  return o`<div class="center">
    <div style="max-width:460px">
      <div class="h-serif" style="font-size:19px;margin-bottom:12px">Hearth hit a problem</div>
      <pre class="mono danger" style="white-space:pre-wrap;font-size:11px;text-align:left">${e}</pre>
      <button class="btn" @click=${() => location.reload()}>Reload</button>
    </div>
  </div>`;
}
var Ir = Object.defineProperty, ve = (t, e, n, i) => {
  for (var s = void 0, a = t.length - 1, r; a >= 0; a--)
    (r = t[a]) && (s = r(e, n, s) || s);
  return s && Ir(e, n, s), s;
};
function Dr(t, e) {
  return t?.user?.id !== e?.user?.id || t?.connection !== e?.connection;
}
function Or(t, e) {
  return t?.path !== e?.path || t?.prefix !== e?.prefix;
}
function Hr() {
  try {
    return window.localStorage;
  } catch {
    return null;
  }
}
class te extends ae {
  constructor() {
    super(...arguments), this.narrow = !1, this.refreshing = !1, this.store = null, this.storeUserId = null, this.lastTab = "home", this.scrollPositions = /* @__PURE__ */ new Map(), this.onRefresh = async () => {
      if (!(!this.store || this.refreshing)) {
        this.refreshing = !0;
        try {
          await this.store.refresh();
        } finally {
          this.refreshing = !1;
        }
      }
    }, this.onClick = (e) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const n = e.composedPath().find((s) => s.localName === "a");
      if (!n || n.hasAttribute("target") || n.hasAttribute("download")) return;
      const i = n.getAttribute("href");
      !i || !Vi(i) || (e.preventDefault(), i !== `${location.pathname}${location.search}` && G(i));
    };
  }
  static {
    this.styles = gn(Tr);
  }
  createRenderRoot() {
    const e = super.createRenderRoot();
    return e.addEventListener("click", this.onClick), e;
  }
  connectedCallback() {
    super.connectedCallback(), this.requestUpdate();
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this.dropStore();
  }
  get currentRoute() {
    return Fi(this.route?.path ?? "");
  }
  willUpdate(e) {
    if (this.syncStore(), e.has("route")) {
      const n = e.get("route"), i = this.renderRoot.querySelector("#content");
      n && i && this.scrollPositions.set(n.path, i.scrollTop), this.lastTab = qi(this.currentRoute) ?? this.lastTab, this.store?.routeChanged(`${_}${this.route?.path ?? ""}`);
    }
  }
  updated(e) {
    if (!e.has("route") || !e.get("route")) return;
    const n = this.renderRoot.querySelector("#content");
    n && (n.scrollTop = this.scrollPositions.get(this.route?.path ?? "") ?? 0), this.currentRoute.name === "search" && this.renderRoot.querySelector("#search-field")?.focus();
  }
  /** One store per HA user, built from hass.user.id, so one user's data never shows for another. */
  syncStore() {
    const e = this.isConnected ? this.hass?.user?.id ?? null : null;
    if (e === this.storeUserId || (this.dropStore(), !e || !this.hass)) return;
    const n = new Ar(
      new Bi(this.hass.connection, () => this.hass?.auth),
      this.hass.connection,
      e,
      Hr(),
      () => this.onStoreChange(n)
    );
    this.store = n, this.storeUserId = e, n.start();
  }
  dropStore() {
    this.store?.stop(), this.store = null, this.storeUserId = null;
  }
  onStoreChange(e) {
    e === this.store && this.requestUpdate();
  }
  render() {
    const e = this.store, n = { narrow: this.narrow, toast: e?.toast ?? null };
    if (!e) return K(fn(), n);
    try {
      const i = e.phase;
      switch (i.kind) {
        case "loading":
          return K(fn(), n);
        case "noCrm":
          return K(Rr(e), n);
        case "notLoaded":
          return K(Mr(e), n);
        case "error":
          return K(Nr(e, i.message), n);
        case "ready": {
          const s = { ...n, store: e, lastTab: this.lastTab, refreshing: this.refreshing, onRefresh: this.onRefresh };
          return br(yr(e, this.currentRoute), s);
        }
      }
    } catch (i) {
      return console.error(i), K(Pr(i), n);
    }
  }
}
ve([
  pe({ attribute: !1, hasChanged: Dr })
], te.prototype, "hass");
ve([
  pe({ type: Boolean })
], te.prototype, "narrow");
ve([
  pe({ attribute: !1, hasChanged: Or })
], te.prototype, "route");
ve([
  pe({ attribute: !1 })
], te.prototype, "panel");
ve([
  Ui()
], te.prototype, "refreshing");
customElements.get("hearth-panel") || customElements.define("hearth-panel", te);
export {
  te as HearthPanel,
  rr as PANEL_VERSION,
  Dr as hassChanged
};
