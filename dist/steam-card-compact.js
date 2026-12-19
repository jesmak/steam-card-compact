/*! steam-card-compact 3.0.0 | MIT License */
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __decorateClass = (decorators, target, key, kind) => {
  var result = kind > 1 ? void 0 : kind ? __getOwnPropDesc(target, key) : target;
  for (var i5 = decorators.length - 1, decorator; i5 >= 0; i5--)
    if (decorator = decorators[i5])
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
  constructor(t4, e5, o6) {
    if (this._$cssResult$ = true, o6 !== s) throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");
    this.cssText = t4, this.t = e5;
  }
  get styleSheet() {
    let t4 = this.o;
    const s4 = this.t;
    if (e && void 0 === t4) {
      const e5 = void 0 !== s4 && 1 === s4.length;
      e5 && (t4 = o.get(s4)), void 0 === t4 && ((this.o = t4 = new CSSStyleSheet()).replaceSync(this.cssText), e5 && o.set(s4, t4));
    }
    return t4;
  }
  toString() {
    return this.cssText;
  }
};
var r = (t4) => new n("string" == typeof t4 ? t4 : t4 + "", void 0, s);
var i = (t4, ...e5) => {
  const o6 = 1 === t4.length ? t4[0] : e5.reduce((e6, s4, o7) => e6 + ((t5) => {
    if (true === t5._$cssResult$) return t5.cssText;
    if ("number" == typeof t5) return t5;
    throw Error("Value passed to 'css' function must be a 'css' function result: " + t5 + ". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.");
  })(s4) + t4[o7 + 1], t4[0]);
  return new n(o6, t4, s);
};
var S = (s4, o6) => {
  if (e) s4.adoptedStyleSheets = o6.map((t4) => t4 instanceof CSSStyleSheet ? t4 : t4.styleSheet);
  else for (const e5 of o6) {
    const o7 = document.createElement("style"), n5 = t.litNonce;
    void 0 !== n5 && o7.setAttribute("nonce", n5), o7.textContent = e5.cssText, s4.appendChild(o7);
  }
};
var c = e ? (t4) => t4 : (t4) => t4 instanceof CSSStyleSheet ? ((t5) => {
  let e5 = "";
  for (const s4 of t5.cssRules) e5 += s4.cssText;
  return r(e5);
})(t4) : t4;

