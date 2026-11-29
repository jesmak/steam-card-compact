/*! steam-card-compact 2.3.0 | MIT License */
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __decorateClass = (decorators, target, key, kind) => {
  var result = kind > 1 ? void 0 : kind ? __getOwnPropDesc(target, key) : target;
  for (var i6 = decorators.length - 1, decorator; i6 >= 0; i6--)
    if (decorator = decorators[i6])
      result = (kind ? decorator(target, key, result) : decorator(result)) || result;
  if (kind && result) __defProp(target, key, result);
  return result;
};

// node_modules/@lit/reactive-element/css-tag.js
var t = globalThis;
var e = t.ShadowRoot && (void 0 === t.ShadyCSS || t.ShadyCSS.nativeShadow) && "adoptedStyleSheets" in Document.prototype && "replace" in CSSStyleSheet.prototype;
var s = /* @__PURE__ */ Symbol();
var o = /* @__PURE__ */ new WeakMap();
var n = class {
  constructor(t5, e7, o6) {
    if (this._$cssResult$ = true, o6 !== s) throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");
    this.cssText = t5, this.t = e7;
  }
  get styleSheet() {
    let t5 = this.o;
    const s4 = this.t;
    if (e && void 0 === t5) {
      const e7 = void 0 !== s4 && 1 === s4.length;
      e7 && (t5 = o.get(s4)), void 0 === t5 && ((this.o = t5 = new CSSStyleSheet()).replaceSync(this.cssText), e7 && o.set(s4, t5));
    }
    return t5;
  }
  toString() {
    return this.cssText;
  }
};
var r = (t5) => new n("string" == typeof t5 ? t5 : t5 + "", void 0, s);
var i = (t5, ...e7) => {
  const o6 = 1 === t5.length ? t5[0] : e7.reduce((e8, s4, o7) => e8 + ((t6) => {
    if (true === t6._$cssResult$) return t6.cssText;
    if ("number" == typeof t6) return t6;
    throw Error("Value passed to 'css' function must be a 'css' function result: " + t6 + ". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.");
  })(s4) + t5[o7 + 1], t5[0]);
  return new n(o6, t5, s);
};
var S = (s4, o6) => {
  if (e) s4.adoptedStyleSheets = o6.map((t5) => t5 instanceof CSSStyleSheet ? t5 : t5.styleSheet);
  else for (const e7 of o6) {
    const o7 = document.createElement("style"), n5 = t.litNonce;
    void 0 !== n5 && o7.setAttribute("nonce", n5), o7.textContent = e7.cssText, s4.appendChild(o7);
  }
};
var c = e ? (t5) => t5 : (t5) => t5 instanceof CSSStyleSheet ? ((t6) => {
  let e7 = "";
  for (const s4 of t6.cssRules) e7 += s4.cssText;
  return r(e7);
})(t5) : t5;

// node_modules/@lit/reactive-element/reactive-element.js
var { is: i2, defineProperty: e2, getOwnPropertyDescriptor: h, getOwnPropertyNames: r2, getOwnPropertySymbols: o2, getPrototypeOf: n2 } = Object;
var a = globalThis;
var c2 = a.trustedTypes;
var l = c2 ? c2.emptyScript : "";
var p = a.reactiveElementPolyfillSupport;
var d = (t5, s4) => t5;
var u = { toAttribute(t5, s4) {
  switch (s4) {
    case Boolean:
      t5 = t5 ? l : null;
      break;
    case Object:
    case Array:
      t5 = null == t5 ? t5 : JSON.stringify(t5);
  }
  return t5;
}, fromAttribute(t5, s4) {
  let i6 = t5;
  switch (s4) {
    case Boolean:
      i6 = null !== t5;
      break;
    case Number:
      i6 = null === t5 ? null : Number(t5);
      break;
    case Object:
    case Array:
      try {
        i6 = JSON.parse(t5);
      } catch (t6) {
        i6 = null;
      }
  }
  return i6;
} };
var f = (t5, s4) => !i2(t5, s4);
var b = { attribute: true, type: String, converter: u, reflect: false, useDefault: false, hasChanged: f };
Symbol.metadata ?? (Symbol.metadata = /* @__PURE__ */ Symbol("metadata")), a.litPropertyMetadata ?? (a.litPropertyMetadata = /* @__PURE__ */ new WeakMap());
var y = class extends HTMLElement {
  static addInitializer(t5) {
    this._$Ei(), (this.l ?? (this.l = [])).push(t5);
  }
  static get observedAttributes() {
    return this.finalize(), this._$Eh && [...this._$Eh.keys()];
  }
  static createProperty(t5, s4 = b) {
    if (s4.state && (s4.attribute = false), this._$Ei(), this.prototype.hasOwnProperty(t5) && ((s4 = Object.create(s4)).wrapped = true), this.elementProperties.set(t5, s4), !s4.noAccessor) {
      const i6 = /* @__PURE__ */ Symbol(), h3 = this.getPropertyDescriptor(t5, i6, s4);
      void 0 !== h3 && e2(this.prototype, t5, h3);
    }
  }
  static getPropertyDescriptor(t5, s4, i6) {
    const { get: e7, set: r6 } = h(this.prototype, t5) ?? { get() {
      return this[s4];
    }, set(t6) {
      this[s4] = t6;
    } };
    return { get: e7, set(s5) {
      const h3 = e7?.call(this);
      r6?.call(this, s5), this.requestUpdate(t5, h3, i6);
    }, configurable: true, enumerable: true };
  }
  static getPropertyOptions(t5) {
    return this.elementProperties.get(t5) ?? b;
  }
  static _$Ei() {
    if (this.hasOwnProperty(d("elementProperties"))) return;
    const t5 = n2(this);
    t5.finalize(), void 0 !== t5.l && (this.l = [...t5.l]), this.elementProperties = new Map(t5.elementProperties);
  }
  static finalize() {
    if (this.hasOwnProperty(d("finalized"))) return;
    if (this.finalized = true, this._$Ei(), this.hasOwnProperty(d("properties"))) {
      const t6 = this.properties, s4 = [...r2(t6), ...o2(t6)];
      for (const i6 of s4) this.createProperty(i6, t6[i6]);
    }
    const t5 = this[Symbol.metadata];
    if (null !== t5) {
      const s4 = litPropertyMetadata.get(t5);
      if (void 0 !== s4) for (const [t6, i6] of s4) this.elementProperties.set(t6, i6);
    }
    this._$Eh = /* @__PURE__ */ new Map();
    for (const [t6, s4] of this.elementProperties) {
      const i6 = this._$Eu(t6, s4);
      void 0 !== i6 && this._$Eh.set(i6, t6);
    }
    this.elementStyles = this.finalizeStyles(this.styles);
  }
  static finalizeStyles(s4) {
    const i6 = [];
    if (Array.isArray(s4)) {
      const e7 = new Set(s4.flat(1 / 0).reverse());
      for (const s5 of e7) i6.unshift(c(s5));
    } else void 0 !== s4 && i6.push(c(s4));
    return i6;
  }
  static _$Eu(t5, s4) {
    const i6 = s4.attribute;
    return false === i6 ? void 0 : "string" == typeof i6 ? i6 : "string" == typeof t5 ? t5.toLowerCase() : void 0;
  }
  constructor() {
    super(), this._$Ep = void 0, this.isUpdatePending = false, this.hasUpdated = false, this._$Em = null, this._$Ev();
  }
  _$Ev() {
    this._$ES = new Promise((t5) => this.enableUpdating = t5), this._$AL = /* @__PURE__ */ new Map(), this._$E_(), this.requestUpdate(), this.constructor.l?.forEach((t5) => t5(this));
  }
  addController(t5) {
    (this._$EO ?? (this._$EO = /* @__PURE__ */ new Set())).add(t5), void 0 !== this.renderRoot && this.isConnected && t5.hostConnected?.();
  }
  removeController(t5) {
    this._$EO?.delete(t5);
  }
  _$E_() {
    const t5 = /* @__PURE__ */ new Map(), s4 = this.constructor.elementProperties;
    for (const i6 of s4.keys()) this.hasOwnProperty(i6) && (t5.set(i6, this[i6]), delete this[i6]);
    t5.size > 0 && (this._$Ep = t5);
  }
  createRenderRoot() {
    const t5 = this.shadowRoot ?? this.attachShadow(this.constructor.shadowRootOptions);
    return S(t5, this.constructor.elementStyles), t5;
  }
  connectedCallback() {
    this.renderRoot ?? (this.renderRoot = this.createRenderRoot()), this.enableUpdating(true), this._$EO?.forEach((t5) => t5.hostConnected?.());
  }
  enableUpdating(t5) {
  }
  disconnectedCallback() {
    this._$EO?.forEach((t5) => t5.hostDisconnected?.());
  }
  attributeChangedCallback(t5, s4, i6) {
    this._$AK(t5, i6);
  }
  _$ET(t5, s4) {
    const i6 = this.constructor.elementProperties.get(t5), e7 = this.constructor._$Eu(t5, i6);
    if (void 0 !== e7 && true === i6.reflect) {
      const h3 = (void 0 !== i6.converter?.toAttribute ? i6.converter : u).toAttribute(s4, i6.type);
      this._$Em = t5, null == h3 ? this.removeAttribute(e7) : this.setAttribute(e7, h3), this._$Em = null;
    }
  }
  _$AK(t5, s4) {
    const i6 = this.constructor, e7 = i6._$Eh.get(t5);
    if (void 0 !== e7 && this._$Em !== e7) {
      const t6 = i6.getPropertyOptions(e7), h3 = "function" == typeof t6.converter ? { fromAttribute: t6.converter } : void 0 !== t6.converter?.fromAttribute ? t6.converter : u;
      this._$Em = e7;
      const r6 = h3.fromAttribute(s4, t6.type);
      this[e7] = r6 ?? this._$Ej?.get(e7) ?? r6, this._$Em = null;
    }
  }
  requestUpdate(t5, s4, i6, e7 = false, h3) {
    if (void 0 !== t5) {
      const r6 = this.constructor;
      if (false === e7 && (h3 = this[t5]), i6 ?? (i6 = r6.getPropertyOptions(t5)), !((i6.hasChanged ?? f)(h3, s4) || i6.useDefault && i6.reflect && h3 === this._$Ej?.get(t5) && !this.hasAttribute(r6._$Eu(t5, i6)))) return;
      this.C(t5, s4, i6);
    }
    false === this.isUpdatePending && (this._$ES = this._$EP());
  }
  C(t5, s4, { useDefault: i6, reflect: e7, wrapped: h3 }, r6) {
    i6 && !(this._$Ej ?? (this._$Ej = /* @__PURE__ */ new Map())).has(t5) && (this._$Ej.set(t5, r6 ?? s4 ?? this[t5]), true !== h3 || void 0 !== r6) || (this._$AL.has(t5) || (this.hasUpdated || i6 || (s4 = void 0), this._$AL.set(t5, s4)), true === e7 && this._$Em !== t5 && (this._$Eq ?? (this._$Eq = /* @__PURE__ */ new Set())).add(t5));
  }
  async _$EP() {
    this.isUpdatePending = true;
    try {
      await this._$ES;
    } catch (t6) {
      Promise.reject(t6);
    }
    const t5 = this.scheduleUpdate();
    return null != t5 && await t5, !this.isUpdatePending;
  }
  scheduleUpdate() {
    return this.performUpdate();
  }
  performUpdate() {
    if (!this.isUpdatePending) return;
    if (!this.hasUpdated) {
      if (this.renderRoot ?? (this.renderRoot = this.createRenderRoot()), this._$Ep) {
        for (const [t7, s5] of this._$Ep) this[t7] = s5;
        this._$Ep = void 0;
      }
      const t6 = this.constructor.elementProperties;
      if (t6.size > 0) for (const [s5, i6] of t6) {
        const { wrapped: t7 } = i6, e7 = this[s5];
        true !== t7 || this._$AL.has(s5) || void 0 === e7 || this.C(s5, void 0, i6, e7);
      }
    }
    let t5 = false;
    const s4 = this._$AL;
    try {
      t5 = this.shouldUpdate(s4), t5 ? (this.willUpdate(s4), this._$EO?.forEach((t6) => t6.hostUpdate?.()), this.update(s4)) : this._$EM();
    } catch (s5) {
      throw t5 = false, this._$EM(), s5;
    }
    t5 && this._$AE(s4);
  }
  willUpdate(t5) {
  }
  _$AE(t5) {
    this._$EO?.forEach((t6) => t6.hostUpdated?.()), this.hasUpdated || (this.hasUpdated = true, this.firstUpdated(t5)), this.updated(t5);
  }
  _$EM() {
    this._$AL = /* @__PURE__ */ new Map(), this.isUpdatePending = false;
  }
  get updateComplete() {
    return this.getUpdateComplete();
  }
  getUpdateComplete() {
    return this._$ES;
  }
  shouldUpdate(t5) {
    return true;
  }
  update(t5) {
    this._$Eq && (this._$Eq = this._$Eq.forEach((t6) => this._$ET(t6, this[t6]))), this._$EM();
  }
  updated(t5) {
  }
  firstUpdated(t5) {
  }
};
y.elementStyles = [], y.shadowRootOptions = { mode: "open" }, y[d("elementProperties")] = /* @__PURE__ */ new Map(), y[d("finalized")] = /* @__PURE__ */ new Map(), p?.({ ReactiveElement: y }), (a.reactiveElementVersions ?? (a.reactiveElementVersions = [])).push("2.1.2");

