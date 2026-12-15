/**
 * @license
 * Copyright 2019 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const rt = globalThis, zt = rt.ShadowRoot && (rt.ShadyCSS === void 0 || rt.ShadyCSS.nativeShadow) && "adoptedStyleSheets" in Document.prototype && "replace" in CSSStyleSheet.prototype, Pt = Symbol(), dn = /* @__PURE__ */ new WeakMap();
let Wn = class {
  constructor(e, t, i) {
    if (this._$cssResult$ = !0, i !== Pt) throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");
    this.cssText = e, this.t = t;
  }
  get styleSheet() {
    let e = this.o;
    const t = this.t;
    if (zt && e === void 0) {
      const i = t !== void 0 && t.length === 1;
      i && (e = dn.get(t)), e === void 0 && ((this.o = e = new CSSStyleSheet()).replaceSync(this.cssText), i && dn.set(t, e));
    }
    return e;
  }
  toString() {
    return this.cssText;
  }
};
const Pi = (n) => new Wn(typeof n == "string" ? n : n + "", void 0, Pt), Hi = (n, ...e) => {
  const t = n.length === 1 ? n[0] : e.reduce((i, s, o) => i + ((a) => {
    if (a._$cssResult$ === !0) return a.cssText;
    if (typeof a == "number") return a;
    throw Error("Value passed to 'css' function must be a 'css' function result: " + a + ". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.");
  })(s) + n[o + 1], n[0]);
  return new Wn(t, n, Pt);
}, Vi = (n, e) => {
  if (zt) n.adoptedStyleSheets = e.map((t) => t instanceof CSSStyleSheet ? t : t.styleSheet);
  else for (const t of e) {
    const i = document.createElement("style"), s = rt.litNonce;
    s !== void 0 && i.setAttribute("nonce", s), i.textContent = t.cssText, n.appendChild(i);
  }
}, un = zt ? (n) => n : (n) => n instanceof CSSStyleSheet ? ((e) => {
  let t = "";
  for (const i of e.cssRules) t += i.cssText;
  return Pi(t);
})(n) : n;
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const { is: Ui, defineProperty: Wi, getOwnPropertyDescriptor: Ki, getOwnPropertyNames: Gi, getOwnPropertySymbols: ji, getPrototypeOf: qi } = Object, oe = globalThis, pn = oe.trustedTypes, Yi = pn ? pn.emptyScript : "", Xi = oe.reactiveElementPolyfillSupport, Be = (n, e) => n, Nt = { toAttribute(n, e) {
  switch (e) {
    case Boolean:
      n = n ? Yi : null;
      break;
    case Object:
    case Array:
      n = n == null ? n : JSON.stringify(n);
  }
  return n;
}, fromAttribute(n, e) {
  let t = n;
  switch (e) {
    case Boolean:
      t = n !== null;
      break;
    case Number:
      t = n === null ? null : Number(n);
      break;
    case Object:
    case Array:
      try {
        t = JSON.parse(n);
      } catch {
        t = null;
      }
  }
  return t;
} }, Kn = (n, e) => !Ui(n, e), hn = { attribute: !0, type: String, converter: Nt, reflect: !1, useDefault: !1, hasChanged: Kn };
Symbol.metadata ?? (Symbol.metadata = Symbol("metadata")), oe.litPropertyMetadata ?? (oe.litPropertyMetadata = /* @__PURE__ */ new WeakMap());
let $e = class extends HTMLElement {
  static addInitializer(e) {
    this._$Ei(), (this.l ?? (this.l = [])).push(e);
  }
  static get observedAttributes() {
    return this.finalize(), this._$Eh && [...this._$Eh.keys()];
  }
  static createProperty(e, t = hn) {
    if (t.state && (t.attribute = !1), this._$Ei(), this.prototype.hasOwnProperty(e) && ((t = Object.create(t)).wrapped = !0), this.elementProperties.set(e, t), !t.noAccessor) {
      const i = Symbol(), s = this.getPropertyDescriptor(e, i, t);
      s !== void 0 && Wi(this.prototype, e, s);
    }
  }
  static getPropertyDescriptor(e, t, i) {
    const { get: s, set: o } = Ki(this.prototype, e) ?? { get() {
      return this[t];
    }, set(a) {
      this[t] = a;
    } };
    return { get: s, set(a) {
      const l = s?.call(this);
      o?.call(this, a), this.requestUpdate(e, l, i);
    }, configurable: !0, enumerable: !0 };
  }
  static getPropertyOptions(e) {
    return this.elementProperties.get(e) ?? hn;
  }
  static _$Ei() {
    if (this.hasOwnProperty(Be("elementProperties"))) return;
    const e = qi(this);
    e.finalize(), e.l !== void 0 && (this.l = [...e.l]), this.elementProperties = new Map(e.elementProperties);
  }
  static finalize() {
    if (this.hasOwnProperty(Be("finalized"))) return;
    if (this.finalized = !0, this._$Ei(), this.hasOwnProperty(Be("properties"))) {
      const t = this.properties, i = [...Gi(t), ...ji(t)];
      for (const s of i) this.createProperty(s, t[s]);
    }
    const e = this[Symbol.metadata];
    if (e !== null) {
      const t = litPropertyMetadata.get(e);
      if (t !== void 0) for (const [i, s] of t) this.elementProperties.set(i, s);
    }
    this._$Eh = /* @__PURE__ */ new Map();
    for (const [t, i] of this.elementProperties) {
      const s = this._$Eu(t, i);
      s !== void 0 && this._$Eh.set(s, t);
    }
    this.elementStyles = this.finalizeStyles(this.styles);
  }
  static finalizeStyles(e) {
    const t = [];
    if (Array.isArray(e)) {
      const i = new Set(e.flat(1 / 0).reverse());
      for (const s of i) t.unshift(un(s));
    } else e !== void 0 && t.push(un(e));
    return t;
  }
  static _$Eu(e, t) {
    const i = t.attribute;
    return i === !1 ? void 0 : typeof i == "string" ? i : typeof e == "string" ? e.toLowerCase() : void 0;
  }
  constructor() {
    super(), this._$Ep = void 0, this.isUpdatePending = !1, this.hasUpdated = !1, this._$Em = null, this._$Ev();
  }
  _$Ev() {
    this._$ES = new Promise((e) => this.enableUpdating = e), this._$AL = /* @__PURE__ */ new Map(), this._$E_(), this.requestUpdate(), this.constructor.l?.forEach((e) => e(this));
  }
  addController(e) {
    (this._$EO ?? (this._$EO = /* @__PURE__ */ new Set())).add(e), this.renderRoot !== void 0 && this.isConnected && e.hostConnected?.();
  }
  removeController(e) {
    this._$EO?.delete(e);
  }
  _$E_() {
    const e = /* @__PURE__ */ new Map(), t = this.constructor.elementProperties;
    for (const i of t.keys()) this.hasOwnProperty(i) && (e.set(i, this[i]), delete this[i]);
    e.size > 0 && (this._$Ep = e);
  }
  createRenderRoot() {
    const e = this.shadowRoot ?? this.attachShadow(this.constructor.shadowRootOptions);
    return Vi(e, this.constructor.elementStyles), e;
  }
  connectedCallback() {
    this.renderRoot ?? (this.renderRoot = this.createRenderRoot()), this.enableUpdating(!0), this._$EO?.forEach((e) => e.hostConnected?.());
  }
  enableUpdating(e) {
  }
  disconnectedCallback() {
    this._$EO?.forEach((e) => e.hostDisconnected?.());
  }
  attributeChangedCallback(e, t, i) {
    this._$AK(e, i);
  }
  _$ET(e, t) {
    const i = this.constructor.elementProperties.get(e), s = this.constructor._$Eu(e, i);
    if (s !== void 0 && i.reflect === !0) {
      const o = (i.converter?.toAttribute !== void 0 ? i.converter : Nt).toAttribute(t, i.type);
      this._$Em = e, o == null ? this.removeAttribute(s) : this.setAttribute(s, o), this._$Em = null;
    }
  }
  _$AK(e, t) {
    const i = this.constructor, s = i._$Eh.get(e);
    if (s !== void 0 && this._$Em !== s) {
      const o = i.getPropertyOptions(s), a = typeof o.converter == "function" ? { fromAttribute: o.converter } : o.converter?.fromAttribute !== void 0 ? o.converter : Nt;
      this._$Em = s;
      const l = a.fromAttribute(t, o.type);
      this[s] = l ?? this._$Ej?.get(s) ?? l, this._$Em = null;
    }
  }
  requestUpdate(e, t, i, s = !1, o) {
    if (e !== void 0) {
      const a = this.constructor;
      if (s === !1 && (o = this[e]), i ?? (i = a.getPropertyOptions(e)), !((i.hasChanged ?? Kn)(o, t) || i.useDefault && i.reflect && o === this._$Ej?.get(e) && !this.hasAttribute(a._$Eu(e, i)))) return;
      this.C(e, t, i);
    }
    this.isUpdatePending === !1 && (this._$ES = this._$EP());
  }
  C(e, t, { useDefault: i, reflect: s, wrapped: o }, a) {
    i && !(this._$Ej ?? (this._$Ej = /* @__PURE__ */ new Map())).has(e) && (this._$Ej.set(e, a ?? t ?? this[e]), o !== !0 || a !== void 0) || (this._$AL.has(e) || (this.hasUpdated || i || (t = void 0), this._$AL.set(e, t)), s === !0 && this._$Em !== e && (this._$Eq ?? (this._$Eq = /* @__PURE__ */ new Set())).add(e));
  }
  async _$EP() {
    this.isUpdatePending = !0;
    try {
      await this._$ES;
    } catch (t) {
      Promise.reject(t);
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
      if (this.renderRoot ?? (this.renderRoot = this.createRenderRoot()), this._$Ep) {
        for (const [s, o] of this._$Ep) this[s] = o;
        this._$Ep = void 0;
      }
      const i = this.constructor.elementProperties;
      if (i.size > 0) for (const [s, o] of i) {
        const { wrapped: a } = o, l = this[s];
        a !== !0 || this._$AL.has(s) || l === void 0 || this.C(s, void 0, o, l);
      }
    }
    let e = !1;
    const t = this._$AL;
    try {
      e = this.shouldUpdate(t), e ? (this.willUpdate(t), this._$EO?.forEach((i) => i.hostUpdate?.()), this.update(t)) : this._$EM();
    } catch (i) {
      throw e = !1, this._$EM(), i;
    }
    e && this._$AE(t);
  }
  willUpdate(e) {
  }
  _$AE(e) {
    this._$EO?.forEach((t) => t.hostUpdated?.()), this.hasUpdated || (this.hasUpdated = !0, this.firstUpdated(e)), this.updated(e);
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
    this._$Eq && (this._$Eq = this._$Eq.forEach((t) => this._$ET(t, this[t]))), this._$EM();
  }
  updated(e) {
  }
  firstUpdated(e) {
  }
};
$e.elementStyles = [], $e.shadowRootOptions = { mode: "open" }, $e[Be("elementProperties")] = /* @__PURE__ */ new Map(), $e[Be("finalized")] = /* @__PURE__ */ new Map(), Xi?.({ ReactiveElement: $e }), (oe.reactiveElementVersions ?? (oe.reactiveElementVersions = [])).push("2.1.2");
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const ze = globalThis, fn = (n) => n, at = ze.trustedTypes, mn = at ? at.createPolicy("lit-html", { createHTML: (n) => n }) : void 0, Gn = "$lit$", se = `lit$${Math.random().toFixed(9).slice(2)}$`, jn = "?" + se, Ji = `<${jn}>`, ye = document, Ue = () => ye.createComment(""), We = (n) => n === null || typeof n != "object" && typeof n != "function", Ht = Array.isArray, Zi = (n) => Ht(n) || typeof n?.[Symbol.iterator] == "function", Ct = `[ 	
\f\r]`, Ie = /<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g, _n = /-->/g, gn = />/g, me = RegExp(`>|${Ct}(?:([^\\s"'>=/]+)(${Ct}*=${Ct}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`, "g"), yn = /'/g, bn = /"/g, qn = /^(?:script|style|textarea|title)$/i, Qi = (n) => (e, ...t) => ({ _$litType$: n, strings: e, values: t }), m = Qi(1), Ae = Symbol.for("lit-noChange"), T = Symbol.for("lit-nothing"), vn = /* @__PURE__ */ new WeakMap(), ge = ye.createTreeWalker(ye, 129);
function Yn(n, e) {
  if (!Ht(n) || !n.hasOwnProperty("raw")) throw Error("invalid template strings array");
  return mn !== void 0 ? mn.createHTML(e) : e;
}
const es = (n, e) => {
  const t = n.length - 1, i = [];
  let s, o = e === 2 ? "<svg>" : e === 3 ? "<math>" : "", a = Ie;
  for (let l = 0; l < t; l++) {
    const c = n[l];
    let d, u, p = -1, g = 0;
    for (; g < c.length && (a.lastIndex = g, u = a.exec(c), u !== null); ) g = a.lastIndex, a === Ie ? u[1] === "!--" ? a = _n : u[1] !== void 0 ? a = gn : u[2] !== void 0 ? (qn.test(u[2]) && (s = RegExp("</" + u[2], "g")), a = me) : u[3] !== void 0 && (a = me) : a === me ? u[0] === ">" ? (a = s ?? Ie, p = -1) : u[1] === void 0 ? p = -2 : (p = a.lastIndex - u[2].length, d = u[1], a = u[3] === void 0 ? me : u[3] === '"' ? bn : yn) : a === bn || a === yn ? a = me : a === _n || a === gn ? a = Ie : (a = me, s = void 0);
    const _ = a === me && n[l + 1].startsWith("/>") ? " " : "";
    o += a === Ie ? c + Ji : p >= 0 ? (i.push(d), c.slice(0, p) + Gn + c.slice(p) + se + _) : c + se + (p === -2 ? l : _);
  }
  return [Yn(n, o + (n[t] || "<?>") + (e === 2 ? "</svg>" : e === 3 ? "</math>" : "")), i];
};
class Ke {
  constructor({ strings: e, _$litType$: t }, i) {
    let s;
    this.parts = [];
    let o = 0, a = 0;
    const l = e.length - 1, c = this.parts, [d, u] = es(e, t);
    if (this.el = Ke.createElement(d, i), ge.currentNode = this.el.content, t === 2 || t === 3) {
      const p = this.el.content.firstChild;
      p.replaceWith(...p.childNodes);
    }
    for (; (s = ge.nextNode()) !== null && c.length < l; ) {
      if (s.nodeType === 1) {
        if (s.hasAttributes()) for (const p of s.getAttributeNames()) if (p.endsWith(Gn)) {
          const g = u[a++], _ = s.getAttribute(p).split(se), h = /([.?@])?(.*)/.exec(g);
          c.push({ type: 1, index: o, name: h[2], strings: _, ctor: h[1] === "." ? ns : h[1] === "?" ? is : h[1] === "@" ? ss : ft }), s.removeAttribute(p);
        } else p.startsWith(se) && (c.push({ type: 6, index: o }), s.removeAttribute(p));
        if (qn.test(s.tagName)) {
          const p = s.textContent.split(se), g = p.length - 1;
          if (g > 0) {
            s.textContent = at ? at.emptyScript : "";
            for (let _ = 0; _ < g; _++) s.append(p[_], Ue()), ge.nextNode(), c.push({ type: 2, index: ++o });
            s.append(p[g], Ue());
          }
        }
      } else if (s.nodeType === 8) if (s.data === jn) c.push({ type: 2, index: o });
      else {
        let p = -1;
        for (; (p = s.data.indexOf(se, p + 1)) !== -1; ) c.push({ type: 7, index: o }), p += se.length - 1;
      }
      o++;
    }
  }
  static createElement(e, t) {
    const i = ye.createElement("template");
    return i.innerHTML = e, i;
  }
}
function Re(n, e, t = n, i) {
  if (e === Ae) return e;
  let s = i !== void 0 ? t._$Co?.[i] : t._$Cl;
  const o = We(e) ? void 0 : e._$litDirective$;
  return s?.constructor !== o && (s?._$AO?.(!1), o === void 0 ? s = void 0 : (s = new o(n), s._$AT(n, t, i)), i !== void 0 ? (t._$Co ?? (t._$Co = []))[i] = s : t._$Cl = s), s !== void 0 && (e = Re(n, s._$AS(n, e.values), s, i)), e;
}
class ts {
  constructor(e, t) {
    this._$AV = [], this._$AN = void 0, this._$AD = e, this._$AM = t;
  }
  get parentNode() {
    return this._$AM.parentNode;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  u(e) {
    const { el: { content: t }, parts: i } = this._$AD, s = (e?.creationScope ?? ye).importNode(t, !0);
    ge.currentNode = s;
    let o = ge.nextNode(), a = 0, l = 0, c = i[0];
    for (; c !== void 0; ) {
      if (a === c.index) {
        let d;
        c.type === 2 ? d = new je(o, o.nextSibling, this, e) : c.type === 1 ? d = new c.ctor(o, c.name, c.strings, this, e) : c.type === 6 && (d = new os(o, this, e)), this._$AV.push(d), c = i[++l];
      }
      a !== c?.index && (o = ge.nextNode(), a++);
    }
    return ge.currentNode = ye, s;
  }
  p(e) {
    let t = 0;
    for (const i of this._$AV) i !== void 0 && (i.strings !== void 0 ? (i._$AI(e, i, t), t += i.strings.length - 2) : i._$AI(e[t])), t++;
  }
}
class je {
  get _$AU() {
    return this._$AM?._$AU ?? this._$Cv;
  }
  constructor(e, t, i, s) {
    this.type = 2, this._$AH = T, this._$AN = void 0, this._$AA = e, this._$AB = t, this._$AM = i, this.options = s, this._$Cv = s?.isConnected ?? !0;
  }
  get parentNode() {
    let e = this._$AA.parentNode;
    const t = this._$AM;
    return t !== void 0 && e?.nodeType === 11 && (e = t.parentNode), e;
  }
  get startNode() {
    return this._$AA;
  }
  get endNode() {
    return this._$AB;
  }
  _$AI(e, t = this) {
    e = Re(this, e, t), We(e) ? e === T || e == null || e === "" ? (this._$AH !== T && this._$AR(), this._$AH = T) : e !== this._$AH && e !== Ae && this._(e) : e._$litType$ !== void 0 ? this.$(e) : e.nodeType !== void 0 ? this.T(e) : Zi(e) ? this.k(e) : this._(e);
  }
  O(e) {
    return this._$AA.parentNode.insertBefore(e, this._$AB);
  }
  T(e) {
    this._$AH !== e && (this._$AR(), this._$AH = this.O(e));
  }
  _(e) {
    this._$AH !== T && We(this._$AH) ? this._$AA.nextSibling.data = e : this.T(ye.createTextNode(e)), this._$AH = e;
  }
  $(e) {
    const { values: t, _$litType$: i } = e, s = typeof i == "number" ? this._$AC(e) : (i.el === void 0 && (i.el = Ke.createElement(Yn(i.h, i.h[0]), this.options)), i);
    if (this._$AH?._$AD === s) this._$AH.p(t);
    else {
      const o = new ts(s, this), a = o.u(this.options);
      o.p(t), this.T(a), this._$AH = o;
    }
  }
  _$AC(e) {
    let t = vn.get(e.strings);
    return t === void 0 && vn.set(e.strings, t = new Ke(e)), t;
  }
  k(e) {
    Ht(this._$AH) || (this._$AH = [], this._$AR());
    const t = this._$AH;
    let i, s = 0;
    for (const o of e) s === t.length ? t.push(i = new je(this.O(Ue()), this.O(Ue()), this, this.options)) : i = t[s], i._$AI(o), s++;
    s < t.length && (this._$AR(i && i._$AB.nextSibling, s), t.length = s);
  }
  _$AR(e = this._$AA.nextSibling, t) {
    for (this._$AP?.(!1, !0, t); e !== this._$AB; ) {
      const i = fn(e).nextSibling;
      fn(e).remove(), e = i;
    }
  }
  setConnected(e) {
    this._$AM === void 0 && (this._$Cv = e, this._$AP?.(e));
  }
}
class ft {
  get tagName() {
    return this.element.tagName;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  constructor(e, t, i, s, o) {
    this.type = 1, this._$AH = T, this._$AN = void 0, this.element = e, this.name = t, this._$AM = s, this.options = o, i.length > 2 || i[0] !== "" || i[1] !== "" ? (this._$AH = Array(i.length - 1).fill(new String()), this.strings = i) : this._$AH = T;
  }
  _$AI(e, t = this, i, s) {
    const o = this.strings;
    let a = !1;
    if (o === void 0) e = Re(this, e, t, 0), a = !We(e) || e !== this._$AH && e !== Ae, a && (this._$AH = e);
    else {
      const l = e;
      let c, d;
      for (e = o[0], c = 0; c < o.length - 1; c++) d = Re(this, l[i + c], t, c), d === Ae && (d = this._$AH[c]), a || (a = !We(d) || d !== this._$AH[c]), d === T ? e = T : e !== T && (e += (d ?? "") + o[c + 1]), this._$AH[c] = d;
    }
    a && !s && this.j(e);
  }
  j(e) {
    e === T ? this.element.removeAttribute(this.name) : this.element.setAttribute(this.name, e ?? "");
  }
}
class ns extends ft {
  constructor() {
    super(...arguments), this.type = 3;
  }
  j(e) {
    this.element[this.name] = e === T ? void 0 : e;
  }
}
class is extends ft {
  constructor() {
    super(...arguments), this.type = 4;
  }
  j(e) {
    this.element.toggleAttribute(this.name, !!e && e !== T);
  }
}
class ss extends ft {
  constructor(e, t, i, s, o) {
    super(e, t, i, s, o), this.type = 5;
  }
  _$AI(e, t = this) {
    if ((e = Re(this, e, t, 0) ?? T) === Ae) return;
    const i = this._$AH, s = e === T && i !== T || e.capture !== i.capture || e.once !== i.once || e.passive !== i.passive, o = e !== T && (i === T || s);
    s && this.element.removeEventListener(this.name, this, i), o && this.element.addEventListener(this.name, this, e), this._$AH = e;
  }
  handleEvent(e) {
    typeof this._$AH == "function" ? this._$AH.call(this.options?.host ?? this.element, e) : this._$AH.handleEvent(e);
  }
}
class os {
  constructor(e, t, i) {
    this.element = e, this.type = 6, this._$AN = void 0, this._$AM = t, this.options = i;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  _$AI(e) {
    Re(this, e);
  }
}
const rs = ze.litHtmlPolyfillSupport;
rs?.(Ke, je), (ze.litHtmlVersions ?? (ze.litHtmlVersions = [])).push("3.3.2");
const as = (n, e, t) => {
  const i = t?.renderBefore ?? e;
  let s = i._$litPart$;
  if (s === void 0) {
    const o = t?.renderBefore ?? null;
    i._$litPart$ = s = new je(e.insertBefore(Ue(), o), o, void 0, t ?? {});
  }
  return s._$AI(n), s;
};
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const Pe = globalThis;
class He extends $e {
  constructor() {
    super(...arguments), this.renderOptions = { host: this }, this._$Do = void 0;
  }
  createRenderRoot() {
    var t;
    const e = super.createRenderRoot();
    return (t = this.renderOptions).renderBefore ?? (t.renderBefore = e.firstChild), e;
  }
  update(e) {
    const t = this.render();
    this.hasUpdated || (this.renderOptions.isConnected = this.isConnected), super.update(e), this._$Do = as(t, this.renderRoot, this.renderOptions);
  }
  connectedCallback() {
    super.connectedCallback(), this._$Do?.setConnected(!0);
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this._$Do?.setConnected(!1);
  }
  render() {
    return Ae;
  }
}
He._$litElement$ = !0, He.finalized = !0, Pe.litElementHydrateSupport?.({ LitElement: He });
const ls = Pe.litElementPolyfillSupport;
ls?.({ LitElement: He });
(Pe.litElementVersions ?? (Pe.litElementVersions = [])).push("4.2.2");
const cs = Hi`
  :host {
    display: block;
  }

  ha-card {
    padding: 0;
    overflow: hidden;
    border-radius: 16px;
  }

  .header {
    padding: 16px 18px 12px;
    background: linear-gradient(135deg, rgba(30, 60, 90, 0.28), rgba(0, 0, 0, 0));
    border-bottom: 1px solid var(--divider-color);
  }

  .header.hidden {
    display: none;
  }

  .title {
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    gap: 16px;
  }

  .title h2 {
    margin: 0;
    font-size: 18px;
    font-weight: 600;
  }

  .title-main {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    min-width: 0;
  }

  .title-main h2 {
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .title-export-button {
    width: 18px;
    height: 18px;
    border: none;
    background: transparent;
    color: var(--secondary-text-color);
    padding: 0;
    border-radius: 4px;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
  }

  .title-export-button:hover {
    color: var(--primary-color);
    background: rgba(127, 127, 127, 0.12);
  }

  .title-export-button ha-icon {
    --mdc-icon-size: 14px;
  }

  .subtitle {
    margin-top: 4px;
    color: var(--secondary-text-color);
    font-size: 12px;
  }

  .router-row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    margin-top: 6px;
    color: var(--secondary-text-color);
    font-size: 12px;
  }

  .router-left {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    min-width: 0;
  }

  .router-label {
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .router-link {
    color: var(--primary-color);
    text-decoration: none;
  }

  .router-link:hover {
    text-decoration: underline;
  }

  .router-right {
    white-space: nowrap;
  }

  .controls {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    margin-top: 12px;
    align-items: center;
  }

  .control-actions {
    display: inline-flex;
    align-items: center;
    gap: 8px;
  }

  .search {
    flex: 1 1 200px;
  }

  input[type="search"] {
    width: 100%;
    border: 1px solid var(--divider-color);
    border-radius: 10px;
    padding: 8px 10px;
    background: var(--card-background-color);
    color: var(--primary-text-color);
    font-size: 13px;
  }

  .chip {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    padding: 4px 10px;
    border-radius: 999px;
    background: rgb(127 127 127 / 12%);
    font-size: 12px;
    color: var(--secondary-text-color);
  }

  .chip.stat ha-icon {
    --mdc-icon-size: 22px;
  }

  .chip.compact {
    padding: 2px 8px;
    font-size: 11px;
  }

  .actions {
    display: inline-flex;
    align-items: center;
    gap: 4px 16px;
    flex-wrap: wrap;
    justify-content: flex-end;
  }

  .action-device-select {
    min-width: 140px;
    max-width: 220px;
    height: 28px;
    border-radius: 8px;
    border: 1px solid var(--divider-color);
    background: var(--card-background-color);
    color: var(--primary-text-color);
    padding: 0 8px;
    font-size: 12px;
  }

  .action-group {
    display: inline-flex;
    align-items: center;
    gap: 4px;
    overflow: hidden;
  }

  .icon-toggle {
    position: relative;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 28px;
    height: 28px;
    border-radius: 8px;
    border: 1px solid var(--divider-color);
    background: var(--card-background-color);
    color: var(--secondary-text-color);
    cursor: pointer;
    padding: 2px;
    overflow: hidden;
    flex: 0 0 auto;
  }

  .icon-toggle ha-icon {
    --mdc-icon-size: 20px;
  }

  .action-icon-wrap {
    position: relative;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 20px;
    min-width: 20px;
    height: 20px;
  }

  .icon-toggle.with-label {
    width: max-content;
    max-width: 240px;
    min-width: 120px;
    justify-content: flex-start;
    gap: 6px;
    padding: 2px 8px;
  }

  .icon-toggle.with-label .action-separator {
    opacity: 0.55;
    font-size: 12px;
    line-height: 1;
  }

  .icon-toggle.name-only {
    width: max-content;
    max-width: 240px;
    min-width: 120px;
    justify-content: flex-start;
    gap: 0;
    padding: 2px 8px;
  }

  .icon-toggle.with-label .action-name {
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    font-size: 12px;
    line-height: 1;
  }

  .icon-toggle.name-only .action-name {
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    font-size: 12px;
    line-height: 1;
  }

  .icon-toggle::after {
    content: "";
    position: absolute;
    left: 0;
    right: 0;
    bottom: 0;
    height: calc(var(--hold-progress, 0) * 100%);
    background: rgba(60, 180, 90, 0.25);
    opacity: 0;
    transition: height 0.06s linear;
    pointer-events: none;
  }

  .icon-toggle.holding::after {
    opacity: 1;
  }

  .icon-toggle.completed::after {
    background: rgba(60, 180, 90, 0.4);
    opacity: 1;
    animation: holdComplete 0.8s ease-out forwards;
  }

  @keyframes holdComplete {
    from {
      opacity: 1;
    }
    to {
      opacity: 0;
    }
  }

  .icon-toggle[data-state="on"] {
    color: var(--primary-color);
    border-color: rgba(0, 0, 0, 0.2);
    background: rgba(0, 0, 0, 0.08);
  }

  .icon-toggle[data-role="block"][data-state="on"] {
    color: var(--error-color, #d64545);
    border-color: color-mix(in srgb, var(--error-color, #d64545) 45%, transparent);
    background: color-mix(in srgb, var(--error-color, #d64545) 14%, transparent);
  }

  .icon-toggle[data-role="block"][data-state="off"] {
    color: var(--success-color, #3aa45b);
    border-color: color-mix(in srgb, var(--success-color, #3aa45b) 40%, transparent);
    background: color-mix(in srgb, var(--success-color, #3aa45b) 10%, transparent);
  }

  .icon-toggle:disabled {
    opacity: 0.4;
    cursor: not-allowed;
  }

  .icon-toggle[data-kind="guest"] {
    border-color: rgba(255, 175, 0, 0.4);
  }

  .icon-toggle[data-kind="iot"] {
    border-color: rgba(0, 170, 255, 0.4);
  }

  .row-actions {
    display: inline-flex;
    align-items: center;
    gap: 4px;
    flex-wrap: nowrap;
    width: max-content;
    min-width: max-content;
  }

  .icon-toggle.row-action {
    width: 28px;
    height: 28px;
    padding: 2px;
  }

  .icon-toggle.row-action.with-label {
    width: max-content;
    max-width: 240px;
    min-width: 120px;
    padding: 2px 8px;
  }

  .icon-toggle.row-action.name-only {
    width: max-content;
    max-width: 240px;
    min-width: 120px;
    padding: 2px 8px;
  }

  .icon-toggle.row-action ha-icon {
    --mdc-icon-size: 20px;
  }

  td.actions-cell {
    padding: 2px 10px;
  }

  .band-badge {
    position: absolute;
    bottom: -1px;
    right: -3px;
    background: var(--card-background-color);
    border: none;
    border-radius: 8px;
    font-size: 9px;
    padding: 0 4px;
    color: var(--secondary-text-color);
  }

  th.actions-cell.sticky-start,
  td.actions-cell.sticky-start,
  th.actions-cell.sticky-end,
  td.actions-cell.sticky-end {
    max-width: min(50vw, 58rem);
    max-width: min(50cqw, 58rem);
  }

  td.actions-cell.sticky-start .row-actions,
  td.actions-cell.sticky-end .row-actions {
    max-width: none;
    overflow-x: auto;
    overflow-y: hidden;
    scrollbar-width: thin;
  }

  td.actions-cell.sticky-start .cell-content,
  td.actions-cell.sticky-end .cell-content {
    display: block;
    max-width: min(calc(50vw - 20px), 58rem);
    max-width: min(calc(50cqw - 20px), 58rem);
    overflow-x: auto;
    overflow-y: hidden;
    text-overflow: clip;
    scrollbar-width: thin;
  }

  .cell-content {
    display: inline-block;
    max-width: 100%;
    vertical-align: middle;
  }

  td.cell-ellipsis {
    overflow: hidden;
  }

  .cell-content.cell-content-ellipsis {
    display: block;
    min-width: 0;
    max-width: 100%;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  th.column-ellipsis .sort-button {
    display: flex;
    width: 100%;
    min-width: 0;
  }

  th.column-ellipsis .sort-button > span:first-child {
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  th.sticky-start,
  th.sticky-end,
  td.sticky-start,
  td.sticky-end {
    max-width: min(50vw, 30rem);
    max-width: min(50cqw, 30rem);
  }

  td.sticky-start .cell-content,
  td.sticky-end .cell-content {
    display: block;
    min-width: 0;
    max-width: min(calc(50vw - 20px), 30rem);
    max-width: min(calc(50cqw - 20px), 30rem);
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  td.sticky-start .name-cell,
  td.sticky-end .name-cell {
    max-width: 100%;
  }

  td.sticky-start .name-cell .link,
  td.sticky-end .name-cell .link,
  td.sticky-start .name-text,
  td.sticky-end .name-text {
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .icon-button {
    width: 26px;
    height: 26px;
    border-radius: 8px;
    border: 1px solid var(--divider-color);
    background: var(--card-background-color);
    color: var(--secondary-text-color);
    display: inline-flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    padding: 0;
  }

  .icon-button.mini {
    width: 20px;
    height: 20px;
    border-radius: 6px;
  }


  .filter-row {
    display: flex;
    flex-wrap: wrap;
    gap: 10px;
    padding: 8px 12px;
    border-bottom: 1px solid var(--divider-color);
    align-items: center;
    font-size: 12px;
  }

  .filter-row.hidden {
    display: none;
  }

  .filter-group {
    display: inline-flex;
    align-items: center;
    gap: 4px;
    padding: 2px 2px;
    border-radius: 999px;
    border: 1px solid var(--divider-color);
    background: rgba(0, 0, 0, 0.02);
  }

  .filter-button {
    border: none;
    background: transparent;
    color: var(--secondary-text-color);
    font-size: 11px;
    padding: 8px 8px;
    border-radius: 999px;
    cursor: pointer;
  }

  .filter-button.icon {
    width: 28px;
    height: 28px;
    padding: 0;
    display: inline-flex;
    align-items: center;
    justify-content: center;
  }

  .filter-button.icon ha-icon {
    --mdc-icon-size: 22px;
  }

  .filter-button.active {
    background: var(--primary-color);
    color: var(--text-primary-color, white);
  }

  .table-wrapper {
    overflow: auto;
    max-height: 70vh;
    container-type: inline-size;
  }

  table {
    width: 100%;
    border-collapse: collapse;
    font-size: 12.5px;
  }

  thead {
    position: sticky;
    top: 0;
    z-index: 3;
    background: var(--card-background-color);
    box-shadow: 0 1px 0 var(--divider-color);
  }

  th,
  td {
    text-align: left;
    padding: 8px 10px;
    border-bottom: 1px solid var(--divider-color);
    white-space: nowrap;
  }

  th.sticky-start,
  td.sticky-start,
  th.sticky-end,
  td.sticky-end {
    position: sticky;
    background: var(--card-background-color);
  }

  td.sticky-start,
  td.sticky-end {
    z-index: 2;
  }

  th.sticky-start,
  th.sticky-end {
    z-index: 4;
  }

  td.sticky-end {
    box-shadow: -1px 0 0 var(--divider-color);
  }

  .table-wrapper--scrolled-left th.sticky-start-edge,
  .table-wrapper--scrolled-left td.sticky-start-edge {
    border-right: 1px solid var(--divider-color);
    box-shadow: 8px 0 12px -10px rgba(0, 0, 0, 0.42);
  }

  .table-wrapper--scrolled-left th.sticky-start-edge::after,
  .table-wrapper--scrolled-left td.sticky-start-edge::after {
    content: "";
    position: absolute;
    top: 0;
    right: -10px;
    width: 10px;
    height: 100%;
    pointer-events: none;
    background: linear-gradient(to right, rgba(0, 0, 0, 0.20), rgba(0, 0, 0, 0));
  }

  .table-wrapper--scrolled-right th.sticky-end-edge,
  .table-wrapper--scrolled-right td.sticky-end-edge {
    border-left: 1px solid var(--divider-color);
    box-shadow: -8px 0 12px -10px rgba(0, 0, 0, 0.42);
  }

  .table-wrapper--scrolled-right th.sticky-end-edge::before,
  .table-wrapper--scrolled-right td.sticky-end-edge::before {
    content: "";
    position: absolute;
    top: 0;
    left: -10px;
    width: 10px;
    height: 100%;
    pointer-events: none;
    background: linear-gradient(to left, rgba(0, 0, 0, 0.20), rgba(0, 0, 0, 0));
  }

  .shift-mode.shift-underline-enabled td.shift-entity-clickable {
    cursor: pointer;
    text-decoration: underline;
    text-underline-offset: 2px;
    text-decoration-thickness: 1px;
    text-decoration-color: color-mix(in srgb, currentColor 28%, transparent);
  }

  .shift-mode.shift-underline-enabled td.shift-entity-clickable .speed-value,
  .shift-mode.shift-underline-enabled td.shift-entity-clickable .rate,
  .shift-mode.shift-underline-enabled td.shift-entity-clickable .signal {
    text-decoration: inherit;
    text-decoration-color: inherit;
    text-decoration-thickness: inherit;
    text-underline-offset: inherit;
  }

  .sort-button {
    border: none;
    background: transparent;
    padding: 0;
    margin: 0;
    display: inline-flex;
    align-items: center;
    gap: 6px;
    color: inherit;
    font: inherit;
    cursor: pointer;
  }

  .sort-indicator {
    font-size: 10px;
    color: var(--secondary-text-color);
  }

  .sort-order {
    font-size: 9px;
    color: var(--secondary-text-color);
  }

  tbody tr:nth-child(odd) {
    background: rgba(0, 0, 0, 0.02);
  }

  tbody tr:nth-child(odd) td.sticky-start,
  tbody tr:nth-child(odd) td.sticky-end {
    background: color-mix(in srgb, var(--card-background-color) 98%, #000 2%);
  }

  tbody tr:hover {
    background: rgba(0, 0, 0, 0.05);
  }

  .status {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    font-weight: 600;
  }

  .status-dot {
    width: 8px;
    height: 8px;
    border-radius: 50%;
  }

  .signal {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    font-weight: 600;
  }

  .signal-dot {
    width: 8px;
    height: 8px;
    border-radius: 50%;
  }

  .signal-level {
    display: inline-flex;
    align-items: flex-end;
    gap: 2px;
    height: 14px;
  }

  .signal-level-bar {
    display: block;
    width: 4px;
    border-radius: 1px;
    background: var(--primary-color);
  }

  .signal-level-bar.unfilled {
    background: var(--secondary-text-color);
    opacity: 0.3;
  }

  .signal-strength-bar {
    display: inline-block;
    width: 44px;
    height: 6px;
    border-radius: 3px;
    background: color-mix(in srgb, var(--secondary-text-color) 22%, transparent);
    overflow: hidden;
  }

  .signal-strength-fill {
    display: block;
    height: 100%;
    border-radius: 3px;
  }

  .firmware-cell {
    display: inline-flex;
    align-items: center;
    gap: 4px;
  }

  .firmware-update-badge {
    --mdc-icon-size: 14px;
    color: var(--warning-color, #e0a100);
  }

  .band-pill {
    display: inline-flex;
    align-items: center;
    gap: 4px;
    padding: 2px 8px;
    border-radius: 999px;
    font-weight: 600;
    font-size: 11px;
    border: 1px solid transparent;
    white-space: nowrap;
  }

  .band-pill ha-icon {
    --mdc-icon-size: 14px;
  }

  .band-pill.band-2g {
    color: #0ea5e9;
    background: rgba(14, 165, 233, 0.15);
    border-color: rgba(14, 165, 233, 0.35);
  }

  .band-pill.band-5g {
    color: #22c55e;
    background: rgba(34, 197, 94, 0.15);
    border-color: rgba(34, 197, 94, 0.35);
  }

  .band-pill.band-6g {
    color: #f59e0b;
    background: rgba(245, 158, 11, 0.18);
    border-color: rgba(245, 158, 11, 0.35);
  }

  .band-pill.band-wired {
    color: #8b5cf6;
    background: rgba(139, 92, 246, 0.18);
    border-color: rgba(139, 92, 246, 0.35);
  }

  .band-pill.band-unknown {
    color: var(--secondary-text-color);
    background: rgba(0, 0, 0, 0.04);
    border-color: rgba(0, 0, 0, 0.1);
  }

  .band-pill.band-wifi {
    color: #0ea5e9;
    background: rgba(14, 165, 233, 0.15);
    border-color: rgba(14, 165, 233, 0.35);
  }

  .rate {
    font-weight: 600;
  }

  .rate--na {
    color: var(--secondary-text-color);
  }

  .rate--bad {
    color: var(--rate-bad);
  }

  .rate--poor {
    color: var(--rate-poor);
  }

  .rate--fair {
    color: var(--rate-fair);
  }

  .rate--good {
    color: var(--rate-good);
  }

  .rate--great {
    color: var(--rate-great);
  }

  .rate--excellent {
    color: var(--rate-excellent);
  }

  .rate--ultra {
    color: var(--rate-ultra);
  }

  .speed-value {
    position: relative;
    display: inline-flex;
    align-items: center;
  }

  .speed-tooltip {
    position: absolute;
    left: 50%;
    bottom: calc(100% + 6px);
    transform: translateX(-50%) translateY(3px);
    min-width: 160px;
    border-radius: 8px;
    padding: 8px 9px;
    background: rgba(15, 23, 42, 0.96);
    color: #e2e8f0;
    box-shadow: 0 8px 20px rgba(0, 0, 0, 0.35);
    font-size: 11px;
    line-height: 1.25;
    white-space: nowrap;
    opacity: 0;
    pointer-events: none;
    transition: opacity 0.14s ease, transform 0.14s ease;
    z-index: 6;
  }

  .speed-value:hover .speed-tooltip {
    opacity: 1;
    transform: translateX(-50%) translateY(0);
  }

  .speed-tooltip.speed-tooltip--portal {
    position: fixed;
    left: 0;
    top: 0;
    bottom: auto;
    opacity: 0;
    transform: translate(-50%, -96%);
    transition: opacity 0.2s ease, transform 0.2s ease;
    z-index: 1000;
  }

  .speed-tooltip.speed-tooltip--portal.speed-tooltip--visible {
    opacity: 1;
    transform: translate(-50%, -100%);
  }

  .speed-tooltip-bar-track {
    position: relative;
    display: block;
    height: 3px;
    border-radius: 999px;
    background: rgba(148, 163, 184, 0.35);
    overflow: hidden;
    margin-bottom: 7px;
  }

  .speed-tooltip-bar-fill {
    position: absolute;
    inset: 0;
    width: 100%;
    border-radius: 999px;
    clip-path: inset(0 calc(100% - var(--fill, 0%)) 0 0 round 999px);
    background: linear-gradient(
      90deg,
      #38bdf8 0%,
      #38bdf8 55%,
      #f97316 82%,
      #ef4444 100%
    );
  }

  .speed-tooltip-line {
    display: block;
    margin-top: 2px;
  }

  .ud-rate--bad {
    color: var(--ud-rate-bad);
  }

  .ud-rate--poor {
    color: var(--ud-rate-poor);
  }

  .ud-rate--fair {
    color: var(--ud-rate-fair);
  }

  .ud-rate--good {
    color: var(--ud-rate-good);
  }

  .ud-rate--great {
    color: var(--ud-rate-great);
  }

  .ud-rate--excellent {
    color: var(--ud-rate-excellent);
  }

  .ud-rate--ultra {
    color: var(--ud-rate-ultra);
  }

  .muted {
    color: var(--secondary-text-color);
  }

  .link {
    border: none;
    background: transparent;
    color: var(--primary-color);
    padding: 0;
    cursor: pointer;
    text-align: left;
    font: inherit;
    display: block;
    flex: 1 1 auto;
    min-width: 0;
    max-width: 100%;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .name-text {
    color: var(--primary-text-color);
    display: block;
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .name-cell {
    display: flex;
    align-items: center;
    gap: 6px;
    min-width: 0;
    max-width: 100%;
  }

  .name-device-link {
    border: none;
    background: transparent;
    color: var(--secondary-text-color);
    padding: 0;
    margin: 0;
    width: 14px;
    height: 14px;
    min-width: 14px;
    min-height: 14px;
    cursor: pointer;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    opacity: 0.5;
  }

  .name-device-link ha-icon {
    --mdc-icon-size: 14px;
  }

  .name-device-link:hover {
    color: var(--primary-color);
    opacity: 1;
  }

  .linked-device-cell {
    display: inline-flex;
    align-items: baseline;
    gap: 6px;
    min-width: 0;
    max-width: 100%;
  }

  .linked-device-integration {
    color: var(--secondary-text-color);
    font-size: 0.85em;
    white-space: nowrap;
  }

  .ap-cell {
    display: inline-flex;
    align-items: center;
    gap: 4px;
    white-space: nowrap;
  }

  .ap-main-badge {
    --mdc-icon-size: 14px;
    color: var(--primary-color);
  }

  .empty {
    padding: 16px 18px 20px;
    color: var(--secondary-text-color);
  }

  .empty-hint {
    margin-top: 8px;
    font-size: 12px;
    opacity: 0.85;
  }

  .notice {
    margin: 0 18px 8px;
    padding: 8px 12px;
    border-radius: 8px;
    font-size: 12px;
    color: var(--primary-text-color);
    background: var(--warning-color, #ffa726);
    background: color-mix(in srgb, var(--warning-color, #ffa726) 18%, transparent);
    border: 1px solid var(--warning-color, #ffa726);
  }

  @media (max-width: 1200px) {
    .title {
      flex-wrap: wrap;
      gap: 12px;
    }

    .actions {
      gap: 10px;
    }

    .action-device-select {
      min-width: 120px;
      max-width: 190px;
    }
  }

  @media (max-width: 900px) {
    .title {
      flex-direction: column;
      align-items: stretch;
      gap: 10px;
    }

    .title-main h2 {
      white-space: normal;
      overflow: visible;
      text-overflow: initial;
    }

    .actions {
      width: 100%;
      justify-content: flex-start;
      align-items: flex-start;
      gap: 8px;
    }

    .action-group {
      flex-wrap: wrap;
    }

    .action-group .icon-toggle.with-label,
    .action-group .icon-toggle.name-only {
      width: calc(50% - 2px);
      min-width: calc(50% - 2px);
      max-width: calc(50% - 2px);
    }

    .router-row {
      flex-direction: column;
      align-items: flex-start;
      gap: 6px;
    }
  }

  @media (max-width: 640px) {
    .header {
      padding: 12px 12px 10px;
    }

    .title h2 {
      font-size: 16px;
    }

    .controls {
      margin-top: 10px;
      flex-direction: column;
      align-items: stretch;
      gap: 8px;
    }

    .search {
      width: 100%;
      flex: 1 1 100%;
      order: 1;
    }

    .control-actions {
      width: 100%;
      order: 2;
      justify-content: flex-start;
      flex-wrap: wrap;
      gap: 8px;
    }

    .action-group.action-group--wide {
      width: 100%;
    }

    .filter-row {
      padding: 8px 10px;
    }

    .action-device-select {
      width: 100%;
      max-width: none;
    }

    th,
    td {
      padding: 7px 8px;
    }
  }

  :host {
    --signal-bad: #d64545;
    --signal-poor: #f08c2e;
    --signal-fair: #e0c341;
    --signal-good: #7bc46d;
    --signal-excellent: #3aa45b;
    --rate-bad: #d64545;
    --rate-poor: #f08c2e;
    --rate-fair: #e0c341;
    --rate-good: #7bc46d;
    --rate-great: #14b8a6;
    --rate-excellent: #3b82f6;
    --rate-ultra: #6366f1;
    --ud-rate-bad: #94a3b8;
    --ud-rate-poor: #60a5fa;
    --ud-rate-fair: #38bdf8;
    --ud-rate-good: #22d3ee;
    --ud-rate-great: #f59e0b;
    --ud-rate-excellent: #f97316;
    --ud-rate-ultra: #ef4444;
  }
`, ds = {
  title: "TP-Link Router Clients",
  subtitle: "Router: {name}",
  selectRouter: "Select a TP-Link router in card settings.",
  noDevices: "No devices found for this router.",
  noTrackersHint: 'The selected entry exposes no device_tracker entities. On tplink_router make sure the integration option "support_tracker" is enabled.',
  disabledTrackersNotice: "{count} device trackers of this entry are disabled by the integration and are not shown. Enable them under Settings → Devices & services → Entities.",
  devicesCount: "{count} devices",
  onlineCount: "{online}/{total} online",
  omadaClientLimitNotice: "Exactly 100 clients received. Omada Controller 6.x returns at most 100 clients per poll, so this list may be truncated.",
  searchPlaceholder: "Search (name, IP, MAC, host or /regex/)",
  routerNotSelected: "Router not selected",
  routerLabel: "Router",
  mainRouterBadge: "Main router",
  firmwareUpdateAvailable: "Update available: {version}",
  controllerNotSelected: "Controller not selected",
  controllerLabel: "Controller",
  debugExport: "Download diagnostics JSON (redacted)",
  speedTooltipUsage: "Bandwidth Load: {value}%",
  speedTooltipTransfer: "Transfer: {value}",
  speedTooltipMbps: "Mbps: {value}/{max}",
  cpuUsage: "CPU usage: {value}",
  memUsage: "Memory usage: {value}",
  meshSignalLevel: "Backhaul signal level {level}"
}, us = {
  adoptFailed: "Adopt Failed",
  switch: "Switch",
  heartbeatMissed: "Heartbeat Missed",
  decoSatellite: "Deco (Satellite)",
  satellite: "Satellite",
  decoMaster: "Deco (Master)",
  mainRouter: "Main Router",
  accessPoint: "Access Point",
  managedExternally: "Managed Externally",
  off: "Off",
  deco: "Deco",
  wifi: "WiFi",
  wired: "Wired",
  on: "On",
  client: "Client",
  isolated: "Isolated",
  host: "Host",
  iot: "IoT",
  gateway: "Gateway",
  guest: "Guest",
  adopting: "Adopting",
  configuring: "Configuring",
  provisioning: "Provisioning",
  pending: "Pending",
  online: "Online",
  offline: "Offline",
  disconnected: "Disconnected",
  connected: "Connected",
  controller: "Controller",
  unknown: "Unknown",
  upgrading: "Upgrading",
  rebooting: "Rebooting"
}, ps = {
  all: "All",
  band2: "2G",
  band5: "5G",
  band6: "6G",
  wifi: "WiFi",
  wired: "Wired",
  iot: "IoT",
  guest: "Guest",
  online: "Online",
  offline: "Offline"
}, hs = {
  name: "Name",
  memory: "Memory",
  lastSeen: "Last Seen",
  channel: "Channel",
  apName: "Access Point",
  status: "Status",
  connection: "Connection",
  connectedTo: "Connected To",
  band: "Band",
  vendor: "Vendor",
  linkedDevice: "Linked Device",
  ssid: "SSID",
  ip: "IP",
  cpu: "CPU",
  mac: "MAC",
  hostname: "Hostname",
  packetsSent: "Packets Sent",
  packetsReceived: "Packets Received",
  up: "Up",
  down: "Down",
  tx: "TX",
  rx: "RX",
  online: "Online",
  uplink: "Uplink",
  wifiMode: "WiFi Mode",
  downloaded: "Downloaded",
  uploaded: "Uploaded",
  traffic: "Traffic",
  signal: "Signal",
  signalStrength: "Signal %",
  snr: "SNR",
  powerSave: "Power Save",
  deviceType: "Type",
  deviceModel: "Model",
  deviceFirmware: "Firmware",
  deviceStatus: "Device Status",
  actions: "Actions",
  clients: "Clients"
}, fs = {
  reconnectClient: "Reconnect client",
  groups: {
    scanning: "Data fetching",
    wifi: "WiFi",
    wan: "WAN connection",
    mlo: "MLO WiFi",
    none: "Hide all groups",
    dhcp: "DHCP server",
    vpn: "VPN",
    iot: "IoT WiFi",
    guest: "Guest WiFi",
    reboot: "Reboot",
    controller: "Controller"
  },
  wifi: "WiFi",
  guest: "Guest",
  iot: "IoT",
  reboot: "Reboot",
  router: "Router",
  goToDevice: "Go to device: {name}",
  targetDevice: "Action target device",
  holdHint: "Hold {seconds}s",
  holdWithLabel: "{label} (hold {seconds}s)"
}, ms = {
  online: "Online",
  offline: "Offline"
}, _s = {
  title: "Card Title",
  router: "TP-Link Entry",
  routerPlaceholder: "Select router",
  routerHelp: "Select the config entry for tplink_router, tplink_deco, or Omada.",
  speedUnit: "Speed Unit (Up/Down)",
  speedMBps: "MB/s (default)",
  speedMbps: "Mbps",
  txrxColor: "Colorize TX/RX",
  txrxColorHelp: "Apply a color scale to TX/RX rates.",
  updownColor: "Colorize Up/Down",
  updownColorHelp: "Apply a color scale to upload and download speeds.",
  showHiddenEntities: "Show Hidden Entities",
  showHiddenEntitiesHelp: "When enabled, hidden switch/button entities are also shown in action sections.",
  headerActionRender: "Header Action Render",
  headerActionGroupsHelp: 'Only the selected groups are shown in the header. Default: WiFi, Guest WiFi, Reboot, Data fetching, Controller. IoT, VPN, DHCP and WAN can cut your own access, so they are off unless you enable them. Leave the list empty for the default, or choose "Hide all groups" to hide every header action.',
  headerActionGroups: "Header action groups",
  rowActionRender: "Row Action Render",
  actionRenderIcon: "Icon",
  actionRenderName: "Name",
  actionRenderIconAndName: "Icon and Name",
  actionRenderHelp: "Choose how action buttons are rendered.",
  shiftClickUnderline: "Show Shift Click Underline",
  shiftClickUnderlineHelp: "When enabled, Shift highlights entity-clickable cells with an underline (currently Omada-only behavior).",
  hideHeader: "Hide Header",
  hideHeaderHelp: "Hide the top header section.",
  hideFilterSection: "Hide Filter Section",
  linkedClientIconsOnly: "Show device icons only on linked clients (tplink_router)",
  hideFilterSectionHelp: "Hide the filter row section.",
  linkedClientIconsOnlyHelp: "Hide the icon if no other integration knows the client. Router and mesh node icons are unchanged.",
  defaultFilterBand: "Default Band Filter",
  defaultFilterConnection: "Default Connection Filter",
  defaultFilterStatus: "Default Status Filter",
  defaultFilterUnset: "Use saved filter",
  defaultFilterHelp: "When set, default filters override saved local filters on each load.",
  uploadSpeedColorMax: "Upload Max (Mbps)",
  downloadSpeedColorMax: "Download Max (Mbps)",
  speedColorHelp: "Optional max scale in Mbps for Up/Down colorization.",
  columnLayout: "Column Layout",
  columnLayoutHelp: "Define visible columns, order, sticky position, and optional display name override.",
  columnLayoutKey: "Column",
  columnLayoutFixed: "Sticky",
  columnLayoutFixedOptional: "Sticky (optional)",
  columnLayoutName: "Display Name Override",
  columnLayoutNameOptional: "Display Name Override (optional)",
  columnLayoutMaxWidthOptional: "Max Width (optional)",
  columnLayoutMaxWidthHelp: "Column max-width CSS value. Number-only values are treated as px (for example 100 => 100px).",
  columnFixedNone: "None",
  columnFixedStart: "Start",
  columnFixedEnd: "End"
}, gs = {
  lists: "Could not load lists. Admin rights may be required."
}, ys = {
  card: ds,
  labels: us,
  filters: ps,
  columns: hs,
  actions: fs,
  status: ms,
  editor: _s,
  errors: gs
}, bs = {
  title: "TP-Link Router Cihazları",
  subtitle: "Router: {name}",
  selectRouter: "Kart ayarlarından bir TP-Link router seçin.",
  noDevices: "Bu router için kayıtlı cihaz bulunamadı.",
  noTrackersHint: `Seçilen kayıt hiç device_tracker entity'sı sunmuyor. tplink_router için entegrasyon seçeneği "support_tracker" açık olmalı.`,
  disabledTrackersNotice: "Bu entry'nin {count} cihaz izleyicisi entegrasyon tarafından devre dışı bırakılmış ve gösterilmiyor. Ayarlar → Cihazlar ve servisler → Varlıklar bölümünden etkinleştirebilirsiniz.",
  devicesCount: "{count} cihaz",
  onlineCount: "{online}/{total} online",
  omadaClientLimitNotice: "Tam 100 istemci alındı. Omada Controller 6.x her sorguda en fazla 100 istemci döndürdüğü için liste kesilmiş olabilir.",
  searchPlaceholder: "Ara (isim, IP, MAC, host veya /regex/)",
  routerNotSelected: "Router seçilmedi",
  routerLabel: "Router",
  mainRouterBadge: "Ana router",
  firmwareUpdateAvailable: "Güncelleme mevcut: {version}",
  controllerNotSelected: "Controller seçilmedi",
  controllerLabel: "Controller",
  debugExport: "Tanı JSON çıktısını indir (redacted)",
  speedTooltipUsage: "Bant Genişliği Yükü: %{value}",
  speedTooltipTransfer: "Aktarım: {value}",
  speedTooltipMbps: "Mbps: {value}/{max}",
  cpuUsage: "CPU kullanımı: {value}",
  memUsage: "Bellek kullanımı: {value}",
  meshSignalLevel: "Backhaul sinyal seviyesi {level}"
}, vs = {
  adoptFailed: "Benimseme başarısız",
  switch: "Switch",
  heartbeatMissed: "Sinyal kesildi",
  decoSatellite: "Deco (Uydu)",
  satellite: "Uydu",
  decoMaster: "Deco (Ana)",
  mainRouter: "Ana Router",
  accessPoint: "Erişim noktası",
  managedExternally: "Dışarıdan yönetiliyor",
  off: "Kapalı",
  deco: "Deco",
  wifi: "WiFi",
  wired: "Kablolu",
  on: "Açık",
  client: "İstemci",
  isolated: "İzole",
  host: "Ana ağ",
  iot: "IoT",
  gateway: "Ağ geçidi",
  guest: "Misafir",
  adopting: "Benimseniyor",
  configuring: "Yapılandırılıyor",
  provisioning: "Hazırlanıyor",
  pending: "Beklemede",
  online: "Çevrimiçi",
  offline: "Çevrimdışı",
  disconnected: "Bağlı değil",
  connected: "Bağlı",
  controller: "Controller",
  unknown: "Bilinmiyor",
  upgrading: "Güncelleniyor",
  rebooting: "Yeniden başlatılıyor"
}, ws = {
  all: "Tümü",
  band2: "2G",
  band5: "5G",
  band6: "6G",
  wifi: "WiFi",
  wired: "Kablolu",
  iot: "IoT",
  guest: "Misafir",
  online: "Çevrimiçi",
  offline: "Çevrimdışı"
}, ks = {
  name: "Ad",
  memory: "Bellek",
  lastSeen: "Son Görülme",
  channel: "Kanal",
  apName: "Erişim Noktası",
  status: "Durum",
  connection: "Bağlantı",
  connectedTo: "Bağlı Olduğu Cihaz",
  band: "Band",
  vendor: "Üretici",
  linkedDevice: "Bağlı Cihaz",
  ssid: "SSID",
  ip: "IP",
  cpu: "CPU",
  mac: "MAC",
  hostname: "Cihaz Adı",
  packetsSent: "Gönderilen Paket",
  packetsReceived: "Alınan Paket",
  up: "Yükleme",
  down: "İndirme",
  tx: "TX",
  rx: "RX",
  online: "Online Süre",
  uplink: "Uplink",
  wifiMode: "WiFi Modu",
  downloaded: "İndirilen",
  uploaded: "Yüklenen",
  traffic: "Trafik",
  signal: "Sinyal",
  signalStrength: "Sinyal %",
  snr: "SNR",
  powerSave: "Güç Tasarrufu",
  deviceType: "Tür",
  deviceModel: "Model",
  deviceFirmware: "Firmware",
  deviceStatus: "Cihaz Durumu",
  actions: "Aksiyonlar",
  clients: "İstemci"
}, xs = {
  reconnectClient: "İstemciyi yeniden bağla",
  groups: {
    scanning: "Veri çekme",
    wifi: "WiFi",
    wan: "WAN bağlantısı",
    mlo: "MLO WiFi",
    none: "Tüm grupları gizle",
    dhcp: "DHCP sunucusu",
    vpn: "VPN",
    iot: "IoT WiFi",
    guest: "Misafir WiFi",
    reboot: "Yeniden başlat",
    controller: "Controller"
  },
  wifi: "WiFi",
  guest: "Misafir",
  iot: "IoT",
  reboot: "Yeniden Başlat",
  router: "Router",
  goToDevice: "Cihaza git: {name}",
  targetDevice: "Aksiyon hedef cihazı",
  holdHint: "{seconds} sn basılı tut",
  holdWithLabel: "{label} ({seconds} sn basılı tut)"
}, Ss = {
  online: "Çevrimiçi",
  offline: "Çevrimdışı"
}, $s = {
  title: "Kart Başlığı",
  router: "TP-Link Girişi",
  routerPlaceholder: "Router seçin",
  routerHelp: "tplink_router, tplink_deco veya Omada config entry seçin.",
  speedUnit: "Hız Birimi (Up/Down)",
  speedMBps: "MB/s (varsayılan)",
  speedMbps: "Mbps",
  txrxColor: "TX/RX Renklendir",
  txrxColorHelp: "TX/RX hızlarını renklendir.",
  updownColor: "Yükleme/İndirme Renklendir",
  updownColorHelp: "Yükleme ve indirme hızlarını renklendir.",
  showHiddenEntities: "Gizli Entity'leri Göster",
  showHiddenEntitiesHelp: "Açıkken gizli switch/button entity'leri aksiyon alanlarında da gösterilir.",
  headerActionRender: "Üst Aksiyon Görünümü",
  headerActionGroupsHelp: 'Başlıkta yalnızca seçilen gruplar gösterilir. Varsayılan: WiFi, Misafir WiFi, Yeniden başlat, Veri çekme, Controller. IoT, VPN, DHCP ve WAN kendi erişiminizi kesebilir; açmadan gösterilmez. Liste boş bırakılırsa varsayılan kullanılır; tüm başlık aksiyonlarını gizlemek için "Tüm grupları gizle"yi seçin.',
  headerActionGroups: "Başlık aksiyon grupları",
  rowActionRender: "Satır Aksiyon Görünümü",
  actionRenderIcon: "İkon",
  actionRenderName: "Ad",
  actionRenderIconAndName: "İkon ve Ad",
  actionRenderHelp: "Aksiyon butonlarının nasıl gösterileceğini seçin.",
  shiftClickUnderline: "Shift Alt Çizgi Vurgusu",
  shiftClickUnderlineHelp: "Açıkken Shift basılıyken entity açılabilen hücreler altı çizili görünür (şu an yalnızca Omada için).",
  hideHeader: "Üst Bilgiyi Gizle",
  hideHeaderHelp: "Kartın üst başlık bölümünü gizler.",
  hideFilterSection: "Filtre Alanını Gizle",
  linkedClientIconsOnly: "Cihaz ikonunu yalnızca eşleşen istemcilerde göster (tplink_router)",
  hideFilterSectionHelp: "Filtre satırını tamamen gizler.",
  linkedClientIconsOnlyHelp: "Başka bir entegrasyon istemciyi tanımıyorsa ikonu gizler. Router ve mesh düğümlerinin ikonları değişmez.",
  defaultFilterBand: "Varsayılan Bant Filtresi",
  defaultFilterConnection: "Varsayılan Bağlantı Filtresi",
  defaultFilterStatus: "Varsayılan Durum Filtresi",
  defaultFilterUnset: "Kayıtlı filtreyi kullan",
  defaultFilterHelp: "Ayarlandığında sayfa her açılışta kayıtlı filtre yerine bu varsayılan filtreleri uygular.",
  uploadSpeedColorMax: "Yükleme Max (Mbps)",
  downloadSpeedColorMax: "İndirme Max (Mbps)",
  speedColorHelp: "Yükleme/indirme renklendirme için opsiyonel max ölçek (Mbps).",
  columnLayout: "Sütun Düzeni",
  columnLayoutHelp: "Görünen sütunları, sıralarını, yapışkan konumu ve opsiyonel görünen adını belirleyin.",
  columnLayoutKey: "Sütun",
  columnLayoutFixed: "Yapışkan",
  columnLayoutFixedOptional: "Yapışkan (opsiyonel)",
  columnLayoutName: "Görünen Ad Override",
  columnLayoutNameOptional: "Görünen Ad Override (opsiyonel)",
  columnLayoutMaxWidthOptional: "Maksimum Genişlik (opsiyonel)",
  columnLayoutMaxWidthHelp: "Sütun max-width CSS değeri. Sadece sayı girilirse px kabul edilir (ör. 100 => 100px).",
  columnFixedNone: "Yok",
  columnFixedStart: "Başlangıç",
  columnFixedEnd: "Bitiş"
}, Cs = {
  lists: "Veri listeleri alınamadı. Yönetici yetkisi gerekebilir."
}, Ts = {
  card: bs,
  labels: vs,
  filters: ws,
  columns: ks,
  actions: xs,
  status: Ss,
  editor: $s,
  errors: Cs
}, lt = {
  en: ys,
  tr: Ts
}, As = (n) => {
  const e = (n?.locale?.language || n?.language || "en").toLowerCase();
  if (lt[e]) return e;
  const t = e.split("-")[0];
  return lt[t] ? t : "en";
}, wn = (n, e) => {
  const t = e.split(".");
  let i = n;
  for (const s of t)
    if (typeof i != "object" || i === null || (i = i[s], i === void 0)) return null;
  return typeof i == "string" ? i : null;
}, Ce = (n, e, t) => {
  const i = As(n);
  let s = wn(lt[i], e) ?? wn(lt.en, e) ?? e;
  return t && Object.entries(t).forEach(([o, a]) => {
    s = s.replace(new RegExp(`\\{${o}\\}`, "g"), String(a));
  }), s;
}, Rs = {
  wifi: "wifi",
  wired: "wired",
  guest: "guest",
  iot: "iot",
  host: "host",
  gateway: "gateway",
  switch: "switch",
  "access point": "accessPoint",
  controller: "controller",
  online: "online",
  offline: "offline",
  unknown: "unknown",
  connected: "connected",
  disconnected: "disconnected",
  pending: "pending",
  "heartbeat missed": "heartbeatMissed",
  isolated: "isolated",
  provisioning: "provisioning",
  configuring: "configuring",
  upgrading: "upgrading",
  rebooting: "rebooting",
  adopting: "adopting",
  "adopt failed": "adoptFailed",
  "managed externally": "managedExternally",
  deco: "deco",
  "deco (master)": "decoMaster",
  "deco (satellite)": "decoSatellite",
  "main router": "mainRouter",
  satellite: "satellite",
  client: "client",
  on: "on",
  off: "off"
}, tt = (n, e) => {
  if (e == null) return "—";
  const t = Rs[e.trim().toLowerCase()];
  return t ? Ce(n, `labels.${t}`) : e;
}, Xn = /^(?:\d{1,3}\.){3}\d{1,3}$/, Ms = /^[0-9a-f:]+$/i, Es = /^(?:[0-9a-f]{2}[:-]){5}[0-9a-f]{2}$/i, Ls = /^[a-z][a-z0-9+.-]*:\/\//i, Ns = /^[^\s@]+@[^\s@]+\.[^\s@]+$/, Os = /^[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+$/, Is = /^[A-Za-z0-9+/_=-]{24,}$/, Ds = /(password|passwd|token|secret|auth|cookie|session|ssid|host|hostname|name|url|ip|mac|email)/i, Fs = () => ({
  visitedNodes: 0,
  circularRefs: 0,
  depthTruncations: 0,
  arrayTruncations: 0,
  objectKeyTruncations: 0,
  stringTruncations: 0,
  maxNodeHits: 0
}), Bs = () => ({
  totalMasked: 0,
  maskedByKey: 0,
  maskedIp: 0,
  maskedMac: 0,
  maskedUrl: 0,
  maskedToken: 0,
  maskedEmail: 0
}), De = (n, e, t) => Math.max(e, Math.min(t, n)), zs = (n) => ({
  maxDepth: De(n?.maxDepth, 2, 20),
  maxNodes: De(n?.maxNodes, 500, 2e5),
  maxArrayLength: De(n?.maxArrayLength, 1, 2e4),
  maxObjectKeys: De(n?.maxObjectKeys, 1, 5e3),
  maxStringLength: De(
    n?.maxStringLength,
    32,
    1e5
  )
}), Fe = (n, e) => `[truncated:${n}${e ? `:${e}` : ""}]`, U = (n, e = 2, t = 2) => {
  const i = n.trim();
  return i && (i.length <= 2 ? `${i.slice(0, 1)}*` : i.length <= e + t ? `${i.slice(0, 1)}***${i.slice(-1)}` : `${i.slice(0, e)}***${i.slice(-t)}`);
}, Jn = (n) => {
  const e = n.split(".");
  return e.length !== 4 ? U(n) : `${e[0]}.xxx.xxx.${e[3]}`;
}, Ps = (n) => {
  const e = n.includes("-") ? "-" : ":", t = n.split(/[:-]/);
  return t.length !== 6 ? U(n) : `${t[0]}${e}**${e}**${e}**${e}**${e}${t[5]}`;
}, Hs = (n) => {
  try {
    const e = new URL(n), t = Xn.test(e.hostname) ? Jn(e.hostname) : U(e.hostname, 2, 2), i = e.search ? "?***" : "", s = e.hash ? "#***" : "";
    return `${e.protocol}//${t}${e.port ? `:${e.port}` : ""}${e.pathname}${i}${s}`;
  } catch {
    return U(n);
  }
}, Tt = (n, e, t) => n.length <= e.maxStringLength ? n : (t.stringTruncations += 1, `${n.slice(0, e.maxStringLength)}${Fe(
  "string",
  String(n.length - e.maxStringLength)
)}`), Vs = (n) => typeof n == "bigint" ? `${n.toString()}n` : typeof n == "function" ? `[function:${n.name || "anonymous"}]` : typeof n == "symbol" ? `[symbol:${String(n.description || "")}]` : typeof n == "number" ? Number.isFinite(n) ? n : String(n) : n, Us = (n, e) => {
  const t = zs(e), i = Fs(), s = /* @__PURE__ */ new WeakMap(), o = (a, l, c) => {
    if (i.visitedNodes >= t.maxNodes)
      return i.maxNodeHits += 1, Fe("max_nodes");
    if (a == null) return a;
    const d = Vs(a);
    if (d !== a)
      return i.visitedNodes += 1, d;
    if (typeof a == "string")
      return i.visitedNodes += 1, Tt(a, t, i);
    if (typeof a != "object")
      return i.visitedNodes += 1, a;
    if (s.has(a))
      return i.visitedNodes += 1, i.circularRefs += 1, `[circular:${s.get(a) ?? "root"}]`;
    if (l >= t.maxDepth)
      return i.visitedNodes += 1, i.depthTruncations += 1, Fe("depth", c);
    if (a instanceof Date)
      return i.visitedNodes += 1, Number.isNaN(a.getTime()) ? "[date:invalid]" : a.toISOString();
    if (a instanceof RegExp)
      return i.visitedNodes += 1, String(a);
    if (a instanceof Error)
      return i.visitedNodes += 1, {
        name: a.name,
        message: Tt(a.message, t, i),
        stack: a.stack ? Tt(a.stack, t, i) : void 0
      };
    if (s.set(a, c), Array.isArray(a)) {
      const h = Math.min(a.length, t.maxArrayLength), f = [];
      for (let v = 0; v < h; v += 1)
        f.push(o(a[v], l + 1, `${c}[${v}]`));
      return a.length > h && (i.arrayTruncations += 1, f.push(Fe("array", String(a.length - h)))), i.visitedNodes += 1, f;
    }
    if (a instanceof Map) {
      const h = {}, f = Array.from(a.entries()), v = f.slice(0, t.maxObjectKeys);
      return v.forEach(([x, R], M) => {
        h[String(x)] = o(R, l + 1, `${c}.map_${M}`);
      }), f.length > v.length && (i.objectKeyTruncations += 1, h.__truncated_entries__ = f.length - v.length), i.visitedNodes += 1, h;
    }
    if (a instanceof Set) {
      const h = Array.from(a.values()), f = h.slice(0, t.maxArrayLength), v = f.map((x, R) => o(x, l + 1, `${c}.set_${R}`));
      return h.length > f.length && (i.arrayTruncations += 1, v.push(Fe("set", String(h.length - f.length)))), i.visitedNodes += 1, v;
    }
    const u = a, p = Object.keys(u), g = p.slice(0, t.maxObjectKeys), _ = {};
    return g.forEach((h) => {
      _[h] = o(u[h], l + 1, `${c}.${h}`);
    }), p.length > g.length && (i.objectKeyTruncations += 1, _.__truncated_keys__ = p.length - g.length), i.visitedNodes += 1, _;
  };
  return { value: o(n, 0, "$"), limits: t, stats: i };
}, ne = (n, e) => {
  n[e] += 1, n.totalMasked += 1;
}, Ws = (n, e, t) => {
  const i = n.trim();
  if (!i) return i;
  if (Xn.test(i)) {
    const s = Jn(i);
    return s !== i && ne(t, "maskedIp"), s;
  }
  if (i.includes(":") && Ms.test(i) && i.length > 8) {
    const s = U(i, 4, 4);
    return s !== i && ne(t, "maskedIp"), s;
  }
  if (Es.test(i)) {
    const s = Ps(i);
    return s !== i && ne(t, "maskedMac"), s;
  }
  if (Ls.test(i)) {
    const s = Hs(i);
    return s !== i && ne(t, "maskedUrl"), s;
  }
  if (Ns.test(i)) {
    const [s, o] = i.split("@"), a = `${U(s, 1, 1)}@${U(o, 2, 2)}`;
    return a !== i && ne(t, "maskedEmail"), a;
  }
  if (/^bearer\s+/i.test(i)) {
    const s = i.replace(/^bearer\s+/i, ""), o = `Bearer ${U(s, 3, 3)}`;
    return o !== i && ne(t, "maskedToken"), o;
  }
  if (Os.test(i) || Is.test(i)) {
    const s = U(i, 3, 3);
    return s !== i && ne(t, "maskedToken"), s;
  }
  if (e && Ds.test(e)) {
    const s = U(i, 2, 2);
    return s !== i && ne(t, "maskedByKey"), s;
  }
  return i;
}, Ot = (n, e, t) => {
  if (typeof n == "string") return Ws(n, e, t);
  if (Array.isArray(n)) return n.map((i) => Ot(i, e, t));
  if (n !== null && typeof n == "object") {
    const i = n, s = {};
    return Object.entries(i).forEach(([o, a]) => {
      s[o] = Ot(a, o, t);
    }), s;
  }
  return n;
}, Ks = (n) => {
  const e = Bs();
  return { value: Ot(n, void 0, e), stats: e };
}, Gs = (n, e) => {
  const t = Us(n, e?.limits), i = Ks(t.value);
  return {
    schema_version: "1",
    generated_at: (/* @__PURE__ */ new Date()).toISOString(),
    limits: t.limits,
    sanitize_stats: t.stats,
    redaction_stats: i.stats,
    masked: i.value
  };
}, js = [
  "omada",
  "tplink_omada",
  "omada_open_api"
], Zn = (n) => n !== void 0 && js.includes(n), re = [
  "status",
  "connection",
  "band",
  "apName",
  "ip",
  "mac",
  "hostname",
  "packetsSent",
  "packetsReceived",
  "down",
  "up",
  "tx",
  "rx",
  "online",
  "traffic",
  "signal"
], Qn = [
  "downloaded",
  "uploaded"
], mt = [
  "deviceType",
  "deviceModel",
  "deviceFirmware",
  "deviceStatus"
], ei = [
  "actions",
  "snr",
  "powerSave",
  "channel",
  "wifiMode",
  "lastSeen",
  ...Qn
], Vt = ["ssid", "connectedTo", "cpu", "memory"], ti = [
  "signalStrength",
  "vendor",
  "clients",
  "uplink"
], _t = ["linkedDevice"], qs = [
  "deviceType",
  "deviceModel",
  "deviceFirmware",
  "deviceStatus"
], Ys = [
  ...re,
  ...qs,
  ..._t
], Xs = [
  ...re,
  ...mt,
  ...ei,
  ...Vt
], Js = [
  ...re.filter((n) => n !== "apName"),
  ...mt,
  "actions"
], Zs = [
  "packetsSent",
  "packetsReceived",
  "tx",
  "rx"
], Qs = [
  ...re.filter((n) => !Zs.includes(n)),
  ...mt,
  "actions",
  "snr",
  "powerSave",
  ...Qn,
  ...Vt,
  ...ti
], eo = [
  "apName",
  "channel",
  "wifiMode",
  "lastSeen",
  "ssid",
  "connectedTo",
  "vendor",
  "clients",
  "cpu",
  "memory",
  "uplink",
  ..._t
], kn = [
  ...re,
  ...mt,
  ...ei,
  ...Vt,
  ...ti,
  ..._t
], ni = ["deviceType", "deviceModel", "clients"], to = [
  ...re,
  ...ni,
  ..._t
], xn = {
  tplink_router: ni
}, no = (n) => /* @__PURE__ */ new Set([
  ...eo,
  ...n && n in xn ? xn[n] ?? [] : []
]), Sn = {
  tplink_router: to,
  tplink_deco: Ys,
  omada: Xs,
  tplink_omada: Js,
  omada_open_api: Qs
}, io = (n) => n && n in Sn ? Sn[n] : re, ct = [
  "wifi",
  "guest",
  "iot",
  "mlo",
  "reboot",
  "scanning",
  "controller",
  "vpn",
  "dhcp",
  "wan"
], ii = [
  "wifi",
  "guest",
  "reboot",
  "scanning",
  "controller"
], nt = (n) => {
  if (/(2\.4|2g|2ghz|24g|2[ _]ghz)/i.test(n)) return "2g";
  if (/(5g|5ghz|5[ _]ghz)/i.test(n)) return "5g";
  if (/(6g|6ghz|6[ _]ghz)/i.test(n)) return "6g";
}, so = (n) => {
  if (!Array.isArray(n) || n.length === 0)
    return new Set(ii);
  const e = n.map((t) => String(t ?? "").trim().toLowerCase());
  return e.includes("none") ? /* @__PURE__ */ new Set() : e.includes("all") ? new Set(ct) : new Set(
    e.filter(
      (t) => ct.includes(t)
    )
  );
}, oo = (n, e, t, i) => {
  const s = `${e} ${t}`.toLowerCase(), o = Zn(i);
  if (n === "button")
    return s.includes("reboot") || s.includes("restart") ? { kind: "router", group: "reboot", requiresHold: !0 } : i === "tplink_deco" && (s.includes("refresh_deco_status") || s.includes("refresh deco status")) ? { kind: "router", group: "scanning", requiresHold: !1 } : o && s.includes("reconnect") ? { kind: "router", group: "controller", requiresHold: !0 } : o && (s.includes("wlan optimization") || s.includes("rf planning")) ? { kind: "router", group: "controller", requiresHold: !0 } : null;
  if (s.includes("data fetching") || s.includes("scanning") || i === "tplink_deco" && s.includes("polling")) return { kind: "router", group: "scanning", requiresHold: !1 };
  if (s.includes("guest")) {
    const l = nt(s);
    return l ? { kind: "guest", group: "guest", band: l, requiresHold: !0 } : null;
  }
  if (s.includes("iot")) {
    const l = nt(s);
    return l ? { kind: "iot", group: "iot", band: l, requiresHold: !0 } : null;
  }
  if (i === "tplink_router" && /\bmlo\b|_mlo_/.test(s)) {
    const l = nt(s);
    return l ? { kind: "host", group: "mlo", band: l, requiresHold: !0 } : null;
  }
  if (i === "tplink_router" && s.includes("vpn"))
    return { kind: "router", group: "vpn", requiresHold: !0 };
  if (i === "tplink_router" && s.includes("dhcp"))
    return { kind: "router", group: "dhcp", requiresHold: !0 };
  if (i === "tplink_omada" && s.includes("wan_connect"))
    return { kind: "router", group: "wan", requiresHold: !0 };
  if (i === "tplink_router" && (s.includes("e_wan_connect") || s.includes("e-wan connect")))
    return { kind: "router", group: "wan", requiresHold: !0 };
  if (s.includes("wifi") || s.includes("wlan") || s.includes("radio") || s.includes("ssid")) {
    const l = nt(s);
    return l ? { kind: "host", group: "wifi", band: l, requiresHold: !0 } : null;
  }
  return null;
}, ro = /(wifi|wlan|radio|ssid|guest|iot|poe|wan|scanning|data fetching|optimization|led|vpn|dhcp)/, ao = /(wifi|wlan|radio|ssid|guest|iot|block|blocked|vpn|dhcp|poe|wan)/, lo = (n) => n.includes(" block") || n.includes("_block") || n.includes("block_") || n.includes("blocked"), $n = (n) => (n ?? "").trim().toLowerCase(), co = (n) => {
  if (n.domain !== "switch" || n.integrationDomain !== "omada" || !n.deviceHasTracker || ro.test(n.text)) return !1;
  const e = $n(n.deviceName);
  return e.length === 0 ? !0 : $n(n.entityName) === e;
}, si = (n) => n.domain === "switch" && n.integrationDomain === "omada_open_api" && (n.text.includes("network_access") || n.text.includes("network access")), uo = (n) => si(n), po = (n) => {
  const { text: e } = n;
  return lo(e) || si(n) ? "block" : e.includes("reconnect") ? "reconnect" : e.includes("wlan optimization") || e.includes("rf planning") || e.includes("ai optimization") ? "wlanOptimization" : e.includes("reboot") || e.includes("restart") ? "reboot" : co(n) ? "block" : "toggle";
}, ho = (n, e) => {
  if (e === "block" || e === "reconnect" || e === "wlanOptimization" || e === "reboot")
    return !0;
  const { domain: t, text: i } = n;
  return i.includes("reboot") || i.includes("restart") || i.includes("reconnect") || i.includes("wlan optimization") || i.includes("rf planning") ? !0 : t === "switch" && ao.test(i);
}, fo = (n, e, t) => {
  const i = no(t);
  return n.filter((s) => e.has(s) && !i.has(s));
}, mo = "50vw", _o = "50cqw", Cn = (n, e) => {
  const t = n?.trim();
  return e ? t ? `max-width:min(${t},${mo});max-width:min(${t},${_o});` : "" : t ? `max-width:${t};` : "";
}, It = (n, e) => {
  const t = (e ?? "").trim(), i = n.trim();
  if (t.length === 0 || i.length === 0) return n;
  const s = `${t} ${t}`;
  return i === s ? t : i.startsWith(`${s} `) ? `${t}${i.slice(s.length)}` : n;
}, go = {
  block: "mdi:account-cancel",
  reconnect: "mdi:wifi-refresh",
  reboot: "mdi:restart",
  wlanOptimization: "mdi:auto-fix"
}, yo = [
  [/\bled\b|_led\b/, "mdi:led-on"],
  [/\bpoe\b|_poe\b/, "mdi:ethernet"],
  [/locate/, "mdi:map-marker-radius"],
  [/speed.?test/, "mdi:speedometer"],
  [/firmware|upgrade/, "mdi:update"],
  [/data fetching|scanning|polling/, "mdi:sync"],
  [/refresh/, "mdi:refresh"],
  [/vpn/, "mdi:vpn"],
  [/dhcp/, "mdi:ip-network"],
  [/\bwan\b|wan_connect|e-wan/, "mdi:wan"],
  [/wifi|wlan|radio|ssid|\bmlo\b|_mlo_/, "mdi:wifi"]
], bo = (n, e, t, i) => {
  if (typeof n == "string" && n.trim().length > 0) return n;
  const s = go[t];
  if (s) return s;
  const o = yo.find(([a]) => a.test(i));
  return o ? o[1] : e === "button" ? "mdi:gesture-tap-button" : "mdi:toggle-switch";
}, vo = (n) => n.filter(
  (e) => e.entity_id.startsWith("device_tracker.") && e.disabled_by === "integration"
).length, wo = /^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})$/, ko = (n) => {
  const e = n.split("::");
  if (e.length > 2) return null;
  const t = e[0] ? e[0].split(":") : [], i = e.length === 2 && e[1] ? e[1].split(":") : [], s = 8 - t.length - i.length;
  if (s < 0 || e.length === 1 && s !== 0) return null;
  const o = [...t, ...Array(s).fill("0"), ...i];
  return o.some((a) => !/^[0-9a-f]{1,4}$/i.test(a)) ? null : o.map((a) => a.toLowerCase().padStart(4, "0")).join("");
}, xo = (n) => {
  const e = String(n ?? "").trim();
  if (e.length === 0 || e === "—" || e === "0.0.0.0") return null;
  const t = wo.exec(e);
  if (t) {
    const i = t.slice(1, 5).map(Number);
    if (i.every((s) => s <= 255))
      return `4${i.map((s) => String(s).padStart(3, "0")).join("")}`;
  }
  if (e.includes(":")) {
    const i = ko(e.split("%")[0]);
    if (i) return `6${i}`;
  }
  return `9${e.toLowerCase()}`;
}, So = (n, e, t, i) => {
  const s = /* @__PURE__ */ new Map();
  if (n !== "tplink_omada" || !e) return s;
  for (const o of t)
    o.entity_id.startsWith("device_tracker.") && (o.mac === "—" || o.macNormalized.length === 0 || s.set(o.entity_id, [
      {
        entity_id: o.entity_id,
        domain: "service",
        label: i,
        icon: "mdi:wifi-refresh",
        isOn: !1,
        available: o.isOnline,
        requiresHold: !0,
        deviceId: o.deviceId,
        role: "reconnect",
        service: {
          domain: "tplink_omada",
          service: "reconnect_client",
          data: { mac: o.mac, config_entry_id: e }
        }
      }
    ]));
  return s;
}, $o = (n, e) => new Intl.Collator(void 0, { numeric: !0, sensitivity: "base" }).compare(n, e), Co = (n, e) => {
  const t = /* @__PURE__ */ new Map(), i = new Map(e.map((s) => [s.id, s]));
  for (const s of n) {
    if (s.isGlobalCommon || !s.deviceId || t.has(s.deviceId)) continue;
    const o = i.get(s.deviceId);
    t.set(s.deviceId, {
      deviceId: s.deviceId,
      deviceName: s.deviceName ?? o?.name_by_user ?? o?.name ?? s.deviceId.slice(0, 8)
    });
  }
  return [...t.values()].sort((s, o) => $o(s.deviceName, o.deviceName));
}, Tn = ["B", "KiB", "MiB", "GiB", "TiB", "PiB"], Te = (n) => Number.isFinite(n) ? new Intl.NumberFormat(void 0, { maximumFractionDigits: 0 }).format(n) : "—", Y = (n, e = !1) => {
  if (n == null || !Number.isFinite(n)) return "—";
  const t = Math.abs(n);
  let i = 0, s = t;
  for (; s >= 1024 && i < Tn.length - 1; )
    s /= 1024, i += 1;
  const o = s >= 100 ? 0 : s >= 10 ? 1 : 2, a = `${s.toFixed(o)} ${Tn[i]}`;
  return e ? `${a}/s` : a;
}, Dt = (n) => n == null || !Number.isFinite(n) ? null : n * 8 / 1e6, Ge = (n, e, t = "auto") => {
  if (n == null || !Number.isFinite(n)) return null;
  const i = Math.abs(n);
  return t === "kbps" ? i >= 1e7 ? n / 1e6 : n / 1e3 : t === "mbps" ? n : i >= 1e7 ? n / 1e6 : i >= 1e4 || i >= 5e3 && i < 1e4 && e && e !== "6g" ? n / 1e3 : n;
}, Ut = (n) => {
  if (n == null || !Number.isFinite(n)) return "—";
  const e = Math.max(0, Math.floor(n)), t = Math.floor(e / 86400), i = Math.floor(t / 30), s = t % 30, o = Math.floor(e % 86400 / 3600), a = Math.floor(e % 3600 / 60), l = e % 60, c = i > 0 ? `${i}mo ` : "", d = s > 0 ? `${s}d ` : "", u = (p) => p.toString().padStart(2, "0");
  return `${c}${d}${u(o)}:${u(a)}:${u(l)}`;
}, dt = (n, e, t = "auto") => {
  const i = Ge(n, e, t);
  if (i === null) return "—";
  const s = i >= 100 ? 0 : i >= 10 ? 1 : 2;
  return `${i.toFixed(s)} Mbps`;
}, Ft = (n, e = "MBps") => {
  if (n == null || !Number.isFinite(n)) return "—";
  const t = n;
  if (e === "MBps") {
    if (t < 1e3) {
      const d = t >= 100 ? 0 : t >= 10 ? 1 : 2;
      return `${t.toFixed(d)} B/s`;
    }
    const o = t / 1e3;
    if (o < 1e3) {
      const d = o >= 100 ? 0 : o >= 10 ? 1 : 2;
      return `${o.toFixed(d)} KB/s`;
    }
    const a = o / 1e3;
    if (a < 1e3) {
      const d = a >= 100 ? 0 : a >= 10 ? 1 : 2;
      return `${a.toFixed(d)} MB/s`;
    }
    const l = a / 1e3, c = l >= 100 ? 0 : l >= 10 ? 1 : 2;
    return `${l.toFixed(c)} GB/s`;
  }
  const i = Dt(n);
  if (i === null) return "—";
  if (i < 1) {
    const o = i * 1e3, a = o >= 100 ? 0 : o >= 10 ? 1 : 2;
    return `${o.toFixed(a)} Kbps`;
  }
  if (i >= 1e3) {
    const o = i / 1e3, a = o >= 100 ? 0 : o >= 10 ? 1 : 2;
    return `${o.toFixed(a)} Gbps`;
  }
  const s = i >= 100 ? 0 : i >= 10 ? 1 : 2;
  return `${i.toFixed(s)} Mbps`;
}, An = /* @__PURE__ */ new Map(), To = (n) => {
  const e = n ?? "", t = An.get(e);
  if (t) return t;
  const i = new Intl.DateTimeFormat(n || void 0, {
    dateStyle: "short",
    timeStyle: "short"
  });
  return An.set(e, i), i;
}, Ao = (n, e) => {
  if (n == null || !Number.isFinite(n)) return "—";
  const t = new Date(n);
  if (Number.isNaN(t.getTime())) return "—";
  try {
    return To(e).format(t);
  } catch {
    return t.toISOString();
  }
}, b = (n) => n == null || typeof n == "string" && n.trim().length === 0 ? "—" : String(n), Ro = /* @__PURE__ */ new Set(["not_home", "off", "unavailable", "unknown", "none"]), gt = (n) => {
  if (n == null) return !1;
  const e = String(n).trim().toLowerCase();
  return e.length === 0 ? !1 : !Ro.has(e);
}, Mo = "var(--tplink-router-card-online-color, var(--success-color, #3aa45b))", Eo = "var(--tplink-router-card-offline-color, var(--error-color, #d32f2f))", Wt = (n) => n ? Mo : Eo, Lo = {
  ssid: "—",
  connectedTo: "—",
  vendor: "—",
  signalStrength: "—",
  signalStrengthValue: null,
  signalStrengthColor: "var(--secondary-text-color)",
  clientCount: "—",
  clientCountValue: null,
  cpu: "—",
  cpuValue: null,
  memory: "—",
  memoryValue: null,
  uplink: "—",
  firmwareLatest: null,
  meshRole: null,
  meshParentMac: null,
  meshSignalLevel: null,
  meshSignalMax: null
}, w = (n) => {
  if (typeof n == "number" && Number.isFinite(n)) return n;
  if (typeof n == "string" && n.trim() !== "") {
    const e = Number(n);
    return Number.isFinite(e) ? e : null;
  }
  return null;
}, Kt = (n) => {
  if (n == null) return "unknown";
  const e = String(n).toLowerCase();
  return e.includes("2.4") || e.includes("2g") ? "2g" : e.includes("5g") ? "5g" : e.includes("6g") ? "6g" : "unknown";
}, oi = (n) => {
  if (n == null) return "unknown";
  const e = String(n).trim().toLowerCase();
  return e.length === 0 || e === "—" || e === "-" || e === "unknown" || e === "unavailable" || e === "none" || e === "null" || e === "n/a" || e === "na" ? "unknown" : e.includes("guest") ? "guest" : e.includes("iot") ? "iot" : e === "wire" || e.includes("wired") || e.includes("lan") || e.includes("ethernet") ? "wired" : "wifi";
}, X = (n) => n.replace(/[^0-9a-f]/gi, "").toLowerCase(), yt = (n) => {
  if (n == null) return null;
  const e = String(n).trim();
  return e.length > 0 ? e : null;
}, No = (n) => {
  if (n == null) return { name: null, isMainNode: !1 };
  const e = String(n).trim();
  if (e.length === 0) return { name: null, isMainNode: !1 };
  if (e.startsWith("*")) {
    const t = e.slice(1).trim();
    return { name: t.length > 0 ? t : null, isMainNode: !0 };
  }
  return { name: e, isMainNode: !1 };
}, bt = (n) => n === null ? "var(--secondary-text-color)" : n <= -80 ? "var(--signal-bad)" : n <= -70 ? "var(--signal-poor)" : n <= -65 ? "var(--signal-fair)" : n <= -60 ? "var(--signal-good)" : "var(--signal-excellent)", ri = (n) => n === null ? "var(--secondary-text-color)" : n < 25 ? "var(--signal-bad)" : n < 45 ? "var(--signal-poor)" : n < 60 ? "var(--signal-fair)" : n < 80 ? "var(--signal-good)" : "var(--signal-excellent)", Oo = (n, e) => ri(e > 1 ? (Math.min(n, e) - 1) / (e - 1) * 100 : 100), Io = (n) => {
  let e = 0, t = 0;
  for (const i of n) {
    const s = i.attributes, o = Kt(s.band ?? s.bandwidth ?? s.frequency), a = w(s.tx_rate), l = w(s.rx_rate);
    for (const c of [a, l]) {
      if (c === null) continue;
      const d = Math.abs(c);
      d > e && (e = d), o === "2g" && d > t && (t = d);
    }
  }
  return e >= 1e4 || t >= 1e3 ? "kbps" : "auto";
}, Do = (n, e, t, i) => {
  const s = Object.values(n).filter((u) => u.entity_id.startsWith("device_tracker.") ? u.attributes.source_type === "router" : !1);
  if (!t) return s;
  if (!i && e.length === 0) return [];
  if (i || e.length === 0) return s;
  const a = e.filter((u) => u.config_entry_id === t).filter((u) => u.entity_id.startsWith("device_tracker.")).map((u) => n[u.entity_id]).filter((u) => u !== void 0);
  if (a.length > 0) return a;
  const l = new Map(e.map((u) => [u.entity_id, u.config_entry_id])), c = s.filter(
    (u) => l.get(u.entity_id) === t
  );
  if (c.length > 0) return c;
  const d = new Set(
    e.filter((u) => u.config_entry_id === t && u.device_id).map((u) => u.device_id)
  );
  if (d.size > 0) {
    const u = new Map(
      e.filter((g) => g.entity_id.startsWith("device_tracker.") && g.device_id).map((g) => [g.entity_id, g.device_id])
    ), p = s.filter((g) => {
      const _ = u.get(g.entity_id);
      return _ ? d.has(_) : !1;
    });
    if (p.length > 0) return p;
  }
  return [];
}, Fo = (n, e) => {
  if (!e || n.length === 0) return [];
  const t = n.filter((o) => o.config_entry_id === e), i = new Set(
    t.filter((o) => o.device_id).map((o) => o.device_id)
  ), s = new Set(
    t.filter((o) => !o.entity_id.startsWith("device_tracker.") && o.device_id).map((o) => o.device_id)
  );
  return [...s.size > 0 ? s : i];
}, qe = (n) => b(Array.isArray(n) ? n.join(",") : n), Bo = {
  up: {
    bytesPerSecond: ["up_speed"],
    kiloBytesPerSecond: ["up_kilobytes_per_s"]
  },
  down: {
    bytesPerSecond: ["down_speed"],
    kiloBytesPerSecond: ["down_kilobytes_per_s"]
  }
}, Ve = (n, e) => {
  for (const t of e) {
    const i = w(n[t]);
    if (i !== null) return i;
  }
  return null;
}, zo = [
  "tx_rate",
  "txRate",
  "tx_mbps",
  "txMbps",
  "tx_speed",
  "txSpeed"
], Po = [
  "rx_rate",
  "rxRate",
  "rx_mbps",
  "rxMbps",
  "rx_speed",
  "rxSpeed"
], Ho = [
  "signal",
  "rssi",
  "signal_dbm",
  "signalDbm",
  "dbm"
], Vo = (n) => {
  const e = qe(n).toLowerCase();
  return e === "—" ? "" : e.includes("main") ? "host" : e.includes("guest") ? "guest" : e.includes("iot") ? "iot" : e;
}, Uo = (n) => {
  const e = qe(n).toLowerCase();
  return e === "—" ? "" : e.includes("wired") || e.includes("ethernet") || e.includes("lan") ? "wired" : e.includes("wireless") || e.includes("wifi") || e.includes("wlan") ? "wifi" : e;
}, Wo = (n) => {
  const e = n.toLowerCase();
  return e.includes("band2_4") || e.includes("2.4") ? "2G" : e.includes("band5") ? "5G" : e.includes("band6") ? "6G" : "—";
}, Ko = (n, e, t) => {
  const i = e.toLowerCase();
  return t === "wired" || i === "wire" || i.includes("wired") || i.includes("ethernet") || i.includes("lan") ? "wired" : n || (t === "wifi" || i.includes("band2_4") || i.includes("band5") || i.includes("band6") || i.includes("wifi") || i.includes("wireless") || i.includes("wlan") ? "wifi" : e);
}, Go = (n) => n.split(/[\s_-]+/).filter((e) => e.length > 0).map((e) => e[0].toUpperCase() + e.slice(1)).join(" "), jo = (n, e) => {
  const t = qe(n).toLowerCase();
  return t === "—" ? "—" : t === "deco" ? e === !0 ? "Deco (Master)" : e === !1 ? "Deco (Satellite)" : "Deco" : t === "client" ? "Client" : Go(t);
}, qo = (n) => {
  const e = n.internet_online;
  if (typeof e == "boolean") return e ? "Online" : "Offline";
  if ("internet_online" in n && e === null) return "Unknown";
  if (typeof e == "string") {
    const i = e.trim().toLowerCase();
    if (i === "true" || i === "online") return "Online";
    if (i === "false" || i === "offline") return "Offline";
  }
  const t = qe(n.status);
  return t === "—" ? "—" : t;
}, Rn = (n, e) => {
  const t = Bo[e], i = Ve(n, t.bytesPerSecond);
  if (i !== null) return i;
  const s = Ve(n, t.kiloBytesPerSecond);
  return s === null ? null : s * 1e3;
}, Yo = (n) => {
  if (typeof n.is_main_router != "boolean") return null;
  const e = yt(n.parent_mac);
  return {
    role: n.is_main_router ? "main" : "satellite",
    parentMac: e,
    signalLevel: w(n.signal_level),
    clientCount: w(n.client_num)
  };
}, Xo = { main: "Main Router", satellite: "Satellite" }, Jo = (n, e, t) => {
  const i = n.attributes, s = Yo(i), o = b(i.friendly_name ?? n.entity_id), a = i.interface ?? i.client_type ?? i.clientType, l = i.wire_type ?? i.wireType, c = Vo(a), d = Uo(l), u = i.connection ?? i.connection_type ?? i.connectionType ?? "—", p = qe(u), g = b(
    Ko(c, p, d)
  ), _ = Wo(p), h = b(
    i.band ?? i.bandwidth ?? i.frequency ?? i.wifi_band ?? _
  ), f = Kt(h), v = oi(g), x = b(i.ip ?? i.ip_address ?? i.ipaddr ?? "—"), R = b(i.mac ?? i.mac_address ?? i.macaddr ?? "—"), M = b(
    i.host_name ?? i.hostname ?? i.host ?? i.name ?? i.ui_device_name ?? i.device_model ?? "—"
  ), A = i.ap_name !== void 0 ? No(i.ap_name) : { name: yt(i.apName ?? i.deco_device), isMainNode: !1 }, S = w(i.packets_sent ?? i.up_packet ?? i.upPacket), ae = w(
    i.packets_received ?? i.down_packet ?? i.downPacket
  ), J = Rn(i, "up"), B = Rn(i, "down"), H = Ve(i, zo), z = Ve(i, Po), W = Dt(J), Z = Dt(B), Q = Ge(H, f, t), ee = Ge(z, f, t), le = w(i.online_time ?? i.uptime ?? i.connected_time), K = w(i.traffic_down ?? i.trafficDown), P = w(i.traffic_up ?? i.trafficUp), G = K !== null || P !== null ? (K ?? 0) + (P ?? 0) : w(i.traffic_usage ?? i.total_traffic ?? i.traffic_total), V = Ve(i, Ho), ce = s ? Xo[s.role] : jo(i.device_type ?? i.type, i.master), de = b(i.device_model ?? i.model ?? "—"), te = b(
    i.sw_version ?? i.firmware ?? i.firmware_version ?? "—"
  ), ue = qo(i), be = (x === "0.0.0.0" || x === "—") && v === "unknown" && f === "unknown", pe = gt(n.state) && !be;
  return {
    entity_id: n.entity_id,
    name: o,
    nameRaw: o,
    macNormalized: X(R),
    isOnline: pe,
    statusValue: pe ? 1 : 0,
    statusColor: Wt(pe),
    connection: g,
    connectionType: v,
    band: h,
    bandType: f,
    apName: A.name ?? "—",
    apNameValue: A.name,
    apIsMainNode: A.isMainNode,
    ip: x,
    mac: R,
    hostname: M,
    packetsSent: Te(S ?? Number.NaN),
    packetsSentValue: S,
    packetsReceived: Te(ae ?? Number.NaN),
    packetsReceivedValue: ae,
    upSpeed: Ft(J, e),
    upSpeedValue: W,
    downSpeed: Ft(B, e),
    downSpeedValue: Z,
    txRate: dt(H, f, t),
    txRateValue: Q,
    rxRate: dt(z, f, t),
    rxRateValue: ee,
    onlineTime: Ut(le),
    onlineTimeValue: le,
    downloaded: Y(K),
    downloadedValue: K,
    uploaded: Y(P),
    uploadedValue: P,
    trafficUsage: Y(G),
    trafficUsageValue: G,
    signal: V !== null ? `${V} dBm` : "—",
    signalValue: V,
    signalColor: bt(V),
    snr: "—",
    snrValue: null,
    powerSave: "—",
    powerSaveValue: null,
    channel: "—",
    channelValue: null,
    wifiMode: "—",
    wifiModeValue: null,
    lastSeen: "—",
    lastSeenValue: null,
    ...Lo,
    ...s ? {
      meshRole: s.role,
      meshParentMac: s.parentMac,
      meshSignalLevel: s.signalLevel,
      clientCount: s.clientCount !== null ? Te(s.clientCount) : "—",
      clientCountValue: s.clientCount,
      vendor: b(i.vendor ?? "—")
    } : {},
    deviceType: ce,
    deviceModel: de,
    deviceFirmware: te,
    deviceStatus: ue
  };
}, Zo = (n) => {
  const e = n.flatMap((s) => s.meshSignalLevel !== null ? [s.meshSignalLevel] : []);
  if (e.length === 0) return n;
  const t = n.find((s) => s.meshRole === "main")?.deviceModel ?? "", i = Math.max(...e) <= 3 && /\bBE\d/i.test(t) ? 3 : 5;
  return n.map(
    (s) => s.meshSignalLevel === null ? s : { ...s, meshSignalMax: Math.max(i, Math.ceil(s.meshSignalLevel)) }
  );
}, Qo = (n) => {
  if (!n.some((t) => t.meshParentMac !== null)) return n;
  const e = new Map(
    n.filter((t) => t.meshRole !== null && t.macNormalized.length > 0).map((t) => [t.macNormalized, t])
  );
  return n.map((t) => {
    if (t.meshParentMac === null) return t;
    const i = e.get(X(t.meshParentMac)), s = i ? i.name : t.meshParentMac;
    return {
      ...t,
      apName: s,
      apNameValue: s,
      apIsMainNode: i?.meshRole === "main"
    };
  });
}, ai = () => ({
  downloadedMB: null,
  uploadedMB: null,
  rxActivityMBps: null,
  txActivityMBps: null,
  rssi: null,
  snr: null,
  uptimeSeconds: null,
  signalPercent: null,
  connectedTo: null,
  clientCount: null,
  cpuPercent: null,
  memoryPercent: null,
  uplinkDevice: null,
  uplinkPort: null,
  firmwareLatest: null
}), li = /* @__PURE__ */ new Set(["unavailable", "unknown", "none", ""]), At = (n) => {
  const e = String(n.state ?? "").trim();
  return li.has(e.toLowerCase()) ? null : e;
}, Rt = (n) => n === null ? "—" : `${Math.round(n)}%`, er = (n, e) => n ? e ? `${n} / ${e}` : n : "—", ci = (n, e) => {
  const t = e?.firmwareLatest ?? n.filter((i) => i.entity_id.startsWith("update.") && i.state === "on").map((i) => O(i.attributes.latest_version)).find((i) => i.length > 0) ?? null;
  return {
    signalStrength: Rt(e?.signalPercent ?? null),
    signalStrengthValue: e?.signalPercent ?? null,
    signalStrengthColor: ri(e?.signalPercent ?? null),
    clientCount: e?.clientCount !== null && e?.clientCount !== void 0 ? Te(e.clientCount) : "—",
    clientCountValue: e?.clientCount ?? null,
    cpu: Rt(e?.cpuPercent ?? null),
    cpuValue: e?.cpuPercent ?? null,
    memory: Rt(e?.memoryPercent ?? null),
    memoryValue: e?.memoryPercent ?? null,
    uplink: er(e?.uplinkDevice ?? null, e?.uplinkPort ?? null),
    firmwareLatest: t
  };
}, di = (n) => n.entity_id.startsWith("device_tracker."), O = (n) => String(n ?? "").trim(), ui = (n) => {
  if (!di(n)) return !1;
  const e = n.attributes, t = String(e.source_type ?? "").toLowerCase();
  return t && t !== "router" ? !1 : "wireless" in e || "guest" in e || "ssid" in e || "ap_mac" in e || "switch_port" in e || "channel_width" in e || "radio" in e || "connected_ap" in e || "connected_switch" in e || "detail_status" in e || String(e.connection_type ?? "").toLowerCase() === "wireless";
}, tr = [
  [/^11be/, 7],
  [/^11ax/, 6],
  [/^11ac/, 5],
  [/^11n/, 4],
  [/^11g$/, 3],
  [/^11a$/, 2],
  [/^11b$/, 1]
], nr = (n) => {
  const e = O(n).toLowerCase();
  if (!e) return { label: "—", generation: null };
  for (const [t, i] of tr)
    if (t.test(e)) return { label: `WiFi ${i}`, generation: i };
  return { label: b(n), generation: null };
}, ir = (n) => {
  if (n == null) return null;
  const e = w(n);
  if (e !== null)
    return e <= 0 ? null : e < 1e11 ? e * 1e3 : e;
  if (typeof n == "string") {
    const t = Date.parse(n);
    return Number.isFinite(t) ? t : null;
  }
  return null;
}, sr = (n) => {
  const e = [];
  return O(n.radio_mode_2ghz) && e.push("2.4G"), (O(n.radio_mode_5ghz) || n.supports_5ghz === !0) && e.push("5G"), (O(n.radio_mode_6ghz) || n.supports_6ghz === !0) && e.push("6G"), e.length > 0 ? e.join("/") : "—";
}, Mn = {
  0: "Disconnected",
  1: "Connected",
  2: "Pending",
  3: "Heartbeat Missed",
  4: "Isolated"
}, or = {
  0: "Disconnected",
  1: "Disconnected",
  10: "Provisioning",
  11: "Configuring",
  12: "Upgrading",
  13: "Rebooting",
  14: "Connected",
  15: "Connected",
  16: "Connected",
  17: "Connected",
  20: "Pending",
  21: "Pending",
  22: "Adopting",
  23: "Adopting",
  24: "Adopt Failed",
  25: "Adopt Failed",
  26: "Managed Externally",
  27: "Managed Externally",
  30: "Heartbeat Missed",
  31: "Heartbeat Missed",
  32: "Heartbeat Missed",
  33: "Heartbeat Missed",
  40: "Isolated",
  41: "Isolated"
}, rr = (n, e) => {
  const t = w(n.status_category);
  if (t !== null && t in Mn)
    return Mn[t];
  const i = n.status;
  if (typeof i == "string" && i.trim().length > 0) return i;
  const s = w(i);
  if (s !== null) return or[s] ?? String(s);
  const o = O(n.detail_status);
  return o || (O(n.type ?? n.device_type) ? e ? "Connected" : "Disconnected" : "—");
}, ar = (n) => {
  const e = [n.band, n.radio, n.wifi_mode, n.ssid].map((t) => String(t ?? "").toLowerCase()).filter((t) => t.length > 0);
  for (const t of e) {
    if (t.includes("6g") || t.includes("6ghz") || t.includes("6 ghz") || t.includes("11bea"))
      return "6g";
    if (t.includes("5g") || t.includes("5ghz") || t.includes("5 ghz") || t.includes("11ac") || t.includes("11axa"))
      return "5g";
    if (t.includes("2.4") || t.includes("2g") || t.includes("2ghz") || t.includes("11ng"))
      return "2g";
  }
  return "unknown";
}, lr = (n, e = !1) => {
  const t = n.guest === !0 || String(n.guest).toLowerCase() === "true", i = n.wireless === !0 || String(n.wireless).toLowerCase() === "true", s = n.switch_port !== void 0 || n.switchPort !== void 0 || n.standard_port !== void 0 || n.switch_name !== void 0 || n.switchName !== void 0 || n.switch_mac !== void 0 || n.switchMac !== void 0 || n.connected_switch !== void 0, o = n.ap_name !== void 0 || n.apName !== void 0 || n.ap_mac !== void 0 || n.apMac !== void 0 || n.connected_ap !== void 0 || n.ssid !== void 0, a = [
    n.connection,
    n.connection_type,
    n.connect_type,
    n.connectType,
    n.connect_dev_type,
    n.connectDevType,
    n.network_name,
    n.networkName
  ].map((c) => O(c).toLowerCase()).join(" "), l = O(n.type ?? n.device_type).toLowerCase();
  return t ? { label: "Guest", type: "guest" } : i ? { label: "WiFi", type: "wifi" } : s ? { label: "Wired", type: "wired" } : o ? { label: "WiFi", type: "wifi" } : n.wireless === !1 || String(n.wireless).toLowerCase() === "false" ? { label: "Wired", type: "wired" } : a.includes("wired") || a.includes("ethernet") || a.includes("lan") || a.includes("switch") || a.includes("gateway") ? { label: "Wired", type: "wired" } : a.includes("wifi") || a.includes("wireless") || a.includes("wlan") || a.includes("ap") ? { label: "WiFi", type: "wifi" } : l === "gateway" ? { label: "Gateway", type: "unknown" } : l === "switch" ? { label: "Switch", type: "unknown" } : l === "ap" ? { label: "Access Point", type: "unknown" } : e ? { label: "WiFi", type: "wifi" } : n.ip !== void 0 || n.ip_address !== void 0 || n.mac !== void 0 ? { label: "Wired", type: "wired" } : {
    label: b(n.connection ?? n.type ?? "—"),
    type: "unknown"
  };
}, pi = (n) => {
  if (n == null) return null;
  const e = w(n);
  if (e !== null) return e;
  if (typeof n == "string") {
    const t = Date.parse(n);
    if (Number.isFinite(t))
      return Math.max(0, Math.floor((Date.now() - t) / 1e3));
  }
  return null;
}, ut = (n, e) => {
  if (n === null || !Number.isFinite(n)) return "—";
  if (e === "MBps") {
    if (n >= 1e3) {
      const o = n / 1e3, a = o >= 100 ? 0 : o >= 10 ? 1 : 2;
      return `${o.toFixed(a)} GB/s`;
    }
    const s = n >= 100 ? 0 : n >= 10 ? 1 : 2;
    return `${n.toFixed(s)} MB/s`;
  }
  const t = n * 8;
  if (t >= 1e3) {
    const s = t / 1e3, o = s >= 100 ? 0 : s >= 10 ? 1 : 2;
    return `${s.toFixed(o)} Gbps`;
  }
  const i = t >= 100 ? 0 : t >= 10 ? 1 : 2;
  return `${t.toFixed(i)} Mbps`;
}, En = (n, e) => {
  for (const t of e) {
    const i = w(n[t]);
    if (i !== null) return i;
  }
  return null;
}, hi = (n) => String(n.attributes.unit_of_measurement ?? "") === "%", cr = (n) => /(wired|wireless|guest|2\.4|5 ?ghz|5g|6 ?ghz|6g|total)/.test(n), dr = (n, e, t) => {
  const i = w(n.state);
  i !== null && (e.includes("signal") ? t.signalPercent = i : e.includes("cpu") ? t.cpuPercent = i : e.includes("mem") && (t.memoryPercent = i));
}, ur = (n, e) => {
  const t = n.entity_id.toLowerCase(), i = String(n.attributes.friendly_name ?? "").toLowerCase().trim(), s = `${t} ${i}`;
  if (hi(n)) {
    dr(n, s, e);
    return;
  }
  if (s.includes("uplink_device") || s.includes("uplink device")) {
    e.uplinkDevice = At(n);
    return;
  }
  if (s.includes("uplink_port") || s.includes("uplink port")) {
    e.uplinkPort = At(n);
    return;
  }
  if (s.includes("connected_to") || s.includes("connected to")) {
    e.connectedTo = At(n);
    return;
  }
  if (s.includes("client_num") || s.includes("connected_clients") || s.includes("connected clients") || /\bclients\b/.test(s) && !cr(s)) {
    e.clientCount = w(n.state) ?? e.clientCount;
    return;
  }
  if (s.includes("downloaded") || /\bdownload\b/.test(s)) {
    e.downloadedMB = w(n.state);
    return;
  }
  if (s.includes("uploaded") || /\bupload\b/.test(s)) {
    e.uploadedMB = w(n.state);
    return;
  }
  if (s.includes("rx_activity") || s.includes("rx activity") || /\brx\b/.test(s) && !s.includes("utilization")) {
    e.rxActivityMBps = w(n.state);
    return;
  }
  if (s.includes("tx_activity") || s.includes("tx activity") || /\btx\b/.test(s) && !s.includes("utilization")) {
    e.txActivityMBps = w(n.state);
    return;
  }
  if (s.includes("snr")) {
    e.snr = w(n.state);
    return;
  }
  if (s.includes("rssi") || s.includes("signal")) {
    e.rssi = w(n.state);
    return;
  }
  (s.includes("uptime") || s.includes("duration") || s.includes("connected")) && (e.uptimeSeconds = pi(n.state) ?? e.uptimeSeconds);
}, pr = (n) => {
  const e = O(n).toLowerCase();
  return e ? e === "ap" ? "Access Point" : e === "gateway" ? "Gateway" : e === "switch" ? "Switch" : b(n) : "—";
}, Gt = (n) => {
  if (!n) return;
  const e = n.toLowerCase();
  if (e.startsWith("eap")) return "Access Point";
  if (e.startsWith("er")) return "Gateway";
  if (e.startsWith("sg") || e.startsWith("tl-sg")) return "Switch";
  if (/^oc\d/.test(e) || /^(omada )?controller$/.test(e)) return "Controller";
}, hr = (n, e) => n.some((t) => t.entity_id.startsWith("update.")) || Gt(e?.model) !== void 0, fr = (n, e, t, i) => {
  if (!i || n.connectedTo !== "—" || !e?.via_device_id) return n;
  const s = t.get(e.via_device_id);
  if (!s || s.model === mi) return n;
  const o = (s.name_by_user ?? s.name ?? "").trim();
  return o ? { ...n, connectedTo: o } : n;
}, fi = (n, e) => {
  if (!e) return n;
  const t = e.connections?.find((s) => String(s[0] ?? "").toLowerCase().includes("mac"))?.[1], i = e.name_by_user ?? e.name;
  return {
    ...n,
    vendor: n.vendor === "—" ? b(e.manufacturer ?? "—") : n.vendor,
    name: n.name === "—" ? b(i ?? "—") : It(n.name, i),
    nameRaw: n.nameRaw === "—" ? b(i ?? "—") : It(n.nameRaw, i),
    mac: n.mac === "—" ? b(t ?? n.mac) : n.mac,
    macNormalized: n.macNormalized.length === 0 && t ? X(t) : n.macNormalized,
    deviceType: n.deviceType && n.deviceType !== "—" ? n.deviceType : Gt(e.model) ?? n.deviceType,
    deviceModel: n.deviceModel && n.deviceModel !== "—" ? n.deviceModel : b(e.model ?? n.deviceModel ?? "—"),
    deviceFirmware: n.deviceFirmware && n.deviceFirmware !== "—" ? n.deviceFirmware : b(e.sw_version ?? n.deviceFirmware ?? "—")
  };
}, mr = (n) => {
  for (const t of n) {
    const i = String(t.state ?? "").toLowerCase();
    if (di(t))
      return { isOnline: gt(i), raw: t.state };
    if (i === "on" || i === "connected")
      return { isOnline: !0, raw: t.state };
    if (i === "off" || i === "not_home")
      return { isOnline: !1, raw: t.state };
  }
  const e = n.find((t) => t.entity_id.startsWith("switch."));
  return e ? { isOnline: String(e.state).toLowerCase() !== "off", raw: e.state } : { isOnline: !1, raw: "unknown" };
}, _r = (n) => {
  const e = [
    (t) => t.entity_id.startsWith("device_tracker."),
    (t) => t.entity_id.startsWith("switch."),
    (t) => t.entity_id.startsWith("button."),
    (t) => t.entity_id.startsWith("sensor.")
  ];
  for (const t of e) {
    const i = n.find(t);
    if (i) return i;
  }
  return n[0];
}, mi = "Omada Site", gr = (n, e) => n.some((t) => t.entity_id.startsWith("device_tracker.")) ? !1 : e?.model === mi ? !0 : n.every((t) => t.entity_id.startsWith("update.")), yr = (n) => n.some((e) => {
  const t = e.entity_id.toLowerCase();
  if ((t.startsWith("sensor.") || t.startsWith("binary_sensor.")) && li.has(String(e.state ?? "").toLowerCase()))
    return !1;
  const i = e.attributes, s = String(i.friendly_name ?? "").toLowerCase(), o = `${t} ${s}`;
  return o.includes("reconnect") || o.includes("rssi") || o.includes(" snr") || o.includes(" 5g") || o.includes(" 6g") || o.includes(" 2.4g") || i.wireless === !0 || String(i.wireless).toLowerCase() === "true";
}), Ln = (n, e) => {
  for (const t of n) {
    if (hi(t)) continue;
    const i = t.entity_id.toLowerCase(), s = t.attributes, o = String(s.friendly_name ?? "").toLowerCase(), a = `${i} ${o}`;
    if (!e.some((c) => a.includes(c))) continue;
    const l = w(t.state);
    if (l !== null) return l;
  }
  return null;
}, br = (n) => {
  for (const e of n) {
    if (!e.entity_id.toLowerCase().includes("power_save")) continue;
    const i = String(e.state ?? "").toLowerCase();
    return i === "on" ? { text: "On", value: 1 } : i === "off" ? { text: "Off", value: 0 } : { text: b(e.state), value: null };
  }
  return { text: "—", value: null };
}, _i = (n) => n.trim().toLowerCase(), vr = (n) => {
  const e = /* @__PURE__ */ new Map(), t = /* @__PURE__ */ new Map();
  for (const i of n) {
    if (!i.entity_id.startsWith("sensor.")) continue;
    const o = i.attributes.clients;
    if (Array.isArray(o))
      for (const a of o) {
        if (!a || typeof a != "object") continue;
        const l = a, c = b(l.mac), d = X(c), u = b(l.name), p = b(l.ip), g = {
          ip: p === "—" ? void 0 : p,
          name: u === "—" ? void 0 : u,
          mac: c === "—" ? void 0 : c
        };
        d.length > 0 && e.set(d, g), u !== "—" && t.set(_i(u), g);
      }
  }
  return { byMac: e, byName: t };
}, Nn = (n, e) => {
  const t = n.macNormalized.length > 0 ? e.byMac.get(n.macNormalized) : void 0, i = e.byName.get(_i(n.nameRaw)), s = t ?? i;
  if (!s) return n;
  const o = n.mac === "—" ? b(s.mac ?? "—") : n.mac, a = X(o);
  return {
    ...n,
    ip: n.ip === "—" ? b(s.ip ?? n.ip) : n.ip,
    name: n.name === "—" ? b(s.name ?? n.name) : n.name,
    nameRaw: n.nameRaw === "—" ? b(s.name ?? n.nameRaw) : n.nameRaw,
    hostname: n.hostname === "—" ? b(s.name ?? n.hostname) : n.hostname,
    mac: o,
    macNormalized: a.length > 0 ? a : n.macNormalized
  };
}, gi = (n, e) => {
  const t = yr(e), i = n.snrValue ?? Ln(e, ["snr"]), s = n.signalValue ?? Ln(e, ["rssi", " signal"]), o = br(e), a = n.connectionType === "wired" && t ? "wifi" : n.connectionType, l = n.connectionType === "wired" && t ? "WiFi" : n.connection;
  return {
    ...n,
    connectionType: a,
    connection: l,
    signal: s !== null ? `${s} dBm` : n.signal,
    signalValue: s,
    signalColor: bt(s),
    snr: i !== null ? `${i} dB` : n.snr,
    snrValue: i,
    powerSave: o.text,
    powerSaveValue: o.value
  };
}, wr = (n) => n.some((e) => {
  if (!e.entity_id.startsWith("button.")) return !1;
  const t = `${e.entity_id} ${String(e.attributes.friendly_name ?? "")}`.toLowerCase();
  return t.includes("wlan optimization") || t.includes("wlan_optimization") || t.includes("rf planning") || t.includes("reconnect all");
}), kr = (n, e, t, i, s) => {
  if (e.length === 0 || gr(e, s)) return null;
  const o = _r(e);
  if (!o) return null;
  const a = o.attributes, l = wr(e), c = e.some(
    (R) => String(R.state).toLowerCase() !== "unavailable"
  ), d = l ? { isOnline: c, raw: c ? "Connected" : "Disconnected" } : mr(e), u = l ? "Controller" : pr(
    a.type ?? a.device_type ?? Gt(s?.model)
  ), p = u === "Gateway" || u === "Switch" || u === "Access Point" || u === "Controller" ? u : "Wired", g = t?.downloadedMB ?? null, _ = t?.uploadedMB ?? null, h = g !== null ? g * 1024 * 1024 : null, f = _ !== null ? _ * 1024 * 1024 : null, v = h !== null || f !== null ? (h ?? 0) + (f ?? 0) : null, x = {
    entity_id: o.entity_id,
    deviceId: n,
    name: b(s?.name_by_user ?? s?.name ?? o.attributes.friendly_name ?? o.entity_id),
    nameRaw: b(s?.name_by_user ?? s?.name ?? o.attributes.friendly_name ?? o.entity_id),
    macNormalized: X(
      b(
        a.mac ?? a.mac_address ?? s?.connections?.find((R) => String(R[0]).toLowerCase().includes("mac"))?.[1] ?? ""
      )
    ),
    isOnline: d.isOnline,
    statusValue: d.isOnline ? 1 : 0,
    statusColor: Wt(d.isOnline),
    connection: p,
    connectionType: u === "—" ? "wired" : "unknown",
    band: "—",
    bandType: "unknown",
    apName: "—",
    apNameValue: null,
    apIsMainNode: !1,
    ip: b(a.ip ?? a.ip_address ?? "—"),
    mac: b(
      a.mac ?? a.mac_address ?? s?.connections?.find((R) => String(R[0]).toLowerCase().includes("mac"))?.[1] ?? "—"
    ),
    hostname: b(a.host_name ?? a.hostname ?? a.name ?? s?.name_by_user ?? s?.name ?? "—"),
    packetsSent: "—",
    packetsSentValue: null,
    packetsReceived: "—",
    packetsReceivedValue: null,
    upSpeed: ut(t?.txActivityMBps ?? null, i),
    upSpeedValue: t?.txActivityMBps !== null && t?.txActivityMBps !== void 0 ? t.txActivityMBps * 8 : null,
    downSpeed: ut(t?.rxActivityMBps ?? null, i),
    downSpeedValue: t?.rxActivityMBps !== null && t?.rxActivityMBps !== void 0 ? t.rxActivityMBps * 8 : null,
    txRate: "—",
    txRateValue: null,
    rxRate: "—",
    rxRateValue: null,
    onlineTime: Ut(t?.uptimeSeconds ?? null),
    onlineTimeValue: t?.uptimeSeconds ?? null,
    downloaded: Y(h),
    downloadedValue: h,
    uploaded: Y(f),
    uploadedValue: f,
    trafficUsage: Y(v),
    trafficUsageValue: v,
    signal: t?.rssi !== null && t?.rssi !== void 0 ? `${t.rssi} dBm` : "—",
    signalValue: t?.rssi ?? null,
    signalColor: bt(t?.rssi ?? null),
    snr: t?.snr !== null && t?.snr !== void 0 ? `${t.snr} dB` : "—",
    snrValue: t?.snr ?? null,
    powerSave: "—",
    powerSaveValue: null,
    channel: "—",
    channelValue: null,
    wifiMode: "—",
    wifiModeValue: null,
    lastSeen: "—",
    lastSeenValue: null,
    meshRole: null,
    meshParentMac: null,
    meshSignalLevel: null,
    meshSignalMax: null,
    ssid: "—",
    connectedTo: t?.connectedTo ?? "—",
    vendor: "—",
    ...ci(e, t),
    deviceType: u,
    deviceModel: b(s?.model ?? a.model ?? a.device_model ?? "—"),
    deviceFirmware: b(s?.sw_version ?? a.firmware ?? a.firmware_version ?? "—"),
    deviceStatus: d.raw !== "unknown" ? b(d.raw) : b(a.status ?? "—")
  };
  return fi(gi(x, e), s);
}, xr = (n, e, t) => {
  const i = /* @__PURE__ */ new Map();
  if (!t || e.length === 0) return i;
  for (const s of e) {
    if (s.config_entry_id !== t || !s.device_id) continue;
    const o = s.entity_id.startsWith("sensor."), a = s.entity_id.startsWith("update.");
    if (!o && !a) continue;
    const l = n[s.entity_id];
    if (!l) continue;
    i.has(s.device_id) || i.set(s.device_id, ai());
    const c = i.get(s.device_id);
    if (a) {
      if (l.state === "on") {
        const d = O(l.attributes.latest_version);
        d && (c.firmwareLatest = d);
      }
      continue;
    }
    ur(l, c);
  }
  return i;
}, Sr = (n, e, t, i) => {
  const s = Object.values(n).filter(
    (a) => ui(a)
  );
  if (!t) return s;
  if (!i && e.length === 0) return [];
  if (i || e.length === 0) return s;
  const o = e.filter((a) => a.config_entry_id === t).filter((a) => a.entity_id.startsWith("device_tracker.")).map((a) => n[a.entity_id]).filter((a) => a !== void 0);
  return o.length > 0 ? o : [];
}, On = (n, e, t, i) => {
  const s = n.attributes, o = b(s.friendly_name ?? s.name ?? n.entity_id), a = gt(n.state), { label: l, type: c } = lr(
    s,
    i?.assumeWirelessClients === !0
  ), d = ar(s), u = O(s.type ?? s.device_type), p = d === "2g" ? "2G" : d === "5g" ? "5G" : d === "6g" ? "6G" : u ? sr(s) : "—", g = yt(s.ap_name ?? s.apName ?? s.connected_ap), _ = b(s.ssid ?? "—"), h = g ?? (O(s.switch_name ?? s.switchName ?? s.connected_switch) || O(s.gateway_name ?? s.gatewayName) || t?.connectedTo || "—"), f = w(s.channel), v = nr(s.wifi_mode ?? s.wifiMode), x = ir(s.last_seen ?? s.lastSeen), R = b(s.ip ?? s.ip_address ?? "—"), M = b(s.mac ?? s.mac_address ?? s.client_mac ?? "—"), A = b(
    s.host_name ?? s.hostname ?? s.hostName ?? s.name ?? s.model ?? "—"
  ), S = w(s.packets_sent ?? s.up_packet ?? s.upPacket), ae = w(
    s.packets_received ?? s.down_packet ?? s.downPacket
  ), J = t?.txActivityMBps ?? null, B = t?.rxActivityMBps ?? null, H = J !== null ? J * 8 : null, z = B !== null ? B * 8 : null, W = En(s, [
    "tx_rate",
    "txRate",
    "link_tx_rate",
    "linkTxRate",
    "tx_link_speed",
    "txLinkSpeed"
  ]), Z = En(s, [
    "rx_rate",
    "rxRate",
    "link_rx_rate",
    "linkRxRate",
    "rx_link_speed",
    "rxLinkSpeed"
  ]), Q = Ge(W, d, "auto"), ee = Ge(Z, d, "auto"), le = t?.downloadedMB ?? null, K = t?.uploadedMB ?? null, P = le !== null ? le * 1024 * 1024 : null, G = K !== null ? K * 1024 * 1024 : null, V = w(s.traffic_down ?? s.trafficDown), ce = w(s.traffic_up ?? s.trafficUp), de = w(s.traffic_usage), te = P ?? V, ue = G ?? ce, be = P !== null || G !== null ? (P ?? 0) + (G ?? 0) : V !== null || ce !== null ? (V ?? 0) + (ce ?? 0) : de, pe = t?.uptimeSeconds ?? pi(s.uptime ?? s.online_time ?? s.connected_since) ?? null, ve = w(s.rssi ?? s.signal ?? s.rssi_dbm) ?? t?.rssi ?? null, Ye = w(s.snr ?? s.snr_db) ?? t?.snr ?? null, Me = w(s.signal_strength_percent), he = Me === null || t?.signalPercent != null ? t : { ...t ?? ai(), signalPercent: Me }, we = s.power_save ?? s.powerSave, ke = String(we).toLowerCase() === "on" || we === !0 ? 1 : String(we).toLowerCase() === "off" || we === !1 ? 0 : null, Xe = ke === 1 ? "On" : ke === 0 ? "Off" : "—", vt = u.toLowerCase() === "ap" ? "Access Point" : u.toLowerCase() === "gateway" ? "Gateway" : u.toLowerCase() === "switch" ? "Switch" : b(s.connect_dev_type ?? s.connectDevType ?? "—"), Ee = b(s.model ?? s.device_model ?? "—"), Je = b(s.firmware ?? s.firmware_version ?? "—"), wt = rr(s, a);
  return {
    entity_id: n.entity_id,
    name: o,
    nameRaw: o,
    macNormalized: X(M),
    isOnline: a,
    statusValue: a ? 1 : 0,
    statusColor: Wt(a),
    connection: l,
    connectionType: c,
    band: p,
    bandType: d,
    apName: g ?? "—",
    apNameValue: g,
    apIsMainNode: !1,
    ip: R,
    mac: M,
    hostname: A,
    packetsSent: Te(S ?? Number.NaN),
    packetsSentValue: S,
    packetsReceived: Te(ae ?? Number.NaN),
    packetsReceivedValue: ae,
    upSpeed: ut(J, e),
    upSpeedValue: H,
    downSpeed: ut(B, e),
    downSpeedValue: z,
    txRate: dt(W, d, "auto"),
    txRateValue: Q,
    rxRate: dt(Z, d, "auto"),
    rxRateValue: ee,
    onlineTime: Ut(pe),
    onlineTimeValue: pe,
    downloaded: Y(te),
    downloadedValue: te,
    uploaded: Y(ue),
    uploadedValue: ue,
    trafficUsage: Y(be),
    trafficUsageValue: be,
    signal: ve !== null ? `${ve} dBm` : "—",
    signalValue: ve,
    signalColor: bt(ve),
    snr: Ye !== null ? `${Ye} dB` : "—",
    snrValue: Ye,
    powerSave: Xe,
    powerSaveValue: ke,
    channel: f !== null ? String(f) : "—",
    channelValue: f,
    wifiMode: v.label,
    wifiModeValue: v.generation,
    lastSeen: Ao(x, i?.locale),
    lastSeenValue: x,
    meshRole: null,
    meshParentMac: null,
    meshSignalLevel: null,
    meshSignalMax: null,
    ssid: _,
    connectedTo: h,
    vendor: b(s.vendor ?? "—"),
    ...ci([], he),
    deviceType: vt,
    deviceModel: Ee,
    deviceFirmware: Je,
    deviceStatus: wt
  };
}, $r = (n, e, t, i, s, o, a) => {
  if (!i) return [];
  if (!s && e.length === 0) return [];
  if (s || e.length === 0)
    return Sr(n, e, i, s).map(
      (_) => On(_, o, void 0, a)
    );
  const l = e.filter((_) => _.config_entry_id === i);
  if (l.length === 0) return [];
  const c = /* @__PURE__ */ new Map();
  for (const _ of l) {
    const h = _.device_id ? `device:${_.device_id}` : `entity:${_.entity_id}`, f = c.get(h) ?? { deviceId: _.device_id, entries: [] };
    f.entries.push(_), c.set(h, f);
  }
  if (c.size === 0) return [];
  const d = xr(n, e, i), u = new Map(t.map((_) => [_.id, _])), p = vr(
    l.map((_) => n[_.entity_id]).filter((_) => _ !== void 0)
  ), g = [];
  for (const _ of c.values()) {
    const { deviceId: h, entries: f } = _, v = f.map((S) => n[S.entity_id]).filter((S) => S !== void 0);
    if (v.length === 0) continue;
    const x = v.find((S) => S.entity_id.startsWith("device_tracker.")), R = h ? d.get(h) : void 0, M = h ? u.get(h) : void 0;
    if (!x && !h || !x && !hr(f, M) && f.some((S) => S.entity_id.startsWith("device_tracker.") && S.disabled_by))
      continue;
    if (x) {
      const S = Nn(
        gi(
          {
            ...On(x, o, R, a),
            deviceId: h
          },
          v
        ),
        {
          byMac: p.byMac,
          byName: p.byName
        }
      );
      g.push(
        fr(
          fi(S, M),
          M,
          u,
          a?.connectedToFromViaDevice === !0
        )
      );
      continue;
    }
    const A = kr(
      h ?? f[0]?.entity_id,
      v,
      R,
      o,
      M
    );
    A && g.push(
      Nn(A, p)
    );
  }
  return g;
}, Cr = (n) => n.replace(/[^0-9a-f]/gi, "").toLowerCase(), Tr = (n) => {
  if (Array.isArray(n.config_entries) && n.config_entries.length > 0)
    return n.config_entries;
  const e = n.config_entry_id ?? n.primary_config_entry;
  return typeof e == "string" && e.length > 0 ? [e] : [];
}, Ar = (n, e, t, i, s) => {
  const o = /* @__PURE__ */ new Map();
  for (const d of e)
    d.device_id && o.set(d.device_id, (o.get(d.device_id) ?? 0) + 1);
  const a = (d) => d === i || s.has(t.get(d) ?? ""), l = /* @__PURE__ */ new Map();
  for (const d of n) {
    const u = Tr(d).filter((h) => !a(h));
    if (u.length === 0) continue;
    const p = d.primary_config_entry && u.includes(d.primary_config_entry) ? d.primary_config_entry : u.find((h) => t.has(h)) ?? u[0], g = {
      deviceId: d.id,
      name: (d.name_by_user ?? d.name ?? "").trim(),
      integration: t.get(p) ?? "",
      others: 0,
      disabled: !!d.disabled_by,
      rank: o.get(d.id) ?? 0
    }, _ = /* @__PURE__ */ new Set();
    for (const [h, f] of d.connections ?? []) {
      if (String(h).toLowerCase() !== "mac") continue;
      const v = Cr(String(f));
      if (v.length !== 12 || _.has(v)) continue;
      _.add(v);
      const x = l.get(v) ?? [];
      x.push(g), l.set(v, x);
    }
  }
  const c = /* @__PURE__ */ new Map();
  for (const [d, u] of l) {
    const [p] = [...u].sort(
      (g, _) => Number(g.disabled) - Number(_.disabled) || _.rank - g.rank || g.name.localeCompare(_.name) || g.deviceId.localeCompare(_.deviceId)
    );
    c.set(d, {
      deviceId: p.deviceId,
      name: p.name,
      integration: p.integration,
      others: u.length - 1
    });
  }
  return c;
}, Rr = (n, e = !1) => {
  const t = n.deviceId ? { deviceId: n.deviceId, linked: !1 } : null, i = n.linkedDeviceId ? { deviceId: n.linkedDeviceId, linked: !0 } : null;
  return n.meshRole || e ? t ?? i : i ?? t;
}, Mr = (n, e) => new Set(
  n.filter(
    (t) => (t.identifiers ?? []).some(([i]) => e.has(String(i)))
  ).map((t) => t.id)
), Er = { "2g": "2G", "5g": "5G", "6g": "6G" }, Lr = /* @__PURE__ */ new Set([
  "omada_open_api",
  "tplink_omada",
  "omada"
]), Nr = (n, e) => {
  if (!n.entity_id.startsWith("device_tracker.")) return !1;
  const t = e(n.entity_id);
  if (!t || !Lr.has(t) || !gt(n.state)) return !1;
  const i = n.attributes;
  if (i.wireless === !1) return !1;
  const s = String(i.connection_type ?? "").toLowerCase();
  return s && s !== "wireless" ? !1 : !!(i.connected_ap ?? i.ap_name ?? i.ssid);
}, Or = (n, e, t) => {
  const i = /* @__PURE__ */ new Map();
  for (const s of Object.values(e)) {
    if (!Nr(s, t.platformOf)) continue;
    const o = s.attributes, a = X(String(o.mac ?? o.mac_address ?? ""));
    a && i.set(a, i.has(a) ? null : s);
  }
  return i.size === 0 ? n : n.map((s) => {
    if (!s.isOnline || s.connectionType !== "wired" || s.meshRole || !s.macNormalized || !t.isClientRow(s)) return s;
    const o = i.get(s.macNormalized);
    if (!o) return s;
    const a = o.attributes, l = String(a.ssid ?? "").trim(), c = oi(l), d = Kt(String(a.band ?? a.radio ?? "").replace(/\s+/g, "")), u = yt(a.connected_ap ?? a.ap_name);
    return {
      ...s,
      connection: l || "Wi-Fi",
      connectionType: c === "unknown" || c === "wired" ? "wifi" : c,
      band: d === "unknown" ? s.band : Er[d],
      bandType: d === "unknown" ? s.bandType : d,
      apName: u ?? "—",
      apNameValue: u,
      apIsMainNode: !1
    };
  });
}, Ir = (n) => {
  const e = n.length > 0 ? Math.max(...n) : 0;
  return e <= 120 ? 100 : e <= 600 ? 300 : e <= 1200 ? 1e3 : e <= 2500 ? 2e3 : e <= 5e3 ? 5e3 : 1e4;
}, In = (n, e) => {
  const t = Ir(n), i = 0, s = typeof e == "number" ? e : t;
  return s <= i ? { min: i, max: Math.max(i + 1, t) } : { min: i, max: s };
}, Dr = (n, e, t) => {
  if (n === null || !Number.isFinite(n) || n <= 0) return "rate--na";
  const i = Math.min(Math.max(n, e), t), s = Math.max(t - e, 1), o = (i - e) / s;
  return o < 0.1 ? "ud-rate--bad" : o < 0.22 ? "ud-rate--poor" : o < 0.38 ? "ud-rate--fair" : o < 0.54 ? "ud-rate--good" : o < 0.66 ? "ud-rate--great" : o < 0.75 ? "ud-rate--excellent" : "ud-rate--ultra";
}, Dn = (n) => {
  if (!Number.isFinite(n)) return "0";
  const e = Math.abs(n);
  return e >= 100 ? n.toFixed(0) : e >= 10 ? n.toFixed(1) : n.toFixed(2);
}, Fn = (n) => n === null || !Number.isFinite(n) || n <= 0 ? "rate--na" : n < 10 ? "rate--bad" : n < 30 ? "rate--poor" : n < 100 ? "rate--fair" : n < 300 ? "rate--good" : n < 1e3 ? "rate--great" : n < 2e3 ? "rate--excellent" : "rate--ultra", ie = {
  band: "all",
  connection: "all",
  status: "all"
}, Fr = /* @__PURE__ */ new Set(["all", "2g", "5g", "6g"]), Br = /* @__PURE__ */ new Set([
  "all",
  "wifi",
  "wired",
  "iot",
  "guest"
]), zr = /* @__PURE__ */ new Set(["all", "online", "offline"]), Mt = "none", Bn = { "2g": 1, "5g": 2, "6g": 3 }, zn = (n) => {
  const e = `${n.entity_id} ${n.label}`.toLowerCase();
  return e.includes("reconnect") ? 0 : e.includes("wlan optimization") || e.includes("rf planning") ? 1 : e.includes("reboot") || e.includes("restart") ? 2 : 10;
}, Pn = 1e3, Pr = "0.7.0", Hn = /* @__PURE__ */ new Map(), Et = /* @__PURE__ */ new Map(), it = "__saved__", st = /* @__PURE__ */ new Set([
  "tplink_router",
  "tplink_deco",
  "omada",
  "tplink_omada",
  "omada_open_api"
]), Hr = /* @__PURE__ */ new Set([
  "down",
  "up",
  "tx",
  "rx",
  "downloaded",
  "uploaded",
  "online",
  "traffic",
  "signal",
  "signalStrength",
  "snr",
  "powerSave",
  "ssid",
  "connectedTo",
  "clients",
  "cpu",
  "memory",
  "uplink"
]), Vr = 5 * 60 * 1e3, Ur = 20 * 1e3, _e = {
  tap: 8,
  holdStart: 12,
  holdCommit: [16, 22, 16],
  actionPress: [12, 24, 10],
  actionOn: [16, 20, 16],
  actionOff: 46,
  error: [26, 40, 26]
}, Wr = (n) => /^[0-9a-f:-]+$/i.test(n), pt = (n) => /^\d{1,3}(\.\d{1,3}){3}$/.test(n), Vn = (n) => {
  if (!n) return;
  const e = n.trim();
  if (!e) return;
  if (pt(e)) return e;
  try {
    const i = new URL(e);
    if (pt(i.hostname)) return i.hostname;
  } catch {
  }
  const t = e.match(/(\d{1,3}(?:\.\d{1,3}){3})/);
  return t ? t[1] : void 0;
}, ot = (n, e) => n == null ? e == null ? 0 : 1 : e == null ? -1 : typeof n == "number" && typeof e == "number" ? n - e : new Intl.Collator(void 0, { numeric: !0, sensitivity: "base" }).compare(String(n), String(e)), Kr = (n) => {
  if (/(2\.4|2_4|2g|2ghz|24g)/i.test(n)) return "2g";
  if (/(5g|5ghz)/i.test(n)) return "5g";
  if (/(6g|6ghz)/i.test(n)) return "6g";
}, Lt = (n) => n.isOnline && n.connectionType !== "wired", Un = (n) => {
  if (n == null) return !0;
  if (typeof n == "number") return !Number.isFinite(n);
  if (typeof n == "string") {
    const e = n.trim();
    return e.length === 0 || e === "—";
  }
  return !1;
}, ht = class ht extends He {
  constructor() {
    super(...arguments), this._entries = [], this._entityRegistry = [], this._error = null, this._filter = "", this._sorts = [], this._filters = { ...ie }, this._holdStates = {}, this._holdTimers = {}, this._holdAnimationIds = {}, this._loading = !1, this._loaded = !1, this._registryFailed = !1, this._deviceRegistry = [], this._entryDomainById = /* @__PURE__ */ new Map(), this._filtersLoaded = !1, this._showExportButton = !1, this._speedTooltip = null, this._selectedActionDeviceId = null, this._isShiftPressed = !1, this._tableScrolledLeft = !1, this._tableScrolledRight = !1, this._lastRegistryRefreshAt = 0, this._pendingVisibilityRefresh = !1, this._isPageVisible = !0, this._isCardVisible = !0, this._stickyStartColumnKeys = [], this._stickyEndColumnKeys = [], this._handleVisibilityChange = () => {
      this._isPageVisible = typeof document > "u" ? !0 : !document.hidden, this._isPageVisible && this._maybeRefreshOnVisible(), this._updateRefreshScheduling();
    }, this._handleWindowKeyDown = (e) => {
      e.key === "Shift" && !this._isShiftPressed && (this._isShiftPressed = !0);
    }, this._handleWindowKeyUp = (e) => {
      e.key === "Shift" && this._isShiftPressed && (this._isShiftPressed = !1);
    }, this._handleWindowBlur = () => {
      this._isShiftPressed && (this._isShiftPressed = !1);
    };
  }
  setConfig(e) {
    const t = this._config?.entry_id, s = {
      ...this._config ?? {},
      ...e ?? {},
      type: "custom:tplink-router-card"
    }, o = /* @__PURE__ */ new Set(["name", ...kn]), a = this._resolveConfiguredColumnLayoutFromInput(s.column_layout, o) ?? this._normalizeLegacyColumnsToLayout(s.columns, o), l = s, c = this._resolveConfiguredDefaultFilters(s), d = typeof l.upload_speed_color_max == "number" ? l.upload_speed_color_max : 1e3, u = typeof l.download_speed_color_max == "number" ? l.download_speed_color_max : 100;
    this._config = {
      speed_unit: "MBps",
      txrx_color: !0,
      updown_color: !0,
      shift_click_underline: !0,
      show_hidden_entities: !1,
      header_action_render: "icon",
      row_action_render: "icon",
      ...l,
      linked_client_icons_only: e?.linked_client_icons_only === !0,
      resolve_access_point_clients: e?.resolve_access_point_clients === !0,
      columns: void 0,
      column_layout: a.length > 0 ? a : void 0,
      default_filters: c ?? void 0,
      upload_speed_color_max: d,
      download_speed_color_max: u
    }, this._initializeFilters(t), this._loadRegistries(), this._loaded && t !== this._config.entry_id && (this._isVisibleForRefresh() ? this._refreshRegistriesIncremental() : this._pendingVisibilityRefresh = !0), this._updateRefreshScheduling();
  }
  updated(e) {
    e.has("hass") && this._loadRegistries(), this._ensureStickyResizeObserver(), this._applyStickyColumnOffsets();
  }
  connectedCallback() {
    super.connectedCallback(), typeof document < "u" && (this._isPageVisible = !document.hidden, document.addEventListener("visibilitychange", this._handleVisibilityChange)), typeof window < "u" && (window.addEventListener("keydown", this._handleWindowKeyDown), window.addEventListener("keyup", this._handleWindowKeyUp), window.addEventListener("blur", this._handleWindowBlur)), this._attachVisibilityObserver(), this._updateRefreshScheduling();
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this._speedTooltipOpenTimer !== void 0 && (window.clearTimeout(this._speedTooltipOpenTimer), this._speedTooltipOpenTimer = void 0), this._speedTooltipHideTimer !== void 0 && (window.clearTimeout(this._speedTooltipHideTimer), this._speedTooltipHideTimer = void 0), this._clearRefreshTimer(), typeof document < "u" && document.removeEventListener("visibilitychange", this._handleVisibilityChange), typeof window < "u" && (window.removeEventListener("keydown", this._handleWindowKeyDown), window.removeEventListener("keyup", this._handleWindowKeyUp), window.removeEventListener("blur", this._handleWindowBlur)), this._visibilityObserver && (this._visibilityObserver.disconnect(), this._visibilityObserver = void 0), this._tableResizeObserver && (this._tableResizeObserver.disconnect(), this._tableResizeObserver = void 0);
  }
  _attachVisibilityObserver() {
    if (typeof IntersectionObserver > "u") {
      this._isCardVisible = !0;
      return;
    }
    this._visibilityObserver || (this._visibilityObserver = new IntersectionObserver((e) => {
      const t = e.find((s) => s.target === this);
      if (!t) return;
      const i = t.isIntersecting && t.intersectionRatio > 0;
      i !== this._isCardVisible && (this._isCardVisible = i, i && this._maybeRefreshOnVisible(), this._updateRefreshScheduling());
    }), this._visibilityObserver.observe(this));
  }
  _isVisibleForRefresh() {
    return this._isPageVisible && this._isCardVisible;
  }
  _clearRefreshTimer() {
    this._refreshTimer !== void 0 && (window.clearTimeout(this._refreshTimer), this._refreshTimer = void 0);
  }
  _getRegistryRefreshIntervalMs() {
    return this._config?.show_hidden_entities ? Vr : Ur;
  }
  _updateRefreshScheduling() {
    if (this._clearRefreshTimer(), !this._loaded || !this._isVisibleForRefresh()) return;
    const e = Date.now() - this._lastRegistryRefreshAt, t = this._getRegistryRefreshIntervalMs(), i = Math.max(t - e, 0);
    this._refreshTimer = window.setTimeout(() => {
      this._runScheduledRefresh();
    }, i);
  }
  _vibrate(e) {
    try {
      typeof navigator < "u" && typeof navigator.vibrate == "function" && (Array.isArray(e) ? navigator.vibrate([...e]) : navigator.vibrate(e));
    } catch {
    }
  }
  _hapticTap() {
    this._vibrate(_e.tap);
  }
  _hapticHoldStart() {
    this._vibrate(_e.holdStart);
  }
  _hapticHoldCommit() {
    this._vibrate(_e.holdCommit);
  }
  _hapticActionOutcome(e) {
    if (e === "switch_on") {
      this._vibrate(_e.actionOn);
      return;
    }
    if (e === "switch_off") {
      this._vibrate(_e.actionOff);
      return;
    }
    this._vibrate(_e.actionPress);
  }
  _hapticError() {
    this._vibrate(_e.error);
  }
  _ensureStickyResizeObserver() {
    if (typeof ResizeObserver > "u" || !this.renderRoot) return;
    const e = this.renderRoot.querySelector(".table-wrapper");
    e && (this._tableResizeObserver || (this._tableResizeObserver = new ResizeObserver(() => {
      this._applyStickyColumnOffsets();
    }), this._tableResizeObserver.observe(e)));
  }
  _applyStickyColumnOffsets() {
    if (!this.renderRoot) return;
    const e = this.renderRoot.querySelector(".table-wrapper");
    this._updateTableScrollState(e instanceof HTMLElement ? e : null);
    const t = this.renderRoot.querySelector("table");
    if (!t) return;
    const i = Array.from(t.querySelectorAll("[data-col-key]"));
    for (const c of i)
      c.classList.contains("sticky-start") || (c.style.left = ""), c.classList.contains("sticky-end") || (c.style.right = "");
    const s = Array.from(
      t.querySelectorAll("thead th[data-col-key]")
    );
    if (s.length === 0) return;
    const o = /* @__PURE__ */ new Map();
    for (const c of s) {
      const d = c.dataset.colKey;
      d && o.set(d, c.getBoundingClientRect().width);
    }
    let a = 0;
    for (const c of this._stickyStartColumnKeys) {
      const d = o.get(c) ?? 0;
      this._setStickyOffset(t, c, "start", a), a += d;
    }
    let l = 0;
    for (const c of [...this._stickyEndColumnKeys].reverse()) {
      const d = o.get(c) ?? 0;
      this._setStickyOffset(t, c, "end", l), l += d;
    }
  }
  _setStickyOffset(e, t, i, s) {
    const o = `[data-col-key="${t}"]`, a = Array.from(e.querySelectorAll(o));
    for (const l of a)
      i === "start" && l.classList.contains("sticky-start") && (l.style.left = `${s}px`), i === "end" && l.classList.contains("sticky-end") && (l.style.right = `${s}px`);
  }
  _maybeRefreshOnVisible() {
    if (!(!this._loaded || !this._isVisibleForRefresh() || !(Date.now() - this._lastRegistryRefreshAt >= this._getRegistryRefreshIntervalMs()) && !this._pendingVisibilityRefresh)) {
      if (this._loading) {
        this._pendingVisibilityRefresh = !0;
        return;
      }
      this._pendingVisibilityRefresh = !1, this._refreshRegistriesIncremental();
    }
  }
  async _runScheduledRefresh() {
    this._refreshTimer = void 0;
    try {
      if (!this._loaded || !this._isVisibleForRefresh() || !(Date.now() - this._lastRegistryRefreshAt >= this._getRegistryRefreshIntervalMs())) return;
      if (this._loading) {
        this._pendingVisibilityRefresh = !0;
        return;
      }
      await this._refreshRegistriesIncremental();
    } finally {
      this._updateRefreshScheduling();
    }
  }
  _looksLikeOmadaTracker(e) {
    return ui(e);
  }
  _buildIncrementalEntityCandidates(e, t) {
    const i = this._entityRegistry.filter((o) => o.config_entry_id === e).map((o) => o.entity_id), s = Object.values(this.hass?.states ?? {}).filter((o) => o.entity_id.startsWith("device_tracker.")).filter((o) => this._isOmadaDomain(t) ? this._looksLikeOmadaTracker(o) : o.attributes.source_type === "router").map((o) => o.entity_id);
    return Array.from(/* @__PURE__ */ new Set([...i, ...s]));
  }
  _mergeEntityRegistryFromResponse(e, t) {
    const i = new Map(this._entityRegistry.map((s) => [s.entity_id, s]));
    for (const s of e) {
      const o = t[s];
      if (!o || typeof o != "object") {
        i.delete(s);
        continue;
      }
      const a = {
        entity_id: typeof o.entity_id == "string" && o.entity_id.trim() ? o.entity_id : s,
        platform: typeof o.platform == "string" && o.platform.trim() ? o.platform : i.get(s)?.platform ?? "",
        config_entry_id: typeof o.config_entry_id == "string" ? o.config_entry_id : void 0,
        device_id: typeof o.device_id == "string" ? o.device_id : void 0,
        hidden_by: typeof o.hidden_by == "string" ? o.hidden_by : o.hidden_by === null ? null : void 0,
        disabled_by: typeof o.disabled_by == "string" ? o.disabled_by : o.disabled_by === null ? null : void 0,
        options: o.options && typeof o.options == "object" ? o.options : void 0
      };
      a.platform && i.set(s, a);
    }
    this._entityRegistry = [...i.values()];
  }
  async _refreshRegistriesIncremental() {
    if (!this.hass || this._loading) return;
    const e = this._selectedEntryId;
    if (e) {
      this._loading = !0;
      try {
        const t = this._resolveEntryDomain(e);
        try {
          if (t) {
            const l = (await this.hass.callWS({
              type: "config_entries/get",
              domain: t
            })).filter(
              (c) => st.has(c.domain)
            );
            if (l.length > 0) {
              const c = new Map(
                this._entries.map((d) => [d.entry_id, d])
              );
              l.forEach((d) => c.set(d.entry_id, d)), this._entries = [...c.values()], this._entries.forEach((d) => Et.set(d.entry_id, d.title));
            }
          }
        } catch {
        }
        const i = this._buildIncrementalEntityCandidates(e, t);
        if (i.length > 0)
          try {
            const a = await this.hass.callWS({
              type: "config/entity_registry/get_entries",
              entity_ids: i
            });
            this._mergeEntityRegistryFromResponse(i, a);
          } catch {
          }
        const s = new Set(this._deviceRegistry.map((a) => a.id));
        if (this._entityRegistry.some(
          (a) => a.config_entry_id === e && typeof a.device_id == "string" && !s.has(a.device_id)
        ))
          try {
            this._deviceRegistry = await this.hass.callWS({
              type: "config/device_registry/list"
            });
          } catch {
          }
        this._lastRegistryRefreshAt = Date.now();
      } finally {
        this._loading = !1, this._pendingVisibilityRefresh && this._maybeRefreshOnVisible(), this._updateRefreshScheduling();
      }
    }
  }
  async _loadRegistries() {
    if (!(!this.hass || this._loading || this._loaded)) {
      this._loading = !0, this._error = null;
      try {
        let e = null, t = null, i = null;
        try {
          e = await this.hass.callWS({ type: "config_entries/get" });
        } catch {
          if (this.hass.callApi)
            try {
              e = await this.hass.callApi(
                "GET",
                "config/config_entries/entry"
              );
            } catch {
              e = null;
            }
        }
        try {
          t = await this.hass.callWS({
            type: "config/entity_registry/list"
          });
        } catch {
          t = null;
        }
        try {
          i = await this.hass.callWS({
            type: "config/device_registry/list"
          });
        } catch {
          i = null;
        }
        e && (this._entryDomainById = new Map(
          e.map((s) => [s.entry_id, s.domain])
        ), this._entries = e.filter((s) => st.has(s.domain)), this._entries.forEach((s) => Et.set(s.entry_id, s.title))), t ? (this._entityRegistry = t, this._registryFailed = !1) : this._registryFailed = !0, i && (this._deviceRegistry = i), this._filtersLoaded || this._restoreFilters(this._selectedEntryId), !e && !t && (this._error = Ce(this.hass, "errors.lists")), this._loaded = !0, this._lastRegistryRefreshAt = Date.now();
      } catch {
        this._error = Ce(this.hass, "errors.lists");
      } finally {
        this._loading = !1, this._updateRefreshScheduling();
      }
    }
  }
  get _selectedEntryId() {
    if (this._config?.entry_id) return this._config.entry_id;
    const e = this._config?.entity_id;
    if (e && this._entityRegistry.length > 0)
      return this._entityRegistry.find((i) => i.entity_id === e)?.config_entry_id;
  }
  _resolveEntryDomain(e) {
    if (!e) return;
    const t = this._entries.find((o) => o.entry_id === e)?.domain;
    if (t) return t;
    const i = this._entityRegistry.filter((o) => o.config_entry_id === e);
    if (i.length === 0) return;
    const s = new Set(
      i.map((o) => o.platform ? String(o.platform).toLowerCase() : "").filter((o) => o.length > 0)
    );
    for (const o of ["omada", "tplink_omada", "omada_open_api", "tplink_router", "tplink_deco"])
      if (s.has(o)) return o;
  }
  _normalizeBandFilter(e) {
    if (typeof e != "string") return null;
    const t = e.trim().toLowerCase();
    return Fr.has(t) ? t : null;
  }
  _normalizeConnectionFilter(e) {
    if (typeof e != "string") return null;
    const t = e.trim().toLowerCase();
    return t === "lan" ? "wired" : Br.has(t) ? t : null;
  }
  _normalizeStatusFilter(e) {
    if (typeof e != "string") return null;
    const t = e.trim().toLowerCase();
    return zr.has(t) ? t : null;
  }
  _normalizeColumnFixed(e) {
    if (typeof e == "number")
      return e === 1 ? "start" : e === 2 ? "end" : void 0;
    if (typeof e != "string") return;
    const t = e.trim().toLowerCase();
    if (!(!t || t === Mt) && (t === "start" || t === "end"))
      return t;
  }
  _normalizeColumnName(e) {
    if (typeof e != "string") return;
    const t = e.trim();
    return t.length > 0 ? t : void 0;
  }
  _normalizeColumnMaxWidth(e) {
    if (typeof e == "number" && Number.isFinite(e) && e > 0)
      return `${e}px`;
    if (typeof e != "string") return;
    const t = e.trim();
    if (t) {
      if (/^\d+(\.\d+)?$/.test(t))
        return `${t}px`;
      if (!/[;{}]/.test(t) && /^[0-9a-zA-Z%._\-+/*(),\s]+$/.test(t))
        return t;
    }
  }
  _resolveConfiguredColumnLayoutFromInput(e, t) {
    if (!Array.isArray(e) || e.length === 0) return null;
    const i = /* @__PURE__ */ new Set(), s = [];
    for (const o of e) {
      let a, l, c, d;
      if (typeof o == "string")
        a = o;
      else if (o && typeof o == "object") {
        const f = o;
        a = f.key, l = f.fixed, c = f.name, d = f.max_width ?? f.maxWidth, a === void 0 && f[0] !== void 0 && (a = f[0], l = f[1], c = f[2], d = f[3]);
      } else
        continue;
      if (typeof a != "string") continue;
      const u = a.trim();
      if (!u || i.has(u) || !t.has(u)) continue;
      const p = this._normalizeColumnFixed(l), g = this._normalizeColumnName(c), _ = this._normalizeColumnMaxWidth(d), h = { key: u };
      p !== void 0 && (h.fixed = p), g !== void 0 && (h.name = g), _ !== void 0 && (h.max_width = _), s.push(h), i.add(u);
    }
    return s.length > 0 ? s : null;
  }
  _normalizeLegacyColumnsToLayout(e, t) {
    if (!Array.isArray(e) || e.length === 0) return [];
    const i = /* @__PURE__ */ new Set(), s = [];
    for (const o of e) {
      if (typeof o != "string") continue;
      const a = o.trim();
      !a || i.has(a) || !t.has(a) || (s.push({ key: a }), i.add(a));
    }
    return s;
  }
  _resolveConfiguredColumnLayout(e) {
    return this._resolveConfiguredColumnLayoutFromInput(this._config?.column_layout, e);
  }
  _resolveConfiguredDefaultFilters(e) {
    if (!e) return null;
    const t = e.default_filters ?? {}, i = (p) => typeof p == "string" && (p.trim().length === 0 || p.trim() === it) ? void 0 : p, s = e.default_filter_band !== void 0 ? e.default_filter_band : t.band, o = e.default_filter_connection !== void 0 ? e.default_filter_connection : t.connection, a = e.default_filter_status !== void 0 ? e.default_filter_status : t.status, l = i(s), c = i(o), d = i(a);
    return l !== void 0 || c !== void 0 || d !== void 0 ? {
      band: this._normalizeBandFilter(l) ?? ie.band,
      connection: this._normalizeConnectionFilter(c) ?? ie.connection,
      status: this._normalizeStatusFilter(d) ?? ie.status
    } : null;
  }
  _hasConfiguredDefaultFilters(e) {
    return this._resolveConfiguredDefaultFilters(e ?? this._config) !== null;
  }
  _initializeFilters(e) {
    const t = this._resolveConfiguredDefaultFilters(this._config);
    if (t) {
      this._filters = { ...t }, this._filtersLoaded = !0;
      return;
    }
    this._filtersLoaded = !1, e !== this._config?.entry_id && (this._filters = { ...ie }), this._restoreFilters(this._config?.entry_id);
  }
  _filterChanged(e) {
    const t = e.target;
    this._filter = t.value ?? "";
  }
  _parseRegexSearch(e) {
    if (e.length < 2 || !e.startsWith("/") || !e.endsWith("/")) return null;
    const t = e.slice(1, -1);
    if (!t) return null;
    try {
      return new RegExp(t, "i");
    } catch {
      return null;
    }
  }
  _searchValueToText(e) {
    if (e == null) return "";
    if (typeof e == "string") return e;
    if (typeof e == "number" || typeof e == "boolean") return String(e);
    if (Array.isArray(e))
      return e.map((t) => this._searchValueToText(t)).join(" ");
    if (typeof e == "object")
      try {
        return JSON.stringify(e);
      } catch {
        return "";
      }
    return String(e);
  }
  _buildRowSearchValues(e) {
    return Object.values(e).map((t) => this._searchValueToText(t)).filter((t) => t.length > 0);
  }
  _buildRowSearchText(e) {
    return this._buildRowSearchValues(e).join(" ");
  }
  _setFilter(e, t) {
    this._filters = { ...this._filters, [e]: t }, this._saveFilters();
  }
  _filterButtonClick(e) {
    const t = e.currentTarget, i = t.dataset.group, s = t.dataset.value;
    !i || s === void 0 || (this._hapticTap(), this._setFilter(i, s));
  }
  _filtersStorageKey(e) {
    return `tplink-router-card:filters:${e ?? this._selectedEntryId ?? "global"}`;
  }
  _restoreFilters(e) {
    if (!this._filtersLoaded) {
      if (this._hasConfiguredDefaultFilters()) {
        this._filtersLoaded = !0;
        return;
      }
      try {
        const t = localStorage.getItem(this._filtersStorageKey(e));
        if (!t) return;
        const i = JSON.parse(t);
        if (!i || typeof i != "object") return;
        const s = this._normalizeBandFilter(i.band) ?? ie.band, o = this._normalizeConnectionFilter(i.connection) ?? ie.connection, a = this._normalizeStatusFilter(i.status) ?? ie.status;
        this._filters = { band: s, connection: o, status: a }, this._filtersLoaded = !0;
      } catch {
      }
    }
  }
  _saveFilters() {
    if (!this._hasConfiguredDefaultFilters())
      try {
        localStorage.setItem(this._filtersStorageKey(), JSON.stringify(this._filters)), this._filtersLoaded = !0;
      } catch {
      }
  }
  _toggleExportButton(e) {
    e.preventDefault(), this._hapticTap(), this._showExportButton = !this._showExportButton;
  }
  _toggleSort(e, t) {
    this._hapticTap();
    const i = e.shiftKey, s = this._sorts.findIndex((c) => c.key === t), o = s >= 0 ? this._sorts[s] : null;
    let a = "asc";
    if (o && (a = o.direction === "asc" ? "desc" : null), !i) {
      this._sorts = a ? [{ key: t, direction: a }] : [];
      return;
    }
    const l = [...this._sorts];
    a ? s >= 0 ? l[s] = { key: t, direction: a } : l.push({ key: t, direction: a }) : s >= 0 && l.splice(s, 1), this._sorts = l;
  }
  _openSpeedTooltip(e, t) {
    const i = e.currentTarget;
    if (!i) return;
    this._speedTooltipHideTimer !== void 0 && (window.clearTimeout(this._speedTooltipHideTimer), this._speedTooltipHideTimer = void 0), this._speedTooltipOpenTimer !== void 0 && (window.clearTimeout(this._speedTooltipOpenTimer), this._speedTooltipOpenTimer = void 0);
    const s = i.getBoundingClientRect(), o = 180, a = 10, l = s.left + s.width / 2, c = o / 2 + a, d = window.innerWidth - o / 2 - a, p = {
      visible: !1,
      x: Math.max(c, Math.min(d, l)),
      y: s.top - 8,
      ...t
    };
    this._speedTooltip = p, this._speedTooltipOpenTimer = window.setTimeout(() => {
      this._speedTooltip = { ...p, visible: !0 }, this._speedTooltipOpenTimer = void 0;
    }, 160);
  }
  _closeSpeedTooltip() {
    this._speedTooltipOpenTimer !== void 0 && (window.clearTimeout(this._speedTooltipOpenTimer), this._speedTooltipOpenTimer = void 0), this._speedTooltip && (this._speedTooltip = { ...this._speedTooltip, visible: !1 }, this._speedTooltipHideTimer !== void 0 && window.clearTimeout(this._speedTooltipHideTimer), this._speedTooltipHideTimer = window.setTimeout(() => {
      this._speedTooltip = null, this._speedTooltipHideTimer = void 0;
    }, 200));
  }
  _showMoreInfo(e) {
    this._hapticTap(), this.dispatchEvent(
      new CustomEvent("hass-action", {
        detail: {
          config: {
            entity: e,
            tap_action: { action: "more-info" }
          },
          action: "tap"
        },
        bubbles: !0,
        composed: !0
      })
    );
  }
  _showDeviceInfo(e) {
    this.dispatchEvent(
      new CustomEvent("hass-more-info", {
        detail: { deviceId: e },
        bubbles: !0,
        composed: !0
      })
    );
  }
  _openUrl(e) {
    this._hapticTap(), window.open(e, "_blank", "noopener,noreferrer");
  }
  _navigateInApp(e) {
    this._hapticTap();
    const t = this.hass?.navigate;
    if (typeof t == "function") {
      t(e);
      return;
    }
    window.history.pushState(null, "", e), window.dispatchEvent(new Event("location-changed"));
  }
  _openDevicePage(e) {
    this._navigateInApp(`/config/devices/device/${e}`);
  }
  _isOmadaDomain(e) {
    return Zn(e);
  }
  _isRouterClientDomain(e) {
    return e === "tplink_router" || e === "tplink_deco";
  }
  _nameDeviceIconId(e, t) {
    if (t === "tplink_router" && !(this._config?.linked_client_icons_only && e.unlinkedClient))
      return e.linkedIconDeviceId ?? e.deviceId;
  }
  _isNameClickable(e, t) {
    return this._isOmadaDomain(t) ? !!e.deviceId : (this._isRouterClientDomain(t), !!e.entity_id);
  }
  _hasMeaningfulCellValue(e, t) {
    switch (t) {
      case "down":
        return e.downSpeed !== "—";
      case "up":
        return e.upSpeed !== "—";
      case "tx":
        return e.txRate !== "—";
      case "rx":
        return e.rxRate !== "—";
      case "downloaded":
        return e.downloaded !== "—";
      case "uploaded":
        return e.uploaded !== "—";
      case "online":
        return e.onlineTime !== "—";
      case "traffic":
        return e.trafficUsage !== "—";
      case "signal":
        return e.signal !== "—";
      case "signalStrength":
        return e.signalStrength !== "—";
      case "snr":
        return e.snr !== "—";
      case "powerSave":
        return e.powerSave !== "—";
      case "ssid":
        return e.ssid !== "—";
      case "connectedTo":
        return e.connectedTo !== "—";
      case "clients":
        return e.clientCount !== "—";
      case "cpu":
        return e.cpu !== "—";
      case "memory":
        return e.memory !== "—";
      case "uplink":
        return e.uplink !== "—";
      default:
        return !1;
    }
  }
  _findEntityByKeywords(e, t, i) {
    const s = i ? new Set(i) : null;
    for (const o of e) {
      const a = o.entity_id.split(".", 1)[0];
      if (s && !s.has(a)) continue;
      const l = `${o.entity_id} ${String(o.attributes.friendly_name ?? "")}`.toLowerCase();
      if (t.some((c) => l.includes(c)))
        return o.entity_id;
    }
  }
  _resolveShiftEntityForColumn(e, t, i) {
    if (!this._isOmadaDomain(this._resolveEntryDomain(i))) return null;
    const s = e.deviceId ? this._getStatesForDevice(i, e.deviceId) : this._getEntryStates(i).filter((o) => o.entity_id === e.entity_id);
    if (s.length === 0) return null;
    switch (t) {
      case "down":
        return this._findEntityByKeywords(
          s,
          ["rx_activity", "rx activity", "download"],
          ["sensor"]
        ) ?? null;
      case "up":
        return this._findEntityByKeywords(
          s,
          ["tx_activity", "tx activity", "upload"],
          ["sensor"]
        ) ?? null;
      case "tx":
        return this._findEntityByKeywords(
          s,
          ["tx_activity", "tx activity", "tx_rate", "tx rate"],
          ["sensor"]
        ) ?? null;
      case "rx":
        return this._findEntityByKeywords(
          s,
          ["rx_activity", "rx activity", "rx_rate", "rx rate"],
          ["sensor"]
        ) ?? null;
      case "online":
        return this._findEntityByKeywords(s, ["uptime"], ["sensor"]) ?? this._findEntityByKeywords(s, ["duration", "connected"], ["sensor"]) ?? null;
      case "traffic":
        return this._findEntityByKeywords(
          s,
          ["downloaded", "uploaded", "traffic"],
          ["sensor"]
        ) ?? null;
      case "downloaded":
        return this._findEntityByKeywords(s, ["downloaded"], ["sensor"]) ?? null;
      case "uploaded":
        return this._findEntityByKeywords(s, ["uploaded"], ["sensor"]) ?? null;
      case "signal":
        return this._findEntityByKeywords(s, ["rssi"], ["sensor"]) ?? this._findEntityByKeywords(s, ["signal"], ["sensor"]) ?? null;
      case "snr":
        return this._findEntityByKeywords(s, ["snr"], ["sensor"]) ?? null;
      case "signalStrength":
        return this._findEntityByKeywords(
          s,
          ["signal_strength", "signal strength"],
          ["sensor"]
        ) ?? null;
      case "powerSave":
        return this._findEntityByKeywords(
          s,
          ["power_save", "power save"],
          ["binary_sensor", "switch"]
        ) ?? null;
      case "ssid":
        return this._findEntityByKeywords(s, ["ssid"], ["sensor"]) ?? null;
      case "connectedTo":
        return this._findEntityByKeywords(
          s,
          ["connected_to", "connected to"],
          ["sensor"]
        ) ?? null;
      case "clients":
        return this._findEntityByKeywords(
          s,
          ["connected_clients", "connected clients", "client_num"],
          ["sensor"]
        ) ?? null;
      case "cpu":
        return this._findEntityByKeywords(s, ["cpu"], ["sensor"]) ?? null;
      case "memory":
        return this._findEntityByKeywords(s, ["memory", "mem_util", "mem usage"], ["sensor"]) ?? null;
      case "uplink":
        return this._findEntityByKeywords(
          s,
          ["uplink_device", "uplink device"],
          ["sensor"]
        ) ?? null;
      default:
        return null;
    }
  }
  _isShiftEntityCellClickable(e, t, i, s) {
    return this._isOmadaDomain(e) && Hr.has(t) && this._hasMeaningfulCellValue(i, t) && !!this._resolveShiftEntityForColumn(i, t, s);
  }
  _handleShiftEntityCellClick(e, t, i, s) {
    if (!(e.shiftKey || this._isShiftPressed) || e.target?.closest("button, a, input, select, textarea")) return;
    const a = this._resolveShiftEntityForColumn(t, i, s);
    a && (e.preventDefault(), e.stopPropagation(), this._showMoreInfo(a));
  }
  _handleNameClick(e, t, i) {
    if (this._isOmadaDomain(i)) {
      t.deviceId && this._openDevicePage(t.deviceId);
      return;
    }
    this._showMoreInfo(t.entity_id);
  }
  _getEntityRows() {
    if (!this.hass) return [];
    const e = this._selectedEntryId;
    if (!e) return [];
    const t = this._config?.resolve_access_point_clients === !0, i = `${t ? "ap" : "router"}:${e}`, s = Hn.get(i);
    if (this._loading && this._entityRegistry.length === 0 && !this._registryFailed && s)
      return s;
    const a = this._resolveEntryDomain(e);
    if (!a)
      return s || [];
    let l = [];
    if (this._isOmadaDomain(a))
      l = $r(
        this.hass.states,
        this._entityRegistry,
        this._deviceRegistry,
        e,
        this._registryFailed,
        this._config?.speed_unit ?? "MBps",
        {
          assumeWirelessClients: a === "tplink_omada",
          locale: this.hass.locale?.language ?? this.hass.language,
          connectedToFromViaDevice: a === "omada_open_api"
        }
      );
    else {
      const c = Do(
        this.hass.states,
        this._entityRegistry,
        e,
        this._registryFailed
      ), d = Io(c), u = new Map(
        this._entityRegistry.filter((h) => h.entity_id.startsWith("device_tracker.") && h.device_id).map((h) => [h.entity_id, h.device_id])
      ), p = this._getLinkedDeviceIndex(e), g = /* @__PURE__ */ new Set(), _ = a === "tplink_router" ? Mr(this._deviceRegistry, st) : void 0;
      if (l = Zo(
        Qo(
          c.map((h) => {
            const f = Jo(
              h,
              this._config?.speed_unit ?? "MBps",
              d
            ), v = u.get(h.entity_id), x = !!(v && _?.has(v)), R = a === "tplink_deco" && String(h.attributes.device_type ?? h.attributes.type ?? "").toLowerCase() === "deco", M = !f.meshRole && !x && !R;
            M && g.add(h.entity_id);
            const A = p.get(f.macNormalized), S = a === "tplink_router" && A ? Rr({ deviceId: v, linkedDeviceId: A.deviceId, meshRole: f.meshRole }, x) : null;
            return {
              ...f,
              deviceId: v,
              linkedDeviceId: M ? A?.deviceId : void 0,
              unlinkedClient: M && !A,
              linkedIconDeviceId: S?.linked ? S.deviceId : void 0,
              linkedDeviceName: A ? A.name || f.name : void 0,
              linkedIntegration: A?.integration
            };
          })
        )
      ), t) {
        const h = new Map(
          this._entityRegistry.map((f) => [f.entity_id, f.platform])
        );
        l = Or(l, this.hass.states, {
          platformOf: (f) => h.get(f),
          isClientRow: (f) => g.has(f.entity_id)
        });
      }
    }
    return (l.length > 0 || !this._loading) && Hn.set(i, l), l.length === 0 && s && this._loading ? s : l;
  }
  // The device of another integration that declares the MAC of a router client; rebuilt only
  // when a registry or the selected entry changes.
  _getLinkedDeviceIndex(e) {
    const t = this._linkedDeviceCache;
    if (t && t.devices === this._deviceRegistry && t.entities === this._entityRegistry && t.domains === this._entryDomainById && t.entryId === e)
      return t.index;
    const i = Ar(
      this._deviceRegistry,
      this._entityRegistry,
      this._entryDomainById,
      e,
      st
    );
    return this._linkedDeviceCache = {
      devices: this._deviceRegistry,
      entities: this._entityRegistry,
      domains: this._entryDomainById,
      entryId: e,
      index: i
    }, i;
  }
  _integrationTitle(e) {
    if (!e) return "";
    const t = this.hass?.localize?.(`component.${e}.title`);
    return t && t.length > 0 ? t : e;
  }
  _isGlobalCommonAction(e) {
    return e.includes("data fetching") || e.includes("scanning") || e.includes("wlan optimization") || e.includes("rf planning") || e.includes("ai optimization");
  }
  _getActionItems(e) {
    if (!this.hass || !e || this._entityRegistry.length === 0) return [];
    const t = this._entityRegistry.filter((c) => c.config_entry_id === e), i = new Map(t.map((c) => [c.entity_id, c])), s = new Map(this._deviceRegistry.map((c) => [c.id, c])), o = this._resolveEntryDomain(e), a = new Set(
      t.filter((c) => c.entity_id.startsWith("device_tracker.") && c.device_id).map((c) => c.device_id)
    );
    return t.map((c) => this.hass?.states[c.entity_id]).filter((c) => c !== void 0).filter((c) => this._shouldIncludeActionEntity(i.get(c.entity_id))).filter(
      (c) => c.entity_id.startsWith("switch.") || c.entity_id.startsWith("button.")
    ).map((c) => {
      const d = c.entity_id.split(".")[0], u = i.get(c.entity_id), p = u?.device_id ?? u?.entity_id, g = p ? s.get(p) : void 0, _ = It(
        String(c.attributes.friendly_name ?? c.entity_id),
        g?.name_by_user ?? g?.name
      ), h = `${c.entity_id} ${_}`.toLowerCase(), f = {
        domain: d,
        text: h,
        integrationDomain: o,
        deviceHasTracker: !!u?.device_id && a.has(u?.device_id),
        entityName: _,
        deviceName: g?.name_by_user ?? g?.name
      }, v = po(f), x = v === "block" && uo(f), R = bo(
        c.attributes.icon,
        d,
        v,
        h
      ), M = x ? c.state === "off" : c.state === "on", A = c.state !== "unavailable";
      return {
        entity_id: c.entity_id,
        domain: d,
        label: _,
        icon: R,
        isOn: M,
        available: A,
        requiresHold: ho(f, v),
        band: Kr(h),
        deviceId: p,
        deviceName: g?.name_by_user ?? g?.name,
        role: v,
        inverted: x
      };
    }).filter((c) => c !== null);
  }
  _collectInfrastructureActionDeviceIds(e) {
    const t = /* @__PURE__ */ new Map();
    for (const s of e) {
      if (!s.deviceId) continue;
      const o = t.get(s.deviceId) ?? [];
      o.push(`${s.entity_id} ${s.label}`.toLowerCase()), t.set(s.deviceId, o);
    }
    const i = /* @__PURE__ */ new Set();
    for (const [s, o] of t.entries())
      o.some(
        (l) => l.includes("reboot") || l.includes("restart") || l.includes(" radio") || l.includes("radio_") || l.includes("_radio") || l.includes("ssid") || l.includes("_wlan") || l.includes("guest wifi") || l.includes("iot wifi") || l.includes("wlan")
      ) && i.add(s);
    return i;
  }
  _getHeaderActionItems(e, t, i, s) {
    return e.map((o) => {
      if (o.domain === "service") return null;
      const a = oo(
        o.domain,
        o.entity_id,
        o.label,
        t
      );
      if (!a || !s.has(a.group)) return null;
      const l = `${o.entity_id} ${o.label}`.toLowerCase(), c = this._isGlobalCommonAction(l) || a.group === "scanning", d = o.deviceId ? i.has(o.deviceId) : !1;
      return !c && !d ? null : {
        ...o,
        ...a,
        isGlobalCommon: c
      };
    }).filter((o) => o !== null);
  }
  _getRowActionsByDevice(e) {
    const t = /* @__PURE__ */ new Map();
    for (const i of e) {
      if (!i.deviceId) continue;
      const s = `${i.entity_id} ${i.label}`.toLowerCase();
      if (this._isGlobalCommonAction(s)) continue;
      const o = t.get(i.deviceId) ?? [];
      o.push(i), t.set(i.deviceId, o);
    }
    for (const i of t.values())
      i.sort((s, o) => {
        const a = s.domain === o.domain ? 0 : s.domain === "button" ? -1 : 1;
        return a !== 0 ? a : ot(s.label, o.label);
      });
    return t;
  }
  _getServiceRowActions(e, t, i) {
    return this.hass?.callService ? So(
      t,
      e,
      i,
      Ce(this.hass, "actions.reconnectClient")
    ) : /* @__PURE__ */ new Map();
  }
  _buildActionDeviceOptions(e) {
    return Co(e, this._deviceRegistry);
  }
  _hasVisibleFalseFlag(e, t = 0) {
    if (!e || t > 4) return !1;
    if (Array.isArray(e))
      return e.some((s) => this._hasVisibleFalseFlag(s, t + 1));
    if (typeof e != "object") return !1;
    const i = e;
    return "visible" in i && i.visible === !1 ? !0 : Object.values(i).some((s) => this._hasVisibleFalseFlag(s, t + 1));
  }
  _isEntityHidden(e) {
    return e ? typeof e.hidden_by == "string" && e.hidden_by.trim().length > 0 ? !0 : this._hasVisibleFalseFlag(e.options) : !1;
  }
  _shouldIncludeActionEntity(e) {
    return this._config?.show_hidden_entities ? !0 : !this._isEntityHidden(e);
  }
  _actionDeviceChanged(e) {
    const i = e.target.value?.trim();
    this._hapticTap(), this._selectedActionDeviceId = i || null;
  }
  _updateTableScrollState(e) {
    if (!e) return;
    const t = this._stickyStartColumnKeys.length > 0 && e.scrollLeft > 1, i = Math.max(e.scrollWidth - e.clientWidth, 0), s = this._stickyEndColumnKeys.length > 0 && e.scrollLeft < i - 1;
    t !== this._tableScrolledLeft && (this._tableScrolledLeft = t), s !== this._tableScrolledRight && (this._tableScrolledRight = s);
  }
  _handleTableScroll(e) {
    const t = e.currentTarget;
    this._updateTableScrollState(t);
  }
  _getRouterEntityId(e) {
    if (!e || this._entityRegistry.length === 0 || !this.hass) return;
    const t = this._entityRegistry.filter((l) => l.config_entry_id === e), i = t.filter(
      (l) => !l.entity_id.startsWith("device_tracker.")
    ), o = (i.length > 0 ? i : t).map((l) => this.hass?.states[l.entity_id]).filter((l) => l !== void 0).map((l) => l.entity_id), a = (l) => l.find((c) => /(router|device|status|wan)/i.test(c)) ?? l[0];
    return a(o.filter((l) => l.startsWith("sensor."))) || a(o.filter((l) => l.startsWith("switch."))) || a(o.filter((l) => l.startsWith("button."))) || a(o.filter((l) => l.startsWith("device_tracker."))) || o[0];
  }
  async _handleAction(e) {
    if (!this.hass?.callService || !e.available) return "button_press";
    if (e.domain === "service")
      return e.service && await this._callServiceWithRetry(
        e.service.domain,
        e.service.service,
        e.service.data
      ), "button_press";
    if (e.domain === "button")
      return await this._callServiceWithRetry("button", "press", { entity_id: e.entity_id }), "button_press";
    const i = (e.inverted ? !e.isOn : e.isOn) ? "turn_off" : "turn_on";
    return await this._callServiceWithRetry("switch", i, { entity_id: e.entity_id }), i === "turn_on" ? "switch_on" : "switch_off";
  }
  async _callServiceWithRetry(e, t, i) {
    if (this.hass?.callService)
      try {
        await this.hass.callService(e, t, i);
      } catch (s) {
        if ((s instanceof Error ? s.message : typeof s == "string" ? s : typeof s == "object" && s !== null && "message" in s ? String(s.message ?? "") : "").toLowerCase().includes("session is closed")) {
          await new Promise((a) => {
            window.setTimeout(a, 300);
          }), await this.hass.callService(e, t, i);
          return;
        }
        throw s;
      }
  }
  _invokeAction(e, t) {
    t?.fromHold || this._hapticTap(), this._handleAction(e).then((i) => {
      this._hapticActionOutcome(i);
    }).catch((i) => {
      this._hapticError(), console.error("[tplink-router-card] action failed", {
        entity_id: e.entity_id,
        domain: e.domain,
        kind: e.role,
        error: i
      });
    });
  }
  _getActionRenderMode(e) {
    const t = e === "header" ? this._config?.header_action_render : this._config?.row_action_render;
    return t === "icon" || t === "name" || t === "icon_name" ? t : "icon";
  }
  _renderMeshSignalBars(e, t) {
    const i = Math.max(1, Math.min(5, t ?? 5)), s = Math.max(0, Math.min(i, Math.round(e))), o = Oo(s, i);
    return Array.from({ length: i }, (a, l) => {
      const c = `height:${40 + 60 * (l + 1) / i}%`;
      return l < s ? m`<span class="signal-level-bar" style=${`${c};background:${o}`}></span>` : m`<span class="signal-level-bar unfilled" style=${c}></span>`;
    });
  }
  _renderActionButtonContent(e, t) {
    const i = e.band === "2g" ? "2.4" : e.band?.replace("g", ""), s = !!(e.band && i);
    return t === "icon" ? m`
        <span class="action-icon-wrap">
          <ha-icon .icon=${e.icon}></ha-icon>
          ${s ? m`<span class="band-badge">${i}</span>` : ""}
        </span>
      ` : t === "name" ? m`<span class="action-name" title=${e.label}>${e.label}</span>` : m`
      <span class="action-icon-wrap">
        <ha-icon .icon=${e.icon}></ha-icon>
        ${s ? m`<span class="band-badge">${i}</span>` : ""}
      </span>
      <span class="action-separator">|</span>
      <span class="action-name" title=${e.label}>${e.label}</span>
    `;
  }
  _getEntryStates(e) {
    return !e || !this.hass ? [] : this._entityRegistry.filter((i) => i.config_entry_id === e).map((i) => this.hass?.states[i.entity_id]).filter((i) => i !== void 0);
  }
  _getDeviceIdForEntity(e) {
    return this._entityRegistry.find((t) => t.entity_id === e)?.device_id;
  }
  _findDeviceIdByIp(e, t) {
    const i = (s) => typeof s == "string" && s.trim() !== "" && s.trim() === t;
    for (const s of e) {
      const o = s.attributes;
      if ([
        o.ip,
        o.ip_address,
        o.local_ip,
        o.router_ip,
        o.wan_ip,
        o.host,
        o.hostname,
        o.host_name,
        s.state
      ].some(i)) {
        const l = this._getDeviceIdForEntity(s.entity_id);
        if (l) return l;
      }
    }
  }
  _getStatesForDevice(e, t) {
    return !e || !t || !this.hass ? [] : this._entityRegistry.filter(
      (s) => s.config_entry_id === e && s.device_id === t
    ).map((s) => this.hass?.states[s.entity_id]).filter((s) => s !== void 0);
  }
  _getRouterDevice(e) {
    if (!e || this._entityRegistry.length === 0) return;
    const t = Fo(this._entityRegistry, e).map((c) => this._deviceRegistry.find((d) => d.id === c)).filter((c) => c !== void 0);
    if (t.length === 0) return;
    const i = this._entries.find((c) => c.entry_id === e)?.title ?? "", s = t.find((c) => c.configuration_url);
    if (s) return s;
    const o = t.find(
      (c) => (c.manufacturer ?? "").toLowerCase().includes("tp")
    );
    if (o) return o;
    const a = t.find(
      (c) => (c.model ?? "").toLowerCase().includes("archer")
    );
    if (a) return a;
    const l = t.find((c) => {
      const d = (c.name_by_user ?? c.name ?? "").toLowerCase();
      return i && d.includes(i.toLowerCase());
    });
    return l || t[0];
  }
  _getPublicIp(e) {
    for (const t of e) {
      const i = t.entity_id.toLowerCase(), s = t.attributes, o = [
        typeof s.public_ip == "string" ? s.public_ip : null,
        typeof s.wan_ip == "string" ? s.wan_ip : null,
        typeof s.wan_ipaddr == "string" ? s.wan_ipaddr : null,
        typeof s.external_ip == "string" ? s.external_ip : null,
        typeof s.internet_ip == "string" ? s.internet_ip : null,
        typeof s.ip == "string" ? s.ip : null,
        typeof t.state == "string" ? t.state : null
      ].filter(Boolean);
      if (i.includes("public") || i.includes("wan") || i.includes("external")) {
        const a = o.find((l) => pt(l));
        if (a) return a;
      }
    }
  }
  _getRouterStats(e) {
    const t = (a) => {
      const l = w(a);
      if (l !== null) return l;
      if (typeof a == "string") {
        const c = a.match(/-?\d+(\.\d+)?/);
        if (c) {
          const d = Number(c[0]);
          return Number.isFinite(d) ? d : null;
        }
      }
      return null;
    }, i = (a) => {
      for (const l of e) {
        const c = l.entity_id.toLowerCase();
        if (!a.some((p) => c.includes(p))) continue;
        const d = l.attributes, u = t(l.state) ?? t(d.value) ?? t(d.native_value) ?? t(d.state);
        if (u !== null) return u;
      }
      return null;
    }, s = i(["cpu"]), o = i(["mem", "memory", "ram"]);
    return {
      cpu: s !== null ? `${s.toFixed(0)}%` : void 0,
      mem: o !== null ? `${o.toFixed(0)}%` : void 0
    };
  }
  _findAttr(e, t) {
    for (const i of e) {
      const s = i.attributes;
      for (const o of t) {
        const a = s[o];
        if (typeof a == "string" && a.trim().length > 0) return a.trim();
        if (typeof a == "number" && Number.isFinite(a)) return String(a);
      }
    }
  }
  _normalizeUrl(e) {
    if (!e) return;
    const t = e.trim();
    if (t) {
      if (t.startsWith("http://") || t.startsWith("https://")) return t;
      if (pt(t)) return `http://${t}`;
    }
  }
  _getLocalUrl(e, t, i) {
    const s = Vn(e);
    if (s) return `http://${s}`;
    const o = this._normalizeUrl(t?.configuration_url);
    if (o) return o;
    const a = this._findAttr(i, [
      "configuration_url",
      "router_url",
      "url",
      "host",
      "ip",
      "ip_address",
      "router_ip",
      "local_ip"
    ]), l = this._normalizeUrl(a);
    return l || this._normalizeUrl(e);
  }
  _getRouterDetails(e, t) {
    const i = t?.model ?? this._findAttr(e, ["model", "router_model", "device_model", "product_model"]), s = t?.manufacturer ?? this._findAttr(e, ["manufacturer", "vendor", "brand"]), o = t?.sw_version ?? this._findAttr(e, ["sw_version", "firmware", "firmware_version", "fw_version"]), a = t?.hw_version ?? this._findAttr(e, ["hw_version", "hardware", "hardware_version"]), l = t?.connections?.find((c) => c[0].toLowerCase().includes("mac"))?.[1] ?? this._findAttr(e, ["mac", "mac_address", "router_mac", "wan_mac"]);
    return { model: i, manufacturer: s, swVersion: o, hwVersion: a, mac: l };
  }
  _buildDebugExportPayload() {
    const e = this._selectedEntryId, t = e ? this._entries.find((d) => d.entry_id === e) : void 0, i = this._resolveEntryDomain(e), s = e ? this._entityRegistry.filter((d) => d.config_entry_id === e) : this._entityRegistry, o = new Set(
      s.map((d) => d.device_id).filter((d) => typeof d == "string" && d.length > 0)
    ), a = this._deviceRegistry.filter((d) => o.has(d.id)), l = s.map((d) => this.hass?.states[d.entity_id]).filter((d) => d !== void 0), c = this._getEntityRows();
    return {
      meta: {
        card: "ha-tplink-router-card",
        version: Pr,
        exported_at: (/* @__PURE__ */ new Date()).toISOString(),
        selected_adapter: this._isOmadaDomain(i) ? "omada" : i === "tplink_deco" ? "tplink_deco" : "tplink_router"
      },
      selection: {
        entry_id: e ?? null,
        entry_title: t?.title ?? null,
        entry_domain: i ?? null
      },
      ui_state: {
        search: this._filter,
        filters: this._filters,
        sorts: this._sorts
      },
      config: this._config ?? null,
      capture_summary: {
        rows: c.length,
        entity_registry: s.length,
        device_registry: a.length,
        states: l.length
      },
      rows: c,
      entity_registry: s,
      device_registry: a,
      states: l
    };
  }
  _downloadDebugExport() {
    this._hapticTap();
    const e = Gs(this._buildDebugExportPayload(), {
      limits: {
        maxDepth: 8,
        maxNodes: 3e4,
        maxArrayLength: 4e3,
        maxObjectKeys: 300,
        maxStringLength: 2e3
      }
    }), t = new Blob([JSON.stringify(e, null, 2)], { type: "application/json" }), i = URL.createObjectURL(t), s = document.createElement("a"), o = (/* @__PURE__ */ new Date()).toISOString().replace(/[:.]/g, "-");
    s.href = i, s.download = `tplink-router-card-export-${o}.json`, document.body.appendChild(s), s.click(), s.remove(), URL.revokeObjectURL(i);
  }
  _startHold(e, t) {
    if (!t.requiresHold || !t.available) return;
    e.preventDefault(), e.stopPropagation(), this._hapticHoldStart();
    const i = t.entity_id;
    this._holdAnimationIds[i] && (cancelAnimationFrame(this._holdAnimationIds[i]), delete this._holdAnimationIds[i]), this._holdTimers[i] && (window.clearTimeout(this._holdTimers[i]), delete this._holdTimers[i]), this._holdStates[i] = { progress: 0, completed: !1 }, this.requestUpdate();
    const s = performance.now(), o = () => {
      const a = performance.now() - s, l = Math.min(a / Pn, 1);
      if (this._holdStates[i] = { progress: l, completed: l >= 1 }, this.requestUpdate(), l >= 1) {
        delete this._holdAnimationIds[i], this._hapticHoldCommit(), this._invokeAction(t, { fromHold: !0 }), this._holdTimers[i] = window.setTimeout(() => {
          this._holdStates[i] = { progress: 0, completed: !1 }, this.requestUpdate(), delete this._holdTimers[i];
        }, 820);
        return;
      }
      this._holdAnimationIds[i] = requestAnimationFrame(o);
    };
    this._holdAnimationIds[i] = requestAnimationFrame(o);
  }
  _cancelHold(e, t) {
    if (!t.requiresHold) return;
    e.preventDefault(), e.stopPropagation();
    const i = t.entity_id;
    this._holdStates[i]?.completed || (this._holdAnimationIds[i] && (cancelAnimationFrame(this._holdAnimationIds[i]), delete this._holdAnimationIds[i]), this._holdTimers[i] && (window.clearTimeout(this._holdTimers[i]), delete this._holdTimers[i]), this._holdStates[i]?.progress && (this._holdStates[i] = { progress: 0, completed: !1 }, this.requestUpdate()));
  }
  render() {
    if (!this._config) return m``;
    const e = (r, y) => Ce(this.hass, r, y), t = this._selectedEntryId, i = t ? this._entries.find((r) => r.entry_id === t) : void 0, s = t ? Et.get(t) : void 0, o = this._resolveEntryDomain(t), a = this._getEntityRows(), l = this._getActionItems(t), c = this._collectInfrastructureActionDeviceIds(l), d = this._getHeaderActionItems(
      l,
      o,
      c,
      so(this._config?.header_action_groups)
    ), u = this._getRowActionsByDevice(l), p = this._getServiceRowActions(t, o, a), g = (r) => (r.deviceId ? u.get(r.deviceId)?.length ?? 0 : 0) + (p.get(r.entity_id)?.length ?? 0), _ = t ? this._entityRegistry.filter((r) => r.config_entry_id === t) : [], h = o === "tplink_router" && !this._loading && !this._registryFailed && _.length > 0 && !_.some((r) => r.entity_id.startsWith("device_tracker.")), f = this._loading || this._registryFailed ? 0 : vo(_), x = (o === "omada" ? a.filter(
      (r) => r.entity_id.startsWith("device_tracker.") && !["Access Point", "Gateway", "Switch", "Controller"].includes(r.deviceType ?? "")
    ).length : 0) === 100, R = new Set(a.map((r) => r.bandType).filter((r) => r !== "unknown")), M = new Set(
      a.map((r) => r.connectionType).filter((r) => r !== "unknown")
    ), A = [
      "all",
      ...["2g", "5g", "6g"].filter((r) => R.has(r))
    ], S = [
      "all",
      ...["wifi", "wired", "iot", "guest"].filter(
        (r) => M.has(r)
      )
    ], ae = a.some((r) => r.isOnline), J = a.some((r) => !r.isOnline), B = [
      "all",
      ...ae ? ["online"] : [],
      ...J ? ["offline"] : []
    ], H = A.includes(this._filters.band) ? this._filters.band : "all", z = S.includes(
      this._filters.connection
    ) ? this._filters.connection : "all", W = B.includes(this._filters.status) ? this._filters.status : "all", Z = this._filter.trim(), Q = this._parseRegexSearch(Z), ee = Z.toLowerCase(), le = X(ee), K = !Q && ee.length > 1 && Wr(ee), P = a.filter((r) => {
      const y = this._buildRowSearchValues(r), k = y.join(" ");
      if (Z) {
        if (Q) {
          if (!y.some(($) => (Q.lastIndex = 0, Q.test($)))) return !1;
        } else if (K) {
          if (!r.macNormalized.includes(le)) return !1;
        } else if (!k.toLowerCase().includes(ee)) return !1;
      }
      const E = H;
      if (E !== "all" && r.bandType !== E) return !1;
      const L = z, N = r.connectionType;
      if (L !== "all" && N !== L) return !1;
      const F = W;
      return !(F !== "all" && (F === "online" && !r.isOnline || F === "offline" && r.isOnline));
    }), G = [
      { key: "name", label: e("columns.name"), sort: (r) => r.nameRaw },
      { key: "status", label: e("columns.status"), sort: (r) => r.statusValue },
      {
        key: "connection",
        label: e("columns.connection"),
        sort: (r) => r.connection
      },
      {
        key: "band",
        label: e("columns.band"),
        sort: (r) => r.isOnline ? r.connectionType === "wired" ? 0 : r.bandType === "2g" ? 1 : r.bandType === "5g" ? 2 : r.bandType === "6g" ? 3 : r.connectionType === "wifi" ? 4 : null : null
      },
      { key: "ssid", label: e("columns.ssid"), sort: (r) => r.ssid },
      {
        key: "apName",
        label: e("columns.apName"),
        sort: (r) => r.apNameValue
      },
      {
        key: "connectedTo",
        label: e("columns.connectedTo"),
        sort: (r) => r.connectedTo
      },
      { key: "ip", label: e("columns.ip"), sort: (r) => xo(r.ip) },
      { key: "mac", label: e("columns.mac"), sort: (r) => r.mac },
      {
        key: "hostname",
        label: e("columns.hostname"),
        sort: (r) => r.hostname
      },
      { key: "vendor", label: e("columns.vendor"), sort: (r) => r.vendor },
      {
        key: "linkedDevice",
        label: e("columns.linkedDevice"),
        sort: (r) => r.linkedDeviceId ? r.linkedDeviceName ?? null : null
      },
      {
        key: "packetsSent",
        label: e("columns.packetsSent"),
        sort: (r) => r.packetsSentValue
      },
      {
        key: "packetsReceived",
        label: e("columns.packetsReceived"),
        sort: (r) => r.packetsReceivedValue
      },
      {
        key: "down",
        label: e("columns.down"),
        sort: (r) => r.isOnline ? r.downSpeedValue : null
      },
      {
        key: "up",
        label: e("columns.up"),
        sort: (r) => r.isOnline ? r.upSpeedValue : null
      },
      {
        key: "tx",
        label: e("columns.tx"),
        sort: (r) => r.isOnline ? r.txRateValue : null
      },
      {
        key: "rx",
        label: e("columns.rx"),
        sort: (r) => r.isOnline ? r.rxRateValue : null
      },
      {
        key: "online",
        label: e("columns.online"),
        sort: (r) => r.onlineTimeValue
      },
      {
        key: "lastSeen",
        label: e("columns.lastSeen"),
        sort: (r) => r.lastSeenValue
      },
      {
        key: "downloaded",
        label: e("columns.downloaded"),
        sort: (r) => r.downloadedValue
      },
      {
        key: "uploaded",
        label: e("columns.uploaded"),
        sort: (r) => r.uploadedValue
      },
      {
        key: "traffic",
        label: e("columns.traffic"),
        sort: (r) => r.trafficUsageValue
      },
      {
        key: "signal",
        label: e("columns.signal"),
        sort: (r) => Lt(r) ? r.signalValue : null
      },
      {
        key: "signalStrength",
        label: e("columns.signalStrength"),
        sort: (r) => Lt(r) ? r.signalStrengthValue : null
      },
      {
        key: "snr",
        label: e("columns.snr"),
        sort: (r) => Lt(r) ? r.snrValue : null
      },
      {
        key: "channel",
        label: e("columns.channel"),
        sort: (r) => r.channelValue
      },
      {
        key: "wifiMode",
        label: e("columns.wifiMode"),
        sort: (r) => r.wifiModeValue
      },
      {
        key: "powerSave",
        label: e("columns.powerSave"),
        sort: (r) => r.powerSaveValue
      },
      {
        key: "deviceType",
        label: e("columns.deviceType"),
        sort: (r) => r.deviceType
      },
      {
        key: "deviceModel",
        label: e("columns.deviceModel"),
        sort: (r) => r.deviceModel
      },
      {
        key: "deviceFirmware",
        label: e("columns.deviceFirmware"),
        sort: (r) => r.deviceFirmware
      },
      {
        key: "deviceStatus",
        label: e("columns.deviceStatus"),
        sort: (r) => r.deviceStatus
      },
      {
        key: "clients",
        label: e("columns.clients"),
        sort: (r) => r.clientCountValue
      },
      { key: "cpu", label: e("columns.cpu"), sort: (r) => r.cpuValue },
      { key: "memory", label: e("columns.memory"), sort: (r) => r.memoryValue },
      { key: "uplink", label: e("columns.uplink"), sort: (r) => r.uplink },
      {
        key: "actions",
        label: e("columns.actions"),
        sort: (r) => {
          const y = g(r);
          return y > 0 ? y : null;
        }
      }
    ], V = Array.isArray(this._config?.columns) ? this._config.columns : [], ce = Array.isArray(this._config?.column_layout) ? this._config.column_layout.map((r) => r && typeof r == "object" ? r.key : void 0).filter((r) => typeof r == "string") : [], de = /* @__PURE__ */ new Set([
      "name",
      ...io(o),
      ...V,
      ...ce
    ]), te = new Map(G.map((r) => [r.key, r])), ue = fo(
      G.map((r) => r.key),
      de,
      o
    ), be = this._config?.columns && this._config.columns.length > 0 ? this._config.columns : ue, ve = Array.from(new Set(be)).filter((r) => de.has(r)).map((r) => ({ key: r })), Me = (this._resolveConfiguredColumnLayout(de) ?? ve).map((r) => {
      const y = te.get(r.key);
      return y ? {
        ...r,
        col: y
      } : null;
    }).filter((r) => r !== null), he = Me.length > 0 ? Me : ue.map((r) => {
      const y = te.get(r);
      return y ? { key: r, fixed: void 0, name: void 0, max_width: void 0, col: y } : null;
    }).filter((r) => r !== null), we = he.map((r) => r.col);
    this._stickyStartColumnKeys = he.filter((r) => r.fixed === "start").map((r) => r.key), this._stickyEndColumnKeys = he.filter((r) => r.fixed === "end").map((r) => r.key);
    const ke = this._stickyStartColumnKeys[this._stickyStartColumnKeys.length - 1], Xe = this._stickyEndColumnKeys[0], vt = new Set(we.map((r) => r.key)), Ee = this._sorts.filter((r) => vt.has(r.key)), Je = [...P].sort((r, y) => {
      for (const k of Ee) {
        const E = te.get(k.key);
        if (!E) continue;
        const L = E.sort(r), N = E.sort(y), F = Un(L), q = Un(N);
        if (F && q) continue;
        if (F) return 1;
        if (q) return -1;
        const $ = ot(L, N);
        if ($ !== 0) return k.direction === "asc" ? $ : -$;
      }
      return 0;
    }), wt = a.filter((r) => r.isOnline).length, jt = !!this._config?.txrx_color, qt = !!this._config?.updown_color, yi = a.filter((r) => r.isOnline).map((r) => r.upSpeedValue).filter((r) => typeof r == "number" && Number.isFinite(r)), bi = a.filter((r) => r.isOnline).map((r) => r.downSpeedValue).filter((r) => typeof r == "number" && Number.isFinite(r)), vi = In(
      yi,
      this._config?.upload_speed_color_max
    ), wi = In(
      bi,
      this._config?.download_speed_color_max
    ), Yt = (r, y, k, E) => {
      if (r === null || !Number.isFinite(r) || r <= 0) return y;
      const L = Math.max(k, 1), F = {
        percent: Math.max(0, Math.min(100, r / L * 100)).toFixed(1),
        transfer: Ft(r * 1e6 / 8, "MBps"),
        mbps: Dn(r),
        max: Dn(L)
      };
      return m`
        <span
          class="speed-value"
          @mouseenter=${(q) => this._openSpeedTooltip(q, F)}
          @mouseleave=${() => this._closeSpeedTooltip()}
        >
          ${E ? m`<span class="rate ${Dr(r, 0, L)}">${y}</span>` : y}
        </span>
      `;
    }, Xt = Math.max(1, Math.round(Pn / 1e3)), Ze = this._getActionRenderMode("header"), kt = this._getActionRenderMode("row"), Le = this._getRouterEntityId(t), Qe = i?.title ?? s, Jt = this._getEntryStates(t).filter(
      (r) => !r.entity_id.startsWith("device_tracker.")
    ), Zt = Le ? this._getDeviceIdForEntity(Le) : void 0, Qt = Vn(Qe), en = Qt ? this._findDeviceIdByIp(Jt, Qt) : void 0, xe = (Zt ? this._deviceRegistry.find((r) => r.id === Zt) : void 0) ?? (en ? this._deviceRegistry.find((r) => r.id === en) : void 0) ?? this._getRouterDevice(t), tn = this._getStatesForDevice(t, xe?.id), et = tn.length > 0 ? tn.filter((r) => !r.entity_id.startsWith("device_tracker.")) : Jt, Ne = this._getLocalUrl(Qe, xe, et), nn = this._getPublicIp(et), ki = this._getRouterStats(et), j = this._getRouterDetails(et, xe), xi = [
      j.model ?? null,
      j.manufacturer ? `by ${j.manufacturer}` : null,
      j.swVersion ? `Firmware: ${j.swVersion}` : null,
      j.hwVersion ? `Hardware: ${j.hwVersion}` : null,
      j.mac ? `MAC: ${j.mac}` : null
    ].filter(Boolean).join(`
`), xt = this._isOmadaDomain(o), sn = e(xt ? "card.controllerLabel" : "card.routerLabel"), Si = t ? `${sn}: ${xt ? Qe ?? t : Ne ?? Qe ?? t}` : e(xt ? "card.controllerNotSelected" : "card.routerNotSelected"), $i = !!this._config?.hide_header, Ci = !!this._config?.hide_filter_section, on = A.length > 1, rn = S.length > 1, an = B.length > 1, Ti = on || rn || an, Oe = this._buildActionDeviceOptions(d), fe = Oe.find((r) => r.deviceId === this._selectedActionDeviceId)?.deviceId ?? Oe[0]?.deviceId, ln = Oe.find((r) => r.deviceId === fe)?.deviceName ?? xe?.name_by_user ?? xe?.name, St = fe ?? xe?.id, Ai = ln ? e("actions.goToDevice", { name: ln }) : e("actions.router"), cn = fe ? this._getStatesForDevice(t, fe) : [], Se = cn.length > 0 ? this._getRouterStats(cn) : ki, Ri = d.filter((r) => r.isGlobalCommon || !fe ? !0 : r.deviceId === fe), Mi = ct.map((r) => ({
      group: r,
      items: Ri.filter((y) => y.group === r).sort((y, k) => {
        if (y.band || k.band)
          return ot(Bn[y.band ?? "2g"], Bn[k.band ?? "2g"]);
        const E = zn(y) - zn(k);
        return E !== 0 ? E : ot(y.label, k.label);
      })
    })).filter((r) => r.items.length > 0), Ei = this._config?.shift_click_underline !== !1, Li = Ze === "icon" ? "action-group" : "action-group action-group--wide", Ni = (r) => {
      const y = this._holdStates[r.entity_id] ?? { progress: 0, completed: !1 };
      return m`
        <button
          class="icon-toggle ${Ze === "icon_name" ? "with-label" : Ze === "name" ? "name-only" : ""} ${y.progress > 0 ? "holding" : ""} ${y.completed ? "completed" : ""}"
          data-kind=${r.kind}
          data-group=${r.group}
          data-role=${r.role ?? "toggle"}
          data-state=${r.isOn ? "on" : "off"}
          title=${r.requiresHold ? e("actions.holdWithLabel", { seconds: Xt, label: r.label }) : r.label}
          style=${`--hold-progress:${y.progress}`}
          ?disabled=${!r.available}
          @pointerdown=${(k) => this._startHold(k, r)}
          @pointerup=${(k) => this._cancelHold(k, r)}
          @pointerleave=${(k) => this._cancelHold(k, r)}
          @pointercancel=${(k) => this._cancelHold(k, r)}
          @click=${(k) => {
        if (k.shiftKey) {
          this._showMoreInfo(r.entity_id);
          return;
        }
        if (r.requiresHold) {
          k.preventDefault();
          return;
        }
        this._invokeAction(r);
      }}
        >
          ${this._renderActionButtonContent(r, Ze)}
        </button>
      `;
    }, Oi = [
      this._isShiftPressed ? "shift-mode" : "",
      Ei ? "shift-underline-enabled" : "shift-underline-disabled"
    ].filter((r) => r.length > 0).join(" ");
    return m`
      <ha-card class=${Oi}>
        <div class="header ${$i ? "hidden" : ""}">
          <div class="title">
            <div
              class="title-main"
              @dblclick=${this._toggleExportButton}
            >
              <h2>${this._config.title ?? e("card.title")}</h2>
              ${this._showExportButton ? m`
                    <button
                      class="title-export-button"
                      title=${e("card.debugExport")}
                      @click=${(r) => {
      r.preventDefault(), r.stopPropagation(), this._downloadDebugExport();
    }}
                    >
                      <ha-icon icon="mdi:download"></ha-icon>
                    </button>
                  ` : ""}
            </div>
            <div class="actions">
              ${Oe.length > 1 ? m`
                    <select
                      class="action-device-select"
                      .value=${fe ?? ""}
                      @change=${this._actionDeviceChanged}
                      title=${e("actions.targetDevice")}
                    >
                      ${Oe.map(
      (r) => m`
                          <option value=${r.deviceId}>${r.deviceName}</option>
                        `
    )}
                    </select>
                  ` : T}
              ${Mi.map(
      ({ group: r, items: y }) => m`
                    <div
                      class=${Li}
                      data-group=${r}
                      title=${e(`actions.groups.${r}`)}
                    >
                      ${y.map((k) => Ni(k))}
                    </div>
                  `
    )}
            </div>
          </div>

          <div class="router-row">
            <div class="router-left">
              <span class="router-label">
                ${t && Ne ? m`
                      ${sn}:
                      <a
                        class="router-link"
                        href=${Ne}
                        target="_blank"
                        rel="noopener noreferrer"
                        title=${xi || Ne}
                        @click=${() => this._hapticTap()}
                      >
                        ${Ne}
                      </a>
                    ` : Si}
              </span>
            </div>
            <div class="router-right">
              ${nn ? m`<span class="router-public">${nn}</span>` : ""}
            </div>
          </div>

          <div class="controls">
            <div class="search">
              <input
                type="search"
                placeholder=${e("card.searchPlaceholder")}
                .value=${this._filter}
                @input=${this._filterChanged}
              />
            </div>
            <div class="control-actions">
              <span class="chip">${e("card.devicesCount", { count: P.length })}</span>
              ${Se.cpu ? m`
                    <span
                      class="chip stat"
                      title=${e("card.cpuUsage", { value: Se.cpu })}
                    >
                      <ha-icon icon="mdi:cpu-64-bit"></ha-icon>${Se.cpu}
                    </span>
                  ` : ""}
              ${Se.mem ? m`
                    <span
                      class="chip stat"
                      title=${e("card.memUsage", { value: Se.mem })}
                    >
                      <ha-icon icon="mdi:memory"></ha-icon>${Se.mem}
                    </span>
                  ` : ""}
              ${St || Le ? m`
                    <button
                      class="icon-button"
                      title=${Ai}
                      @click=${() => {
      St ? this._openDevicePage(St) : Le && this._showMoreInfo(Le);
    }}
                    >
                      <ha-icon icon="mdi:router-wireless"></ha-icon>
                    </button>
                  ` : ""}
            </div>
          </div>
        </div>

        <div class="filter-row ${Ci || !Ti ? "hidden" : ""}">
          ${on ? m`
                <div class="filter-group">
                  <button
                    class="filter-button ${H === "all" ? "active" : ""}"
                    data-group="band"
                    data-value="all"
                    @click=${this._filterButtonClick}
                  >
                    ${e("filters.all")}
                  </button>
                  ${A.includes("2g") ? m`
                        <button
                          class="filter-button ${H === "2g" ? "active" : ""}"
                          data-group="band"
                          data-value="2g"
                          @click=${this._filterButtonClick}
                        >
                          ${e("filters.band2")}
                        </button>
                      ` : ""}
                  ${A.includes("5g") ? m`
                        <button
                          class="filter-button ${H === "5g" ? "active" : ""}"
                          data-group="band"
                          data-value="5g"
                          @click=${this._filterButtonClick}
                        >
                          ${e("filters.band5")}
                        </button>
                      ` : ""}
                  ${A.includes("6g") ? m`
                        <button
                          class="filter-button ${H === "6g" ? "active" : ""}"
                          data-group="band"
                          data-value="6g"
                          @click=${this._filterButtonClick}
                        >
                          ${e("filters.band6")}
                        </button>
                      ` : ""}
                </div>
              ` : ""}

          ${rn ? m`
                <div class="filter-group">
                  <button
                    class="filter-button ${z === "all" ? "active" : ""}"
                    data-group="connection"
                    data-value="all"
                    @click=${this._filterButtonClick}
                  >
                    ${e("filters.all")}
                  </button>
                  ${S.includes("wifi") ? m`
                        <button
                          class="filter-button icon ${z === "wifi" ? "active" : ""}"
                          data-group="connection"
                          data-value="wifi"
                          title=${e("filters.wifi")}
                          @click=${this._filterButtonClick}
                        >
                          <ha-icon icon="mdi:wifi"></ha-icon>
                        </button>
                      ` : ""}
                  ${S.includes("wired") ? m`
                        <button
                          class="filter-button icon ${z === "wired" ? "active" : ""}"
                          data-group="connection"
                          data-value="wired"
                          title=${e("filters.wired")}
                          @click=${this._filterButtonClick}
                        >
                          <ha-icon icon="mdi:lan"></ha-icon>
                        </button>
                      ` : ""}
                  ${S.includes("iot") ? m`
                        <button
                          class="filter-button icon ${z === "iot" ? "active" : ""}"
                          data-group="connection"
                          data-value="iot"
                          title=${e("filters.iot")}
                          @click=${this._filterButtonClick}
                        >
                          <ha-icon icon="mdi:chip"></ha-icon>
                        </button>
                      ` : ""}
                  ${S.includes("guest") ? m`
                        <button
                          class="filter-button icon ${z === "guest" ? "active" : ""}"
                          data-group="connection"
                          data-value="guest"
                          title=${e("filters.guest")}
                          @click=${this._filterButtonClick}
                        >
                          <ha-icon icon="mdi:account-key"></ha-icon>
                        </button>
                      ` : ""}
                </div>
              ` : ""}

          ${an ? m`
                <div class="filter-group">
                  <button
                    class="filter-button ${W === "all" ? "active" : ""}"
                    data-group="status"
                    data-value="all"
                    @click=${this._filterButtonClick}
                  >
                    ${e("filters.all")}
                  </button>
                  ${B.includes("online") ? m`
                        <button
                          class="filter-button ${W === "online" ? "active" : ""}"
                          data-group="status"
                          data-value="online"
                          @click=${this._filterButtonClick}
                        >
                          ${e("filters.online")}
                        </button>
                      ` : ""}
                  ${B.includes("offline") ? m`
                        <button
                          class="filter-button ${W === "offline" ? "active" : ""}"
                          data-group="status"
                          data-value="offline"
                          @click=${this._filterButtonClick}
                        >
                          ${e("filters.offline")}
                        </button>
                      ` : ""}
                </div>
              ` : ""}
          <span class="chip compact">${e("card.onlineCount", { online: wt, total: a.length })}</span>
        </div>

        ${x ? m`<div class="notice">${e("card.omadaClientLimitNotice")}</div>` : T}
        ${f > 0 ? m`<div class="notice">
            ${e("card.disabledTrackersNotice", { count: f })}
          </div>` : T}
        ${this._error ? m`<div class="empty">${this._error}</div>` : t ? Je.length === 0 ? m`
                <div class="empty">
                  ${e("card.noDevices")}
                  ${h ? m`<div class="empty-hint">${e("card.noTrackersHint")}</div>` : T}
                </div>
              ` : m`
                  <div
                    class="table-wrapper ${this._tableScrolledLeft ? "table-wrapper--scrolled-left" : ""} ${this._tableScrolledRight ? "table-wrapper--scrolled-right" : ""}"
                    @scroll=${this._handleTableScroll}
                  >
                    <table>
                      <thead>
                        <tr>
                          ${he.map(({ col: r, fixed: y, name: k, max_width: E }) => {
      const L = Ee.findIndex((I) => I.key === r.key), N = L >= 0 ? Ee[L].direction : null, F = k?.trim().length ? k.trim() : r.label, q = Cn(E, y), $ = !!(y || E && r.key === "name"), C = [
        r.key === "actions" ? "actions-cell" : "",
        y === "start" ? "sticky-start" : "",
        y === "end" ? "sticky-end" : "",
        y === "start" && r.key === ke ? "sticky-start-edge" : "",
        y === "end" && r.key === Xe ? "sticky-end-edge" : "",
        $ ? "column-ellipsis" : ""
      ].filter((I) => I.length > 0).join(" ");
      return m`
                              <th class=${C} data-col-key=${r.key} style=${q}>
                                <button
                                  class="sort-button"
                                  aria-sort=${N ? N === "asc" ? "ascending" : "descending" : "none"}
                                  @click=${(I) => this._toggleSort(I, r.key)}
                                >
                                  <span>${F}</span>
                                  ${N ? m`
                                        <span class="sort-indicator ${N}">
                                          ${N === "asc" ? "▲" : "▼"}
                                        </span>
                                        ${this._sorts.length > 1 ? m`<span class="sort-order">${L + 1}</span>` : ""}
                                      ` : ""}
                                </button>
                              </th>
                            `;
    })}
                        </tr>
                      </thead>
                      <tbody>
                        ${Je.map(
      (r) => {
        const y = !r.isOnline, k = this._isNameClickable(r, o), E = this._integrationTitle(r.linkedIntegration), L = r.linkedDeviceId || r.linkedIconDeviceId ? E ? `${r.linkedDeviceName} (${E})` : `${r.linkedDeviceName}` : "", N = this._nameDeviceIconId(r, o), F = e("actions.goToDevice", {
          name: r.linkedIconDeviceId ? L : r.name
        }), q = {
          name: k ? m`
                        <span class="name-cell">
                          <button
                            class="link"
                            @click=${($) => this._handleNameClick($, r, o)}
                          >
                            ${r.name}
                          </button>
                          ${N ? m`
                                <button
                                  class="name-device-link"
                                  title=${F}
                                  @click=${($) => {
            $.preventDefault(), $.stopPropagation(), this._openDevicePage(N);
          }}
                                >
                                  <ha-icon icon="mdi:router-wireless"></ha-icon>
                                </button>
                              ` : T}
                        </span>
                      ` : m`<span class="name-text">${r.name}</span>`,
          status: m`
                                <span class="status">
                                  <span class="status-dot" style=${`background:${r.statusColor}`}></span>
                                  ${r.isOnline ? e("status.online") : e("status.offline")}
                                </span>
                              `,
          connection: tt(this.hass, r.connection),
          band: y ? "—" : r.connectionType === "wired" ? m`
                                      <span class="band-pill band-wired">
                                        <ha-icon class="band-icon" icon="mdi:lan"></ha-icon>
                                        <span class="band-label">LAN</span>
                                      </span>
                                    ` : r.band === "—" ? r.connectionType === "wifi" ? m`
                                      <span class="band-pill band-wifi">
                                        <ha-icon class="band-icon" icon="mdi:wifi"></ha-icon>
                                      </span>
                                    ` : "—" : m`
                                      <span class="band-pill band-${r.bandType}">
                                        <ha-icon class="band-icon" icon="mdi:wifi"></ha-icon>
                                        <span class="band-label">
                                          ${r.bandType === "2g" ? "2.4G" : r.bandType === "5g" ? "5G" : r.bandType === "6g" ? "6G" : r.band}
                                        </span>
                                      </span>
                                    `,
          apName: r.apIsMainNode ? m`
                        <span class="ap-cell">
                          <ha-icon
                            class="ap-main-badge"
                            icon="mdi:router-wireless"
                            title=${e("card.mainRouterBadge")}
                          ></ha-icon>
                          ${r.apName === "—" ? e("card.mainRouterBadge") : r.apName}
                        </span>
                      ` : r.apName,
          ip: r.ip,
          mac: r.mac,
          hostname: r.hostname,
          packetsSent: r.packetsSent,
          packetsReceived: r.packetsReceived,
          up: y ? "—" : Yt(
            r.upSpeedValue,
            r.upSpeed,
            vi.max,
            qt
          ),
          down: y ? "—" : Yt(
            r.downSpeedValue,
            r.downSpeed,
            wi.max,
            qt
          ),
          tx: y ? "—" : jt ? m`
                                      <span class="rate ${Fn(r.txRateValue)}">
                                        ${r.txRate}
                                      </span>
                                    ` : r.txRate,
          rx: y ? "—" : jt ? m`
                                      <span class="rate ${Fn(r.rxRateValue)}">
                                        ${r.rxRate}
                                      </span>
                                    ` : r.rxRate,
          online: r.onlineTime,
          lastSeen: r.lastSeen,
          downloaded: r.downloaded,
          uploaded: r.uploaded,
          traffic: r.trafficUsage,
          channel: y ? "—" : r.channel,
          wifiMode: y ? "—" : r.wifiMode,
          deviceType: tt(this.hass, r.deviceType),
          deviceModel: r.deviceModel ?? "—",
          deviceFirmware: r.firmwareLatest ? m`
                        <span class="firmware-cell">
                          ${r.deviceFirmware ?? "—"}
                          <ha-icon
                            class="firmware-update-badge"
                            icon="mdi:update"
                            title=${e("card.firmwareUpdateAvailable", { version: r.firmwareLatest })}
                          ></ha-icon>
                        </span>
                      ` : r.deviceFirmware ?? "—",
          deviceStatus: tt(this.hass, r.deviceStatus),
          ssid: r.ssid,
          connectedTo: r.connectedTo,
          vendor: r.vendor,
          linkedDevice: r.linkedDeviceId ? m`
                        <span class="linked-device-cell">
                          <button
                            class="link"
                            title=${e("actions.goToDevice", { name: L })}
                            @click=${($) => {
            $.preventDefault(), $.stopPropagation(), this._openDevicePage(r.linkedDeviceId);
          }}
                          >
                            ${r.linkedDeviceName}
                          </button>
                          ${E ? m`<span class="linked-device-integration"
                                >${E}</span
                              >` : T}
                        </span>
                      ` : "—",
          clients: r.clientCount,
          cpu: r.cpu,
          memory: r.memory,
          uplink: r.uplink,
          signalStrength: y || r.signalStrengthValue === null ? "—" : m`
                          <span class="signal signal-strength">
                            <span class="signal-strength-bar">
                              <span
                                class="signal-strength-fill"
                                style=${`width:${Math.max(0, Math.min(100, r.signalStrengthValue))}%;background:${r.signalStrengthColor}`}
                              ></span>
                            </span>
                            ${r.signalStrength}
                          </span>
                        `,
          actions: (() => {
            const $ = [
              ...r.deviceId ? u.get(r.deviceId) ?? [] : [],
              ...p.get(r.entity_id) ?? []
            ];
            return $.length === 0 ? "—" : m`
                      <span class="row-actions">
                        ${$.map((C) => {
              const I = this._holdStates[C.entity_id] ?? {
                progress: 0,
                completed: !1
              };
              return m`
                            <button
                              class="icon-toggle row-action ${kt === "icon_name" ? "with-label" : kt === "name" ? "name-only" : ""} ${I.progress > 0 ? "holding" : ""} ${I.completed ? "completed" : ""}"
                              data-role=${C.role ?? "toggle"}
                              data-state=${C.isOn ? "on" : "off"}
                              title=${C.requiresHold ? e("actions.holdWithLabel", {
                seconds: Xt,
                label: C.label
              }) : C.label}
                              style=${`--hold-progress:${I.progress}`}
                              ?disabled=${!C.available}
                              @pointerdown=${(D) => this._startHold(D, C)}
                              @pointerup=${(D) => this._cancelHold(D, C)}
                              @pointerleave=${(D) => this._cancelHold(D, C)}
                              @pointercancel=${(D) => this._cancelHold(D, C)}
                              @click=${(D) => {
                if (D.shiftKey) {
                  this._showMoreInfo(C.entity_id);
                  return;
                }
                if (C.requiresHold) {
                  D.preventDefault();
                  return;
                }
                this._invokeAction(C);
              }}
                            >
                              ${this._renderActionButtonContent(C, kt)}
                            </button>
                          `;
            })}
                      </span>
                    `;
          })(),
          signal: y || r.connectionType === "wired" ? "—" : r.signalValue === null && r.meshSignalLevel !== null ? m`
                          <span
                            class="signal-level"
                            title=${e("card.meshSignalLevel", { level: r.meshSignalLevel })}
                          >
                            ${this._renderMeshSignalBars(r.meshSignalLevel, r.meshSignalMax)}
                          </span>
                        ` : m`
                                    <span class="signal">
                                      <span class="signal-dot" style=${`background:${r.signalColor}`}></span>
                                      ${r.signal}
                                    </span>
                                  `,
          snr: y || r.connectionType === "wired" ? "—" : r.snr,
          powerSave: tt(this.hass, r.powerSave)
        };
        return m`
                              <tr>
                                ${he.map(
          ({ col: $, fixed: C, max_width: I }) => {
            const D = this._isShiftEntityCellClickable(
              o,
              $.key,
              r,
              t
            ), Ii = Cn(I, C), Di = !!(C || I), Fi = !!(C || I), Bi = [
              $.key === "actions" ? "actions-cell" : "",
              C === "start" ? "sticky-start" : "",
              C === "end" ? "sticky-end" : "",
              C === "start" && $.key === ke ? "sticky-start-edge" : "",
              C === "end" && $.key === Xe ? "sticky-end-edge" : "",
              Fi ? "cell-ellipsis" : "",
              D ? "shift-entity-clickable" : ""
            ].filter(($t) => $t.length > 0).join(" "), zi = Di ? "cell-content cell-content-ellipsis" : "cell-content";
            return m`
                      <td
                        class=${Bi}
                        data-col-key=${$.key}
                        style=${Ii}
                        @click=${($t) => D ? this._handleShiftEntityCellClick($t, r, $.key, t) : void 0}
                      >
                        <span class=${zi}>${q[$.key]}</span>
                      </td>
                    `;
          }
        )}
                              </tr>
                            `;
      }
    )}
                      </tbody>
                    </table>
                  </div>
                ` : m`<div class="empty">${e("card.selectRouter")}</div>`}
        ${this._speedTooltip ? m`
              <span
                class="speed-tooltip speed-tooltip--portal ${this._speedTooltip.visible ? "speed-tooltip--visible" : ""}"
                role="tooltip"
                style=${`left:${this._speedTooltip.x}px; top:${this._speedTooltip.y}px;`}
              >
                <span class="speed-tooltip-bar-track">
                  <span
                    class="speed-tooltip-bar-fill"
                    style=${`--fill:${this._speedTooltip.percent}%`}
                  ></span>
                </span>
                <span class="speed-tooltip-line">
                  ${e("card.speedTooltipUsage", { value: this._speedTooltip.percent })}
                </span>
                <span class="speed-tooltip-line">
                  ${e("card.speedTooltipTransfer", { value: this._speedTooltip.transfer })}
                </span>
                <span class="speed-tooltip-line">
                  ${e("card.speedTooltipMbps", {
      value: this._speedTooltip.mbps,
      max: this._speedTooltip.max
    })}
                </span>
              </span>
            ` : T}
      </ha-card>
    `;
  }
  static getStubConfig() {
    return {
      type: "custom:tplink-router-card",
      header_action_groups: [...ii]
    };
  }
  getGridOptions() {
    return {
      columns: "full"
    };
  }
  static getConfigForm() {
    const e = () => document.querySelector("home-assistant")?.hass, t = (u) => Ce(e(), u), i = ["name", ...kn].map((u) => ({
      value: u,
      label: t(`columns.${u}`)
    })), s = [
      { value: it, label: t("editor.defaultFilterUnset") },
      { value: "all", label: t("filters.all") },
      { value: "2g", label: t("filters.band2") },
      { value: "5g", label: t("filters.band5") },
      { value: "6g", label: t("filters.band6") }
    ], o = [
      { value: it, label: t("editor.defaultFilterUnset") },
      { value: "all", label: t("filters.all") },
      { value: "wifi", label: t("filters.wifi") },
      { value: "wired", label: t("filters.wired") },
      { value: "iot", label: t("filters.iot") },
      { value: "guest", label: t("filters.guest") }
    ], a = [
      { value: it, label: t("editor.defaultFilterUnset") },
      { value: "all", label: t("filters.all") },
      { value: "online", label: t("filters.online") },
      { value: "offline", label: t("filters.offline") }
    ], l = [
      { value: "icon", label: t("editor.actionRenderIcon") },
      { value: "name", label: t("editor.actionRenderName") },
      { value: "icon_name", label: t("editor.actionRenderIconAndName") }
    ], c = [
      ...ct.map((u) => ({
        value: u,
        label: t(`actions.groups.${u}`)
      })),
      { value: "none", label: t("actions.groups.none") }
    ], d = [
      { value: Mt, label: t("editor.columnFixedNone") },
      { value: "start", label: t("editor.columnFixedStart") },
      { value: "end", label: t("editor.columnFixedEnd") }
    ];
    return {
      schema: [
        { name: "title", selector: { text: {} } },
        {
          name: "entry_id",
          selector: { config_entry: {} }
        },
        {
          name: "speed_unit",
          selector: {
            select: {
              mode: "dropdown",
              options: [
                { value: "MBps", label: t("editor.speedMBps") },
                { value: "Mbps", label: t("editor.speedMbps") }
              ]
            }
          }
        },
        { name: "txrx_color", selector: { boolean: {} } },
        { name: "updown_color", selector: { boolean: {} } },
        { name: "show_hidden_entities", selector: { boolean: {} } },
        { name: "linked_client_icons_only", selector: { boolean: {} } },
        {
          name: "header_action_render",
          selector: {
            select: {
              mode: "dropdown",
              options: l
            }
          }
        },
        {
          name: "row_action_render",
          selector: {
            select: {
              mode: "dropdown",
              options: l
            }
          }
        },
        {
          name: "header_action_groups",
          selector: {
            select: {
              mode: "list",
              multiple: !0,
              options: c
            }
          }
        },
        { name: "shift_click_underline", selector: { boolean: {} } },
        { name: "hide_header", selector: { boolean: {} } },
        { name: "hide_filter_section", selector: { boolean: {} } },
        {
          name: "default_filter_band",
          selector: {
            select: {
              mode: "dropdown",
              options: s
            }
          }
        },
        {
          name: "default_filter_connection",
          selector: {
            select: {
              mode: "dropdown",
              options: o
            }
          }
        },
        {
          name: "default_filter_status",
          selector: {
            select: {
              mode: "dropdown",
              options: a
            }
          }
        },
        {
          name: "upload_speed_color_max",
          selector: {
            number: {
              mode: "box",
              min: 0,
              max: 1e4,
              step: 10
            }
          }
        },
        {
          name: "download_speed_color_max",
          selector: {
            number: {
              mode: "box",
              min: 0,
              max: 1e4,
              step: 10
            }
          }
        },
        {
          name: "column_layout",
          selector: {
            object: {
              multiple: !0,
              label_field: "key",
              fields: {
                key: {
                  required: !0,
                  label: t("editor.columnLayoutKey"),
                  selector: {
                    select: {
                      mode: "dropdown",
                      sort: !1,
                      options: i
                    }
                  }
                },
                fixed: {
                  required: !1,
                  default: Mt,
                  label: t("editor.columnLayoutFixedOptional"),
                  selector: {
                    select: {
                      mode: "dropdown",
                      options: d
                    }
                  }
                },
                name: {
                  required: !1,
                  label: t("editor.columnLayoutNameOptional"),
                  selector: { text: {} }
                },
                max_width: {
                  required: !1,
                  label: t("editor.columnLayoutMaxWidthOptional"),
                  description: t("editor.columnLayoutMaxWidthHelp"),
                  selector: { text: {} }
                }
              }
            }
          }
        }
      ],
      computeLabel: (u) => {
        switch (u.name) {
          case "title":
            return t("editor.title");
          case "entry_id":
            return t("editor.router");
          case "speed_unit":
            return t("editor.speedUnit");
          case "txrx_color":
            return t("editor.txrxColor");
          case "updown_color":
            return t("editor.updownColor");
          case "show_hidden_entities":
            return t("editor.showHiddenEntities");
          case "linked_client_icons_only":
            return t("editor.linkedClientIconsOnly");
          case "header_action_render":
            return t("editor.headerActionRender");
          case "row_action_render":
            return t("editor.rowActionRender");
          case "header_action_groups":
            return t("editor.headerActionGroups");
          case "shift_click_underline":
            return t("editor.shiftClickUnderline");
          case "hide_header":
            return t("editor.hideHeader");
          case "hide_filter_section":
            return t("editor.hideFilterSection");
          case "default_filter_band":
            return t("editor.defaultFilterBand");
          case "default_filter_connection":
            return t("editor.defaultFilterConnection");
          case "default_filter_status":
            return t("editor.defaultFilterStatus");
          case "upload_speed_color_max":
            return t("editor.uploadSpeedColorMax");
          case "download_speed_color_max":
            return t("editor.downloadSpeedColorMax");
          case "column_layout":
            return t("editor.columnLayout");
          default:
            return u.name ?? "";
        }
      },
      computeHelper: (u) => u.name === "column_layout" ? t("editor.columnLayoutHelp") : u.name === "txrx_color" ? t("editor.txrxColorHelp") : u.name === "updown_color" ? t("editor.updownColorHelp") : u.name === "linked_client_icons_only" ? t("editor.linkedClientIconsOnlyHelp") : u.name === "show_hidden_entities" ? t("editor.showHiddenEntitiesHelp") : u.name === "header_action_render" || u.name === "row_action_render" ? t("editor.actionRenderHelp") : u.name === "header_action_groups" ? t("editor.headerActionGroupsHelp") : u.name === "shift_click_underline" ? t("editor.shiftClickUnderlineHelp") : u.name === "hide_header" ? t("editor.hideHeaderHelp") : u.name === "hide_filter_section" ? t("editor.hideFilterSectionHelp") : u.name === "default_filter_band" || u.name === "default_filter_connection" || u.name === "default_filter_status" ? t("editor.defaultFilterHelp") : u.name === "upload_speed_color_max" || u.name === "download_speed_color_max" ? t("editor.speedColorHelp") : u.name === "entry_id" ? t("editor.routerHelp") : ""
    };
  }
};
ht.properties = {
  hass: { attribute: !1 },
  _config: { state: !0 },
  _entries: { state: !0 },
  _entityRegistry: { state: !0 },
  _error: { state: !0 },
  _filter: { state: !0 },
  _sorts: { state: !0 },
  _filters: { state: !0 },
  _showExportButton: { state: !0 },
  _speedTooltip: { state: !0 },
  _selectedActionDeviceId: { state: !0 },
  _isShiftPressed: { state: !0 },
  _tableScrolledLeft: { state: !0 },
  _tableScrolledRight: { state: !0 }
}, ht.styles = cs;
let Bt = ht;
customElements.get("tplink-router-card") || customElements.define("tplink-router-card", Bt);
const Gr = "0.7.0";
window.customCards = window.customCards || [];
window.customCards.push({
  type: "tplink-router-card",
  name: "TP-Link Router Devices",
  description: "List TP-Link router clients with live stats",
  preview: !0
});
console.info(`TPLINK-ROUTER-CARD ${Gr} loaded`);