// node_modules/@lit/reactive-element/reactive-element.js
var { is: i2, defineProperty: e2, getOwnPropertyDescriptor: h, getOwnPropertyNames: r2, getOwnPropertySymbols: o2, getPrototypeOf: n2 } = Object;
var a = globalThis;
var c2 = a.trustedTypes;
var l = c2 ? c2.emptyScript : "";
var p = a.reactiveElementPolyfillSupport;
var d = (t4, s4) => t4;
var u = { toAttribute(t4, s4) {
  switch (s4) {
    case Boolean:
      t4 = t4 ? l : null;
      break;
    case Object:
    case Array:
      t4 = null == t4 ? t4 : JSON.stringify(t4);
  }
  return t4;
}, fromAttribute(t4, s4) {
  let i5 = t4;
  switch (s4) {
    case Boolean:
      i5 = null !== t4;
      break;
    case Number:
      i5 = null === t4 ? null : Number(t4);
      break;
    case Object:
    case Array:
      try {
        i5 = JSON.parse(t4);
      } catch (t5) {
        i5 = null;
      }
  }
  return i5;
} };
var f = (t4, s4) => !i2(t4, s4);
var b = { attribute: true, type: String, converter: u, reflect: false, useDefault: false, hasChanged: f };
Symbol.metadata ?? (Symbol.metadata = /* @__PURE__ */ Symbol("metadata")), a.litPropertyMetadata ?? (a.litPropertyMetadata = /* @__PURE__ */ new WeakMap());
var y = class extends HTMLElement {
  static addInitializer(t4) {
    this._$Ei(), (this.l ?? (this.l = [])).push(t4);
  }
  static get observedAttributes() {
    return this.finalize(), this._$Eh && [...this._$Eh.keys()];
  }
  static createProperty(t4, s4 = b) {
    if (s4.state && (s4.attribute = false), this._$Ei(), this.prototype.hasOwnProperty(t4) && ((s4 = Object.create(s4)).wrapped = true), this.elementProperties.set(t4, s4), !s4.noAccessor) {
      const i5 = /* @__PURE__ */ Symbol(), h3 = this.getPropertyDescriptor(t4, i5, s4);
      void 0 !== h3 && e2(this.prototype, t4, h3);
    }
  }
  static getPropertyDescriptor(t4, s4, i5) {
    const { get: e5, set: r6 } = h(this.prototype, t4) ?? { get() {
      return this[s4];
    }, set(t5) {
      this[s4] = t5;
    } };
    return { get: e5, set(s5) {
      const h3 = e5?.call(this);
      r6?.call(this, s5), this.requestUpdate(t4, h3, i5);
    }, configurable: true, enumerable: true };
  }
  static getPropertyOptions(t4) {
    return this.elementProperties.get(t4) ?? b;
  }
  static _$Ei() {
    if (this.hasOwnProperty(d("elementProperties"))) return;
    const t4 = n2(this);
    t4.finalize(), void 0 !== t4.l && (this.l = [...t4.l]), this.elementProperties = new Map(t4.elementProperties);
  }
  static finalize() {
    if (this.hasOwnProperty(d("finalized"))) return;
    if (this.finalized = true, this._$Ei(), this.hasOwnProperty(d("properties"))) {
      const t5 = this.properties, s4 = [...r2(t5), ...o2(t5)];
      for (const i5 of s4) this.createProperty(i5, t5[i5]);
    }
    const t4 = this[Symbol.metadata];
    if (null !== t4) {
      const s4 = litPropertyMetadata.get(t4);
      if (void 0 !== s4) for (const [t5, i5] of s4) this.elementProperties.set(t5, i5);
    }
    this._$Eh = /* @__PURE__ */ new Map();
    for (const [t5, s4] of this.elementProperties) {
      const i5 = this._$Eu(t5, s4);
      void 0 !== i5 && this._$Eh.set(i5, t5);
    }
    this.elementStyles = this.finalizeStyles(this.styles);
  }
  static finalizeStyles(s4) {
    const i5 = [];
    if (Array.isArray(s4)) {
      const e5 = new Set(s4.flat(1 / 0).reverse());
      for (const s5 of e5) i5.unshift(c(s5));
    } else void 0 !== s4 && i5.push(c(s4));
    return i5;
  }
  static _$Eu(t4, s4) {
    const i5 = s4.attribute;
    return false === i5 ? void 0 : "string" == typeof i5 ? i5 : "string" == typeof t4 ? t4.toLowerCase() : void 0;
  }
  constructor() {
    super(), this._$Ep = void 0, this.isUpdatePending = false, this.hasUpdated = false, this._$Em = null, this._$Ev();
  }
  _$Ev() {
    this._$ES = new Promise((t4) => this.enableUpdating = t4), this._$AL = /* @__PURE__ */ new Map(), this._$E_(), this.requestUpdate(), this.constructor.l?.forEach((t4) => t4(this));
  }
  addController(t4) {
    (this._$EO ?? (this._$EO = /* @__PURE__ */ new Set())).add(t4), void 0 !== this.renderRoot && this.isConnected && t4.hostConnected?.();
  }
  removeController(t4) {
    this._$EO?.delete(t4);
  }
  _$E_() {
    const t4 = /* @__PURE__ */ new Map(), s4 = this.constructor.elementProperties;
    for (const i5 of s4.keys()) this.hasOwnProperty(i5) && (t4.set(i5, this[i5]), delete this[i5]);
    t4.size > 0 && (this._$Ep = t4);
  }
  createRenderRoot() {
    const t4 = this.shadowRoot ?? this.attachShadow(this.constructor.shadowRootOptions);
    return S(t4, this.constructor.elementStyles), t4;
  }
  connectedCallback() {
    this.renderRoot ?? (this.renderRoot = this.createRenderRoot()), this.enableUpdating(true), this._$EO?.forEach((t4) => t4.hostConnected?.());
  }
  enableUpdating(t4) {
  }
  disconnectedCallback() {
    this._$EO?.forEach((t4) => t4.hostDisconnected?.());
  }
  attributeChangedCallback(t4, s4, i5) {
    this._$AK(t4, i5);
  }
  _$ET(t4, s4) {
    const i5 = this.constructor.elementProperties.get(t4), e5 = this.constructor._$Eu(t4, i5);
    if (void 0 !== e5 && true === i5.reflect) {
      const h3 = (void 0 !== i5.converter?.toAttribute ? i5.converter : u).toAttribute(s4, i5.type);
      this._$Em = t4, null == h3 ? this.removeAttribute(e5) : this.setAttribute(e5, h3), this._$Em = null;
    }
  }
  _$AK(t4, s4) {
    const i5 = this.constructor, e5 = i5._$Eh.get(t4);
    if (void 0 !== e5 && this._$Em !== e5) {
      const t5 = i5.getPropertyOptions(e5), h3 = "function" == typeof t5.converter ? { fromAttribute: t5.converter } : void 0 !== t5.converter?.fromAttribute ? t5.converter : u;
      this._$Em = e5;
      const r6 = h3.fromAttribute(s4, t5.type);
      this[e5] = r6 ?? this._$Ej?.get(e5) ?? r6, this._$Em = null;
    }
  }
  requestUpdate(t4, s4, i5, e5 = false, h3) {
    if (void 0 !== t4) {
      const r6 = this.constructor;
      if (false === e5 && (h3 = this[t4]), i5 ?? (i5 = r6.getPropertyOptions(t4)), !((i5.hasChanged ?? f)(h3, s4) || i5.useDefault && i5.reflect && h3 === this._$Ej?.get(t4) && !this.hasAttribute(r6._$Eu(t4, i5)))) return;
      this.C(t4, s4, i5);
    }
    false === this.isUpdatePending && (this._$ES = this._$EP());
  }
  C(t4, s4, { useDefault: i5, reflect: e5, wrapped: h3 }, r6) {
    i5 && !(this._$Ej ?? (this._$Ej = /* @__PURE__ */ new Map())).has(t4) && (this._$Ej.set(t4, r6 ?? s4 ?? this[t4]), true !== h3 || void 0 !== r6) || (this._$AL.has(t4) || (this.hasUpdated || i5 || (s4 = void 0), this._$AL.set(t4, s4)), true === e5 && this._$Em !== t4 && (this._$Eq ?? (this._$Eq = /* @__PURE__ */ new Set())).add(t4));
  }
  async _$EP() {
    this.isUpdatePending = true;
    try {
      await this._$ES;
    } catch (t5) {
      Promise.reject(t5);
    }
    const t4 = this.scheduleUpdate();
    return null != t4 && await t4, !this.isUpdatePending;
  }
  scheduleUpdate() {
    return this.performUpdate();
  }
  performUpdate() {
    if (!this.isUpdatePending) return;
    if (!this.hasUpdated) {
      if (this.renderRoot ?? (this.renderRoot = this.createRenderRoot()), this._$Ep) {
        for (const [t6, s5] of this._$Ep) this[t6] = s5;
        this._$Ep = void 0;
      }
      const t5 = this.constructor.elementProperties;
      if (t5.size > 0) for (const [s5, i5] of t5) {
        const { wrapped: t6 } = i5, e5 = this[s5];
        true !== t6 || this._$AL.has(s5) || void 0 === e5 || this.C(s5, void 0, i5, e5);
      }
    }
    let t4 = false;
    const s4 = this._$AL;
    try {
      t4 = this.shouldUpdate(s4), t4 ? (this.willUpdate(s4), this._$EO?.forEach((t5) => t5.hostUpdate?.()), this.update(s4)) : this._$EM();
    } catch (s5) {
      throw t4 = false, this._$EM(), s5;
    }
    t4 && this._$AE(s4);
  }
  willUpdate(t4) {
  }
  _$AE(t4) {
    this._$EO?.forEach((t5) => t5.hostUpdated?.()), this.hasUpdated || (this.hasUpdated = true, this.firstUpdated(t4)), this.updated(t4);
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
  shouldUpdate(t4) {
    return true;
  }
  update(t4) {
    this._$Eq && (this._$Eq = this._$Eq.forEach((t5) => this._$ET(t5, this[t5]))), this._$EM();
  }
  updated(t4) {
  }
  firstUpdated(t4) {
  }
};
y.elementStyles = [], y.shadowRootOptions = { mode: "open" }, y[d("elementProperties")] = /* @__PURE__ */ new Map(), y[d("finalized")] = /* @__PURE__ */ new Map(), p?.({ ReactiveElement: y }), (a.reactiveElementVersions ?? (a.reactiveElementVersions = [])).push("2.1.2");

// node_modules/lit-html/lit-html.js
var t2 = globalThis;
var i3 = (t4) => t4;
var s2 = t2.trustedTypes;
var e3 = s2 ? s2.createPolicy("lit-html", { createHTML: (t4) => t4 }) : void 0;
var h2 = "$lit$";
var o3 = `lit$${Math.random().toFixed(9).slice(2)}$`;
var n3 = "?" + o3;
var r3 = `<${n3}>`;
var l2 = document;
var c3 = () => l2.createComment("");
var a2 = (t4) => null === t4 || "object" != typeof t4 && "function" != typeof t4;
var u2 = Array.isArray;
var d2 = (t4) => u2(t4) || "function" == typeof t4?.[Symbol.iterator];
var f2 = "[ 	\n\f\r]";
var v = /<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g;
var _ = /-->/g;
var m = />/g;
var p2 = RegExp(`>|${f2}(?:([^\\s"'>=/]+)(${f2}*=${f2}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`, "g");
var g = /'/g;
var $ = /"/g;
var y2 = /^(?:script|style|textarea|title)$/i;
var x = (t4) => (i5, ...s4) => ({ _$litType$: t4, strings: i5, values: s4 });
var b2 = x(1);
var w = x(2);
var T = x(3);
var E = /* @__PURE__ */ Symbol.for("lit-noChange");
var A = /* @__PURE__ */ Symbol.for("lit-nothing");
var C = /* @__PURE__ */ new WeakMap();
var P = l2.createTreeWalker(l2, 129);
function V(t4, i5) {
  if (!u2(t4) || !t4.hasOwnProperty("raw")) throw Error("invalid template strings array");
  return void 0 !== e3 ? e3.createHTML(i5) : i5;
}
var N = (t4, i5) => {
  const s4 = t4.length - 1, e5 = [];
  let n5, l3 = 2 === i5 ? "<svg>" : 3 === i5 ? "<math>" : "", c4 = v;
  for (let i6 = 0; i6 < s4; i6++) {
    const s5 = t4[i6];
    let a3, u3, d3 = -1, f3 = 0;
    for (; f3 < s5.length && (c4.lastIndex = f3, u3 = c4.exec(s5), null !== u3); ) f3 = c4.lastIndex, c4 === v ? "!--" === u3[1] ? c4 = _ : void 0 !== u3[1] ? c4 = m : void 0 !== u3[2] ? (y2.test(u3[2]) && (n5 = RegExp("</" + u3[2], "g")), c4 = p2) : void 0 !== u3[3] && (c4 = p2) : c4 === p2 ? ">" === u3[0] ? (c4 = n5 ?? v, d3 = -1) : void 0 === u3[1] ? d3 = -2 : (d3 = c4.lastIndex - u3[2].length, a3 = u3[1], c4 = void 0 === u3[3] ? p2 : '"' === u3[3] ? $ : g) : c4 === $ || c4 === g ? c4 = p2 : c4 === _ || c4 === m ? c4 = v : (c4 = p2, n5 = void 0);
    const x2 = c4 === p2 && t4[i6 + 1].startsWith("/>") ? " " : "";
    l3 += c4 === v ? s5 + r3 : d3 >= 0 ? (e5.push(a3), s5.slice(0, d3) + h2 + s5.slice(d3) + o3 + x2) : s5 + o3 + (-2 === d3 ? i6 : x2);
  }
  return [V(t4, l3 + (t4[s4] || "<?>") + (2 === i5 ? "</svg>" : 3 === i5 ? "</math>" : "")), e5];
};
var S2 = class _S {
  constructor({ strings: t4, _$litType$: i5 }, e5) {
    let r6;
    this.parts = [];
    let l3 = 0, a3 = 0;
    const u3 = t4.length - 1, d3 = this.parts, [f3, v2] = N(t4, i5);
    if (this.el = _S.createElement(f3, e5), P.currentNode = this.el.content, 2 === i5 || 3 === i5) {
      const t5 = this.el.content.firstChild;
      t5.replaceWith(...t5.childNodes);
    }
    for (; null !== (r6 = P.nextNode()) && d3.length < u3; ) {
      if (1 === r6.nodeType) {
        if (r6.hasAttributes()) for (const t5 of r6.getAttributeNames()) if (t5.endsWith(h2)) {
          const i6 = v2[a3++], s4 = r6.getAttribute(t5).split(o3), e6 = /([.?@])?(.*)/.exec(i6);
          d3.push({ type: 1, index: l3, name: e6[2], strings: s4, ctor: "." === e6[1] ? I : "?" === e6[1] ? L : "@" === e6[1] ? z : H }), r6.removeAttribute(t5);
        } else t5.startsWith(o3) && (d3.push({ type: 6, index: l3 }), r6.removeAttribute(t5));
        if (y2.test(r6.tagName)) {
          const t5 = r6.textContent.split(o3), i6 = t5.length - 1;
          if (i6 > 0) {
            r6.textContent = s2 ? s2.emptyScript : "";
            for (let s4 = 0; s4 < i6; s4++) r6.append(t5[s4], c3()), P.nextNode(), d3.push({ type: 2, index: ++l3 });
            r6.append(t5[i6], c3());
          }
        }
      } else if (8 === r6.nodeType) if (r6.data === n3) d3.push({ type: 2, index: l3 });
      else {
        let t5 = -1;
        for (; -1 !== (t5 = r6.data.indexOf(o3, t5 + 1)); ) d3.push({ type: 7, index: l3 }), t5 += o3.length - 1;
      }
      l3++;
    }
  }
  static createElement(t4, i5) {
    const s4 = l2.createElement("template");
    return s4.innerHTML = t4, s4;
  }
};
function M(t4, i5, s4 = t4, e5) {
  if (i5 === E) return i5;
  let h3 = void 0 !== e5 ? s4._$Co?.[e5] : s4._$Cl;
  const o6 = a2(i5) ? void 0 : i5._$litDirective$;
  return h3?.constructor !== o6 && (h3?._$AO?.(false), void 0 === o6 ? h3 = void 0 : (h3 = new o6(t4), h3._$AT(t4, s4, e5)), void 0 !== e5 ? (s4._$Co ?? (s4._$Co = []))[e5] = h3 : s4._$Cl = h3), void 0 !== h3 && (i5 = M(t4, h3._$AS(t4, i5.values), h3, e5)), i5;
}
var R = class {
  constructor(t4, i5) {
    this._$AV = [], this._$AN = void 0, this._$AD = t4, this._$AM = i5;
  }
  get parentNode() {
    return this._$AM.parentNode;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  u(t4) {
    const { el: { content: i5 }, parts: s4 } = this._$AD, e5 = (t4?.creationScope ?? l2).importNode(i5, true);
    P.currentNode = e5;
    let h3 = P.nextNode(), o6 = 0, n5 = 0, r6 = s4[0];
    for (; void 0 !== r6; ) {
      if (o6 === r6.index) {
        let i6;
        2 === r6.type ? i6 = new k(h3, h3.nextSibling, this, t4) : 1 === r6.type ? i6 = new r6.ctor(h3, r6.name, r6.strings, this, t4) : 6 === r6.type && (i6 = new Z(h3, this, t4)), this._$AV.push(i6), r6 = s4[++n5];
      }
      o6 !== r6?.index && (h3 = P.nextNode(), o6++);
    }
    return P.currentNode = l2, e5;
  }
  p(t4) {
    let i5 = 0;
    for (const s4 of this._$AV) void 0 !== s4 && (void 0 !== s4.strings ? (s4._$AI(t4, s4, i5), i5 += s4.strings.length - 2) : s4._$AI(t4[i5])), i5++;
  }
};
var k = class _k {
  get _$AU() {
    return this._$AM?._$AU ?? this._$Cv;
  }
  constructor(t4, i5, s4, e5) {
    this.type = 2, this._$AH = A, this._$AN = void 0, this._$AA = t4, this._$AB = i5, this._$AM = s4, this.options = e5, this._$Cv = e5?.isConnected ?? true;
  }
  get parentNode() {
    let t4 = this._$AA.parentNode;
    const i5 = this._$AM;
    return void 0 !== i5 && 11 === t4?.nodeType && (t4 = i5.parentNode), t4;
  }
  get startNode() {
    return this._$AA;
  }
  get endNode() {
    return this._$AB;
  }
  _$AI(t4, i5 = this) {
    t4 = M(this, t4, i5), a2(t4) ? t4 === A || null == t4 || "" === t4 ? (this._$AH !== A && this._$AR(), this._$AH = A) : t4 !== this._$AH && t4 !== E && this._(t4) : void 0 !== t4._$litType$ ? this.$(t4) : void 0 !== t4.nodeType ? this.T(t4) : d2(t4) ? this.k(t4) : this._(t4);
  }
  O(t4) {
    return this._$AA.parentNode.insertBefore(t4, this._$AB);
  }
  T(t4) {
    this._$AH !== t4 && (this._$AR(), this._$AH = this.O(t4));
  }
  _(t4) {
    this._$AH !== A && a2(this._$AH) ? this._$AA.nextSibling.data = t4 : this.T(l2.createTextNode(t4)), this._$AH = t4;
  }
  $(t4) {
    const { values: i5, _$litType$: s4 } = t4, e5 = "number" == typeof s4 ? this._$AC(t4) : (void 0 === s4.el && (s4.el = S2.createElement(V(s4.h, s4.h[0]), this.options)), s4);
    if (this._$AH?._$AD === e5) this._$AH.p(i5);
    else {
      const t5 = new R(e5, this), s5 = t5.u(this.options);
      t5.p(i5), this.T(s5), this._$AH = t5;
    }
  }
  _$AC(t4) {
    let i5 = C.get(t4.strings);
    return void 0 === i5 && C.set(t4.strings, i5 = new S2(t4)), i5;
  }
  k(t4) {
    u2(this._$AH) || (this._$AH = [], this._$AR());
    const i5 = this._$AH;
    let s4, e5 = 0;
    for (const h3 of t4) e5 === i5.length ? i5.push(s4 = new _k(this.O(c3()), this.O(c3()), this, this.options)) : s4 = i5[e5], s4._$AI(h3), e5++;
    e5 < i5.length && (this._$AR(s4 && s4._$AB.nextSibling, e5), i5.length = e5);
  }
  _$AR(t4 = this._$AA.nextSibling, s4) {
    for (this._$AP?.(false, true, s4); t4 !== this._$AB; ) {
      const s5 = i3(t4).nextSibling;
      i3(t4).remove(), t4 = s5;
    }
  }
  setConnected(t4) {
    void 0 === this._$AM && (this._$Cv = t4, this._$AP?.(t4));
  }
};
var H = class {
  get tagName() {
    return this.element.tagName;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  constructor(t4, i5, s4, e5, h3) {
    this.type = 1, this._$AH = A, this._$AN = void 0, this.element = t4, this.name = i5, this._$AM = e5, this.options = h3, s4.length > 2 || "" !== s4[0] || "" !== s4[1] ? (this._$AH = Array(s4.length - 1).fill(new String()), this.strings = s4) : this._$AH = A;
  }
  _$AI(t4, i5 = this, s4, e5) {
    const h3 = this.strings;
    let o6 = false;
    if (void 0 === h3) t4 = M(this, t4, i5, 0), o6 = !a2(t4) || t4 !== this._$AH && t4 !== E, o6 && (this._$AH = t4);
    else {
      const e6 = t4;
      let n5, r6;
      for (t4 = h3[0], n5 = 0; n5 < h3.length - 1; n5++) r6 = M(this, e6[s4 + n5], i5, n5), r6 === E && (r6 = this._$AH[n5]), o6 || (o6 = !a2(r6) || r6 !== this._$AH[n5]), r6 === A ? t4 = A : t4 !== A && (t4 += (r6 ?? "") + h3[n5 + 1]), this._$AH[n5] = r6;
    }
    o6 && !e5 && this.j(t4);
  }
  j(t4) {
    t4 === A ? this.element.removeAttribute(this.name) : this.element.setAttribute(this.name, t4 ?? "");
  }
};
var I = class extends H {
  constructor() {
    super(...arguments), this.type = 3;
  }
  j(t4) {
    this.element[this.name] = t4 === A ? void 0 : t4;
  }
};
var L = class extends H {
  constructor() {
    super(...arguments), this.type = 4;
  }
  j(t4) {
    this.element.toggleAttribute(this.name, !!t4 && t4 !== A);
  }
};
var z = class extends H {
  constructor(t4, i5, s4, e5, h3) {
    super(t4, i5, s4, e5, h3), this.type = 5;
  }
  _$AI(t4, i5 = this) {
    if ((t4 = M(this, t4, i5, 0) ?? A) === E) return;
    const s4 = this._$AH, e5 = t4 === A && s4 !== A || t4.capture !== s4.capture || t4.once !== s4.once || t4.passive !== s4.passive, h3 = t4 !== A && (s4 === A || e5);
    e5 && this.element.removeEventListener(this.name, this, s4), h3 && this.element.addEventListener(this.name, this, t4), this._$AH = t4;
  }
  handleEvent(t4) {
    "function" == typeof this._$AH ? this._$AH.call(this.options?.host ?? this.element, t4) : this._$AH.handleEvent(t4);
  }
};
var Z = class {
  constructor(t4, i5, s4) {
    this.element = t4, this.type = 6, this._$AN = void 0, this._$AM = i5, this.options = s4;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  _$AI(t4) {
    M(this, t4);
  }
};
var B = t2.litHtmlPolyfillSupport;
B?.(S2, k), (t2.litHtmlVersions ?? (t2.litHtmlVersions = [])).push("3.3.3");
var D = (t4, i5, s4) => {
  const e5 = s4?.renderBefore ?? i5;
  let h3 = e5._$litPart$;
  if (void 0 === h3) {
    const t5 = s4?.renderBefore ?? null;
    e5._$litPart$ = h3 = new k(i5.insertBefore(c3(), t5), t5, void 0, s4 ?? {});
  }
  return h3._$AI(t4), h3;
};

// node_modules/lit-element/lit-element.js
var s3 = globalThis;
var i4 = class extends y {
  constructor() {
    super(...arguments), this.renderOptions = { host: this }, this._$Do = void 0;
  }
  createRenderRoot() {
    var _a;
    const t4 = super.createRenderRoot();
    return (_a = this.renderOptions).renderBefore ?? (_a.renderBefore = t4.firstChild), t4;
  }
  update(t4) {
    const r6 = this.render();
    this.hasUpdated || (this.renderOptions.isConnected = this.isConnected), super.update(t4), this._$Do = D(r6, this.renderRoot, this.renderOptions);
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
var t3 = (t4) => (e5, o6) => {
  void 0 !== o6 ? o6.addInitializer(() => {
    customElements.define(t4, e5);
  }) : customElements.define(t4, e5);
};

// node_modules/@lit/reactive-element/decorators/property.js
var o5 = { attribute: true, type: String, converter: u, reflect: false, hasChanged: f };
var r4 = (t4 = o5, e5, r6) => {
  const { kind: n5, metadata: i5 } = r6;
  let s4 = globalThis.litPropertyMetadata.get(i5);
  if (void 0 === s4 && globalThis.litPropertyMetadata.set(i5, s4 = /* @__PURE__ */ new Map()), "setter" === n5 && ((t4 = Object.create(t4)).wrapped = true), s4.set(r6.name, t4), "accessor" === n5) {
    const { name: o6 } = r6;
    return { set(r7) {
      const n6 = e5.get.call(this);
      e5.set.call(this, r7), this.requestUpdate(o6, n6, t4, true, r7);
    }, init(e6) {
      return void 0 !== e6 && this.C(o6, void 0, t4, e6), e6;
    } };
  }
  if ("setter" === n5) {
    const { name: o6 } = r6;
    return function(r7) {
      const n6 = this[o6];
      e5.call(this, r7), this.requestUpdate(o6, n6, t4, true, r7);
    };
  }
  throw Error("Unsupported decorator location: " + n5);
};
function n4(t4) {
  return (e5, o6) => "object" == typeof o6 ? r4(t4, e5, o6) : ((t5, e6, o7) => {
    const r6 = e6.hasOwnProperty(o7);
    return e6.constructor.createProperty(o7, t5), r6 ? Object.getOwnPropertyDescriptor(e6, o7) : void 0;
  })(t4, e5, o6);
}

// node_modules/@lit/reactive-element/decorators/state.js
function r5(r6) {
  return n4({ ...r6, state: true, attribute: false });
}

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
  dispose() {
    clearTimeout(this.holdTimer);
    clearTimeout(this.tapTimer);
    this.tapTimer = void 0;
  }
};

// src/const.ts
var CARD_VERSION = "3.0.0";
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
var OTHERS = "others";
var DEFAULT_PILL_STATES = ["ingame", "online"];
var DEFAULT_AVATAR_STATES = ["ingame"];
var STATE_ICONS = {
  ingame: "mdi:gamepad-variant",
  online: "mdi:account",
  busy: "mdi:minus-circle",
  looking_to_play: "mdi:account-search",
  looking_to_trade: "mdi:swap-horizontal",
  away: "mdi:clock-outline",
  snooze: "mdi:sleep",
  offline: "mdi:account-off",
  unavailable: "mdi:help-circle-outline",
  [OTHERS]: "mdi:account-multiple"
};
var DEFAULT_ICON = "mdi:steam";
function iconOf({ icon }) {
  return (icon ?? DEFAULT_ICON).trim();
}
var TAPS = ["more_info", "profile"];
var DEFAULT_TAP = "more_info";
var LAYOUTS = ["auto", "list", "player", "line"];
var STEAM_PREFIX = "sensor.steam_";
var STORE_URL = "https://store.steampowered.com/app/";
var DEFAULT_LIST_ROWS = 8;
var LIST_MIN_ROWS = 3;
function single(config) {
  return !config.auto_populate && typeof config.entity === "string";
}
function ofOne({ auto_populate, entity }) {
  return !auto_populate && (typeof entity === "string" || entity?.length === 1);
}
function kindOf(config) {
  const layout = config.layout ?? "auto";
  if (layout === "line") {
    return single(config) ? "player-line" : "list-line";
  }
  if (layout === "auto") {
    return single(config) ? "player" : "list";
  }
  return layout;
}

// src/editor-parts.ts
function helperOf(text, name, title = "") {
  const key = `editor.${name}_helper`;
  const helper = text(key);
  return helper === key ? void 0 : helper.replace("{title}", () => title);
}
function dropdown(name, values, text) {
  return {
    name,
    required: true,
    selector: { select: { mode: "dropdown", options: values.map((value) => ({ value, label: text(`editor.${name}_${value}`) })) } }
  };
}
function layoutField(layouts, text) {
  return dropdown("layout", layouts, text);
}
function listRowsField(held) {
  return held ? [] : [{ name: "list_rows", selector: { number: { min: 1, max: 20, step: 1, mode: "box" } } }];
}
function interactionsSection() {
  return {
    type: "expandable",
    name: "interactions",
    flatten: true,
    schema: [
      { name: "tap_action", selector: { ui_action: { default_action: "more-info" } } },
      { name: "hold_action", selector: { ui_action: { default_action: "none" } } },
      { name: "double_tap_action", selector: { ui_action: { default_action: "none" } } }
    ]
  };
}
var editorHelperStyle = /* @__PURE__ */ (() => i`
    .editor-helper {
        margin: 8px 0 24px;
        padding: 0 16px;
        font-size: 12px;
        line-height: 1.4;
        color: var(--secondary-text-color);
    }
`)();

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
var foundPlayers = /* @__PURE__ */ new WeakMap();
function steamPlayers(hass) {
  const { states: states2, entities } = hass;
  const source = entities ?? states2;
  let found = foundPlayers.get(source);
  if (found === void 0) {
    found = entities ? Object.keys(entities).filter((id) => {
      const entry = entities[id];
      return id.startsWith("sensor.") && entry?.platform === PLATFORM && entry.translation_key === "account";
    }) : Object.keys(states2).filter((id) => isSteamPlayer(states2[id]));
    found.sort();
    foundPlayers.set(source, found);
  }
  return entities ? found.filter((id) => states2[id] !== void 0) : found;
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
function profileUrl(hass, entityId) {
  const device = hass.entities?.[entityId]?.device_id;
  return device && hass.devices?.[device]?.configuration_url || void 0;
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
    logo: image("library_logo"),
    capsule: image("library_capsule")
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
function pillCounts(players, states2) {
  const groups = groupByStatus(players);
  const named = STATUSES.filter((status) => states2.includes(status));
  const counts = named.map((status) => [status, groups[status]?.length ?? 0]);
  if (states2.includes(OTHERS)) {
    const counted = counts.reduce((sum, [, count]) => sum + count, 0);
    counts.push([OTHERS, players.length - counted]);
  }
  return counts;
}
function playersIn(players, states2) {
  const groups = groupByStatus(players);
  return STATUSES.filter((status) => states2.includes(status)).flatMap((status) => groups[status] ?? []);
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

// src/list-size.ts
var ROW_PX = 56;
var ROW_GAP_PX = 8;
var DEFAULT_LIST_ROWS2 = 4;
var REMOVED_OPTIONS = ["height_mode", "max_height", "row_step", "scroll_indicator"];
function removedOptions(config) {
  return REMOVED_OPTIONS.filter((name) => name in config);
}
function rowsHeight(rows) {
  return rows * (ROW_PX + ROW_GAP_PX) - ROW_GAP_PX;
}
function rowsOf(height) {
  return Math.max(1, Math.ceil((height + ROW_GAP_PX) / (ROW_PX + ROW_GAP_PX)));
}
function validRows(config, minRows) {
  const rows = config.rows;
  return rows === void 0 || rows === null || Number.isInteger(rows) && rows >= minRows;
}
function validHeight(config, minRows) {
  const height = config.height;
  return height === void 0 || height === null || typeof height === "number" && height >= rowsHeight(minRows);
}
function validListRows(config) {
  const rows = config.list_rows;
  return rows === void 0 || rows === null || Number.isInteger(rows) && rows >= 1;
}
function layoutRows(config) {
  return config.grid_options ? config.grid_options.rows : config.layout_options?.grid_rows;
}
function wholeRows(height) {
  return rowsHeight(rowsOf(height));
}
function listHeight(config) {
  return (config.list_rows ?? DEFAULT_LIST_ROWS2) * (ROW_PX + ROW_GAP_PX);
}
function ownHeight(config) {
  if (typeof config.rows === "number") {
    return rowsHeight(config.rows);
  }
  return typeof config.height === "number" ? config.height : void 0;
}
function gridRows(config) {
  const height = ownHeight(config);
  return height === void 0 ? void 0 : rowsOf(height);
}
function heightStyle(config, layout) {
  if (layout === "grid" && typeof layoutRows(config) === "number") {
    return "height: 100%";
  }
  const height = ownHeight(config);
  return height === void 0 ? "" : `height: ${height}px`;
}
function cardSize(config, rest = 2) {
  const set = layoutRows(config);
  const held = typeof set === "number" ? rowsHeight(set) : ownHeight(config);
  return Math.ceil((held ?? wholeRows(listHeight(config) + rest * (ROW_PX + ROW_GAP_PX))) / 50);
}
function filledHeights(rest, list, most) {
  const content = rest + Math.min(list, most);
  const card = wholeRows(content - 0.01);
  return list > most ? { card, list: most + card - content } : { card };
}

// src/localize/languages/en.json
var en_default = {
  common: {
    invalid_configuration: "Invalid configuration",
    removed_options: "These options are no longer in use, {options}. Remove them. The README's section on upgrading tells more.",
    invalid_rows: "Invalid rows. It must be a whole number of at least {min}.",
    invalid_height: "Invalid height. It must be a number of pixels, at least {min}.",
    invalid_list_rows: "Invalid list_rows. It must be a whole number of at least 1.",
    description: "A compact card to show Steam integrations",
    name: "Steam card compact",
    last_seen: "Last seen {amount} {unit} ago",
    choose_player: "Select a player in the card's settings",
    choose_players: "Add the players in the card's settings",
    missing_one: "Player not found",
    missing_other: "{count} players not found",
    level: "Steam level {level}",
    title: "Steam friends",
    playing: "{count} in game",
    online: "{online}/{total} online",
    no_players: "No Steam players",
    nobody_online: "Nobody is online",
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
    unavailable: "Unavailable",
    others: "Others"
  },
  pills: {
    ingame: "{count} in game",
    online: "{count} online",
    busy: "{count} busy",
    away: "{count} away",
    snooze: "{count} snoozing",
    looking_to_play: "{count} looking to play",
    looking_to_trade: "{count} looking to trade",
    offline: "{count} offline",
    unavailable: "{count} unavailable",
    others: "{count} in other states"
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
    entity_helper: "The players to show. One player shows their own card or line.",
    auto_populate: "Every player",
    auto_populate_helper: "Lists every Steam player there is without picking them one by one",
    title: "Title",
    title_helper: "Left empty, the title shown is {title}. If a space is set as its content, the title is hidden. With no title and no icon the whole header is hidden.",
    icon: "Icon",
    icon_color: "Colour the icon by state",
    layout: "Layout",
    layout_helper: "Automatic shows a player's own card when only one player is chosen, and the list otherwise. A line is one row of either.",
    layout_auto: "Automatic",
    layout_list: "List",
    layout_player: "One player",
    layout_line: "Line",
    folded_groups: "Folded groups",
    folded_groups_helper: "The groups that start folded. Tapping a group's name opens and folds it.",
    hide_offline: "Hide offline players",
    pills: "State pills",
    pills_helper: "Pills that tell how many players are in each state",
    pill_states: "States shown as pills",
    pill_states_helper: "Others includes every player who isn't in the other chosen states. Where room is short, the pills that count nobody go first, then the pills' words.",
    avatar_states: "States shown as avatars",
    avatar_states_helper: "The line shows as many of these players as fit, those in a game first",
    list_rows: "Greatest height of the list, in rows",
    list_rows_helper: "Rows mean the rows of a sections view. A list longer than this scrolls.",
    game_background: "Game picture",
    game_background_helper: "Draws the game's picture behind the player",
    name_overrides: "Names",
    name_overrides_helper: "Names to show instead of the players' own",
    override_entity: "Player",
    override_name: "Name",
    open_profile: "A tap opens the Steam profile",
    tap: "Tap",
    tap_more_info: "Show more info",
    tap_profile: "Open the Steam profile",
    interactions: "Interactions",
    tap_action: "Tap",
    hold_action: "Hold",
    double_tap_action: "Double tap"
  }
};

// src/localize/languages/fi.json
var fi_default = {
  common: {
    invalid_configuration: "Virheellinen konfiguraatio",
    removed_options: "N\xE4m\xE4 asetukset eiv\xE4t ole en\xE4\xE4 k\xE4yt\xF6ss\xE4, {options}. Poista ne. Lis\xE4tietoja README:n p\xE4ivitysosiosta.",
    invalid_rows: "Virheellinen rows. Sen on oltava kokonaisluku, v\xE4hint\xE4\xE4n {min}.",
    invalid_height: "Virheellinen height. Sen on oltava luku pikselein\xE4, v\xE4hint\xE4\xE4n {min}.",
    invalid_list_rows: "Virheellinen list_rows. Sen on oltava kokonaisluku, v\xE4hint\xE4\xE4n 1.",
    description: "Kompakti kortti Steam-integraation tietojen n\xE4ytt\xE4miseksi",
    name: "Steam card compact",
    last_seen: "N\xE4hty {amount} {unit} sitten",
    choose_player: "Valitse pelaaja kortin asetuksista",
    choose_players: "Lis\xE4\xE4 pelaajat kortin asetuksista",
    missing_one: "Pelaajaa ei l\xF6ydy",
    missing_other: "{count} pelaajaa ei l\xF6ydy",
    level: "Steam-taso {level}",
    title: "Steam-kaverit",
    playing: "{count} peliss\xE4",
    online: "{online}/{total} paikalla",
    no_players: "Ei Steam-pelaajia",
    nobody_online: "Kukaan ei ole paikalla",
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
    unavailable: "Ei saatavilla",
    others: "Muut"
  },
  pills: {
    ingame: "{count} peliss\xE4",
    online: "{count} paikalla",
    busy: "{count} varattuna",
    away: "{count} poissa",
    snooze: "{count} toimettomana",
    looking_to_play: "{count} etsii peliseuraa",
    looking_to_trade: "{count} haluaa vaihtaa",
    offline: "{count} offline-tilassa",
    unavailable: "{count} ei saatavilla",
    others: "{count} muissa tiloissa"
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
    entity_helper: "N\xE4ytett\xE4v\xE4t pelaajat. Yksi pelaaja n\xE4ytet\xE4\xE4n omana korttinaan tai rivin\xE4\xE4n.",
    auto_populate: "Kaikki pelaajat",
    auto_populate_helper: "Listaa kaikki Steam-pelaajat ilman ett\xE4 ne erikseen valitaan",
    title: "Otsikko",
    title_helper: "Tyhj\xE4ksi j\xE4tettyn\xE4 otsikkona n\xE4ytet\xE4\xE4n {title}. Jos sis\xE4ll\xF6ksi asetetaan v\xE4lily\xF6nti, otsikko piilotetaan. Ilman otsikkoa ja kuvaketta koko otsikkorivi piilotetaan.",
    icon: "Kuvake",
    icon_color: "V\xE4rit\xE4 kuvake tilan mukaan",
    layout: "Asettelu",
    layout_helper: "Automaattinen n\xE4ytt\xE4\xE4 pelaajan oman kortin, kun vain yksi pelaaja on valittu, ja muuten listan. Rivi on kumpi tahansa yhten\xE4 rivin\xE4.",
    layout_auto: "Automaattinen",
    layout_list: "Lista",
    layout_player: "Yksi pelaaja",
    layout_line: "Rivi",
    folded_groups: "Taitetut ryhm\xE4t",
    folded_groups_helper: "Ryhm\xE4t, jotka ovat aluksi taitettuina. Ryhm\xE4n nimen napautus avaa ja taittaa sen.",
    hide_offline: "Piilota offline-pelaajat",
    pills: "Tilapillerit",
    pills_helper: "Pillerit, jotka kertovat, montako pelaajaa on miss\xE4kin tilassa",
    pill_states: "Pillerein\xE4 n\xE4ytett\xE4v\xE4t tilat",
    pill_states_helper: "Muut sis\xE4lt\xE4\xE4 kaikki pelaajat, jotka eiv\xE4t ole muissa valituissa tiloissa. Ahtaalla ensin j\xE4\xE4v\xE4t pois pillerit, joissa ei ole ket\xE4\xE4n, sitten pillereiden sanat.",
    avatar_states: "Avatareina n\xE4ytett\xE4v\xE4t tilat",
    avatar_states_helper: "Rivi n\xE4ytt\xE4\xE4 n\xE4ist\xE4 pelaajista niin monta kuin mahtuu, peliss\xE4 olevat ensin",
    list_rows: "Listan suurin korkeus rivein\xE4",
    list_rows_helper: "Riveill\xE4 tarkoitetaan osiot-n\xE4kym\xE4n rivej\xE4. T\xE4t\xE4 pidempi lista vierii.",
    game_background: "Pelin kuva",
    game_background_helper: "Piirt\xE4\xE4 pelin kuvan pelaajan taakse",
    name_overrides: "Nimet",
    name_overrides_helper: "Nimet, jotka n\xE4ytet\xE4\xE4n pelaajien omien nimien sijaan",
    override_entity: "Pelaaja",
    override_name: "Nimi",
    open_profile: "Napautus avaa Steam-profiilin",
    tap: "Napautus",
    tap_more_info: "N\xE4yt\xE4 lis\xE4tiedot",
    tap_profile: "Avaa Steam-profiili",
    interactions: "Toiminnot",
    tap_action: "Napautus",
    hold_action: "Pitk\xE4 painallus",
    double_tap_action: "Kaksoisnapautus"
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
var DEFAULTS = {
  layout: "auto",
  icon: DEFAULT_ICON,
  icon_color: true,
  tap: DEFAULT_TAP,
  game_background: true,
  auto_populate: false,
  hide_offline: false,
  pills: true
};
var DEFAULT_STATES = { pill_states: DEFAULT_PILL_STATES, avatar_states: DEFAULT_AVATAR_STATES };
function states(values, text) {
  return { select: { multiple: true, mode: "list", options: values.map((value) => ({ value, label: text(`statuses.${value}`) })) } };
}
function taps(config, text) {
  if (!ofOne(config)) {
    return [dropdown("tap", TAPS, text)];
  }
  return [{ name: "open_profile", selector: { boolean: {} } }, ...config.tap === "profile" ? [] : [interactionsSection()]];
}
function schema(hass, config, text) {
  const players = steamPlayers(hass);
  const kind = kindOf(config);
  const listed = kind === "list" || kind === "list-line";
  const held = heightStyle(config, "grid") !== "";
  return [
    layoutField(["auto", "list", "player", "line"], text),
    ...listed ? [
      { name: "title", selector: { text: {} } },
      { name: "icon", selector: { icon: {} } },
      ...iconOf(config) ? [{ name: "icon_color", selector: { boolean: {} } }] : []
    ] : [],
    ...config.auto_populate === true ? [] : [
      {
        name: "entity",
        required: true,
        selector: { entity: { multiple: true, domain: "sensor", include_entities: players } }
      }
    ],
    { name: "auto_populate", selector: { boolean: {} } },
    ...listed ? [
      { name: "pills", selector: { boolean: {} } },
      ...config.pills === false ? [] : [{ name: "pill_states", selector: states([...STATUSES, OTHERS], text) }]
    ] : [],
    ...kind === "list-line" ? [{ name: "avatar_states", selector: states(STATUSES, text) }] : [],
    ...kind === "list" ? [
      { name: "folded_groups", selector: states(STATUSES, text) },
      { name: "hide_offline", selector: { boolean: {} } }
    ] : [],
    { name: "game_background", selector: { boolean: {} } },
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
    ...kind === "list" ? listRowsField(held) : [],
    // The list's line opens no player, so it has nothing to tap.
    ...kind === "list-line" ? [] : taps(config, text)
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
    const fields = schema(this.hass, this.config, (key) => this.text(key));
    const split = fields.findIndex((field) => field.name === "name_overrides") + 1;
    const form = (part) => b2`<ha-form
                .hass=${this.hass}
                .data=${this.data(entity)}
                .schema=${part}
                .computeLabel=${(entry) => this.text(`editor.${entry.name}`)}
                .computeHelper=${(entry) => this.helper(entry.name)}
                @value-changed=${this.valueChanged}
            ></ha-form>`;
    return b2`${form(fields.slice(0, split))}
            <p class="editor-helper">${this.text("editor.name_overrides_helper")}</p>
            ${split < fields.length ? form(fields.slice(split)) : A}`;
  }
  /** The configuration with the defaults filled in after its own keys, so an option set later goes to its end. */
  data(entity) {
    const data = { ...this.config, entity, open_profile: this.config.tap === "profile" };
    for (const [key, value] of Object.entries({ ...DEFAULTS, ...DEFAULT_STATES, list_rows: DEFAULT_LIST_ROWS })) {
      data[key] ?? (data[key] = value);
    }
    return data;
  }
  valueChanged(event) {
    const { open_profile: opens, ...config } = event.detail.value;
    if (ofOne(this.config)) {
      config.tap = opens ? "profile" : "more_info";
    }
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
    config.icon ?? (config.icon = "");
    for (const key of ["title", "list_rows"]) {
      if (config[key] === "" || config[key] === void 0 || config[key] === null) {
        delete config[key];
      }
    }
    if (config.auto_populate || Array.isArray(config.entity) && config.entity.length > 1) {
      delete config.tap_action;
      delete config.hold_action;
      delete config.double_tap_action;
    }
    if (config.list_rows === DEFAULT_LIST_ROWS) {
      delete config.list_rows;
    }
    for (const key of ["name_overrides", "folded_groups"]) {
      if (Array.isArray(config[key]) && config[key].length === 0) {
        delete config[key];
      }
    }
    for (const [key, value] of Object.entries(DEFAULTS)) {
      if (config[key] === value) {
        delete config[key];
      }
    }
    for (const [key, value] of Object.entries(DEFAULT_STATES)) {
      const chosen = config[key];
      if (Array.isArray(chosen) && chosen.length === value.length && value.every((status) => chosen.includes(status))) {
        delete config[key];
      }
    }
    this.dispatchEvent(new CustomEvent("config-changed", { detail: { config }, bubbles: true, composed: true }));
  }
  text(key) {
    return translate(this.language(), key);
  }
  helper(name) {
    return helperOf((key) => this.text(key), name, this.text("common.title"));
  }
  language() {
    return languageOf(this.hass);
  }
};
SteamCardCompactEditor.styles = editorHelperStyle;
__decorateClass([
  n4({ attribute: false })
], SteamCardCompactEditor.prototype, "hass", 2);
__decorateClass([
  r5()
], SteamCardCompactEditor.prototype, "config", 2);
SteamCardCompactEditor = __decorateClass([
  t3("steam-card-compact-editor")
], SteamCardCompactEditor);

// src/fade.ts
var fadeStyles = i`
    .fades {
        --fade-length: min(24px, 25%);
        scroll-padding-block: calc(var(--fade-top-offset, 0px) + var(--fade-length, 24px)) var(--fade-length, 24px);
    }

    .fade-top {
        mask-image:
            linear-gradient(
                to bottom,
                #000 var(--fade-top-offset, 0px),
                transparent var(--fade-top-offset, 0px),
                #000 calc(var(--fade-top-offset, 0px) + var(--fade-length, 24px))
            ),
            linear-gradient(#000, #000);
    }

    .fade-bottom {
        mask-image: linear-gradient(to top, transparent, #000 var(--fade-length, 24px)), linear-gradient(#000, #000);
    }

    .fade-top.fade-bottom {
        mask-image:
            linear-gradient(
                to bottom,
                #000 var(--fade-top-offset, 0px),
                transparent var(--fade-top-offset, 0px),
                #000 calc(var(--fade-top-offset, 0px) + var(--fade-length, 24px)),
                #000 calc(100% - var(--fade-length, 24px)),
                transparent
            ),
            linear-gradient(#000, #000);
    }

    /*
     * The fade stops short of the part's own scrollbar, which a second layer keeps whole. --look-bar is what the bar
     * takes, from look.ts, and nothing in a card without it.
     */
    .fade-top,
    .fade-bottom {
        mask-size:
            calc(100% - var(--look-bar, 0px)) 100%,
            var(--look-bar, 0px) 100%;
        mask-position:
            0 0,
            100% 0;
        mask-repeat: no-repeat;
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
  constructor(host, parts, hidesBar = () => false) {
    this.host = host;
    this.parts = parts;
    this.hidesBar = hidesBar;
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
    const hidesBar = this.hidesBar();
    const now = new Set(this.parts());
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
      part.classList.toggle("scroll-hidden", hidesBar);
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

// src/look.ts
var lookHeader = /* @__PURE__ */ (() => i`
    .look-header {
        flex: none;
        display: flex;
        align-items: center;
        gap: 8px;
        height: 32px;
        min-width: 0;
    }

    .look-title {
        flex: 1 1 auto;
        min-width: 0;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
        font-size: 20px;
        line-height: 24px;
        font-weight: 400;
        color: var(--primary-text-color);
    }

    /* Flex boxes without a line height: an inline icon's line box sits it below the disc's centre. */
    .look-disc {
        flex: none;
        display: flex;
        align-items: center;
        justify-content: center;
        line-height: 0;
        width: 32px;
        height: 32px;
        border-radius: 50%;
        background: color-mix(in srgb, var(--look-state, var(--secondary-text-color)) 16%, transparent);
        color: var(--look-state, var(--state-icon-color, var(--secondary-text-color)));
        --mdc-icon-size: 20px;
    }

    .look-disc ha-icon {
        display: flex;
    }

    /* The title's 24 px line ends 4 px above the row's end, so this line starts 2 px under it. */
    .look-sub {
        flex: none;
        min-width: 0;
        margin-top: -2px;
        font-size: 12px;
        line-height: 16px;
        color: var(--secondary-text-color);
    }

    /* Indented to the title: the disc and the gap. */
    .look-header:has(.look-disc) + .look-sub {
        padding-inline-start: 40px;
    }
`)();
var lookScroll = /* @__PURE__ */ (() => i`
    .look-scroll {
        overflow-y: auto;
        scrollbar-gutter: stable;
        scrollbar-color: auto;
        --look-before-bar: max(4px, (var(--look-pad, 16px) - var(--look-bar, 0px)) / 2);
        margin-inline-end: calc(-1 * (var(--look-before-bar) + var(--look-bar, 0px)));
        padding-inline-end: var(--look-before-bar);
    }

    .look-scroll::-webkit-scrollbar {
        width: 4px;
    }

    .look-scroll::-webkit-scrollbar-thumb {
        border-radius: 999px;
        background: color-mix(in srgb, var(--secondary-text-color) 45%, transparent);
    }

    .look-scroll::-webkit-scrollbar-thumb:hover {
        background: var(--secondary-text-color);
    }

    /* While a fold slides, set by the card on an ancestor, the thumb would change size on every frame. */
    .look-sliding .look-scroll::-webkit-scrollbar-thumb {
        background: transparent;
    }

    @supports not selector(::-webkit-scrollbar) {
        .look-scroll {
            scrollbar-width: thin;
            scrollbar-color: color-mix(in srgb, var(--secondary-text-color) 45%, transparent) transparent;
        }
    }
`)();
function markBar(host, scroller) {
  host.style.setProperty("--look-bar", `${scroller ? scroller.offsetWidth - scroller.clientWidth : 0}px`);
}
var lookLine = /* @__PURE__ */ (() => i`
    .look-line {
        display: flex;
        flex-direction: row;
        align-items: center;
        gap: 10px;
        box-sizing: border-box;
        height: 56px;
        padding: 12px;
    }

    /* A line inside a card of 56 px, rather than the card itself, has what the card's border leaves, or it runs past the
       card's inside and its content sits below the middle. A panel view and some themes set the border's width to a 0
       without a unit, which makes the sum invalid, so the least height fills the card where a line has no disc. */
    .look-line.look-line-inset {
        height: calc(56px - 2 * var(--ha-card-border-width, 1px));
        min-height: min(56px, 100%);
    }

    .look-line-main {
        flex: 0 1 auto;
        min-width: 0;
        font-size: 16px;
        line-height: 24px;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
    }

    /* Its basis is 0, so the main text has the first claim on the room. The words and the icons lie in one cell, the
       hidden one keeping its width, so each can be measured whichever is shown. */
    .look-line-rest {
        flex: 1 1 0;
        min-width: 0;
        display: grid;
        justify-items: end;
        font-size: 13px;
        line-height: 20px;
        color: var(--secondary-text-color);
    }

    .look-rest-long,
    .look-rest-short {
        grid-area: 1 / 1;
        max-width: 100%;
        min-width: 0;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
    }

    .look-rest-short {
        display: flex;
        align-items: center;
        gap: 10px;
        visibility: hidden;
    }

    .look-fit-icons .look-rest-long,
    .look-fit-none .look-rest-long {
        visibility: hidden;
    }

    .look-fit-icons .look-rest-short {
        visibility: visible;
    }

    .look-rest-item {
        display: inline-flex;
        align-items: center;
        gap: 3px;
        --mdc-icon-size: 16px;
    }

    .look-rest-item ha-icon {
        display: flex;
    }

    /* A part that is only an icon, in the words before the rest. */
    .look-rest-icon {
        display: inline-flex;
        vertical-align: -3px;
        margin-inline-end: 6px;
        --mdc-icon-size: 16px;
    }

    .look-rest-short .look-rest-icon {
        margin-inline-end: 0;
    }

    /* Hidden but still laid out, out of the flow at the row's end, so measureLine() can read the room it needs. */
    .look-line-iconic .look-line-label {
        position: absolute;
        inset-inline-end: 0;
        visibility: hidden;
        white-space: nowrap;
        pointer-events: none;
    }
`)();
var PROBLEM_ICONS = {
  /** Nothing has been chosen in the card's settings yet. */
  setup: "mdi:cog-outline",
  /** What is chosen doesn't exist, or the card can't draw it. */
  missing: "mdi:help-circle-outline",
  /** It exists, but has no data right now. */
  unavailable: "mdi:cloud-off-outline"
};
var IDS_GAP_PX = 6;
var IDS_EDGE_PX = 8;
var lookMessage = /* @__PURE__ */ (() => i`
    .look-message {
        flex: none;
        display: flex;
        align-items: center;
        gap: 8px;
        min-width: 0;
        font-size: 13px;
        line-height: 18px;
        color: var(--secondary-text-color);
        --mdc-icon-size: 20px;
    }

    .look-message > ha-icon {
        flex: none;
        display: flex;
    }

    .look-message-text {
        min-width: 0;
        overflow-wrap: anywhere;
    }

    .look-header + .look-message:not(.look-middle) {
        margin-top: 8px;
    }

    .look-message.look-middle {
        flex: 1 1 auto;
        box-sizing: border-box;
        justify-content: center;
        text-align: center;
    }

    .look-message.look-middle:not(.look-beside) {
        flex-direction: column;
        gap: 6px;
        --mdc-icon-size: 24px;
    }

    .look-plot > .look-message.look-middle {
        position: absolute;
        inset: 0;
        padding: 0 12px;
    }

    /* Beside its icon the text has one line, and the button after it stays whole. */
    .look-message.look-beside .look-message-text {
        display: flex;
        align-items: center;
        gap: 4px;
    }

    .look-message.look-beside .look-message-words {
        min-width: 0;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
    }

    /* A 24 px target that leaves the line 18 px high. */
    .look-ids-button {
        flex: none;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        box-sizing: border-box;
        width: 24px;
        height: 24px;
        margin: -3px 0;
        padding: 0;
        border: 0;
        border-radius: 50%;
        vertical-align: middle;
        line-height: 0;
        background: none;
        color: inherit;
        cursor: pointer;
        --mdc-icon-size: 16px;
    }

    .look-ids-button ha-icon {
        display: flex;
    }

    .look-ids-button.look-pinned {
        background: color-mix(in srgb, var(--secondary-text-color) 16%, transparent);
    }

    .look-ids-button:focus-visible {
        outline: 2px solid var(--primary-color);
    }

    @media (hover: hover) {
        .look-ids-button:hover {
            background: color-mix(in srgb, var(--secondary-text-color) 16%, transparent);
        }
    }

    /* The tooltip's box, in the top layer, where no card clips it. */
    .look-ids {
        position: fixed;
        inset: auto;
        margin: 0;
        box-sizing: border-box;
        max-width: calc(100vw - 16px);
        padding: 6px 8px;
        border-radius: 8px;
        border: 1px solid var(--divider-color, rgba(127, 127, 127, 0.25));
        background: var(--card-background-color, #fff);
        box-shadow: 0 2px 8px rgba(0, 0, 0, 0.3);
        color: var(--primary-text-color);
        font-size: 11px;
        line-height: 15px;
        text-align: start;
        overflow-wrap: anywhere;
        user-select: text;
    }
`)();
var shownIds;
function hideIds() {
  shownIds?.togglePopover(false);
}
function showIds(button) {
  const popup = button.nextElementSibling;
  popup.togglePopover(true);
  const at = button.getBoundingClientRect();
  const { offsetWidth: width, offsetHeight: height } = popup;
  const left = Math.min(at.left + at.width / 2 - width / 2, window.innerWidth - width - IDS_EDGE_PX);
  const above = at.top - IDS_GAP_PX - height;
  popup.style.left = `${Math.max(left, IDS_EDGE_PX)}px`;
  popup.style.top = `${above >= IDS_EDGE_PX ? above : at.bottom + IDS_GAP_PX}px`;
  shownIds = popup;
  window.addEventListener("scroll", hideIds, true);
}
function enterIds(event) {
  const button = event.currentTarget;
  button.popoverTargetElement = button.nextElementSibling;
  if (event.pointerType === "mouse" && !button.classList.contains("look-pinned")) showIds(button);
}
function leaveIds(event) {
  const button = event.currentTarget;
  if (event.pointerType === "mouse" && !button.classList.contains("look-pinned")) {
    button.nextElementSibling.togglePopover(false);
  }
}
function pinIds(event) {
  event.preventDefault();
  event.stopPropagation();
  const button = event.currentTarget;
  if (button.classList.toggle("look-pinned")) showIds(button);
  else button.nextElementSibling.togglePopover(false);
}
function closingIds(event) {
  if (event.newState !== "closed") return;
  const popup = event.currentTarget;
  popup.previousElementSibling?.classList.remove("look-pinned");
  if (shownIds === popup) {
    shownIds = void 0;
    window.removeEventListener("scroll", hideIds, true);
  }
}
function idsInfo(ids) {
  return b2`<button
            class="look-ids-button"
            type="button"
            aria-label=${ids.join(", ")}
            @pointerenter=${enterIds}
            @pointerleave=${leaveIds}
            @click=${pinIds}
        >
            <ha-icon icon="mdi:information-outline"></ha-icon>
        </button>
        <div class="look-ids" popover="auto" @beforetoggle=${closingIds} @click=${(event) => event.stopPropagation()}>
            ${ids.map((id) => b2`<div>${id}</div>`)}
        </div>`;
}
function message(classes, icon, text, ids) {
  return b2`<div class="look-message ${classes}">
        <ha-icon icon=${icon}></ha-icon>
        <div class="look-message-text">
            <span class="look-message-words" title=${classes.includes("look-beside") ? text : A}>${text}</span>
            ${ids.length ? idsInfo(ids) : A}
        </div>
    </div>`;
}
function problem(kind, text, { ids = [], beside = false } = {}) {
  return message(beside ? "look-middle look-beside" : "look-middle", PROBLEM_ICONS[kind], text, ids);
}
function nothingToShow(icon, text, { middle = false, beside = false } = {}) {
  return message(`${middle ? "look-middle" : ""} ${middle && beside ? "look-beside" : ""}`.trim(), icon, text, []);
}

// src/logo.ts
var STEAM_LOGO = b2`
    <svg class="steam-svg" version="1.0" viewBox="0 0 467 143" preserveAspectRatio="xMaxYMid meet" aria-hidden="true">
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
`;
var STEAM_MARK = b2`
    <svg class="steam-svg" version="1.0" viewBox="0 0 143 143" preserveAspectRatio="xMaxYMid meet" aria-hidden="true">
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
`;

// src/styles.ts
var cardStyles = i`
    /* The colour of each state, used for the ring around an avatar, its level, and the pills and disc in its colour. */
    :host {
        --steam-online: #57cbde;
        --steam-ingame: #90ba3c;
        --steam-busy: #d9544e;
        --steam-away: #d6ca1c;
        --steam-snooze: #4081e4;
        --steam-looking: #c58ade;
        --steam-offline: #8f98a0;
    }

    /* A column, so that held to a height the header stays put and the list scrolls. */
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

    ha-card.narrow {
        padding: 12px;
        --look-pad: 12px;
    }

    /* The card slides to its new height with the group that changes it. */
    ha-card.look-sliding {
        transition: min-height var(--ha-animation-duration-normal, 250ms) ease;
    }

    .ingame {
        --ring: var(--steam-ingame);
    }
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

    /* A group's count, and on the header and the list's line the pills of the states, each in its state's colour. */
    .pill {
        flex: none;
        font-size: 12px;
        line-height: 18px;
        padding: 0 8px;
        border-radius: 999px;
        white-space: nowrap;
        color: var(--secondary-text-color);
        background: color-mix(in srgb, var(--secondary-text-color) 12%, transparent);
    }

    .pills {
        flex: none;
        display: flex;
        align-items: center;
        gap: 6px;
    }

    .state-pill {
        display: inline-flex;
        align-items: center;
        gap: 3px;
        padding: 0 8px 0 6px;
        color: var(--pill);
        background: color-mix(in srgb, var(--pill) 15%, transparent);
        --mdc-icon-size: 14px;
    }

    /* Its size is set, as the icon draws itself only after the card has measured the pills. */
    .state-pill ha-icon {
        flex: none;
        display: flex;
        width: 14px;
        height: 14px;
    }

    .pills .short,
    .pills.short .long {
        display: none;
    }

    .pills.short .short {
        display: inline;
    }

    /* ---- The list ---- */

    /*
     * The list's rhythm: a row of players is 56 px and the grid's 8, and a group's own parts are 56 px less the 8 its last
     * row has no gap for, and the 16 to the next, so each adds 64 px, a sections view's row and its gap. The room under the header is what then ends the card on a
     * row's edge: 16 + 32 + 6, the list less its last 16, and 16 + 2 come to 56 more than whole rows, 64k - 8. Under
     * 400 px the padding is 12 on each side, so this room is 8 px more.
     */
    .look-header + .list {
        margin-top: 6px;
    }

    ha-card.narrow .look-header + .list {
        margin-top: 14px;
    }

    .list {
        flex: 1 1 auto;
        min-height: 0;
        display: flex;
        flex-direction: column;
        gap: 16px;
    }

    /* Following its content, the list scrolls past list_rows. Held, it has what the card leaves it. */
    ha-card.follows .list {
        max-height: var(--steam-list);
    }

    /* A group: 8 px of padding on every side, its players on a grid 8 px apart, each avatar starting where the name does. */
    .panel {
        flex: none;
        padding: 8px;
        border-radius: 10px;
        background: color-mix(in srgb, var(--secondary-text-color) 6%, transparent);
    }

    /* The name's 20 px line is in the middle of 32, so it has 14 px above it with the padding, and 14 under it to the
       first player with the grid's own 8, or to the panel's edge while folded. */
    .group-head {
        display: flex;
        align-items: center;
        gap: 6px;
        width: 100%;
        height: 32px;
        box-sizing: border-box;
        margin: 0;
        padding: 0 8px;
        border: 0;
        border-radius: 8px;
        background: none;
        font: inherit;
        color: inherit;
        text-align: start;
        cursor: pointer;
    }

    .group-head:focus-visible {
        outline: 2px solid var(--primary-color);
        outline-offset: -2px;
    }

    .group-name {
        min-width: 0;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
        font-size: 14px;
        font-weight: 600;
        line-height: 20px;
    }

    /* A folded group shows the first few of its players beside its name. */
    .folded {
        display: flex;
        min-width: 0;
        overflow: hidden;
        margin-inline-start: 2px;
    }

    .mini {
        flex: none;
        display: block;
        width: 20px;
        height: 20px;
        border-radius: 5px;
        object-fit: cover;
        box-shadow: 0 0 0 2px var(--card-background-color, var(--ha-card-background, #fff));
    }

    .mini + .mini {
        margin-inline-start: -4px;
    }

    /* The chevron's arrow is narrower than its icon, so it stands in a 15 px box that clips. */
    .chev-end {
        flex: none;
        width: 15px;
        height: 20px;
        overflow: hidden;
        margin-inline-start: auto;
    }

    .chev-end > .chev {
        display: flex;
        width: 20px;
    }

    .chev {
        --mdc-icon-size: 20px;
        color: var(--secondary-text-color);
        transition: transform var(--ha-animation-duration-normal, 250ms) ease;
    }

    .group-head[aria-expanded="true"] .chev {
        transform: rotate(90deg);
    }

    .fold {
        display: grid;
        grid-template-rows: 0fr;
        min-width: 0;
        transition: grid-template-rows var(--ha-animation-duration-normal, 250ms) ease;
    }

    .fold.open {
        grid-template-rows: 1fr;
    }

    .fold-in {
        min-height: 0;
        overflow: hidden;
    }

    .players {
        display: grid;
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 8px;
        padding-top: 8px;
    }

    /* A player: the avatar 8 px inside on every side, 56 px in all, and the content in the middle of it. */
    .player {
        position: relative;
        display: flex;
        align-items: center;
        gap: 8px;
        min-width: 0;
        box-sizing: border-box;
        padding: 8px;
        border-radius: 8px;
        overflow: hidden;
    }

    /* ---- A player's parts ---- */

    /* A button over the whole player takes its tap, under the game's link and above its pictures. */
    .cover {
        position: absolute;
        inset: 0;
        z-index: 1;
        margin: 0;
        padding: 0;
        border: 0;
        border-radius: inherit;
        background: none;
        cursor: pointer;
    }

    .cover:focus-visible {
        outline: 2px solid var(--primary-color);
        outline-offset: -2px;
    }

    .avatar-wrap,
    .details {
        position: relative;
        z-index: 2;
        pointer-events: none;
    }

    .avatar-wrap {
        flex: none;
        line-height: 0;
    }

    .avatar {
        display: block;
        width: 40px;
        height: 40px;
        border-radius: 8px;
        object-fit: cover;
        box-shadow: 0 0 0 2px var(--ring, var(--steam-offline));
    }

    .blank {
        display: block;
        background: var(--secondary-background-color);
    }

    .avatar.offline,
    .avatar.unavailable,
    .tip-face.offline,
    .tip-face.unavailable,
    .mini.offline,
    .mini.unavailable {
        filter: grayscale(1);
        opacity: 0.65;
    }

    /* The level sits in the corner of the avatar and grows with the number, its digits centred on their own height. */
    .level {
        position: absolute;
        right: -4px;
        bottom: -6px;
        min-width: 16px;
        height: 16px;
        padding: 0 4px;
        box-sizing: border-box;
        border-radius: 8px;
        border: 1px solid var(--ring, var(--steam-offline));
        background: var(--card-background-color, var(--ha-card-background, #fff));
        color: var(--primary-text-color);
        font-size: 11px;
        text-align: center;
        font-variant-numeric: tabular-nums;
        text-box: trim-both cap alphabetic;
        padding-top: calc(11px - 1cap);
    }

    .details {
        flex: 1 1 auto;
        min-width: 0;
        display: flex;
        flex-direction: column;
    }

    /* Nothing wraps: every text is one line, cut short with its whole text as its tooltip. */
    .name,
    .seen,
    .state,
    .says {
        display: block;
        min-width: 0;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
    }

    .name {
        font-size: 14px;
        line-height: 20px;
        font-weight: 600;
    }

    .offline .name,
    .unavailable .name {
        font-weight: 500;
        color: var(--secondary-text-color);
    }

    .seen {
        font-size: 12px;
        line-height: 16px;
        color: var(--secondary-text-color);
    }

    /* A game and its play time on one line: the time goes first where it doesn't fit, then the name is cut short. */
    .game {
        display: flex;
        align-items: center;
        min-width: 0;
        white-space: nowrap;
        font-size: 12px;
        line-height: 16px;
    }

    .game-icon {
        flex: none;
        width: 16px;
        height: 16px;
        border-radius: 3px;
        object-fit: cover;
        margin-inline-end: 4px;
    }

    .game-name {
        min-width: 0;
        overflow: hidden;
        text-overflow: ellipsis;
        color: inherit;
        text-decoration: none;
    }

    /* The store's link takes its own clicks, over the player's cover. */
    a.game-name {
        pointer-events: auto;
    }

    a.game-name:focus-visible {
        outline: 2px solid var(--primary-color);
        outline-offset: 1px;
    }

    .play-time {
        flex: none;
        margin-inline-start: 4px;
        color: var(--secondary-text-color);
    }

    .game.no-time .play-time {
        display: none;
    }

    /* The game's picture lies behind the player, fading out towards the name. */
    .row-picture {
        position: absolute;
        top: 0;
        right: 0;
        height: 100%;
        width: 60%;
        object-fit: cover;
        opacity: 0.35;
        mask-image: linear-gradient(to right, transparent, black 85%);
    }

    /* A glow in the card's colour keeps the text readable over the picture's own lettering. */
    .row-picture ~ .details,
    .line-picture ~ .line-rest {
        --halo: var(--card-background-color, var(--ha-card-background, #fff));
        text-shadow:
            0 0 2px var(--halo),
            0 0 4px var(--halo),
            0 0 8px var(--halo);
    }

    /* ---- One player's own card ---- */

    ha-card.player-card {
        padding: 0;
    }

    /* The avatar as far from the left edge as from the top and bottom, and the logo as far from the right. */
    .big {
        position: relative;
        flex: 1 1 auto;
        display: flex;
        align-items: center;
        gap: 12px;
        min-width: 0;
        padding: 0 11px;
        border-radius: inherit;
        overflow: hidden;
    }

    .big .avatar {
        width: 64px;
        height: 64px;
        border-radius: 10px;
    }

    .big .level {
        height: 18px;
        min-width: 18px;
        border-radius: 9px;
        padding-top: calc(12px - 1cap);
    }

    .big .name {
        font-size: 20px;
        line-height: 24px;
        font-weight: 500;
    }

    .state {
        font-size: 13px;
        line-height: 18px;
        color: var(--secondary-text-color);
    }

    .big .game {
        font-size: 14px;
        line-height: 20px;
        margin-top: 2px;
    }

    .big .game-icon {
        width: 20px;
        height: 20px;
        margin-inline-end: 6px;
    }

    .hero,
    .big-picture {
        position: absolute;
        inset: 0;
        width: 100%;
        height: 100%;
        object-fit: cover;
    }

    .hero {
        object-position: 70% 40%;
    }

    /* A game without a hero picture: its own picture, dimmed and faded from the right. */
    .big-picture {
        opacity: 0.28;
        mask-image: linear-gradient(to right, transparent, black 60%);
    }

    /* The shade goes by pixels, not percent, so the text is always on the card's own colour. */
    .shade {
        --shade-colour: var(--card-background-color, var(--ha-card-background, #fff));
        position: absolute;
        inset: 0;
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
        right: 11px;
        top: 50%;
        transform: translateY(-50%);
        height: 72%;
        max-width: 38%;
        object-fit: contain;
        filter: drop-shadow(0 2px 6px rgb(0 0 0 / 0.6));
        pointer-events: none;
    }

    /* The text keeps clear of the logo, which may take up to 38 % of the card, but for the game's name. */
    .big.with-logo .details {
        padding-right: calc(38cqw + 8px);
    }

    .big.with-logo .game {
        margin-right: calc(-38cqw - 8px);
    }

    /* Under 360 px of card the logo would sit on the name, which says the same. */
    @container (max-width: 358px) {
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

    /* The Steam logo behind a player in no game, as tall as the avatar: its word mark, or the mark alone. */
    .steam-logo {
        position: absolute;
        right: 11px;
        top: 50%;
        transform: translateY(-50%);
        width: calc(64px * 467 / 143);
        height: 64px;
        opacity: 0.15;
        pointer-events: none;
    }

    .steam-logo.mark {
        width: 64px;
    }

    .steam-svg {
        display: block;
        width: 100%;
        height: 100%;
        fill: var(--primary-text-color);
    }

    /* Every wording of the state line, laid out unseen so the logo can be chosen by the longest. */
    .wordings {
        position: absolute;
        visibility: hidden;
        pointer-events: none;
        font-size: 13px;
        line-height: 18px;
        white-space: nowrap;
    }

    .wordings > span {
        display: block;
        width: max-content;
    }

    /* ---- The lines ---- */

    /* One player's line has the list's 40 px avatar with 8 px around it, tighter than the shared line's. */
    ha-card.player-line {
        padding: 7px;
        overflow: hidden;
    }

    .player-line .name {
        font-size: 16px;
        line-height: 24px;
        font-weight: 500;
        flex: 0 1 auto;
    }

    .line-rest {
        position: relative;
        z-index: 2;
        flex: 1 1 0;
        min-width: 0;
        display: flex;
        justify-content: flex-end;
        align-items: center;
        gap: 8px;
        font-size: 13px;
        line-height: 20px;
        color: var(--secondary-text-color);
        white-space: nowrap;
        pointer-events: none;
    }

    .line-rest .game {
        font-size: 13px;
        line-height: 20px;
        color: var(--primary-text-color);
    }

    .line-picture {
        position: absolute;
        top: 0;
        right: 0;
        height: 100%;
        width: 70%;
        object-fit: cover;
        opacity: 0.3;
        mask-image: linear-gradient(to right, transparent, black 80%);
    }

    /* The list's line opens its popup below the card. */
    ha-card.list-line {
        overflow: visible;
    }

    .list-line .look-line-main {
        color: var(--primary-text-color);
    }

    /* The pills and avatars keep their width, so where they don't fit it shows as the title being cut short. */
    .list-line .line-rest {
        flex: none;
        margin-inline-start: auto;
    }

    button.line-rest {
        align-self: stretch;
        margin: 0;
        padding: 0;
        border: 0;
        background: none;
        font: inherit;
        color: var(--secondary-text-color);
        cursor: pointer;
        pointer-events: auto;
    }

    button.line-rest:focus-visible {
        outline: 2px solid var(--primary-color);
        outline-offset: 1px;
        border-radius: 8px;
    }

    /* A strip of the game's portrait, from the line's top to its bottom, with the player's avatar on it. */
    .strips {
        flex: none;
        display: flex;
        gap: 4px;
        align-self: stretch;
        margin-block: -12px;
    }

    .strip {
        position: relative;
        width: 30px;
        display: flex;
        align-items: center;
        justify-content: center;
        overflow: hidden;
    }

    .capsule {
        position: absolute;
        inset: 0;
        width: 100%;
        height: 100%;
        object-fit: cover;
        opacity: 0.7;
        mask-image: linear-gradient(to bottom, transparent, black 25%, black 75%, transparent);
    }

    .face {
        position: relative;
        display: block;
        width: 22px;
        height: 22px;
        border-radius: 5px;
        object-fit: cover;
        box-shadow:
            0 0 0 2px var(--face),
            0 2px 6px rgb(0 0 0 / 0.5);
    }

    .strip.offline .face,
    .strip.unavailable .face {
        filter: grayscale(0.6) brightness(0.8);
    }

    /* The players of any state the line's avatars have no room for. */
    .more {
        flex: none;
        color: var(--secondary-text-color);
        background: color-mix(in srgb, var(--secondary-text-color) 12%, transparent);
        font-size: 12px;
        line-height: 18px;
        padding: 0 6px;
        border-radius: 999px;
    }

    /* The tooltip's box, with a block for each player on the line: avatar and name, then the game and its time or the state. */
    .tip {
        position: absolute;
        z-index: 3;
        right: 6px;
        top: calc(100% + 6px);
        width: max-content;
        max-width: min(320px, calc(100% - 12px));
        box-sizing: border-box;
        padding: 8px;
        border-radius: 8px;
        font-size: 11px;
        line-height: 15px;
        color: var(--primary-text-color);
        background: var(--card-background-color, #fff);
        border: 1px solid var(--divider-color);
        box-shadow: 0 2px 8px rgba(0, 0, 0, 0.3);
        pointer-events: none;
    }

    .tip.above {
        top: auto;
        bottom: calc(100% + 6px);
    }

    .tip[hidden] {
        display: none;
    }

    .tip.pinned {
        pointer-events: auto;
    }

    /* Its players scroll when the window has too little room for them, the bar in the middle of the box's padding. */
    .tip-in.look-scroll {
        --look-pad: 8px;
        --look-before-bar: 2px;
        /* Room for the avatars' rings, which a scroller would clip at its edges. */
        padding-block: 2px;
        padding-inline-start: 2px;
    }

    /* The avatar as tall as the name and the line under it together, 16, 1 and 15 px. */
    .tip-block {
        display: grid;
        grid-template-columns: 32px minmax(0, 1fr);
        grid-template-rows: 16px 15px;
        column-gap: 8px;
        row-gap: 1px;
        align-items: center;
    }

    .tip-block + .tip-block {
        margin-top: 8px;
    }

    .tip-title {
        min-width: 0;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
        font-size: 12px;
        line-height: 16px;
        font-weight: 600;
    }

    .tip-face {
        grid-row: 1 / 3;
        display: block;
        width: 32px;
        height: 32px;
        border-radius: 6px;
        object-fit: cover;
        box-shadow: 0 0 0 2px var(--ring, var(--steam-offline));
    }

    .tip-state {
        font-size: 11px;
        line-height: 15px;
        color: var(--secondary-text-color);
    }

    .tip .game {
        min-width: 0;
        font-size: 11px;
        line-height: 15px;
    }

    .tip .game-icon {
        width: 14px;
        height: 14px;
    }

    /* ---- Hover ---- */

    @media (hover: hover) {
        .cover:hover {
            background: color-mix(in srgb, var(--secondary-text-color) 12%, transparent);
        }

        .group-head:hover .chev,
        button.line-rest:hover .says {
            color: var(--primary-text-color);
        }

        a.game-name:hover {
            text-decoration: underline;
        }
    }

    @media (prefers-reduced-motion: reduce) {
        .fold,
        .chev,
        ha-card.look-sliding {
            transition: none;
        }
    }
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
var NARROW_PX = 400;
var SLACK_PX = 0.01;
var PLAYER_PX = 88;
var LOGO_WORD_PX = 64 * 467 / 143;
var PLAYER_PAD_PX = (PLAYER_PX - 2 - 64) / 2;
var TEXT_START_PX = PLAYER_PAD_PX + 64 + 12;
var LOGO_EDGE_PX = PLAYER_PAD_PX;
var LOGO_GAP_PX = 12;
var FOLDED_AVATARS = 5;
var TIP_GAP_PX = 6;
var TIP_EDGE_PX = 8;
var TIP_LEAST_PX = 56;
function colourOf(state) {
  const name = state.startsWith("looking") ? "looking" : state === "unavailable" || state === OTHERS ? "offline" : state;
  return `var(--steam-${name})`;
}
var px = (value) => Number.parseFloat(value ?? "") || 0;
function slideLeft(part) {
  return [...part.querySelectorAll(".fold")].reduce((sum, fold) => {
    const full = fold.classList.contains("open") ? fold.firstElementChild?.scrollHeight ?? 0 : 0;
    return sum + full - fold.getBoundingClientRect().height;
  }, 0);
}
var SteamCardCompact = class extends i4 {
  constructor() {
    super();
    this.failed = /* @__PURE__ */ new Set();
    this.narrow = false;
    this.logoMark = false;
    this.fitStage = 0;
    this.folds = /* @__PURE__ */ new Map();
    this.sliding = false;
    this.tipAbove = false;
    this.gestures = /* @__PURE__ */ new Map();
    /** What the header or line was fitted to: the icon, the pills' counts, the avatars and the card's width. */
    this.fitKey = "";
    this.resizes = typeof ResizeObserver === "undefined" ? void 0 : new ResizeObserver(() => this.measure());
    /** A group that has slid lets the scrollbar's thumb back, unless another is still sliding. */
    this.slid = (event) => {
      const target = event.target;
      if (event.propertyName !== "grid-template-rows" || !target.classList?.contains("fold")) {
        return;
      }
      const moving = [...this.renderRoot.querySelectorAll(".fold")].some(
        (fold) => fold !== target && (fold.getAnimations?.().length ?? 0) > 0
      );
      if (!moving) {
        window.clearTimeout(this.slideTimer);
        this.sliding = false;
      }
    };
    /** A click or a tap on the players pins the popup, or closes it again. */
    this.tipClick = (event) => {
      event.stopPropagation();
      if (this.tip === "pinned") {
        this.closeTip();
        return;
      }
      this.tip = "pinned";
      document.addEventListener("click", this.outsideClick, true);
    };
    /** A click anywhere else on the page closes a pinned popup. */
    this.outsideClick = (event) => {
      if (!event.composedPath().includes(this)) this.closeTip();
    };
    new ScrollFade(
      this,
      () => this.renderRoot.querySelectorAll(".list"),
      () => this.config?.hide_scrollbar === true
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
    const invalid = () => new Error(translate(browserLanguage(), "common.invalid_configuration"));
    if (!config) {
      throw invalid();
    }
    const badTypes = config.entity != null && typeof config.entity !== "string" && (!Array.isArray(config.entity) || config.entity.some((id) => typeof id !== "string")) || config.name_overrides != null && !Array.isArray(config.name_overrides) || config.layout != null && !LAYOUTS.includes(config.layout) || config.title != null && typeof config.title !== "string" || config.icon != null && typeof config.icon !== "string" || config.icon_color != null && typeof config.icon_color !== "boolean" || config.tap != null && !TAPS.includes(config.tap) || config.hide_offline != null && typeof config.hide_offline !== "boolean" || config.hide_scrollbar != null && typeof config.hide_scrollbar !== "boolean" || config.pills != null && typeof config.pills !== "boolean" || [config.folded_groups, config.pill_states, config.avatar_states].some(
      (states2) => states2 != null && (!Array.isArray(states2) || states2.some((status) => typeof status !== "string"))
    );
    if (badTypes) {
      throw invalid();
    }
    const removed = removedOptions(config);
    if (removed.length > 0) {
      throw new Error(translate(browserLanguage(), "common.removed_options").replace("{options}", removed.join(", ")));
    }
    if (kindOf(config) === "list") {
      if (!validRows(config, LIST_MIN_ROWS)) {
        throw new Error(translate(browserLanguage(), "common.invalid_rows").replace("{min}", String(LIST_MIN_ROWS)));
      }
      if (!validHeight(config, LIST_MIN_ROWS)) {
        throw new Error(translate(browserLanguage(), "common.invalid_height").replace("{min}", String(rowsHeight(LIST_MIN_ROWS))));
      }
      if (!validListRows(config)) {
        throw new Error(translate(browserLanguage(), "common.invalid_list_rows"));
      }
    }
    if (JSON.stringify(config.folded_groups) !== JSON.stringify(this.config?.folded_groups)) {
      this.folds = /* @__PURE__ */ new Map();
    }
    this.config = { ...config };
  }
  kind() {
    return kindOf(this.config ?? {});
  }
  /** The configuration with the card's own default for the list's greatest height. */
  sized() {
    return this.config ? { ...this.config, list_rows: this.config.list_rows ?? DEFAULT_LIST_ROWS } : {};
  }
  getCardSize() {
    const kind = this.kind();
    return kind === "list" ? cardSize(this.sized()) : kind === "player" ? 2 : 1;
  }
  /**
   * A whole section by default, never wider than that nor narrower than half of one. One player's own card is a row and a half, which
   * Home Assistant gives it on automatic rows, and a line is one row. The list follows its content unless held.
   */
  getGridOptions() {
    const kind = this.kind();
    if (kind === "player") {
      return { columns: 12, min_columns: 6, max_columns: 12, rows: "auto", min_rows: 2, max_rows: 2 };
    }
    if (kind !== "list") {
      return { columns: 12, min_columns: 6, max_columns: 12, rows: 1, min_rows: 1, max_rows: 1 };
    }
    const rows = gridRows(this.config ?? {});
    return { columns: 12, min_columns: 6, max_columns: 12, min_rows: LIST_MIN_ROWS, ...rows === void 0 ? {} : { rows } };
  }
  // The times ("1 h 20 min", "seen 5 min ago") age while the sensors stay the same, so the card is drawn again every
  // minute. Measured again when it comes back to the page, as its width may have changed meanwhile.
  connectedCallback() {
    super.connectedCallback();
    this.timer = setInterval(() => this.requestUpdate(), 6e4);
    this.requestUpdate();
    void document.fonts?.ready.then(() => this.measure());
  }
  disconnectedCallback() {
    super.disconnectedCallback();
    clearInterval(this.timer);
    window.clearTimeout(this.slideTimer);
    this.sliding = false;
    this.gestures.forEach((detector) => detector.dispose());
    this.gestures.clear();
    this.resizes?.disconnect();
    this.observed = void 0;
    this.closeTip();
  }
  shouldUpdate(changed) {
    if (!this.config || !this.observed || [...changed.keys()].some((key) => key !== "hass")) {
      return true;
    }
    const previous = changed.get("hass");
    if (!previous || !this.hass || previous.entities !== this.hass.entities || languageOf(previous) !== languageOf(this.hass)) {
      return true;
    }
    if (this.config.tap === "profile" && previous.devices !== this.hass.devices) {
      return true;
    }
    if (this.config.auto_populate && steamPlayers(previous).join() !== steamPlayers(this.hass).join()) {
      return true;
    }
    return this.watched().some((id) => previous.states[id] !== this.hass?.states[id]);
  }
  updated() {
    const card = this.renderRoot.querySelector("ha-card") ?? void 0;
    if (card !== this.observed) {
      if (this.observed) this.resizes?.unobserve(this.observed);
      if (card) this.resizes?.observe(card);
      this.observed = card;
    }
    this.measure();
  }
  /**
   * Measured right after every render and every change in the card's size, never on a later frame. What it changes is
   * rendered and measured again before the browser draws, so no step on the way to fitting is ever seen.
   */
  measure() {
    const card = this.renderRoot.querySelector("ha-card");
    const width = card?.offsetWidth ?? 0;
    if (!card || width === 0) {
      return;
    }
    if (width < NARROW_PX !== this.narrow) {
      this.narrow = !this.narrow;
      return;
    }
    this.fitGames();
    const kind = this.kind();
    if (kind === "player") {
      this.fitLogo(card);
    } else if (kind === "list-line") {
      this.fitRest(card);
      this.placeTip(card);
    } else if (kind === "list") {
      this.fitRest(card);
      markBar(this, card.querySelector(".look-scroll"));
      this.fillRows(card);
    }
  }
  /**
   * A game and its play time on one line: the play time goes while the game's name would be cut short, and then the
   * name is cut. Measured with the time shown, so whether it fits never depends on the last measure.
   */
  fitGames() {
    for (const line of this.renderRoot.querySelectorAll(".game.timed")) {
      line.classList.remove("no-time");
      const name = line.querySelector(".game-name");
      if (name && name.scrollWidth > name.clientWidth + SLACK_PX) {
        line.classList.add("no-time");
      }
    }
  }
  /**
   * The Steam logo is its word mark while that clears the player's name and the longest a state line can say, so a
   * card doesn't change its logo when its player goes offline, and the mark alone where it doesn't.
   */
  fitLogo(card) {
    const probe = card.querySelector(".wordings");
    const name = card.querySelector(".big .name");
    if (!probe || !name) {
      return;
    }
    const range = document.createRange();
    range.selectNodeContents(name);
    const longest = Math.max(
      range.getBoundingClientRect().width,
      ...[...probe.children].map((child) => child.offsetWidth)
    );
    const mark = TEXT_START_PX + longest + LOGO_GAP_PX > card.clientWidth - LOGO_EDGE_PX - LOGO_WORD_PX;
    if (mark !== this.logoMark) {
      this.logoMark = mark;
    }
  }
  /**
   * The header or the list's line gives way a step at a time while it doesn't fit: the pills that count nobody go, then
   * the pills' words, then on the line the last avatars become "+n", and only then is the title cut short. It starts
   * over when anything it measures changes: the kind, the language, the title, the pills, the avatars or the width.
   */
  fitRest(card) {
    const players = this.players();
    const avatars = this.kind() === "list-line" ? this.avatars(players) : [];
    const shown = `${JSON.stringify(this.pillCounts(players))} ${avatars.map((player) => player.entity.entity_id).join()}`;
    const beside = `${iconOf(this.config) !== ""} ${players.length < this.wanted().length}`;
    const key = `${this.kind()} ${languageOf(this.hass)} ${this.listTitle()} ${beside} ${shown} ${card.clientWidth}`;
    if (key !== this.fitKey) {
      this.fitKey = key;
      if (this.fitStage !== 0) {
        this.fitStage = 0;
        return;
      }
    }
    if (!this.restFits(card) && this.fitStage < 2 + avatars.length) {
      this.fitStage += 1;
    }
  }
  /**
   * The header or the line fits while its title isn't cut short, measured by its text as its box is cut to fit, and its
   * pills and avatars end inside its row, which is all there is to measure when it has no title.
   */
  restFits(card) {
    const title = card.querySelector(".look-title, .list-line .look-line-main");
    if (title) {
      const range = document.createRange();
      range.selectNodeContents(title);
      if (range.getBoundingClientRect().width > title.getBoundingClientRect().width + SLACK_PX) {
        return false;
      }
    }
    const rest = card.querySelector(".look-header .pills, .list-line .line-rest");
    const row = rest?.parentElement;
    if (!rest || !row) {
      return true;
    }
    const box = row.getBoundingClientRect();
    const style = getComputedStyle(row);
    const end = rest.getBoundingClientRect();
    return end.left >= box.left + (parseFloat(style.paddingLeft) || 0) - SLACK_PX && end.right <= box.right - (parseFloat(style.paddingRight) || 0) + SLACK_PX;
  }
  /**
   * The popup under the line, or over it where the window has no room below and more above. It is never taller than the
   * room on its side, and its players scroll past that, so a long list of them stays inside the window.
   */
  placeTip(card) {
    const tip = card.querySelector(".tip");
    const players = tip?.querySelector(".tip-in");
    if (!tip || !players || !this.tip) {
      return;
    }
    const box = card.getBoundingClientRect();
    const below = window.innerHeight - box.bottom - TIP_GAP_PX - TIP_EDGE_PX;
    const over = box.top - TIP_GAP_PX - TIP_EDGE_PX;
    const frame = tip.offsetHeight - players.clientHeight;
    const above = players.scrollHeight + frame > below && over > below;
    players.style.maxHeight = `${Math.max((above ? over : below) - frame, TIP_LEAST_PX)}px`;
    markBar(this, players);
    if (above !== this.tipAbove) {
      this.tipAbove = above;
    }
  }
  /**
   * Following its content in a sections view, the list ends on a whole row, so the cards under it stay on the rows. What
   * that leaves over goes to a list that scrolls, and otherwise is under the list. The height is the one the card comes
   * to once its groups have slid, so the card slides there with them rather than a row at a time.
   */
  fillRows(card) {
    const list = card.querySelector(":scope > .list");
    if (this.layout !== "grid" || heightStyle(this.config ?? {}, this.layout) !== "") {
      card.style.minHeight = "";
      list?.style.removeProperty("max-height");
      return;
    }
    if (!list) {
      card.style.minHeight = `${rowsHeight(LIST_MIN_ROWS)}px`;
      return;
    }
    const box = card.getBoundingClientRect();
    const style = getComputedStyle(card);
    const foot = px(style.paddingBottom) + px(style.borderBottomWidth);
    const listBox = list.getBoundingClientRect();
    const tall = (list.scrollHeight > list.clientHeight ? list.scrollHeight : listBox.height) + slideLeft(list);
    const fill = filledHeights(listBox.top - box.top + foot, tall, listHeight(this.sized()));
    card.style.minHeight = `${fill.card}px`;
    if (fill.list === void 0) {
      list.style.removeProperty("max-height");
    } else {
      list.style.maxHeight = `${fill.list}px`;
    }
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
    return (typeof entity === "string" ? [entity] : entity ?? []).filter(Boolean);
  }
  /** The players and the entities of their devices that the card reads: now playing, level and the pictures. */
  watched() {
    const hass = this.hass;
    return hass ? this.wanted().flatMap((id) => deviceEntityIds(hass, id)) : [];
  }
  players() {
    const hass = this.hass;
    if (!hass) {
      return [];
    }
    const found = this.wanted().map((id) => hass.states[id]).filter((entity) => entity !== void 0).map((entity) => readPlayer(hass, entity));
    return sortByName(hass, found, this.config?.name_overrides);
  }
  get gameBackground() {
    return this.config?.game_background !== false;
  }
  /** The list's title, or none for a title of only spaces. */
  listTitle() {
    const title = this.config?.title ?? this.text("common.title");
    return title.trim();
  }
  render() {
    if (!this.hass || !this.config) {
      return A;
    }
    const players = this.players();
    const missing = this.wanted().filter((id) => this.hass.states[id] === void 0);
    const trouble = this.trouble(players, missing);
    if (trouble) {
      return trouble;
    }
    switch (this.kind()) {
      case "player":
        return this.playerCard(players[0]);
      case "player-line":
        return this.playerLine(players[0]);
      case "list-line":
        return this.listLine(players, missing);
      default:
        return this.list(players, missing);
    }
  }
  /** The card when no player is chosen or none of those chosen exists, with only the list's icon and title over it. */
  trouble(players, missing) {
    if (players.length > 0 || this.config.auto_populate) {
      return void 0;
    }
    const kind = this.kind();
    const beside = kind.endsWith("line");
    const message2 = missing.length ? problem("missing", this.missingText(missing), { ids: missing, beside }) : problem("setup", this.text(kind === "player" ? "common.choose_player" : "common.choose_players"), { beside });
    if (beside) {
      return b2`<ha-card class="look-line">${message2}</ha-card>`;
    }
    if (kind === "player") {
      return b2`<ha-card class="player-card" style="height: ${PLAYER_PX}px">${message2}</ha-card>`;
    }
    return b2`<ha-card class=${this.narrow ? "narrow" : ""} style=${heightStyle(this.config, this.layout)}>
            ${this.header(void 0)} ${message2}
        </ha-card>`;
  }
  missingText(ids) {
    return ids.length === 1 ? this.text("common.missing_one") : this.text("common.missing_other", { count: String(ids.length) });
  }
  // ---- The list ----
  list(players, missing) {
    const held = heightStyle(this.config, this.layout) !== "";
    const classes = [held ? "held" : "follows", this.narrow && "narrow", this.sliding && "look-sliding"].filter(Boolean).join(" ");
    const groups = this.groups(players);
    const style = heightStyle(this.config, this.layout) || `--steam-list: ${listHeight(this.sized())}px`;
    const empty = players.length === 0 ? nothingToShow("mdi:account-multiple-outline", this.text("common.no_players")) : groups.length === 0 ? nothingToShow("mdi:account-off-outline", this.text("common.nobody_online")) : A;
    return b2`<ha-card class=${classes} style=${style} @transitionend=${this.slid}>
            ${this.header(players)}
            <div class="list look-scroll">
                ${groups.map(([status, group]) => this.panel(status, group))} ${empty}
                ${missing.length ? b2`<div class="look-message">
                              <ha-icon icon="mdi:help-circle-outline"></ha-icon>
                              <div class="look-message-text">
                                  <span class="look-message-words">${this.missingText(missing)}</span> ${idsInfo(missing)}
                              </div>
                          </div>` : A}
            </div>
        </ha-card>`;
  }
  /** The groups the list shows, in their order, without the offline players when they are left out. */
  groups(players) {
    const groups = groupByStatus(players);
    return STATUSES.filter((status) => groups[status]?.length && !(status === "offline" && this.config?.hide_offline)).map((status) => [
      status,
      groups[status]
    ]);
  }
  /** The header, with no title and no icon left out altogether, its pills with it. Over a problem it has no players. */
  header(players) {
    const title = this.listTitle();
    if (!title && !iconOf(this.config)) {
      return A;
    }
    return b2`<div class="look-header">
            ${this.disc(players)}
            <div class="look-title" title=${title}>${title}</div>
            ${players ? this.pills(players) : A}
        </div>`;
  }
  /** The list's icon, in the colour of what its players are doing unless that is switched off, or nothing. */
  disc(players) {
    const icon = iconOf(this.config);
    if (!icon) {
      return A;
    }
    const tone = players && this.config.icon_color !== false ? this.summary(players).tone : "";
    return b2`<span class="look-disc" style=${tone ? `--look-state: var(--steam-${tone})` : ""}
            ><ha-icon icon=${icon}></ha-icon
        ></span>`;
  }
  pillCounts(players) {
    return this.config?.pills === false ? [] : pillCounts(players, this.config?.pill_states ?? DEFAULT_PILL_STATES);
  }
  /** The players the list's line shows as avatars, in the order of their states. */
  avatars(players) {
    return playersIn(players, this.config?.avatar_states ?? DEFAULT_AVATAR_STATES);
  }
  /** A pill for each state asked for, with its icon and count, and its words while they fit. */
  pills(players) {
    const counts = this.pillCounts(players).filter(([, count]) => count > 0 || this.fitStage < 1);
    if (counts.length === 0) {
      return A;
    }
    return b2`<span class="pills ${this.fitStage >= 2 ? "short" : ""}">
            ${counts.map(([state, count]) => {
      const words = this.text(`pills.${state}`, { count: String(count) });
      return b2`<span class="pill state-pill" style="--pill: ${colourOf(state)}" title=${words}>
                    <ha-icon icon=${STATE_ICONS[state]}></ha-icon><span class="long">${words}</span><span class="short">${count}</span>
                </span>`;
    })}
        </span>`;
  }
  summary(players) {
    const playing = players.filter(inGame).length;
    if (playing > 0) {
      return { text: this.text("common.playing", { count: String(playing) }), tone: "ingame" };
    }
    const online = players.filter((player) => !["offline", "unavailable"].includes(statusOf(player))).length;
    return {
      text: this.text("common.online", { online: String(online), total: String(players.length) }),
      tone: online > 0 ? "online" : ""
    };
  }
  isOpen(status) {
    return this.folds.get(status) ?? !this.config?.folded_groups?.includes(status);
  }
  /** A group with its name, its count and a fold of its players, which its name opens and shuts. */
  panel(status, group) {
    const open = this.isOpen(status);
    return b2`<div class="panel">
            <button class="group-head" aria-expanded=${open ? "true" : "false"} @click=${() => this.toggle(status)}>
                <span class="group-name">${this.text(`statuses.${status}`)}</span>
                <span class="pill">${group.length}</span>
                ${open ? A : b2`<span class="folded">
                              ${group.slice(0, FOLDED_AVATARS).map((player) => this.avatarImage(player, "mini"))}
                          </span>`}
                <span class="chev-end"><ha-icon class="chev" icon="mdi:chevron-right"></ha-icon></span>
            </button>
            <div class="fold ${open ? "open" : ""}" ?inert=${!open}>
                <div class="fold-in"><div class="players">${group.map((player) => this.listPlayer(player))}</div></div>
            </div>
        </div>`;
  }
  toggle(status) {
    this.folds = new Map(this.folds).set(status, !this.isOpen(status));
    this.sliding = true;
    window.clearTimeout(this.slideTimer);
    this.slideTimer = window.setTimeout(() => this.sliding = false, 1e3);
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) {
      void this.updateComplete.then(() => {
        window.clearTimeout(this.slideTimer);
        this.sliding = false;
      });
    }
  }
  listPlayer(player) {
    const playing = inGame(player);
    const art = this.backdrop(player);
    return b2`<div class="player ${this.mood(player)}">
            ${this.cover(player)}
            ${playing && this.gameBackground && art ? b2`<img src=${art} class="row-picture" alt="" @error=${() => this.fail(art)} />` : A}
            ${this.avatar(player)}
            <div class="details">
                ${this.nameLine(player)}
                ${playing ? this.gameLine(player, true) : player.entity.state === "offline" ? b2`<div class="seen">${this.lastSeen(player)}</div>` : A}
            </div>
        </div>`;
  }
  // ---- One player ----
  playerCard(player) {
    const playing = inGame(player);
    const logo = playing && this.gameBackground && player.hero && player.logo && !this.failed.has(player.hero) && !this.failed.has(player.logo);
    return b2`<ha-card class="player-card ${this.mood(player)}" style="height: ${PLAYER_PX}px">
            <div class="big ${logo ? "with-logo" : ""}">
                ${this.cover(player)} ${this.gameBackground ? playing ? this.gameArt(player) : this.steamLogo() : A}
                ${this.avatar(player)}
                <div class="details">
                    ${this.nameLine(player)}
                    <div class="state" title=${this.stateText(player)}>${this.stateText(player)}</div>
                    ${playing ? this.gameLine(player, false) : A}
                </div>
            </div>
        </ha-card>`;
  }
  /** The Steam logo behind a player in no game, with every wording of the state line laid out to measure it by. */
  steamLogo() {
    const amounts = [
      ["59", "minutes"],
      ["23", "hours"],
      ["6", "days"],
      ["99", "weeks"]
    ];
    const wordings = [
      ...STATUSES.filter((status) => status !== "ingame").map((status) => this.text(`statuses.${status}`)),
      ...amounts.map(([amount, unit]) => this.text("common.last_seen", { amount, unit: this.text(`time_units.${unit}`) }))
    ];
    return b2`<div class="steam-logo ${this.logoMark ? "mark" : ""}">${this.logoMark ? STEAM_MARK : STEAM_LOGO}</div>
            <div class="wordings" aria-hidden="true">${wordings.map((wording) => b2`<span>${wording}</span>`)}</div>`;
  }
  playerLine(player) {
    const playing = inGame(player);
    const art = this.backdrop(player);
    return b2`<ha-card class="look-line player-line ${this.mood(player)}">
            ${this.cover(player)}
            ${playing && this.gameBackground && art ? b2`<img src=${art} class="line-picture" alt="" @error=${() => this.fail(art)} />` : A}
            ${this.avatar(player, false)} ${this.nameLine(player, "look-line-main")}
            <span class="line-rest">
                ${playing ? this.gameLine(player, true) : b2`<span class="says">${this.stateText(player)}</span>`}
            </span>
        </ha-card>`;
  }
  // ---- The list as a line ----
  listLine(players, missing) {
    const avatars = this.avatars(players);
    const cut = Math.min(avatars.length, Math.max(0, this.fitStage - 2));
    const shown = avatars.slice(0, avatars.length - cut);
    const parts = b2`${this.pills(players)}
        ${shown.length > 0 ? b2`<span class="strips">${shown.map((player) => this.strip(player))}</span>` : A}
        ${cut > 0 ? b2`<span class="more">+${cut}</span>` : A}`;
    const rest = avatars.length === 0 ? b2`<span class="line-rest">${parts}</span>` : b2`<button
                      class="line-rest tip-target ${this.tip === "pinned" ? "open" : ""}"
                      aria-expanded=${this.tip === "pinned" ? "true" : "false"}
                      aria-label=${this.summary(players).text}
                      @pointerenter=${() => !this.tip && (this.tip = "shown")}
                      @pointerleave=${() => this.tip === "shown" && (this.tip = void 0)}
                      @focus=${(event) => event.target.matches(":focus-visible") && !this.tip && (this.tip = "shown")}
                      @blur=${() => this.tip === "shown" && (this.tip = void 0)}
                      @click=${this.tipClick}
                  >
                      ${parts}
                  </button>`;
    return b2`<ha-card class="look-line list-line">
            ${this.disc(players)}
            <span class="look-line-main" title=${this.listTitle()}>${this.listTitle()}</span>
            ${missing.length ? idsInfo(missing) : A} ${rest} ${avatars.length > 0 ? this.tipBox(avatars) : A}
        </ha-card>`;
  }
  /** The game's art behind a player's row: the hero, which has no logo in it to run under the texts, else the header. */
  backdrop(player) {
    return [player.hero, player.header].find((url) => url && !this.failed.has(url));
  }
  /**
   * A player on the list's line: their avatar framed in their state's colour, and for a player in a game a strip of
   * their game's portrait behind it, the line's whole height.
   */
  strip(player) {
    const playing = inGame(player);
    const state = playing ? "ingame" : statusOf(player);
    const art = playing ? [player.capsule, player.header].find((url) => url && !this.failed.has(url)) : void 0;
    return b2`<span class="strip ${state}" style="--face: ${colourOf(state)}">
            ${this.gameBackground && art ? b2`<img class="capsule" src=${art} alt="" @error=${() => this.fail(art)} />` : A}
            ${this.avatarImage(player, "face")}
        </span>`;
  }
  /**
   * The popup of the list's line: a block for each player on it, with their game and how long it has been played, or
   * what Steam says they are doing.
   */
  tipBox(players) {
    return b2`<div class="tip ${this.tip ?? ""} ${this.tipAbove ? "above" : ""}" ?hidden=${!this.tip} role="tooltip">
            <div class="tip-in look-scroll">
                ${players.map(
      (player) => b2`<div class="tip-block">
                            ${this.avatarImage(player, "tip-face")}
                            <div class="tip-title">${this.name(player)}</div>
                            ${inGame(player) ? this.gameLine(player, true) : b2`<div class="tip-state">${this.stateText(player)}</div>`}
                        </div>`
    )}
            </div>
        </div>`;
  }
  closeTip() {
    this.tip = void 0;
    document.removeEventListener("click", this.outsideClick, true);
  }
  // ---- Parts ----
  /**
   * What takes a player's tap: a link or a button over the whole player, under the game's link. It opens the player's page
   * on Steam or their details, or on a card of one player runs the card's tap, hold and double tap, through Home
   * Assistant's own action handler with the player as the entity. A player that does nothing on a tap has none.
   */
  cover(player) {
    const id = player.entity.entity_id;
    const profile = (this.config.tap ?? DEFAULT_TAP) === "profile";
    const url = profile ? profileUrl(this.hass, id) : void 0;
    if (url) {
      return b2`<a class="cover" href=${url} target="_blank" rel="noopener noreferrer" aria-label=${this.name(player)}></a>`;
    }
    if (profile || !ofOne(this.config)) {
      return b2`<button class="cover" aria-label=${this.name(player)} @click=${() => this.moreInfo(id)}></button>`;
    }
    if (!isTappable(this.config)) {
      return A;
    }
    const gestures = this.gesturesFor(id);
    return b2`<button
            class="cover"
            aria-label=${this.name(player)}
            @pointerdown=${(event) => gestures.pointerDown(event)}
            @pointerup=${() => gestures.pointerUp()}
            @pointercancel=${() => gestures.pointerUp()}
            @pointerleave=${() => gestures.pointerUp()}
            @click=${() => gestures.click()}
        ></button>`;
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
   * The game behind a player's own card: its wide hero picture, shaded under the text, with its logo at the right. A game
   * without a hero picture gets its own picture dimmed.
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
  /** "In game · 1 h 20 min", the state, or when the player was last seen. */
  stateText(player) {
    if (inGame(player)) {
      const time = playTime(player.gameSince);
      const label = this.text("statuses.ingame");
      return time ? `${label} \xB7 ${this.duration(time).replaceAll(" ", "\xA0")}` : label;
    }
    return player.entity.state === "offline" && this.lastSeen(player) || this.text(`statuses.${statusOf(player)}`);
  }
  /**
   * The game with its icon and, where `timed`, how long it has been played, on one line: the time goes first where it
   * doesn't fit, then the name is cut short. The name opens the game in the Steam store.
   */
  gameLine(player, timed) {
    const time = timed ? playTime(player.gameSince) : void 0;
    const played = time ? this.duration(time).replaceAll(" ", "\xA0") : "";
    const name = player.gameId ? b2`<a class="game-name" href="${STORE_URL}${player.gameId}" target="_blank" rel="noreferrer" title=${player.game ?? ""}
                  >${player.game}</a
              >` : b2`<span class="game-name" title=${player.game ?? ""}>${player.game}</span>`;
    return b2`<div class="game ${played ? "timed" : ""}">
            ${player.gameIcon ? b2`<img src=${player.gameIcon} class="game-icon" alt="" />` : A}${name}
            ${played ? b2`<span class="play-time" title=${played}>· ${played}</span>` : A}
        </div>`;
  }
  name(player) {
    return displayName(this.hass, player.entity, this.config?.name_overrides);
  }
  /** The player's name, with the whole of it as a tooltip, as it is cut short. */
  nameLine(player, extra = "") {
    const name = this.name(player);
    return b2`<span class="name ${extra}" title=${name}>${name}</span>`;
  }
  /** The avatar, ringed in the colour of the player's state, with their Steam level in the corner. */
  avatar(player, level = true) {
    return b2`<div class="avatar-wrap">
            ${this.avatarImage(player, "avatar")}
            ${!level || player.level === void 0 ? A : b2`<span class="level" title=${this.text("common.level", { level: player.level })}>${player.level}</span>`}
        </div>`;
  }
  avatarImage(player, kind) {
    const picture = avatarUrl(player.entity);
    return picture ? b2`<img src=${picture} class="${kind} ${this.mood(player)}" alt="" />` : b2`<span class="${kind} ${this.mood(player)} blank"></span>`;
  }
  /** The state the card draws a player in: in a game, or whatever Steam says. */
  mood(player) {
    return inGame(player) ? "ingame" : statusOf(player);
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
  moreInfo(entityId) {
    this.dispatchEvent(new CustomEvent("hass-more-info", { detail: { entityId }, bubbles: true, composed: true }));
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
    return [lookHeader, lookScroll, lookMessage, lookLine, cardStyles, fadeStyles];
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
], SteamCardCompact.prototype, "narrow", 2);
__decorateClass([
  r5()
], SteamCardCompact.prototype, "logoMark", 2);
__decorateClass([
  r5()
], SteamCardCompact.prototype, "fitStage", 2);
__decorateClass([
  r5()
], SteamCardCompact.prototype, "folds", 2);
__decorateClass([
  r5()
], SteamCardCompact.prototype, "sliding", 2);
__decorateClass([
  r5()
], SteamCardCompact.prototype, "tip", 2);
__decorateClass([
  r5()
], SteamCardCompact.prototype, "tipAbove", 2);
SteamCardCompact = __decorateClass([
  t3("steam-card-compact")
], SteamCardCompact);
export {
  SteamCardCompact
};