// node_modules/lit-html/lit-html.js
var t2 = globalThis;
var i3 = (t5) => t5;
var s2 = t2.trustedTypes;
var e3 = s2 ? s2.createPolicy("lit-html", { createHTML: (t5) => t5 }) : void 0;
var h2 = "$lit$";
var o3 = `lit$${Math.random().toFixed(9).slice(2)}$`;
var n3 = "?" + o3;
var r3 = `<${n3}>`;
var l2 = document;
var c3 = () => l2.createComment("");
var a2 = (t5) => null === t5 || "object" != typeof t5 && "function" != typeof t5;
var u2 = Array.isArray;
var d2 = (t5) => u2(t5) || "function" == typeof t5?.[Symbol.iterator];
var f2 = "[ 	\n\f\r]";
var v = /<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g;
var _ = /-->/g;
var m = />/g;
var p2 = RegExp(`>|${f2}(?:([^\\s"'>=/]+)(${f2}*=${f2}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`, "g");
var g = /'/g;
var $ = /"/g;
var y2 = /^(?:script|style|textarea|title)$/i;
var x = (t5) => (i6, ...s4) => ({ _$litType$: t5, strings: i6, values: s4 });
var b2 = x(1);
var w = x(2);
var T = x(3);
var E = /* @__PURE__ */ Symbol.for("lit-noChange");
var A = /* @__PURE__ */ Symbol.for("lit-nothing");
var C = /* @__PURE__ */ new WeakMap();
var P = l2.createTreeWalker(l2, 129);
function V(t5, i6) {
  if (!u2(t5) || !t5.hasOwnProperty("raw")) throw Error("invalid template strings array");
  return void 0 !== e3 ? e3.createHTML(i6) : i6;
}
var N = (t5, i6) => {
  const s4 = t5.length - 1, e7 = [];
  let n5, l3 = 2 === i6 ? "<svg>" : 3 === i6 ? "<math>" : "", c4 = v;
  for (let i7 = 0; i7 < s4; i7++) {
    const s5 = t5[i7];
    let a3, u3, d3 = -1, f3 = 0;
    for (; f3 < s5.length && (c4.lastIndex = f3, u3 = c4.exec(s5), null !== u3); ) f3 = c4.lastIndex, c4 === v ? "!--" === u3[1] ? c4 = _ : void 0 !== u3[1] ? c4 = m : void 0 !== u3[2] ? (y2.test(u3[2]) && (n5 = RegExp("</" + u3[2], "g")), c4 = p2) : void 0 !== u3[3] && (c4 = p2) : c4 === p2 ? ">" === u3[0] ? (c4 = n5 ?? v, d3 = -1) : void 0 === u3[1] ? d3 = -2 : (d3 = c4.lastIndex - u3[2].length, a3 = u3[1], c4 = void 0 === u3[3] ? p2 : '"' === u3[3] ? $ : g) : c4 === $ || c4 === g ? c4 = p2 : c4 === _ || c4 === m ? c4 = v : (c4 = p2, n5 = void 0);
    const x2 = c4 === p2 && t5[i7 + 1].startsWith("/>") ? " " : "";
    l3 += c4 === v ? s5 + r3 : d3 >= 0 ? (e7.push(a3), s5.slice(0, d3) + h2 + s5.slice(d3) + o3 + x2) : s5 + o3 + (-2 === d3 ? i7 : x2);
  }
  return [V(t5, l3 + (t5[s4] || "<?>") + (2 === i6 ? "</svg>" : 3 === i6 ? "</math>" : "")), e7];
};
var S2 = class _S {
  constructor({ strings: t5, _$litType$: i6 }, e7) {
    let r6;
    this.parts = [];
    let l3 = 0, a3 = 0;
    const u3 = t5.length - 1, d3 = this.parts, [f3, v2] = N(t5, i6);
    if (this.el = _S.createElement(f3, e7), P.currentNode = this.el.content, 2 === i6 || 3 === i6) {
      const t6 = this.el.content.firstChild;
      t6.replaceWith(...t6.childNodes);
    }
    for (; null !== (r6 = P.nextNode()) && d3.length < u3; ) {
      if (1 === r6.nodeType) {
        if (r6.hasAttributes()) for (const t6 of r6.getAttributeNames()) if (t6.endsWith(h2)) {
          const i7 = v2[a3++], s4 = r6.getAttribute(t6).split(o3), e8 = /([.?@])?(.*)/.exec(i7);
          d3.push({ type: 1, index: l3, name: e8[2], strings: s4, ctor: "." === e8[1] ? I : "?" === e8[1] ? L : "@" === e8[1] ? z : H }), r6.removeAttribute(t6);
        } else t6.startsWith(o3) && (d3.push({ type: 6, index: l3 }), r6.removeAttribute(t6));
        if (y2.test(r6.tagName)) {
          const t6 = r6.textContent.split(o3), i7 = t6.length - 1;
          if (i7 > 0) {
            r6.textContent = s2 ? s2.emptyScript : "";
            for (let s4 = 0; s4 < i7; s4++) r6.append(t6[s4], c3()), P.nextNode(), d3.push({ type: 2, index: ++l3 });
            r6.append(t6[i7], c3());
          }
        }
      } else if (8 === r6.nodeType) if (r6.data === n3) d3.push({ type: 2, index: l3 });
      else {
        let t6 = -1;
        for (; -1 !== (t6 = r6.data.indexOf(o3, t6 + 1)); ) d3.push({ type: 7, index: l3 }), t6 += o3.length - 1;
      }
      l3++;
    }
  }
  static createElement(t5, i6) {
    const s4 = l2.createElement("template");
    return s4.innerHTML = t5, s4;
  }
};
function M(t5, i6, s4 = t5, e7) {
  if (i6 === E) return i6;
  let h3 = void 0 !== e7 ? s4._$Co?.[e7] : s4._$Cl;
  const o6 = a2(i6) ? void 0 : i6._$litDirective$;
  return h3?.constructor !== o6 && (h3?._$AO?.(false), void 0 === o6 ? h3 = void 0 : (h3 = new o6(t5), h3._$AT(t5, s4, e7)), void 0 !== e7 ? (s4._$Co ?? (s4._$Co = []))[e7] = h3 : s4._$Cl = h3), void 0 !== h3 && (i6 = M(t5, h3._$AS(t5, i6.values), h3, e7)), i6;
}
var R = class {
  constructor(t5, i6) {
    this._$AV = [], this._$AN = void 0, this._$AD = t5, this._$AM = i6;
  }
  get parentNode() {
    return this._$AM.parentNode;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  u(t5) {
    const { el: { content: i6 }, parts: s4 } = this._$AD, e7 = (t5?.creationScope ?? l2).importNode(i6, true);
    P.currentNode = e7;
    let h3 = P.nextNode(), o6 = 0, n5 = 0, r6 = s4[0];
    for (; void 0 !== r6; ) {
      if (o6 === r6.index) {
        let i7;
        2 === r6.type ? i7 = new k(h3, h3.nextSibling, this, t5) : 1 === r6.type ? i7 = new r6.ctor(h3, r6.name, r6.strings, this, t5) : 6 === r6.type && (i7 = new Z(h3, this, t5)), this._$AV.push(i7), r6 = s4[++n5];
      }
      o6 !== r6?.index && (h3 = P.nextNode(), o6++);
    }
    return P.currentNode = l2, e7;
  }
  p(t5) {
    let i6 = 0;
    for (const s4 of this._$AV) void 0 !== s4 && (void 0 !== s4.strings ? (s4._$AI(t5, s4, i6), i6 += s4.strings.length - 2) : s4._$AI(t5[i6])), i6++;
  }
};
var k = class _k {
  get _$AU() {
    return this._$AM?._$AU ?? this._$Cv;
  }
  constructor(t5, i6, s4, e7) {
    this.type = 2, this._$AH = A, this._$AN = void 0, this._$AA = t5, this._$AB = i6, this._$AM = s4, this.options = e7, this._$Cv = e7?.isConnected ?? true;
  }
  get parentNode() {
    let t5 = this._$AA.parentNode;
    const i6 = this._$AM;
    return void 0 !== i6 && 11 === t5?.nodeType && (t5 = i6.parentNode), t5;
  }
  get startNode() {
    return this._$AA;
  }
  get endNode() {
    return this._$AB;
  }
  _$AI(t5, i6 = this) {
    t5 = M(this, t5, i6), a2(t5) ? t5 === A || null == t5 || "" === t5 ? (this._$AH !== A && this._$AR(), this._$AH = A) : t5 !== this._$AH && t5 !== E && this._(t5) : void 0 !== t5._$litType$ ? this.$(t5) : void 0 !== t5.nodeType ? this.T(t5) : d2(t5) ? this.k(t5) : this._(t5);
  }
  O(t5) {
    return this._$AA.parentNode.insertBefore(t5, this._$AB);
  }
  T(t5) {
    this._$AH !== t5 && (this._$AR(), this._$AH = this.O(t5));
  }
  _(t5) {
    this._$AH !== A && a2(this._$AH) ? this._$AA.nextSibling.data = t5 : this.T(l2.createTextNode(t5)), this._$AH = t5;
  }
  $(t5) {
    const { values: i6, _$litType$: s4 } = t5, e7 = "number" == typeof s4 ? this._$AC(t5) : (void 0 === s4.el && (s4.el = S2.createElement(V(s4.h, s4.h[0]), this.options)), s4);
    if (this._$AH?._$AD === e7) this._$AH.p(i6);
    else {
      const t6 = new R(e7, this), s5 = t6.u(this.options);
      t6.p(i6), this.T(s5), this._$AH = t6;
    }
  }
  _$AC(t5) {
    let i6 = C.get(t5.strings);
    return void 0 === i6 && C.set(t5.strings, i6 = new S2(t5)), i6;
  }
  k(t5) {
    u2(this._$AH) || (this._$AH = [], this._$AR());
    const i6 = this._$AH;
    let s4, e7 = 0;
    for (const h3 of t5) e7 === i6.length ? i6.push(s4 = new _k(this.O(c3()), this.O(c3()), this, this.options)) : s4 = i6[e7], s4._$AI(h3), e7++;
    e7 < i6.length && (this._$AR(s4 && s4._$AB.nextSibling, e7), i6.length = e7);
  }
  _$AR(t5 = this._$AA.nextSibling, s4) {
    for (this._$AP?.(false, true, s4); t5 !== this._$AB; ) {
      const s5 = i3(t5).nextSibling;
      i3(t5).remove(), t5 = s5;
    }
  }
  setConnected(t5) {
    void 0 === this._$AM && (this._$Cv = t5, this._$AP?.(t5));
  }
};
var H = class {
  get tagName() {
    return this.element.tagName;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  constructor(t5, i6, s4, e7, h3) {
    this.type = 1, this._$AH = A, this._$AN = void 0, this.element = t5, this.name = i6, this._$AM = e7, this.options = h3, s4.length > 2 || "" !== s4[0] || "" !== s4[1] ? (this._$AH = Array(s4.length - 1).fill(new String()), this.strings = s4) : this._$AH = A;
  }
  _$AI(t5, i6 = this, s4, e7) {
    const h3 = this.strings;
    let o6 = false;
    if (void 0 === h3) t5 = M(this, t5, i6, 0), o6 = !a2(t5) || t5 !== this._$AH && t5 !== E, o6 && (this._$AH = t5);
    else {
      const e8 = t5;
      let n5, r6;
      for (t5 = h3[0], n5 = 0; n5 < h3.length - 1; n5++) r6 = M(this, e8[s4 + n5], i6, n5), r6 === E && (r6 = this._$AH[n5]), o6 || (o6 = !a2(r6) || r6 !== this._$AH[n5]), r6 === A ? t5 = A : t5 !== A && (t5 += (r6 ?? "") + h3[n5 + 1]), this._$AH[n5] = r6;
    }
    o6 && !e7 && this.j(t5);
  }
  j(t5) {
    t5 === A ? this.element.removeAttribute(this.name) : this.element.setAttribute(this.name, t5 ?? "");
  }
};
var I = class extends H {
  constructor() {
    super(...arguments), this.type = 3;
  }
  j(t5) {
    this.element[this.name] = t5 === A ? void 0 : t5;
  }
};
var L = class extends H {
  constructor() {
    super(...arguments), this.type = 4;
  }
  j(t5) {
    this.element.toggleAttribute(this.name, !!t5 && t5 !== A);
  }
};
var z = class extends H {
  constructor(t5, i6, s4, e7, h3) {
    super(t5, i6, s4, e7, h3), this.type = 5;
  }
  _$AI(t5, i6 = this) {
    if ((t5 = M(this, t5, i6, 0) ?? A) === E) return;
    const s4 = this._$AH, e7 = t5 === A && s4 !== A || t5.capture !== s4.capture || t5.once !== s4.once || t5.passive !== s4.passive, h3 = t5 !== A && (s4 === A || e7);
    e7 && this.element.removeEventListener(this.name, this, s4), h3 && this.element.addEventListener(this.name, this, t5), this._$AH = t5;
  }
  handleEvent(t5) {
    "function" == typeof this._$AH ? this._$AH.call(this.options?.host ?? this.element, t5) : this._$AH.handleEvent(t5);
  }
};
var Z = class {
  constructor(t5, i6, s4) {
    this.element = t5, this.type = 6, this._$AN = void 0, this._$AM = i6, this.options = s4;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  _$AI(t5) {
    M(this, t5);
  }
};
var B = t2.litHtmlPolyfillSupport;
B?.(S2, k), (t2.litHtmlVersions ?? (t2.litHtmlVersions = [])).push("3.3.3");
var D = (t5, i6, s4) => {
  const e7 = s4?.renderBefore ?? i6;
  let h3 = e7._$litPart$;
  if (void 0 === h3) {
    const t6 = s4?.renderBefore ?? null;
    e7._$litPart$ = h3 = new k(i6.insertBefore(c3(), t6), t6, void 0, s4 ?? {});
  }
  return h3._$AI(t5), h3;
};

// node_modules/lit-element/lit-element.js
var s3 = globalThis;
var i4 = class extends y {
  constructor() {
    super(...arguments), this.renderOptions = { host: this }, this._$Do = void 0;
  }
  createRenderRoot() {
    var _a;
    const t5 = super.createRenderRoot();
    return (_a = this.renderOptions).renderBefore ?? (_a.renderBefore = t5.firstChild), t5;
  }
  update(t5) {
    const r6 = this.render();
    this.hasUpdated || (this.renderOptions.isConnected = this.isConnected), super.update(t5), this._$Do = D(r6, this.renderRoot, this.renderOptions);
  }
  connectedCallback() {
    super.connectedCallback(), this._$Do?.setConnected(true);
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this._$Do?.setConnected(false);
  }
  render() {
    return E;
  }
};
i4._$litElement$ = true, i4["finalized"] = true, s3.litElementHydrateSupport?.({ LitElement: i4 });
var o4 = s3.litElementPolyfillSupport;
o4?.({ LitElement: i4 });
(s3.litElementVersions ?? (s3.litElementVersions = [])).push("4.2.2");

// node_modules/@lit/reactive-element/decorators/custom-element.js
var t3 = (t5) => (e7, o6) => {
  void 0 !== o6 ? o6.addInitializer(() => {
    customElements.define(t5, e7);
  }) : customElements.define(t5, e7);
};

// node_modules/@lit/reactive-element/decorators/property.js
var o5 = { attribute: true, type: String, converter: u, reflect: false, hasChanged: f };
var r4 = (t5 = o5, e7, r6) => {
  const { kind: n5, metadata: i6 } = r6;
  let s4 = globalThis.litPropertyMetadata.get(i6);
  if (void 0 === s4 && globalThis.litPropertyMetadata.set(i6, s4 = /* @__PURE__ */ new Map()), "setter" === n5 && ((t5 = Object.create(t5)).wrapped = true), s4.set(r6.name, t5), "accessor" === n5) {
    const { name: o6 } = r6;
    return { set(r7) {
      const n6 = e7.get.call(this);
      e7.set.call(this, r7), this.requestUpdate(o6, n6, t5, true, r7);
    }, init(e8) {
      return void 0 !== e8 && this.C(o6, void 0, t5, e8), e8;
    } };
  }
  if ("setter" === n5) {
    const { name: o6 } = r6;
    return function(r7) {
      const n6 = this[o6];
      e7.call(this, r7), this.requestUpdate(o6, n6, t5, true, r7);
    };
  }
  throw Error("Unsupported decorator location: " + n5);
};
function n4(t5) {
  return (e7, o6) => "object" == typeof o6 ? r4(t5, e7, o6) : ((t6, e8, o7) => {
    const r6 = e8.hasOwnProperty(o7);
    return e8.constructor.createProperty(o7, t6), r6 ? Object.getOwnPropertyDescriptor(e8, o7) : void 0;
  })(t5, e7, o6);
}

// node_modules/@lit/reactive-element/decorators/state.js
function r5(r6) {
  return n4({ ...r6, state: true, attribute: false });
}

// node_modules/lit-html/directive.js
var t4 = { ATTRIBUTE: 1, CHILD: 2, PROPERTY: 3, BOOLEAN_ATTRIBUTE: 4, EVENT: 5, ELEMENT: 6 };
var e5 = (t5) => (...e7) => ({ _$litDirective$: t5, values: e7 });
var i5 = class {
  constructor(t5) {
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  _$AT(t5, e7, i6) {
    this._$Ct = t5, this._$AM = e7, this._$Ci = i6;
  }
  _$AS(t5, e7) {
    return this.update(t5, e7);
  }
  update(t5, e7) {
    return this.render(...e7);
  }
};

// node_modules/lit-html/directives/class-map.js
var e6 = e5(class extends i5 {
  constructor(t5) {
    if (super(t5), t5.type !== t4.ATTRIBUTE || "class" !== t5.name || t5.strings?.length > 2) throw Error("`classMap()` can only be used in the `class` attribute and must be the only part in the attribute.");
  }
  render(t5) {
    return " " + Object.keys(t5).filter((s4) => t5[s4]).join(" ") + " ";
  }
  update(s4, [i6]) {
    if (void 0 === this.st) {
      this.st = /* @__PURE__ */ new Set(), void 0 !== s4.strings && (this.nt = new Set(s4.strings.join(" ").split(/\s/).filter((t5) => "" !== t5)));
      for (const t5 in i6) i6[t5] && !this.nt?.has(t5) && this.st.add(t5);
      return this.render(i6);
    }
    const r6 = s4.element.classList;
    for (const t5 of this.st) t5 in i6 || (r6.remove(t5), this.st.delete(t5));
    for (const t5 in i6) {
      const s5 = !!i6[t5];
      s5 === this.st.has(t5) || this.nt?.has(t5) || (s5 ? (r6.add(t5), this.st.add(t5)) : (r6.remove(t5), this.st.delete(t5)));
    }
    return E;
  }
});

// src/actions.ts
var HOLD_MS = 500;
var DOUBLE_TAP_MS = 250;
function hasAction(action) {
  return action !== void 0 && action.action !== "none";
}
function isTappable(config) {
  return config.tap_action === void 0 || hasAction(config.tap_action);
}
var GestureDetector = class {
  constructor(config, fire) {
    this.config = config;
    this.fire = fire;
    this.held = false;
  }
  pointerDown(event) {
    this.held = false;
    clearTimeout(this.holdTimer);
    if (event.button === 0 && hasAction(this.config()?.hold_action)) {
      this.holdTimer = setTimeout(() => {
        this.held = true;
        this.fire("hold");
      }, HOLD_MS);
    }
  }
  pointerUp() {
    clearTimeout(this.holdTimer);
  }
  click() {
    if (this.held) {
      this.held = false;
      return;
    }
    if (!hasAction(this.config()?.double_tap_action)) {
      this.fire("tap");
      return;
    }
    if (this.tapTimer !== void 0) {
      clearTimeout(this.tapTimer);
      this.tapTimer = void 0;
      this.fire("double_tap");
      return;
    }
    this.tapTimer = setTimeout(() => {
      this.tapTimer = void 0;
      this.fire("tap");
    }, DOUBLE_TAP_MS);
  }
  key(event) {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      this.fire("tap");
    }
  }
  dispose() {
    clearTimeout(this.holdTimer);
    clearTimeout(this.tapTimer);
    this.tapTimer = void 0;
  }
};

// src/const.ts
var CARD_VERSION = "2.3.0";
var DEFAULT_SCROLL_INDICATOR = "both";
var STATUSES = [
  "ingame",
  "online",
  "busy",
  "looking_to_play",
  "looking_to_trade",
  "away",
  "snooze",
  "offline",
  "unavailable"
];
var STEAM_PREFIX = "sensor.steam_";
var STORE_URL = "https://store.steampowered.com/app/";

// src/fade.ts
var SCROLL_INDICATORS = ["both", "fade", "scrollbar"];
function validScrollIndicator(config) {
  return config.scroll_indicator === void 0 || config.scroll_indicator === null || SCROLL_INDICATORS.includes(config.scroll_indicator);
}
function scrollIndicator(config, fallback) {
  return config.scroll_indicator ?? fallback;
}
function scrollIndicatorSchema(text) {
  return [
    {
      name: "scroll_indicator",
      selector: {
        select: {
          mode: "dropdown",
          options: SCROLL_INDICATORS.map((value) => ({ value, label: text(`editor.scroll_indicator_${value}`) }))
        }
      }
    }
  ];
}
function scrollIndicatorData(config, fallback) {
  return { ...config, scroll_indicator: scrollIndicator(config, fallback) };
}
function tidyScrollIndicator(config, fallback) {
  const tidied = { ...config };
  if (scrollIndicator(tidied, fallback) === fallback) {
    delete tidied.scroll_indicator;
  }
  return tidied;
}
var fadeStyles = i`
    .fades {
        --fade-length: min(24px, 25%);
        scroll-padding-block: calc(var(--fade-top-offset, 0px) + var(--fade-length, 24px)) var(--fade-length, 24px);
    }

    .fade-top {
        mask-image: linear-gradient(
            to bottom,
            #000 var(--fade-top-offset, 0px),
            transparent var(--fade-top-offset, 0px),
            #000 calc(var(--fade-top-offset, 0px) + var(--fade-length, 24px))
        );
    }

    .fade-bottom {
        mask-image: linear-gradient(to top, transparent, #000 var(--fade-length, 24px));
    }

    .fade-top.fade-bottom {
        mask-image: linear-gradient(
            to bottom,
            #000 var(--fade-top-offset, 0px),
            transparent var(--fade-top-offset, 0px),
            #000 calc(var(--fade-top-offset, 0px) + var(--fade-length, 24px)),
            #000 calc(100% - var(--fade-length, 24px)),
            transparent
        );
    }

    /* Over the card's own scrollbar style, whatever its selector. */
    .scroll-hidden {
        scrollbar-width: none !important;
    }

    .scroll-hidden::-webkit-scrollbar {
        display: none;
    }
`;
function markFade(part) {
  const hidden = part.scrollHeight - part.clientHeight;
  part.classList.toggle("fade-top", hidden > 1 && part.scrollTop > 1);
  part.classList.toggle("fade-bottom", hidden > 1 && hidden - part.scrollTop > 1);
}
var onScroll = (event) => markFade(event.currentTarget);
var ScrollFade = class {
  constructor(host, parts, indicator) {
    this.host = host;
    this.parts = parts;
    this.indicator = indicator;
    /** Each followed part with the children whose size it watches. */
    this.followed = /* @__PURE__ */ new Map();
    this.resized = typeof ResizeObserver === "undefined" ? void 0 : new ResizeObserver((entries) => {
      for (const { target } of entries) {
        const part = this.followed.has(target) ? target : target.parentElement;
        if (part && this.followed.has(part)) {
          markFade(part);
        }
      }
    });
    host.addController(this);
  }
  hostConnected() {
    if (this.host.hasUpdated) {
      this.follow();
    }
  }
  hostUpdated() {
    if (this.host.isConnected) {
      this.follow();
    }
  }
  hostDisconnected() {
    for (const part of [...this.followed.keys()]) {
      this.forget(part);
    }
  }
  follow() {
    const indicator = this.indicator();
    const now = new Set(indicator === "scrollbar" ? [] : this.parts());
    for (const part of [...this.followed.keys()]) {
      if (!now.has(part)) {
        this.forget(part);
      }
    }
    for (const part of now) {
      if (!this.followed.has(part)) {
        part.addEventListener("scroll", onScroll, { passive: true });
        this.resized?.observe(part);
      }
      part.classList.add("fades");
      part.classList.toggle("scroll-hidden", indicator === "fade");
      const before = this.followed.get(part) ?? [];
      const children = [...part.children];
      before.filter((child) => !children.includes(child)).forEach((child) => this.resized?.unobserve(child));
      children.filter((child) => !before.includes(child)).forEach((child) => this.resized?.observe(child));
      this.followed.set(part, children);
      markFade(part);
    }
  }
  forget(part) {
    this.followed.get(part)?.forEach((child) => this.resized?.unobserve(child));
    this.followed.delete(part);
    part.removeEventListener("scroll", onScroll);
    this.resized?.unobserve(part);
    part.classList.remove("fades", "fade-top", "fade-bottom", "scroll-hidden");
  }
};

// src/height.ts
var HEIGHT_MODES = ["auto", "fixed", "max"];
var pixels = (value) => value == null || typeof value === "number" && Number.isFinite(value) && value > 0;
function validHeight(config) {
  return (config.height_mode == null || HEIGHT_MODES.includes(config.height_mode)) && pixels(config.height) && pixels(config.max_height);
}
function heightMode(config) {
  return config.height_mode ?? (config.height ? "fixed" : config.max_height ? "max" : "auto");
}
var ROW_HEIGHT = 56;
var ROW_GAP = 8;
function heightStyle(config, layout, minimum = 0) {
  const rows = config.grid_options ? config.grid_options.rows : config.layout_options?.grid_rows;
  if (layout === "grid" && typeof rows === "number") {
    return "height: 100%";
  }
  const mode = heightMode(config);
  if (mode === "fixed" && config.height) {
    return `height: ${Math.max(config.height, minimum)}px`;
  }
  return mode === "max" && config.max_height ? `max-height: ${Math.max(config.max_height, minimum)}px` : "";
}
function gridMinRows(minimum) {
  return Math.max(1, Math.ceil((minimum + ROW_GAP) / (ROW_HEIGHT + ROW_GAP)));
}
function heightCardSize(config, content, minimum = 0) {
  const mode = heightMode(config);
  if (mode === "fixed" && config.height) {
    return Math.max(1, Math.round(Math.max(config.height, minimum) / 50));
  }
  return mode === "max" && config.max_height ? Math.max(1, Math.min(content, Math.round(Math.max(config.max_height, minimum) / 50))) : content;
}

// src/rows.ts
var ROW_STEPS = ["full", "half"];
var ROW_PX = 64;
var ROW_GAP_PX = 8;
function validRowStep(config) {
  return config.row_step === void 0 || config.row_step === null || ROW_STEPS.includes(config.row_step);
}
var step = (config) => config.row_step === "half" ? ROW_PX / 2 : ROW_PX;
var SLACK_PX = 0.01;
function drawnScale(card) {
  const layout = Number.parseFloat(getComputedStyle(card).width) || 0;
  const drawn = card.getBoundingClientRect().width;
  return layout > 0 && drawn > 0 ? drawn / layout : 1;
}
function filledHeight(content, config, limit = Infinity) {
  return Math.min(Math.max(1, Math.ceil((content - SLACK_PX + ROW_GAP_PX) / step(config))) * step(config) - ROW_GAP_PX, limit);
}
function spareRoom(filled, content) {
  return Math.max(0, Math.floor(filled - content + SLACK_PX));
}
function heldSpare(held, content) {
  const spare = spareRoom(held, content);
  return spare < ROW_PX ? spare : 0;
}
function fillLimit(config, layout, minimum = 0) {
  const rows = config.grid_options ? config.grid_options.rows : config.layout_options?.grid_rows;
  if (layout !== "grid" || typeof rows === "number") {
    return 0;
  }
  const mode = heightMode(config);
  if (mode === "fixed" && config.height) {
    return 0;
  }
  if (mode !== "max" || !config.max_height) {
    return Infinity;
  }
  const down = Math.floor((config.max_height + ROW_GAP_PX) / step(config)) * step(config) - ROW_GAP_PX;
  return Math.max(down, filledHeight(minimum, config));
}
function filledStyle(config, layout, minimum, filled) {
  const limit = fillLimit(config, layout, minimum);
  if (!limit) {
    return heightStyle(config, layout, minimum);
  }
  return [limit < Infinity && `max-height: ${limit}px`, filled && `min-height: ${filled}px`].filter(Boolean).join("; ");
}
function rowStepSchema(config, text) {
  if (heightMode(config) === "fixed" && config.height) {
    return [];
  }
  return [
    {
      name: "row_step",
      selector: {
        select: { mode: "dropdown", options: ROW_STEPS.map((value) => ({ value, label: text(`editor.row_step_${value}`) })) }
      }
    }
  ];
}
function rowStepData(config) {
  return { ...config, row_step: config.row_step ?? "full" };
}
function tidyRowStep(config) {
  const tidied = { ...config };
  if (tidied.row_step !== "half" || heightMode(tidied) === "fixed" && tidied.height) {
    delete tidied.row_step;
  }
  return tidied;
}

// src/friends.ts
var PLATFORM = "steam_online";
function isSteamPlayer(entity, entities) {
  if (entity === void 0 || !entity.entity_id.startsWith("sensor.")) {
    return false;
  }
  if (entities !== void 0) {
    const entry = entities[entity.entity_id];
    return entry?.platform === PLATFORM && entry.translation_key === "account";
  }
  if (entity.entity_id.startsWith(STEAM_PREFIX)) {
    return true;
  }
  const options = entity.attributes.options;
  return Array.isArray(options) && options.includes("looking_to_trade");
}
function steamPlayers(hass) {
  return Object.keys(hass.states).filter((id) => isSteamPlayer(hass.states[id], hass.entities)).sort();
}
var byDevice = /* @__PURE__ */ new WeakMap();
function deviceEntries(entities, device) {
  let index = byDevice.get(entities);
  if (index === void 0) {
    index = /* @__PURE__ */ new Map();
    for (const entry of Object.values(entities)) {
      if (entry?.device_id && entry.platform === PLATFORM) {
        const entries = index.get(entry.device_id) ?? [];
        entries.push(entry);
        index.set(entry.device_id, entries);
      }
    }
    byDevice.set(entities, index);
  }
  return index.get(device) ?? [];
}
function deviceEntityIds(hass, entityId) {
  const device = hass.entities?.[entityId]?.device_id;
  return hass.entities && device ? deviceEntries(hass.entities, device).map((entry) => entry.entity_id) : [entityId];
}
function siblings(hass, entityId) {
  const found = /* @__PURE__ */ new Map();
  const device = hass.entities?.[entityId]?.device_id;
  if (!hass.entities || !device) {
    return found;
  }
  for (const entry of deviceEntries(hass.entities, device)) {
    const state = hass.states[entry.entity_id];
    if (entry.translation_key && entry.entity_id !== entityId && state) {
      found.set(entry.translation_key, state);
    }
  }
  return found;
}
function known(value) {
  if (value === void 0 || value === null || value === "" || value === "unknown" || value === "unavailable") {
    return void 0;
  }
  return String(value);
}
function pictureOf(entity) {
  return entity.state !== "unavailable" ? known(entity.attributes.entity_picture) : void 0;
}
function readPlayer(hass, entity) {
  const own = siblings(hass, entity.entity_id);
  const attributes = entity.attributes;
  const playing = own.get("now_playing");
  const levelSensor = own.get("level");
  const lastOnlineSensor = own.get("last_online");
  const game = playing ? known(playing.state) : known(attributes.game);
  const image = (key, attribute) => {
    const entity2 = own.get(key);
    return entity2 ? pictureOf(entity2) : attribute ? known(attributes[attribute]) : void 0;
  };
  const player = {
    entity,
    level: levelSensor ? known(levelSensor.state) : known(attributes.level),
    lastOnline: lastOnlineSensor ? known(lastOnlineSensor.state) : known(attributes.last_online)
  };
  if (game === void 0) {
    return player;
  }
  return {
    ...player,
    game,
    gameId: playing ? known(playing.attributes.app_id) : known(attributes.game_id),
    gameIcon: playing ? known(playing.attributes.entity_picture) : known(attributes.game_icon),
    gameSince: playing ? known(playing.last_changed) : void 0,
    header: image("header_capsule", "game_image_header"),
    main: image("main_capsule", "game_image_main"),
    hero: image("library_hero"),
    logo: image("library_logo")
  };
}
function displayName(hass, entity, overrides) {
  const override = overrides?.find((item) => item?.entity === entity.entity_id)?.name;
  return override || hass.formatEntityName?.(entity, [{ type: "device" }, { type: "entity" }]) || String(entity.attributes.friendly_name ?? entity.entity_id);
}
function sortByName(hass, players, overrides) {
  const names = new Map(players.map((player) => [player, displayName(hass, player.entity, overrides)]));
  return [...players].sort((one, other) => names.get(one).localeCompare(names.get(other)));
}
function inGame(player) {
  return player.game !== void 0 && player.entity.state !== "offline" && player.entity.state !== "unavailable";
}
function statusOf(player) {
  const state = player.entity.state;
  return STATUSES.includes(state) && state !== "ingame" ? state : "unavailable";
}
function groupByStatus(players) {
  var _a;
  const groups = {};
  for (const player of players) {
    (groups[_a = inGame(player) ? "ingame" : statusOf(player)] ?? (groups[_a] = [])).push(player);
  }
  return groups;
}
function pairs(items) {
  const rows = [];
  for (let index = 0; index < items.length; index += 2) {
    rows.push(items.slice(index, index + 2));
  }
  return rows;
}
function moment(time) {
  const value = time ? Date.parse(time) : NaN;
  return Number.isNaN(value) ? void 0 : value;
}
function elapsed(time, now = Date.now()) {
  const since = moment(time);
  if (since === void 0) {
    return void 0;
  }
  const seconds = Math.max(0, Math.floor((now - since) / 1e3));
  if (seconds < 60) {
    return { amount: seconds, unit: "seconds" };
  }
  if (seconds < 3600) {
    return { amount: Math.floor(seconds / 60), unit: "minutes" };
  }
  if (seconds < 86400) {
    return { amount: Math.floor(seconds / 3600), unit: "hours" };
  }
  if (seconds < 604800) {
    return { amount: Math.floor(seconds / 86400), unit: "days" };
  }
  return { amount: Math.floor(seconds / 604800), unit: "weeks" };
}
function playTime(since, now = Date.now()) {
  const start = moment(since);
  if (start === void 0) {
    return void 0;
  }
  const minutes = Math.max(0, Math.floor((now - start) / 6e4));
  return { hours: Math.floor(minutes / 60), minutes: minutes % 60 };
}
function avatarUrl(entity) {
  const picture = entity.attributes.entity_picture;
  return typeof picture === "string" ? picture.replace("_medium", "_full") : void 0;
}

// src/localize/languages/en.json
var en_default = {
  common: {
    invalid_configuration: "Invalid configuration",
    invalid_height: "Invalid height. height and max_height must be positive numbers of pixels, and height_mode auto, fixed or max.",
    invalid_row_step: "Invalid rounding. row_step must be full or half.",
    invalid_scroll_indicator: "Invalid scroll_indicator. It must be both, fade or scrollbar.",
    description: "A compact card to show Steam integrations",
    name: "Steam card compact",
    last_seen: "Last seen {amount} {unit} ago",
    entity_not_found: "Entity {entity} was not found.",
    level: "Steam level {level}",
    title: "Steam friends",
    minutes: "{minutes} min",
    hours: "{hours} h",
    hours_minutes: "{hours} h {minutes} min"
  },
  statuses: {
    ingame: "In game",
    online: "Online",
    busy: "Busy",
    away: "Away",
    snooze: "Snoozing",
    looking_to_play: "Looking to play",
    looking_to_trade: "Looking to trade",
    offline: "Offline",
    unavailable: "Unavailable"
  },
  time_units: {
    minutes: "min",
    hours: "h",
    days: "days",
    weeks: "weeks",
    seconds: "s",
    one_seconds: "s",
    one_minutes: "min",
    one_hours: "h",
    one_days: "day",
    one_weeks: "week"
  },
  editor: {
    entity: "Players",
    entity_helper: "The players to show. One player with the player layout shows the big card.",
    auto_populate: "Every player",
    auto_populate_helper: "Lists every Steam player there is without picking them one by one.",
    title: "Title",
    layout: "Layout",
    layout_helper: "Automatic draws the big card when only one player is chosen.",
    layout_auto: "Automatic",
    layout_list: "List",
    layout_player: "One player",
    game_background: "Game picture",
    game_background_helper: "Draws the game's picture behind the player.",
    name_overrides: "Names",
    name_overrides_helper: "Names to show instead of the players' own.",
    override_entity: "Player",
    override_name: "Name",
    interactions: "Interactions",
    tap_action: "Tap",
    hold_action: "Hold",
    double_tap_action: "Double tap",
    row_step: "Rounding in a sections view",
    row_step_helper: "With automatic row height, the card's height is rounded up to whole rows, or to half rows to save space.",
    row_step_full: "Whole rows",
    row_step_half: "Half rows",
    scroll_indicator: "Scrolling",
    scroll_indicator_helper: "Shown when the card's height is limited and its content doesn't all fit",
    scroll_indicator_both: "Faded edge and scrollbar",
    scroll_indicator_fade: "Faded edge",
    scroll_indicator_scrollbar: "Scrollbar"
  }
};

// src/localize/languages/fi.json
var fi_default = {
  common: {
    invalid_configuration: "Virheellinen konfiguraatio",
    invalid_height: "Virheellinen korkeus. Korkeuksien (height ja max_height) on oltava positiivisia lukuja pikselein\xE4, ja korkeustilan (height_mode) auto, fixed tai max.",
    invalid_row_step: "Virheellinen py\xF6ristys. Py\xF6ristyksen (row_step) on oltava full tai half.",
    invalid_scroll_indicator: "Virheellinen scroll_indicator. Sen on oltava both, fade tai scrollbar.",
    description: "Kompakti kortti Steam-integraation tietojen n\xE4ytt\xE4miseksi",
    name: "Steam card compact",
    last_seen: "N\xE4hty {amount} {unit} sitten",
    entity_not_found: "Entiteetti\xE4 {entity} ei l\xF6ydetty.",
    level: "Steam-taso {level}",
    title: "Steam-kaverit",
    minutes: "{minutes} min",
    hours: "{hours} h",
    hours_minutes: "{hours} h {minutes} min"
  },
  statuses: {
    ingame: "Peliss\xE4",
    online: "Paikalla",
    busy: "Varattu",
    away: "Poissa",
    snooze: "Toimeton",
    looking_to_play: "Etsii peliseuraa",
    looking_to_trade: "Haluaa vaihtaa",
    offline: "Offline-tilassa",
    unavailable: "Ei saatavilla"
  },
  time_units: {
    minutes: "min",
    hours: "h",
    days: "pv",
    weeks: "vko",
    seconds: "s",
    one_seconds: "s",
    one_minutes: "min",
    one_hours: "h",
    one_days: "pv",
    one_weeks: "vko"
  },
  editor: {
    entity: "Pelaajat",
    entity_helper: "N\xE4ytett\xE4v\xE4t pelaajat. Yksi pelaaja yhden pelaajan asettelulla n\xE4ytt\xE4\xE4 ison kortin.",
    auto_populate: "Kaikki pelaajat",
    auto_populate_helper: "Listaa kaikki Steam-pelaajat ilman ett\xE4 ne erikseen valitaan.",
    title: "Otsikko",
    layout: "Asettelu",
    layout_helper: "Automaattinen piirt\xE4\xE4 ison kortin, kun vain yksi pelaaja on valittu.",
    layout_auto: "Automaattinen",
    layout_list: "Lista",
    layout_player: "Yksi pelaaja",
    game_background: "Pelin kuva",
    game_background_helper: "Piirt\xE4\xE4 pelin kuvan pelaajan taakse.",
    name_overrides: "Nimet",
    name_overrides_helper: "Nimet, jotka n\xE4ytet\xE4\xE4n pelaajien omien nimien sijaan.",
    override_entity: "Pelaaja",
    override_name: "Nimi",
    interactions: "Toiminnot",
    tap_action: "Napautus",
    hold_action: "Pitk\xE4 painallus",
    double_tap_action: "Kaksoisnapautus",
    row_step: "Py\xF6ristys osioihin jaetussa n\xE4kym\xE4ss\xE4",
    row_step_helper: "Automaattisella rivikorkeudella kortin korkeus py\xF6ristet\xE4\xE4n yl\xF6sp\xE4in kokonaisiin riveihin, tai tilan s\xE4\xE4st\xE4miseksi puolikkaisiin riveihin.",
    row_step_full: "Kokonaisiin riveihin",
    row_step_half: "Puolikkaisiin riveihin",
    scroll_indicator: "Vieritys",
    scroll_indicator_helper: "N\xE4kyy, kun kortin korkeus on rajattu eik\xE4 koko sis\xE4lt\xF6 mahdu siihen",
    scroll_indicator_both: "H\xE4ivytetty reuna ja vierityspalkki",
    scroll_indicator_fade: "H\xE4ivytetty reuna",
    scroll_indicator_scrollbar: "Vierityspalkki"
  }
};

// src/localize/localize.ts
var FILES = { "./languages/en.json": en_default, "./languages/fi.json": fi_default };
var LANGUAGES = Object.fromEntries(
  Object.entries(FILES).map(([path, table]) => [path.replace(/^.*\/|\.json$/g, "").toLowerCase(), table])
);
var LANGUAGE_CODES = Object.keys(LANGUAGES).sort();
function translate(language, key) {
  for (const code of languageCodes(language)) {
    const text = read(LANGUAGES[code], key);
    if (text !== void 0) {
      return text;
    }
  }
  return read(LANGUAGES.en, key) ?? key;
}
function languageCodes(language) {
  const tag = (language ?? "en").trim().toLowerCase().replace(/_/g, "-");
  const base = tag.split("-")[0];
  return tag === base ? [base] : [tag, base];
}
function read(table, key) {
  let value = table;
  for (const part of key.split(".")) {
    if (value === null || typeof value !== "object") {
      return void 0;
    }
    value = value[part];
  }
  return typeof value === "string" ? value : void 0;
}
function browserLanguage() {
  return document.documentElement.lang || navigator.language || "en";
}
function languageOf(hass) {
  return hass?.locale?.language ?? hass?.language ?? browserLanguage();
}

// src/editor.ts
var DEFAULTS = { layout: "auto", game_background: true, auto_populate: false };
function schema(hass, config, text) {
  const players = steamPlayers(hass);
  return [
    ...config.auto_populate === true ? [] : [
      {
        name: "entity",
        required: true,
        selector: {
          entity: { multiple: true, domain: "sensor", include_entities: players }
        }
      }
    ],
    { name: "auto_populate", selector: { boolean: {} } },
    {
      name: "layout",
      selector: {
        select: {
          mode: "dropdown",
          options: [
            { value: "auto", label: text("editor.layout_auto") },
            { value: "list", label: text("editor.layout_list") },
            { value: "player", label: text("editor.layout_player") }
          ]
        }
      }
    },
    { name: "title", selector: { text: {} } },
    { name: "game_background", selector: { boolean: {} } },
    ...rowStepSchema(config, text),
    ...scrollIndicatorSchema(text),
    {
      name: "name_overrides",
      selector: {
        object: {
          multiple: true,
          label_field: "name",
          description_field: "entity",
          fields: {
            entity: {
              label: text("editor.override_entity"),
              required: true,
              selector: { entity: { domain: "sensor", include_entities: players } }
            },
            name: { label: text("editor.override_name"), required: true, selector: { text: {} } }
          }
        }
      }
    },
    {
      type: "expandable",
      name: "interactions",
      flatten: true,
      schema: [
        { name: "tap_action", selector: { ui_action: { default_action: "more-info" } } },
        { name: "hold_action", selector: { ui_action: { default_action: "none" } } },
        { name: "double_tap_action", selector: { ui_action: { default_action: "none" } } }
      ]
    }
  ];
}
var SteamCardCompactEditor = class extends i4 {
  constructor() {
    super(...arguments);
    this.config = { type: "custom:steam-card-compact" };
  }
  setConfig(config) {
    this.config = { ...config };
  }
  render() {
    if (!this.hass) {
      return A;
    }
    const entity = typeof this.config.entity === "string" ? [this.config.entity] : this.config.entity;
    return b2`
            <ha-form
                .hass=${this.hass}
                .data=${scrollIndicatorData(rowStepData({ ...DEFAULTS, ...this.config, entity }), DEFAULT_SCROLL_INDICATOR)}
                .schema=${schema(this.hass, this.config, (key) => this.text(key))}
                .computeLabel=${(entry) => this.text(`editor.${entry.name}`)}
                .computeHelper=${(entry) => this.helper(entry.name)}
                @value-changed=${this.valueChanged}
            ></ha-form>
        `;
  }
  valueChanged(event) {
    const config = tidyScrollIndicator(tidyRowStep(event.detail.value), DEFAULT_SCROLL_INDICATOR);
    if (Array.isArray(config.entity)) {
      if (config.entity.length === 0) {
        delete config.entity;
      } else if (config.entity.length === 1 && !Array.isArray(this.config.entity) && (config.layout ?? "auto") !== "list") {
        config.entity = config.entity[0];
      }
    }
    if (config.auto_populate) {
      delete config.entity;
    }
    if (!config.title) {
      delete config.title;
    }
    if (Array.isArray(config.name_overrides) && config.name_overrides.length === 0) {
      delete config.name_overrides;
    }
    for (const [key, value] of Object.entries(DEFAULTS)) {
      if (config[key] === value) {
        delete config[key];
      }
    }
    this.dispatchEvent(new CustomEvent("config-changed", { detail: { config }, bubbles: true, composed: true }));
  }
  text(key) {
    return translate(this.language(), key);
  }
  helper(name) {
    const key = `editor.${name}_helper`;
    const helper = translate(this.language(), key);
    return helper === key ? void 0 : helper;
  }
  language() {
    return languageOf(this.hass);
  }
};
__decorateClass([
  n4({ attribute: false })
], SteamCardCompactEditor.prototype, "hass", 2);
__decorateClass([
  r5()
], SteamCardCompactEditor.prototype, "config", 2);
SteamCardCompactEditor = __decorateClass([
  t3("steam-card-compact-editor")
], SteamCardCompactEditor);

// src/logo.ts
var STEAM_LOGO = b2`
    <div class="steam-game-default-bg">
        <svg class="steam-logo" version="1.0" viewBox="0 0 467 143" preserveAspectRatio="xMidYMid meet">
            <g id="g6" transform="translate(-66.97417,-43.726937)">
                <path
                    class="st0"
                    d="m 137.9,45.1 c -36.7,0 -66.8,28.3 -69.7,64.3 l 37.5,15.5 c 3.2,-2.2 7,-3.4 11.1,-3.4 0.4,0 0.7,0 1.1,0 l 16.7,-24.2 c 0,-0.1 0,-0.2 0,-0.3 0,-14.5 11.8,-26.4 26.4,-26.4 14.5,0 26.4,11.8 26.4,26.4 0,14.6 -11.8,26.4 -26.4,26.4 -0.2,0 -0.4,0 -0.6,0 l -23.8,17 c 0,0.3 0,0.6 0,0.9 0,10.9 -8.9,19.8 -19.8,19.8 -9.6,0 -17.6,-6.8 -19.4,-15.9 L 70.6,134.1 c 8.3,29.4 35.3,50.9 67.3,50.9 38.6,0 69.9,-31.3 69.9,-69.9 0,-38.7 -31.3,-70 -69.9,-70"
                    id="path1"
                />
                <path
                    class="st0"
                    d="m 112,151.2 -8.6,-3.5 c 1.5,3.2 4.2,5.8 7.7,7.3 7.6,3.1 16.3,-0.4 19.4,-8 1.5,-3.7 1.5,-7.7 0,-11.4 -1.5,-3.7 -4.4,-6.5 -8,-8.1 -3.6,-1.5 -7.5,-1.5 -10.9,-0.2 l 8.9,3.7 c 5.6,2.3 8.2,8.7 5.9,14.3 -2.4,5.6 -8.8,8.3 -14.4,5.9"
                    id="path2"
                />
                <path
                    class="st0"
                    d="m 178.5,97 c 0,-9.7 -7.9,-17.6 -17.6,-17.6 -9.7,0 -17.6,7.9 -17.6,17.6 0,9.7 7.9,17.6 17.6,17.6 9.7,0 17.6,-7.9 17.6,-17.6 m -30.7,0 c 0,-7.3 5.9,-13.2 13.2,-13.2 7.3,0 13.2,5.9 13.2,13.2 0,7.3 -5.9,13.2 -13.2,13.2 -7.3,0 -13.2,-5.9 -13.2,-13.2"
                    id="path3"
                />
                <path
                    class="st0"
                    d="m 282.5,93 -4.7,8.2 c -3.6,-2.5 -8.5,-4 -12.8,-4 -4.9,0 -7.9,2 -7.9,5.6 0,4.4 5.4,5.4 13.3,8.3 8.6,3 13.5,6.6 13.5,14.4 0,10.7 -8.4,16.8 -20.6,16.8 -5.9,0 -13.1,-1.5 -18.5,-4.9 l 3.4,-9.1 c 4.5,2.4 9.8,3.7 14.5,3.7 6.4,0 9.5,-2.4 9.5,-5.9 0,-4 -4.6,-5.2 -12.1,-7.7 -8.5,-2.9 -14.5,-6.6 -14.5,-15.3 0,-9.8 7.8,-15.4 19.1,-15.4 7.9,0.1 14.3,2.6 17.8,5.3"
                    id="path4"
                />
                <polygon
                    class="st0"
                    points="335.1,98.2 319.1,98.2 319.1,141.4 308.1,141.4 308.1,98.2 292.1,98.2 292.1,88.7 335.1,88.7 "
                    id="polygon4"
                />
                <polygon
                    class="st0"
                    points="382.8,141.4 347.3,141.4 347.3,88.7 382.8,88.7 382.8,98.2 358.3,98.2 358.3,110 379.4,110 379.4,119.5 358.3,119.5 358.3,131.9 382.8,131.9 "
                    id="polygon5"
                />
                <path
                    class="st0"
                    d="m 407.4,131.2 -3.5,10.2 h -11.6 l 19.8,-52.7 h 11.1 l 20.3,52.7 h -12 l -3.6,-10.2 z m 10.2,-29.9 -7.2,21.1 H 425 Z"
                    id="path5"
                />
                <polygon
                    class="st0"
                    points="485.8,139.9 479.5,139.9 465.4,109.4 465.4,141.4 454.8,141.4 454.8,88.7 465.3,88.7 483,126.8 500.1,88.7 510.8,88.7 510.8,141.4 500.2,141.4 500.2,109.1 "
                    id="polygon6"
                />
                <path
                    class="st0"
                    d="m 532.1,95.4 c 0,4.5 -3.4,7.3 -7.3,7.3 -3.9,0 -7.3,-2.8 -7.3,-7.3 0,-4.5 3.4,-7.3 7.3,-7.3 3.9,-0.1 7.3,2.7 7.3,7.3 m -13.4,0 c 0,3.8 2.7,6.2 6.1,6.2 3.3,0 6.1,-2.4 6.1,-6.2 0,-3.8 -2.7,-6.1 -6.1,-6.1 -3.3,-0.1 -6.1,2.3 -6.1,6.1 m 6.2,-3.8 c 1.9,0 2.5,1 2.5,2.1 0,1 -0.6,1.7 -1.3,2 l 1.7,3.2 h -1.4 L 525,96.1 h -1.5 v 2.8 h -1.2 v -7.2 h 2.6 z m -1.4,3.4 h 1.3 c 0.8,0 1.3,-0.5 1.3,-1.2 0,-0.7 -0.4,-1.1 -1.3,-1.1 h -1.3 z"
                    id="path6"
                />
            </g>
        </svg>
    </div>
`;

// src/steam-card-compact.ts
console.info(
  `%c  STEAM-CARD-COMPACT 
%c  ${CARD_VERSION}   `,
  "color: orange; font-weight: bold; background: black",
  "color: white; font-weight: bold; background: dimgray"
);
var registry = window;
registry.customCards = registry.customCards ?? [];
registry.customCards.push({
  type: "steam-card-compact",
  name: translate(browserLanguage(), "common.name"),
  description: translate(browserLanguage(), "common.description"),
  documentationURL: "https://github.com/jesmak/steam-card-compact",
  preview: true
});
var HEADER_GAP_PX = 8;
var SLACK_PX2 = 0.01;
function px(value) {
  return Number.parseFloat(value ?? "") || 0;
}
var SteamCardCompact = class extends i4 {
  constructor() {
    super();
    this.failed = /* @__PURE__ */ new Set();
    this.filled = 0;
    this.spare = 0;
    this.oneARow = false;
    this.gestures = /* @__PURE__ */ new Map();
    this.resizes = typeof ResizeObserver === "undefined" ? void 0 : new ResizeObserver(() => this.fillRowsSoon());
    new ScrollFade(
      this,
      () => this.heightStyle() ? this.renderRoot.querySelectorAll(".list") : [],
      () => scrollIndicator(this.config ?? {}, DEFAULT_SCROLL_INDICATOR)
    );
  }
  static getConfigElement() {
    return document.createElement("steam-card-compact-editor");
  }
  /** Offers every Steam player there is when the card is added from the picker. */
  static getStubConfig(hass) {
    const players = steamPlayers({ states: hass?.states ?? {}, entities: hass?.entities });
    return players.length > 0 ? { entity: players } : { auto_populate: true };
  }
  setConfig(config) {
    if (!config || config.auto_populate === void 0 && config.entity === void 0) {
      throw new Error(translate(browserLanguage(), "common.invalid_configuration"));
    }
    if (!validHeight(config)) {
      throw new Error(translate(browserLanguage(), "common.invalid_height"));
    }
    if (!validRowStep(config)) {
      throw new Error(translate(browserLanguage(), "common.invalid_row_step"));
    }
    if (!validScrollIndicator(config)) {
      throw new Error(translate(browserLanguage(), "common.invalid_scroll_indicator"));
    }
    this.config = { ...config };
  }
  getCardSize() {
    const shown = this.wanted().length;
    return heightCardSize(this.sizing(), this.single() ? 2 : 1 + Math.ceil(shown / 2), this.minimumHeight());
  }
  getGridOptions() {
    const rows = gridMinRows(this.minimumHeight());
    return { columns: 12, rows: "auto", min_columns: 6, min_rows: rows, ...this.single() ? { max_rows: rows } : {} };
  }
  /**
   * The config the card sizes itself by. The big card is fixed in size by design, as it is meant to look the same
   * wherever it is, so a height or rows set for it are left out and it always fits its content. Home Assistant holds
   * its rows to its own by `max_rows` too.
   */
  sizing() {
    const config = { ...this.config ?? {} };
    if (this.single()) {
      delete config.height_mode;
      delete config.height;
      delete config.max_height;
      if (config.grid_options) {
        config.grid_options = { ...config.grid_options, rows: "auto" };
      }
      delete config.layout_options;
    }
    return config;
  }
  // The lowest the card goes when held to a height, with every text on one line as a held card has them. The big card:
  // its border and its player, the 64 px avatar with its padding, one and a half rows, as nothing in it scrolls. The
  // list: its border and padding, the title, and the first status heading with one row of players under it.
  minimumHeight() {
    return this.single() ? 2 + 22 + 64 : 2 + 32 + 37 + 31 + 54;
  }
  // The times ("1 h 20 min", "seen 5 min ago") age while the sensors stay the same, so the card is drawn
  // again every minute. Measured again when it comes back to the page, as its width may have changed meanwhile.
  connectedCallback() {
    super.connectedCallback();
    this.timer = setInterval(() => this.requestUpdate(), 6e4);
    this.requestUpdate();
  }
  disconnectedCallback() {
    super.disconnectedCallback();
    clearInterval(this.timer);
    this.gestures.forEach((detector) => detector.dispose());
    this.gestures.clear();
    this.resizes?.disconnect();
    this.observed = void 0;
    cancelAnimationFrame(this.frame ?? 0);
  }
  updated() {
    const card = this.renderRoot.querySelector("ha-card") ?? void 0;
    if (card !== this.observed) {
      if (this.observed) this.resizes?.unobserve(this.observed);
      if (card) this.resizes?.observe(card);
      this.observed = card;
    }
    this.fillRowsSoon();
  }
  fillRowsSoon() {
    cancelAnimationFrame(this.frame ?? 0);
    this.frame = requestAnimationFrame(() => {
      if (this.measureRows()) {
        this.fillRows();
      }
    });
  }
  /**
   * Puts the list's players one to a row only when two don't fit side by side: when the longest word of a player's
   * name, game or last seen time is wider than the room half a row leaves it, or the player would be taller there than
   * on a row of its own. The play time is left out of the heights, as it may go under its game by design. Then every
   * row, so the list keeps one layout. The list is held to its drawn height meanwhile, its overflow clipped, so nothing
   * around it moves. Held, the card keeps its container query instead, as its texts are cut short on one line and can't
   * tell whether they fit. Returns false when the layout changed.
   */
  measureRows() {
    const list = this.renderRoot.querySelector("ha-card > .list");
    const players = list ? [...list.querySelectorAll(":scope > .user-row > .player")] : [];
    if (!list?.clientWidth || this.heightStyle() || !players.length) return true;
    const heights = () => {
      list.classList.add("timeless");
      const found = players.map(
        (player) => Math.max(
          0,
          ...[...player.querySelectorAll(":scope > .avatar-wrap, :scope > .details")].map(
            (part) => px(getComputedStyle(part).height)
          )
        )
      );
      list.classList.remove("timeless");
      return found;
    };
    const details = players.map((player) => player.querySelector(":scope > .details"));
    const was = list.classList.contains("one-a-row");
    list.style.height = `${Math.round(px(getComputedStyle(list).height) * 64) / 64}px`;
    list.style.overflow = "hidden";
    list.style.overflowAnchor = "none";
    list.classList.remove("one-a-row");
    const paired = heights();
    const rooms = details.map((part) => part ? px(getComputedStyle(part).width) : 0);
    list.classList.add("measuring");
    const words = details.map((part) => part ? px(getComputedStyle(part).width) : 0);
    list.classList.remove("measuring");
    list.classList.add("one-a-row");
    const alone = heights();
    const oneARow = players.some((_2, i6) => words[i6] > rooms[i6] + SLACK_PX2 || paired[i6] > alone[i6] + SLACK_PX2);
    list.classList.toggle("one-a-row", was);
    list.style.height = "";
    list.style.overflow = "";
    list.style.overflowAnchor = "";
    if (oneARow === this.oneARow) return true;
    this.oneARow = oneARow;
    return false;
  }
  /**
   * On automatic rows in a sections view, the card takes the whole rows its content needs, or the half rows with
   * `row_step: half`, so the cards under it stay on the rows, up to the limit of a card that grows up to one. The
   * content is measured by its own size, never by the
   * parts that grow to fill the card: the list's last row, and the big card's avatar and texts, which sit in the middle
   * of a player that grows. What a whole row leaves over goes under the list's title, measured out of the content
   * again each time, and in the big card to the player, which grows to take it. A list held to a height that leaves
   * less than a row over its content puts that room under the title too, and more under the list.
   */
  fillRows() {
    const card = this.renderRoot.querySelector("ha-card");
    const limit = fillLimit(this.sizing(), this.layout, this.minimumHeight());
    const held = !limit && Boolean(this.heightStyle());
    if (!card || !card.clientWidth || !limit && !held) {
      if (this.filled) this.filled = 0;
      if (this.spare) this.spare = 0;
      return;
    }
    const scale = drawnScale(card);
    const style = getComputedStyle(card);
    const borders = (parseFloat(style.borderTopWidth) || 0) + (parseFloat(style.borderBottomWidth) || 0);
    let content;
    const player = card.querySelector(":scope > .player.big");
    const header = card.querySelector(":scope > .card-header");
    if (player) {
      const own = getComputedStyle(player);
      const inner = [...player.querySelectorAll(":scope > .avatar-wrap, :scope > .details")].map(
        (part) => part.getBoundingClientRect().height / scale
      );
      content = borders + (parseFloat(own.paddingTop) || 0) + Math.max(0, ...inner) + (parseFloat(own.paddingBottom) || 0);
    } else {
      const list = card.querySelector(":scope > .list");
      const last = list?.lastElementChild ?? list ?? card.lastElementChild;
      if (!last) return;
      const shown = header ? Math.max(0, (parseFloat(getComputedStyle(header).paddingBottom) || 0) - HEADER_GAP_PX) : 0;
      content = (last.getBoundingClientRect()[last === list ? "top" : "bottom"] - card.getBoundingClientRect().top) / scale + (list?.scrollTop ?? 0) + (parseFloat(style.paddingBottom) || 0) + (parseFloat(style.borderBottomWidth) || 0) - shown;
    }
    if (held) {
      const spare2 = header ? heldSpare(card.getBoundingClientRect().height / scale, content) : 0;
      if (this.filled) this.filled = 0;
      if (spare2 !== this.spare) this.spare = spare2;
      return;
    }
    const filled = filledHeight(content, this.sizing(), limit);
    const spare = header ? spareRoom(filled, content) : 0;
    if (filled !== this.filled) this.filled = filled;
    if (spare !== this.spare) this.spare = spare;
  }
  heightStyle() {
    return heightStyle(this.sizing(), this.layout, this.minimumHeight());
  }
  shouldUpdate(changed) {
    if (!changed.has("hass") || changed.size > 1 || !this.config) {
      return true;
    }
    const previous = changed.get("hass");
    if (!previous || !this.hass || previous.entities !== this.hass.entities || languageOf(previous) !== languageOf(this.hass)) {
      return true;
    }
    if (this.config.auto_populate && steamPlayers(previous).join() !== steamPlayers(this.hass).join()) {
      return true;
    }
    return this.watched().some((id) => previous.states[id] !== this.hass?.states[id]);
  }
  /** The entity ids the card is meant to show. */
  wanted() {
    if (!this.hass || !this.config) {
      return [];
    }
    if (this.config.auto_populate) {
      return steamPlayers(this.hass);
    }
    const { entity } = this.config;
    return entity === void 0 ? [] : typeof entity === "string" ? [entity] : entity;
  }
  /** The players and the entities of their devices that the card reads: now playing, level and the pictures. */
  watched() {
    const hass = this.hass;
    return hass ? this.wanted().flatMap((id) => deviceEntityIds(hass, id)) : [];
  }
  /** Whether one player gets the big card: asked for, or one named player with the automatic layout. */
  single() {
    const layout = this.config?.layout ?? "auto";
    if (layout !== "auto") {
      return layout === "player";
    }
    return !this.config?.auto_populate && typeof this.config?.entity === "string";
  }
  get gameBackground() {
    return this.config?.game_background !== false;
  }
  render() {
    if (!this.hass || !this.config) {
      return A;
    }
    const hass = this.hass;
    const wanted = this.wanted();
    const players = wanted.map((id) => hass.states[id]).filter((entity) => entity !== void 0).map((entity) => readPlayer(hass, entity));
    const missing = wanted.filter((id) => hass.states[id] === void 0);
    const held = this.heightStyle();
    const filled = filledStyle(this.sizing(), this.layout, this.minimumHeight(), this.filled);
    const style = this.spare ? [filled, `--steam-spare: ${this.spare}px`].filter(Boolean).join("; ") : filled;
    if (this.single()) {
      return b2`<ha-card class="big-card ${held ? "held" : ""}" style=${style}>
                ${players.length > 0 ? this.bigCard(players[0]) : this.notFound(missing[0])}
            </ha-card>`;
    }
    const title = this.config?.title || this.text("common.title");
    return b2`<ha-card class=${held ? "held" : ""} style=${style}>
            <div class="card-header" title=${title}>${title}</div>
            <div class="list ${e6({ "one-a-row": this.oneARow && !held })}">${this.listRows(players, missing)}</div>
        </ha-card>`;
  }
  listRows(players, missing) {
    const groups = groupByStatus(sortByName(this.hass, players, this.config?.name_overrides));
    const rows = [];
    for (const status of STATUSES) {
      const group = groups[status];
      if (!group || group.length === 0) {
        continue;
      }
      rows.push(b2`<div class="status-category">${this.text(`statuses.${status}`)}</div>`);
      rows.push(...pairs(group).map((pair) => b2`<div class="user-row">${pair.map((player) => this.listPlayer(player))}</div>`));
    }
    rows.push(...missing.map((id) => this.notFound(id)));
    return rows;
  }
  listPlayer(player) {
    const playing = inGame(player);
    const header = player.header;
    return this.target(
      player,
      "",
      b2`
                ${playing && this.gameBackground && header && !this.failed.has(header) ? b2`<img src=${header} class="row-picture" alt="" @error=${() => this.fail(header)} />` : A}
                ${this.avatar(player)}
                <div class="details">
                    ${this.nameLine(player)} ${playing ? this.gameLine(player) : A}
                    ${player.entity.state === "offline" ? b2`<div class="seen" title=${this.lastSeen(player)}>${this.lastSeen(player)}</div>` : A}
                </div>
            `
    );
  }
  bigCard(player) {
    const playing = inGame(player);
    const state = playing ? this.inGameFor(player) : player.entity.state === "offline" ? this.lastSeen(player) : this.text(`statuses.${statusOf(player)}`);
    const logo = playing && this.gameBackground && player.hero && player.logo && !this.failed.has(player.hero) && !this.failed.has(player.logo);
    return this.target(
      player,
      logo ? "big with-logo" : "big",
      b2`
                ${this.gameBackground ? playing ? this.gameArt(player) : STEAM_LOGO : A} ${this.avatar(player)}
                <div class="details">
                    ${this.nameLine(player)}
                    <div class="seen" title=${state}>${state}</div>
                    ${playing ? this.gameLine(player, false) : A}
                </div>
            `
    );
  }
  /**
   * A player's box, answering a tap, a hold and a double tap through Home Assistant's own action handler with
   * the player as the entity. A player that does nothing on a tap isn't offered as a button.
   */
  target(player, kind, body) {
    const tappable = this.config !== void 0 && isTappable(this.config);
    const gestures = this.gesturesFor(player.entity.entity_id);
    return b2`<div
            class="player ${kind} ${this.mood(player)}"
            role=${tappable ? "button" : A}
            tabindex=${tappable ? "0" : A}
            @pointerdown=${(event) => gestures.pointerDown(event)}
            @pointerup=${() => gestures.pointerUp()}
            @pointercancel=${() => gestures.pointerUp()}
            @pointerleave=${() => gestures.pointerUp()}
            @click=${() => gestures.click()}
            @keydown=${(event) => gestures.key(event)}
        >
            ${body}
        </div>`;
  }
  gesturesFor(entity) {
    let detector = this.gestures.get(entity);
    if (!detector) {
      detector = new GestureDetector(
        () => this.config,
        (gesture) => this.act(entity, gesture)
      );
      this.gestures.set(entity, detector);
    }
    return detector;
  }
  /**
   * The game behind the big card: its wide hero picture, shaded under the text, with its logo at the right.
   * A game without a hero picture gets its own picture dimmed, as before there were any.
   */
  gameArt(player) {
    const { hero, logo } = player;
    if (hero && !this.failed.has(hero)) {
      return b2`
                <img src=${hero} class="hero" alt="" @error=${() => this.fail(hero)} />
                <div class="shade"></div>
                ${logo && !this.failed.has(logo) ? b2`<img src=${logo} class="logo" alt="" @error=${() => this.fail(logo)} />` : A}
            `;
    }
    const picture = player.main ?? player.header;
    return picture && !this.failed.has(picture) ? b2`<img src=${picture} class="big-picture" alt="" @error=${() => this.fail(picture)} />` : A;
  }
  /** "In game · 1 h 20 min" on the big card's state line, which keeps the play time off the game's own line. */
  inGameFor(player) {
    const time = playTime(player.gameSince);
    const label = this.text("statuses.ingame");
    return time ? `${label} \xB7 ${this.duration(time).replaceAll(" ", "\xA0")}` : label;
  }
  /**
   * The game with its icon and, unless the big card shows it on its state line, how long it has been played.
   * Its name opens the game in the Steam store.
   */
  gameLine(player, withTime = true) {
    const time = withTime ? playTime(player.gameSince) : void 0;
    const name = player.gameId ? b2`<a
                  class="game-name"
                  href="${STORE_URL}${player.gameId}"
                  target="_blank"
                  rel="noreferrer"
                  @click=${(event) => event.stopPropagation()}
                  @pointerdown=${(event) => event.stopPropagation()}
                  @keydown=${(event) => event.stopPropagation()}
                  >${player.game}</a
              >` : b2`<span class="game-name">${player.game}</span>`;
    const played = time ? `\xB7 ${this.duration(time)}` : "";
    return b2`<div class="game" title=${played ? `${player.game ?? ""} ${played}` : player.game ?? ""}>
            ${player.gameIcon ? b2`<img src=${player.gameIcon} class="game-icon" alt="" />` : A}${name}
            ${played ? b2`<span class="play-time">${played}</span>` : A}
        </div>`;
  }
  /** The player's name, with the whole of it as a tooltip, as a held card cuts it short. */
  nameLine(player) {
    const name = displayName(this.hass, player.entity, this.config?.name_overrides);
    return b2`<div class="name" title=${name}>${name}</div>`;
  }
  /** The avatar, ringed in the colour of the player's state, with their Steam level in the corner. */
  avatar(player) {
    const picture = avatarUrl(player.entity);
    return b2`
            <div class="avatar-wrap">
                ${picture ? b2`<img src=${picture} class="avatar" alt="" />` : b2`<div class="avatar avatar-blank"></div>`}
                ${player.level === void 0 ? A : b2`<span class="level" title=${this.text("common.level", { level: player.level })}>${player.level}</span>`}
            </div>
        `;
  }
  /** The state the card draws a player in: in a game, or whatever Steam says. */
  mood(player) {
    return inGame(player) ? `${player.entity.state} ingame` : player.entity.state;
  }
  notFound(entityId) {
    return b2`<div class="not-found">${this.text("common.entity_not_found", { entity: entityId ?? "" })}</div>`;
  }
  fail(url) {
    this.failed = new Set(this.failed).add(url);
  }
  act(entity, gesture) {
    const { tap_action, hold_action, double_tap_action } = this.config ?? {};
    this.dispatchEvent(
      new CustomEvent("hass-action", {
        detail: { config: { entity, tap_action, hold_action, double_tap_action }, action: gesture },
        bubbles: true,
        composed: true
      })
    );
  }
  /** "Seen 5 min ago", or nothing when the player has no such time. */
  lastSeen(player) {
    const since = elapsed(player.lastOnline);
    if (!since) {
      return "";
    }
    const unit = this.text(since.amount === 1 ? `time_units.one_${since.unit}` : `time_units.${since.unit}`);
    return this.text("common.last_seen", { amount: String(since.amount), unit }).replace(
      `${since.amount} ${unit}`,
      `${since.amount}\xA0${unit}`
    );
  }
  duration(time) {
    if (time.hours === 0) {
      return this.text("common.minutes", { minutes: String(time.minutes) });
    }
    return time.minutes === 0 ? this.text("common.hours", { hours: String(time.hours) }) : this.text("common.hours_minutes", { hours: String(time.hours), minutes: String(time.minutes) });
  }
  text(key, values = {}) {
    return Object.entries(values).reduce(
      (text, [name, value]) => text.replace(`{${name}}`, value),
      translate(languageOf(this.hass), key)
    );
  }
  static get styles() {
    return [
      i`
                /* The colour of each state, used for the ring around an avatar and its level. */
                :host {
                    --steam-online: #57cbde;
                    --steam-ingame: #90ba3c;
                    --steam-busy: #d9544e;
                    --steam-away: #d6ca1c;
                    --steam-snooze: #4081e4;
                    --steam-looking: #c58ade;
                    --steam-offline: #8f98a0;
                }

                /* A column, so that with a height of its own the header stays put and the list scrolls. */
                ha-card {
                    /* ha-card's own transition covers every property, so a change in the rows filled would animate. */
                    transition: none;
                    box-sizing: border-box;
                    display: flex;
                    flex-direction: column;
                    padding: 16px;
                    overflow: hidden;
                    container-type: inline-size;
                }

                /* The big card is all one player, so its picture reaches the edges. */
                ha-card.big-card {
                    padding: 0;
                }

                /* What a whole row leaves over goes under the title */
                .card-header {
                    flex: none;
                    padding: 0 0 calc(8px + var(--steam-spare, 0px)) 0;
                    font-size: var(--ha-card-header-font-size, 24px);
                    line-height: 1.2;
                    overflow-wrap: anywhere;
                }

                .list {
                    flex: 1 1 auto;
                    min-height: 0;
                    overflow-y: auto;
                    scrollbar-width: thin;
                }

                .status-category {
                    margin: 10px 0 5px 0;
                    font-size: 13px;
                    color: var(--secondary-text-color);
                }

                .user-row {
                    display: flex;
                    gap: 8px;
                }

                /* A row of the list holds half of it; the big card fills its own. */
                .player {
                    position: relative;
                    display: flex;
                    align-items: center;
                    gap: 8px;
                    width: calc(50% - 4px);
                    min-width: 0;
                    box-sizing: border-box;
                    /* Room below for the level, which hangs off the corner of the avatar. */
                    padding: 6px 4px 8px 4px;
                    border-radius: 8px;
                    overflow: hidden;
                }

                .player[role="button"] {
                    cursor: pointer;
                }

                .player:focus-visible {
                    outline: 2px solid var(--primary-color);
                    outline-offset: -2px;
                }

                /* One player a row, so a name and a game get the card's width instead of half of it: when a player's
                   texts would break a word or take more lines two to a row, as measured, and on a held card below 400 px
                   of content (434 px of card) */
                .list.one-a-row .user-row {
                    flex-direction: column;
                    gap: 0;
                }
                .list.one-a-row .user-row .player {
                    width: 100%;
                }
                @container (max-width: 400px) {
                    ha-card.held .user-row {
                        flex-direction: column;
                        gap: 0;
                    }
                    ha-card.held .user-row .player {
                        width: 100%;
                    }
                }

                /* Measuring the heights: without the play time, which may go under its game */
                .list.timeless .play-time {
                    display: none;
                }

                /* Measuring: each player's texts at their longest word, never broken inside one */
                .list.measuring .details {
                    flex: none;
                    width: min-content;
                }
                .list.measuring .name,
                .list.measuring .game {
                    overflow-wrap: normal;
                }

                /* With a height of its own, the big card's player and picture fill all of it. Its border, padding and avatar
                   come to one and a half rows of a sections view, which texts that wrap make taller. */
                .player.big {
                    flex: 1 1 auto;
                    width: 100%;
                    min-height: 86px;
                    gap: 12px;
                    padding: 10px 16px 12px 16px;
                    border-radius: var(--ha-card-border-radius, 12px);
                }

                /* Everything but the pictures sits above them. */
                .avatar-wrap,
                .details {
                    position: relative;
                    z-index: 2;
                }

                .avatar-wrap {
                    flex: 0 0 auto;
                    line-height: 0;
                }

                .avatar {
                    width: 40px;
                    height: 40px;
                    border-radius: 8px;
                    object-fit: cover;
                    display: block;
                    box-shadow: 0 0 0 2px var(--ring, var(--steam-offline));
                }

                .avatar-blank {
                    background: var(--secondary-background-color);
                }

                .big .avatar {
                    width: 64px;
                    height: 64px;
                    border-radius: 10px;
                }

                /* The level sits in the corner of the avatar and grows with the number. */
                .level {
                    position: absolute;
                    right: -4px;
                    bottom: -6px;
                    min-width: 14px;
                    height: 16px;
                    padding: 0 4px;
                    box-sizing: border-box;
                    border-radius: 8px;
                    border: 1px solid var(--ring, var(--steam-offline));
                    background: var(--card-background-color, var(--ha-card-background, #fff));
                    color: var(--primary-text-color);
                    font-size: 10px;
                    text-align: center;
                    font-variant-numeric: tabular-nums;
                    /* The digits are centred by their own height, not the line's, with the baseline on a whole pixel */
                    text-box: trim-both cap alphabetic;
                    padding-top: calc(11px - 1cap);
                }

                .big .level {
                    height: 18px;
                    min-width: 18px;
                    border-radius: 9px;
                    font-size: 11px;
                    padding-top: calc(12px - 1cap);
                }

                .details {
                    min-width: 0;
                    flex: 1 1 auto;
                }

                /* Name, state and game fit beside the 64 px avatar, keeping the big card at one and a half rows */
                .big .details {
                    line-height: 1.35;
                }

                /* Names and games wrap rather than end in an ellipsis, unless the card is held to a height */
                .name {
                    font-weight: 600;
                    overflow-wrap: anywhere;
                }

                .big .name {
                    font-size: 18px;
                }

                .seen {
                    font-size: 12px;
                    color: var(--secondary-text-color);
                }

                /* Inline, so the icon stays with the game's name and only the time wraps to a line of its own */
                .game {
                    font-size: 12px;
                    overflow-wrap: anywhere;
                }

                /* One line on the big card, keeping it at one and a half rows, its whole name in its tooltip */
                .big .game {
                    font-size: 14px;
                    margin-top: 2px;
                    white-space: nowrap;
                    overflow: hidden;
                    text-overflow: ellipsis;
                }

                /* Held to a height, each text keeps to one line and ends in an ellipsis, its whole text in its tooltip */
                ha-card.held .card-header,
                ha-card.held .name,
                ha-card.held .seen,
                ha-card.held .game {
                    white-space: nowrap;
                    overflow: hidden;
                    text-overflow: ellipsis;
                }

                .game-icon {
                    width: 16px;
                    height: 16px;
                    border-radius: 3px;
                    margin-inline-end: 4px;
                    vertical-align: -3px;
                }

                .big .game-icon {
                    width: 20px;
                    height: 20px;
                    margin-inline-end: 5px;
                    vertical-align: -5px;
                }

                a.game-name {
                    color: inherit;
                    text-decoration: none;
                }

                a.game-name:hover,
                a.game-name:focus-visible {
                    text-decoration: underline;
                }

                .play-time {
                    white-space: nowrap;
                }

                /* The game's picture lies behind the row, fading out towards the names. */
                .row-picture {
                    position: absolute;
                    top: 0;
                    right: 0;
                    height: 100%;
                    width: 60%;
                    object-fit: cover;
                    opacity: 0.35;
                    z-index: 0;
                    mask-image: linear-gradient(to right, transparent, black 85%);
                }

                /* A glow in the card's colour keeps the text readable over the picture's own lettering */
                .row-picture ~ .details {
                    --halo: var(--card-background-color, var(--ha-card-background, #fff));
                    text-shadow:
                        0 0 2px var(--halo),
                        0 0 4px var(--halo),
                        0 0 8px var(--halo);
                }

                /* A game without a hero picture: its own picture, dimmed and faded from the right */
                .big-picture {
                    position: absolute;
                    inset: 0;
                    width: 100%;
                    height: 100%;
                    object-fit: cover;
                    opacity: 0.28;
                    z-index: 0;
                    mask-image: linear-gradient(to right, transparent, black 60%);
                }

                /* The hero picture across the card. The shade goes by pixels, not percent, so the text is always on
               the card's own colour and the picture shows where the text ends */
                .hero {
                    position: absolute;
                    inset: 0;
                    width: 100%;
                    height: 100%;
                    object-fit: cover;
                    object-position: 70% 40%;
                    z-index: 0;
                }

                .shade {
                    --shade-colour: var(--card-background-color, var(--ha-card-background, #fff));
                    position: absolute;
                    inset: 0;
                    z-index: 1;
                    background: linear-gradient(
                        to right,
                        var(--shade-colour) 0,
                        var(--shade-colour) 200px,
                        color-mix(in srgb, var(--shade-colour) 70%, transparent) 290px,
                        transparent 400px
                    );
                }

                .logo {
                    position: absolute;
                    z-index: 1;
                    right: 14px;
                    top: 50%;
                    transform: translateY(-50%);
                    height: 72%;
                    max-width: 38%;
                    object-fit: contain;
                    filter: drop-shadow(0 2px 6px rgb(0 0 0 / 0.6));
                    pointer-events: none;
                }

                /* The text keeps clear of the logo, which may take up to 38% of the card */
                .big.with-logo .details {
                    padding-right: calc(38cqw + 8px);
                }

                /* The game's name alone runs over the logo, to the card's own edge */
                .big.with-logo .game {
                    margin-right: calc(-38cqw - 8px);
                }

                /* Narrow: the logo would sit on the name, which says the same */
                @container (max-width: 360px) {
                    .logo {
                        display: none;
                    }
                    .big.with-logo .details {
                        padding-right: 0;
                    }
                    .big.with-logo .game {
                        margin-right: 0;
                    }
                }

                /* The Steam logo stands in for the picture when a player is in no game. */
                /* The box is a div, because an inline svg has no size of its own to position by. */
                .steam-game-default-bg {
                    position: absolute;
                    right: 20px;
                    top: 50%;
                    transform: translateY(-50%);
                    /* Wider and taller than the drawing needs, with room at the right, so it never touches the edges. */
                    height: 50%;
                    width: min(50%, 190px);
                    padding-right: 25px;
                    box-sizing: border-box;
                    opacity: 0.15;
                    z-index: 0;
                    pointer-events: none;
                }

                .steam-logo {
                    display: block;
                    width: 100%;
                    height: 100%;
                    fill: var(--primary-text-color);
                }

                /* Each state colours the ring, and the offline players are greyed out. */
                .online {
                    --ring: var(--steam-online);
                }

                .busy {
                    --ring: var(--steam-busy);
                }

                .away {
                    --ring: var(--steam-away);
                }

                .snooze {
                    --ring: var(--steam-snooze);
                }

                .looking_to_play,
                .looking_to_trade {
                    --ring: var(--steam-looking);
                }

                .offline,
                .unavailable {
                    --ring: var(--steam-offline);
                }

                /* Last, so a player in a game is green whatever else Steam says they are, as in their group */
                .ingame {
                    --ring: var(--steam-ingame);
                }

                .offline .avatar,
                .unavailable .avatar {
                    filter: grayscale(1);
                    opacity: 0.65;
                }

                .offline .name,
                .unavailable .name {
                    font-weight: 500;
                    color: var(--secondary-text-color);
                }

                .not-found {
                    background-color: var(--warning-color, #ffa726);
                    color: var(--text-primary-color, #fff);
                    border-radius: 8px;
                    font-size: 14px;
                    padding: 8px;
                    overflow-wrap: anywhere;
                }
            `,
      fadeStyles
    ];
  }
};
__decorateClass([
  n4({ attribute: false })
], SteamCardCompact.prototype, "hass", 2);
__decorateClass([
  n4({ attribute: false })
], SteamCardCompact.prototype, "layout", 2);
__decorateClass([
  r5()
], SteamCardCompact.prototype, "config", 2);
__decorateClass([
  r5()
], SteamCardCompact.prototype, "failed", 2);
__decorateClass([
  r5()
], SteamCardCompact.prototype, "filled", 2);
__decorateClass([
  r5()
], SteamCardCompact.prototype, "spare", 2);
__decorateClass([
  r5()
], SteamCardCompact.prototype, "oneARow", 2);
SteamCardCompact = __decorateClass([
  t3("steam-card-compact")
], SteamCardCompact);
export {
  SteamCardCompact
};
