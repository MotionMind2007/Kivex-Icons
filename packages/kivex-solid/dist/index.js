import { createComponent as e, createRenderEffect as t, mergeProps as n, sharedConfig as r, splitProps as i, untrack as a } from "solid-js";
//#region ../../node_modules/.pnpm/solid-js@1.9.14/node_modules/solid-js/web/dist/web.js
var o = /*#__PURE__*/ new Set([
	"className",
	"value",
	"readOnly",
	"noValidate",
	"formNoValidate",
	"isMap",
	"noModule",
	"playsInline",
	"adAuctionHeaders",
	"allowFullscreen",
	"browsingTopics",
	"defaultChecked",
	"defaultMuted",
	"defaultSelected",
	"disablePictureInPicture",
	"disableRemotePlayback",
	"preservesPitch",
	"shadowRootClonable",
	"shadowRootCustomElementRegistry",
	"shadowRootDelegatesFocus",
	"shadowRootSerializable",
	"sharedStorageWritable",
	.../* @__PURE__ */ "allowfullscreen.async.alpha.autofocus.autoplay.checked.controls.default.disabled.formnovalidate.hidden.indeterminate.inert.ismap.loop.multiple.muted.nomodule.novalidate.open.playsinline.readonly.required.reversed.seamless.selected.adauctionheaders.browsingtopics.credentialless.defaultchecked.defaultmuted.defaultselected.defer.disablepictureinpicture.disableremoteplayback.preservespitch.shadowrootclonable.shadowrootcustomelementregistry.shadowrootdelegatesfocus.shadowrootserializable.sharedstoragewritable".split(".")
]), s = /*#__PURE__*/ new Set([
	"innerHTML",
	"textContent",
	"innerText",
	"children"
]), c = /*#__PURE__*/ Object.assign(Object.create(null), {
	className: "class",
	htmlFor: "for"
}), l = /*#__PURE__*/ Object.assign(Object.create(null), {
	class: "className",
	novalidate: {
		$: "noValidate",
		FORM: 1
	},
	formnovalidate: {
		$: "formNoValidate",
		BUTTON: 1,
		INPUT: 1
	},
	ismap: {
		$: "isMap",
		IMG: 1
	},
	nomodule: {
		$: "noModule",
		SCRIPT: 1
	},
	playsinline: {
		$: "playsInline",
		VIDEO: 1
	},
	readonly: {
		$: "readOnly",
		INPUT: 1,
		TEXTAREA: 1
	},
	adauctionheaders: {
		$: "adAuctionHeaders",
		IFRAME: 1
	},
	allowfullscreen: {
		$: "allowFullscreen",
		IFRAME: 1
	},
	browsingtopics: {
		$: "browsingTopics",
		IMG: 1
	},
	defaultchecked: {
		$: "defaultChecked",
		INPUT: 1
	},
	defaultmuted: {
		$: "defaultMuted",
		AUDIO: 1,
		VIDEO: 1
	},
	defaultselected: {
		$: "defaultSelected",
		OPTION: 1
	},
	disablepictureinpicture: {
		$: "disablePictureInPicture",
		VIDEO: 1
	},
	disableremoteplayback: {
		$: "disableRemotePlayback",
		AUDIO: 1,
		VIDEO: 1
	},
	preservespitch: {
		$: "preservesPitch",
		AUDIO: 1,
		VIDEO: 1
	},
	shadowrootclonable: {
		$: "shadowRootClonable",
		TEMPLATE: 1
	},
	shadowrootdelegatesfocus: {
		$: "shadowRootDelegatesFocus",
		TEMPLATE: 1
	},
	shadowrootserializable: {
		$: "shadowRootSerializable",
		TEMPLATE: 1
	},
	sharedstoragewritable: {
		$: "sharedStorageWritable",
		IFRAME: 1,
		IMG: 1
	}
});
function u(e, t) {
	let n = l[e];
	return typeof n == "object" ? n[t] ? n.$ : void 0 : n;
}
var d = /*#__PURE__*/ new Set([
	"beforeinput",
	"click",
	"dblclick",
	"contextmenu",
	"focusin",
	"focusout",
	"input",
	"keydown",
	"keyup",
	"mousedown",
	"mousemove",
	"mouseout",
	"mouseover",
	"mouseup",
	"pointerdown",
	"pointermove",
	"pointerout",
	"pointerover",
	"pointerup",
	"touchend",
	"touchmove",
	"touchstart"
]), ee = {
	xlink: "http://www.w3.org/1999/xlink",
	xml: "http://www.w3.org/XML/1998/namespace"
};
function f(e, t, n) {
	let r = n.length, i = t.length, a = r, o = 0, s = 0, c = t[i - 1].nextSibling, l = null;
	for (; o < i || s < a;) {
		if (t[o] === n[s]) {
			o++, s++;
			continue;
		}
		for (; t[i - 1] === n[a - 1];) i--, a--;
		if (i === o) {
			let t = a < r ? s ? n[s - 1].nextSibling : n[a - s] : c;
			for (; s < a;) e.insertBefore(n[s++], t);
		} else if (a === s) for (; o < i;) (!l || !l.has(t[o])) && t[o].remove(), o++;
		else if (t[o] === n[a - 1] && n[s] === t[i - 1]) {
			let r = t[--i].nextSibling;
			e.insertBefore(n[s++], t[o++].nextSibling), e.insertBefore(n[--a], r), t[i] = n[a];
		} else {
			if (!l) {
				l = /* @__PURE__ */ new Map();
				let e = s;
				for (; e < a;) l.set(n[e], e++);
			}
			let r = l.get(t[o]);
			if (r != null) if (s < r && r < a) {
				let c = o, u = 1, d;
				for (; ++c < i && c < a && !((d = l.get(t[c])) == null || d !== r + u);) u++;
				if (u > r - s) {
					let i = t[o];
					for (; s < r;) e.insertBefore(n[s++], i);
				} else e.replaceChild(n[s++], t[o++]);
			} else o++;
			else t[o++].remove();
		}
	}
}
var p = "_$DX_DELEGATE";
function m(e, t, n, r) {
	let i, o = () => {
		let t = r ? document.createElementNS("http://www.w3.org/1998/Math/MathML", "template") : document.createElement("template");
		return t.innerHTML = e, n ? t.content.firstChild.firstChild : r ? t.firstChild : t.content.firstChild;
	}, s = t ? () => a(() => document.importNode(i ||= o(), !0)) : () => (i ||= o()).cloneNode(!0);
	return s.cloneNode = s, s;
}
function te(e, t = window.document) {
	let n = t[p] || (t[p] = /* @__PURE__ */ new Set());
	for (let r = 0, i = e.length; r < i; r++) {
		let i = e[r];
		n.has(i) || (n.add(i), t.addEventListener(i, de));
	}
}
function h(e, t, n) {
	v(e) || (n == null ? e.removeAttribute(t) : e.setAttribute(t, n));
}
function ne(e, t, n, r) {
	v(e) || (r == null ? e.removeAttributeNS(t, n) : e.setAttributeNS(t, n, r));
}
function re(e, t, n) {
	v(e) || (n ? e.setAttribute(t, "") : e.removeAttribute(t));
}
function ie(e, t) {
	v(e) || (t == null ? e.removeAttribute("class") : e.className = t);
}
function ae(e, t, n, r) {
	if (r) Array.isArray(n) ? (e[`$$${t}`] = n[0], e[`$$${t}Data`] = n[1]) : e[`$$${t}`] = n;
	else if (Array.isArray(n)) {
		let r = n[0];
		e.addEventListener(t, n[0] = (t) => r.call(e, n[1], t));
	} else e.addEventListener(t, n, typeof n != "function" && n);
}
function oe(e, t, n = {}) {
	let r = Object.keys(t || {}), i = Object.keys(n), a, o;
	for (a = 0, o = i.length; a < o; a++) {
		let r = i[a];
		!r || r === "undefined" || t[r] || (y(e, r, !1), delete n[r]);
	}
	for (a = 0, o = r.length; a < o; a++) {
		let i = r[a], o = !!t[i];
		!i || i === "undefined" || n[i] === o || !o || (y(e, i, !0), n[i] = o);
	}
	return n;
}
function se(e, t, n) {
	if (!t) return n ? h(e, "style") : t;
	let r = e.style;
	if (typeof t == "string") return r.cssText = t;
	typeof n == "string" && (r.cssText = n = void 0), n ||= {}, t ||= {};
	let i, a;
	for (a in n) t[a] ?? r.removeProperty(a), delete n[a];
	for (a in t) i = t[a], i !== n[a] && (r.setProperty(a, i), n[a] = i);
	return n;
}
function g(e, n = {}, r, i) {
	let a = {};
	return i || t(() => a.children = x(e, n.children, a.children)), t(() => typeof n.ref == "function" && _(n.ref, e)), t(() => le(e, n, r, !0, a, !0)), a;
}
function _(e, t, n) {
	return a(() => e(t, n));
}
function ce(e, n, r, i) {
	if (r !== void 0 && !i && (i = []), typeof n != "function") return x(e, n, i, r);
	t((t) => x(e, n(), t, r), i);
}
function le(e, t, n, r, i = {}, a = !1) {
	t ||= {};
	for (let r in i) if (!(r in t)) {
		if (r === "children") continue;
		i[r] = b(e, r, null, i[r], n, a, t);
	}
	for (let o in t) {
		if (o === "children") {
			r || x(e, t.children);
			continue;
		}
		let s = t[o];
		i[o] = b(e, o, s, i[o], n, a, t);
	}
}
function v(e) {
	return !!r.context && !r.done && (!e || e.isConnected);
}
function ue(e) {
	return e.toLowerCase().replace(/-([a-z])/g, (e, t) => t.toUpperCase());
}
function y(e, t, n) {
	let r = t.trim().split(/\s+/);
	for (let t = 0, i = r.length; t < i; t++) e.classList.toggle(r[t], n);
}
function b(e, t, n, r, i, a, l) {
	let f, p, m, g, _;
	if (t === "style") return se(e, n, r);
	if (t === "classList") return oe(e, n, r);
	if (n === r) return r;
	if (t === "ref") a || n(e);
	else if (t.slice(0, 3) === "on:") {
		let i = t.slice(3);
		r && e.removeEventListener(i, r, typeof r != "function" && r), n && e.addEventListener(i, n, typeof n != "function" && n);
	} else if (t.slice(0, 10) === "oncapture:") {
		let i = t.slice(10);
		r && e.removeEventListener(i, r, !0), n && e.addEventListener(i, n, !0);
	} else if (t.slice(0, 2) === "on") {
		let i = t.slice(2).toLowerCase(), a = d.has(i);
		if (!a && r) {
			let t = Array.isArray(r) ? r[0] : r;
			e.removeEventListener(i, t);
		}
		(a || n) && (ae(e, i, n, a), a && te([i]));
	} else if (t.slice(0, 5) === "attr:") h(e, t.slice(5), n);
	else if (t.slice(0, 5) === "bool:") re(e, t.slice(5), n);
	else if ((_ = t.slice(0, 5) === "prop:") || (m = s.has(t)) || !i && ((g = u(t, e.tagName)) || (p = o.has(t))) || (f = e.nodeName.includes("-") || "is" in l)) {
		if (_) t = t.slice(5), p = !0;
		else if (v(e)) return n;
		t === "class" || t === "className" ? ie(e, n) : f && !p && !m ? e[ue(t)] = n : e[g || t] = n;
	} else {
		let r = i && t.indexOf(":") > -1 && ee[t.split(":")[0]];
		r ? ne(e, r, t, n) : h(e, c[t] || t, n);
	}
	return n;
}
function de(e) {
	if (r.registry && r.events && r.events.find(([t, n]) => n === e)) return;
	let t = e.target, n = `$$${e.type}`, i = e.target, a = e.currentTarget, o = (t) => Object.defineProperty(e, "target", {
		configurable: !0,
		value: t
	}), s = () => {
		let r = t[n];
		if (r && !t.disabled) {
			let i = t[`${n}Data`];
			if (i === void 0 ? r.call(t, e) : r.call(t, i, e), e.cancelBubble) return;
		}
		return t.host && typeof t.host != "string" && !t.host._$host && t.contains(e.target) && o(t.host), !0;
	}, c = () => {
		for (; s() && (t = t._$host || t.parentNode || t.host););
	};
	if (Object.defineProperty(e, "currentTarget", {
		configurable: !0,
		get() {
			return t || document;
		}
	}), r.registry && !r.done && (r.done = _$HY.done = !0), e.composedPath) {
		let n = e.composedPath();
		o(n[0]);
		for (let e = 0; e < n.length - 2 && (t = n[e], s()); e++) {
			if (t._$host) {
				t = t._$host, c();
				break;
			}
			if (t.parentNode === a) break;
		}
	} else c();
	o(i);
}
function x(e, n, r, i, a) {
	let o = v(e);
	if (o) {
		!r && (r = [...e.childNodes]);
		let t = [];
		for (let e = 0; e < r.length; e++) {
			let n = r[e];
			n.nodeType === 8 && n.data.slice(0, 2) === "!$" ? n.remove() : t.push(n);
		}
		r = t;
	}
	for (; typeof r == "function";) r = r();
	if (n === r) return r;
	let s = typeof n, c = i !== void 0;
	if (e = c && r[0] && r[0].parentNode || e, s === "string" || s === "number") {
		if (o || s === "number" && (n = n.toString(), n === r)) return r;
		if (c) {
			let t = r[0];
			t && t.nodeType === 3 ? t.data !== n && (t.data = n) : t = document.createTextNode(n), r = w(e, r, i, t);
		} else r = r !== "" && typeof r == "string" ? e.firstChild.data = n : e.textContent = n;
	} else if (n == null || s === "boolean") {
		if (o) return r;
		r = w(e, r, i);
	} else if (s === "function") return t(() => {
		let t = n();
		for (; typeof t == "function";) t = t();
		r = x(e, t, r, i);
	}), () => r;
	else if (Array.isArray(n)) {
		let s = [], l = r && Array.isArray(r);
		if (S(s, n, r, a)) return t(() => r = x(e, s, r, i, !0)), () => r;
		if (o) {
			if (!s.length) return r;
			if (i === void 0) return r = [...e.childNodes];
			let t = s[0];
			if (t.parentNode !== e) return r;
			let n = [t];
			for (; (t = t.nextSibling) !== i;) n.push(t);
			return r = n;
		}
		if (s.length === 0) {
			if (r = w(e, r, i), c) return r;
		} else l ? r.length === 0 ? C(e, s, i) : f(e, r, s) : (r && w(e), C(e, s));
		r = s;
	} else if (n.nodeType) {
		if (o && n.parentNode) return r = c ? [n] : n;
		if (Array.isArray(r)) {
			if (c) return r = w(e, r, i, n);
			w(e, r, null, n);
		} else r == null || r === "" || !e.firstChild ? e.appendChild(n) : e.replaceChild(n, e.firstChild);
		r = n;
	}
	return r;
}
function S(e, t, n, r) {
	let i = !1;
	for (let a = 0, o = t.length; a < o; a++) {
		let o = t[a], s = n && n[e.length], c;
		if (!(o == null || o === !0 || o === !1)) if ((c = typeof o) == "object" && o.nodeType) e.push(o);
		else if (Array.isArray(o)) i = S(e, o, s) || i;
		else if (c === "function") if (r) {
			for (; typeof o == "function";) o = o();
			i = S(e, Array.isArray(o) ? o : [o], Array.isArray(s) ? s : [s]) || i;
		} else e.push(o), i = !0;
		else {
			let t = String(o);
			s && s.nodeType === 3 && s.data === t ? e.push(s) : e.push(document.createTextNode(t));
		}
	}
	return i;
}
function C(e, t, n = null) {
	for (let r = 0, i = t.length; r < i; r++) e.insertBefore(t[r], n);
}
function w(e, t, n, r) {
	if (n === void 0) return e.textContent = "";
	let i = r || document.createTextNode("");
	if (t.length) {
		let r = !1;
		for (let a = t.length - 1; a >= 0; a--) {
			let o = t[a];
			if (i !== o) {
				let t = o.parentNode === e;
				!r && !a ? t ? e.replaceChild(i, o) : e.insertBefore(i, n) : t && o.remove();
			} else r = !0;
		}
	} else e.insertBefore(i, n);
	return [i];
}
//#endregion
//#region src/components/IconBase.tsx
var fe = /*#__PURE__*/ m("<svg xmlns=http://www.w3.org/2000/svg viewBox=\"0 0 24 24\"fill=none stroke-linecap=round stroke-linejoin=round>");
function T(e) {
	let [t, r] = i(e, [
		"size",
		"color",
		"strokeWidth",
		"children",
		"ref"
	]);
	return (() => {
		var e = fe(), i = t.ref;
		return typeof i == "function" ? _(i, e) : t.ref = e, g(e, n({
			get width() {
				return t.size ?? 24;
			},
			get height() {
				return t.size ?? 24;
			},
			get stroke() {
				return t.color ?? "currentColor";
			},
			get "stroke-width"() {
				return t.strokeWidth ?? 2;
			}
		}, r), !0, !0), ce(e, () => t.children), e;
	})();
}
T.displayName = "IconBase";
//#endregion
//#region src/icons/activity.tsx
var pe = /*#__PURE__*/ m("<svg><path d=\"M3 12h2.42a.1.1 0 0 0 .1-.08l2.4-9.57c.02-.1.16-.1.18 0l5.81 19.37c.03.09.16.1.2 0l3.62-9.66a.1.1 0 0 1 .09-.06H21\"></svg>", !1, !0, !1);
function E(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return pe();
	} }));
}
E.displayName = "Activity";
//#endregion
//#region src/icons/alert.tsx
var me = /*#__PURE__*/ m("<svg><circle cx=12 cy=12 r=10></svg>", !1, !0, !1), he = /*#__PURE__*/ m("<svg><path d=\"M12 8v4\"></svg>", !1, !0, !1), ge = /*#__PURE__*/ m("<svg><circle cx=12 cy=16 r=0.5></svg>", !1, !0, !1);
function D(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			me(),
			he(),
			ge()
		];
	} }));
}
D.displayName = "Alert";
//#endregion
//#region src/icons/anchor.tsx
var _e = /*#__PURE__*/ m("<svg><circle cx=12 cy=4 r=2></svg>", !1, !0, !1), ve = /*#__PURE__*/ m("<svg><path d=\"M12 6v16\"></svg>", !1, !0, !1), ye = /*#__PURE__*/ m("<svg><path d=\"m5 13-1.93-.96a.05.05 0 0 0-.07.04 9 9 0 0 0 18 0 .05.05 0 0 0-.07-.04L19 13\"></svg>", !1, !0, !1), be = /*#__PURE__*/ m("<svg><path d=\"M9 11h5.5\"></svg>", !1, !0, !1);
function O(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			_e(),
			ve(),
			ye(),
			be()
		];
	} }));
}
O.displayName = "Anchor";
//#endregion
//#region src/icons/angry.tsx
var xe = /*#__PURE__*/ m("<svg><path d=\"M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20\"></svg>", !1, !0, !1), Se = /*#__PURE__*/ m("<svg><path d=\"M8 16c1.77-2.67 6.23-2.67 8 0\"></svg>", !1, !0, !1), Ce = /*#__PURE__*/ m("<svg><path d=\"m7 7 2 1\"></svg>", !1, !0, !1), we = /*#__PURE__*/ m("<svg><path d=\"m15 8 2-1\"></svg>", !1, !0, !1), Te = /*#__PURE__*/ m("<svg><circle cx=8 cy=11 r=0.5></svg>", !1, !0, !1), Ee = /*#__PURE__*/ m("<svg><circle cx=16 cy=11 r=0.5></svg>", !1, !0, !1);
function k(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			xe(),
			Se(),
			Ce(),
			we(),
			Te(),
			Ee()
		];
	} }));
}
k.displayName = "Angry";
//#endregion
//#region src/icons/annoyed.tsx
var De = /*#__PURE__*/ m("<svg><path d=\"M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20\"></svg>", !1, !0, !1), Oe = /*#__PURE__*/ m("<svg><path d=\"M8 15h8\"></svg>", !1, !0, !1), ke = /*#__PURE__*/ m("<svg><path d=\"M8 9h2\"></svg>", !1, !0, !1), Ae = /*#__PURE__*/ m("<svg><path d=\"M14 9h2\"></svg>", !1, !0, !1);
function A(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			De(),
			Oe(),
			ke(),
			Ae()
		];
	} }));
}
A.displayName = "Annoyed";
//#endregion
//#region src/icons/anvil.tsx
var je = /*#__PURE__*/ m("<svg><path d=\"M5.36 21h13.28c.2 0 .36-.16.36-.36 0-2.01-1.63-3.64-3.64-3.64H8.64C6.63 17 5 18.63 5 20.64c0 .2.16.36.36.36Z\"></svg>", !1, !0, !1), Me = /*#__PURE__*/ m("<svg><path d=\"M7.71 12h6.67C18.58 12 22 8.59 22 4.38a.4.4 0 0 0-.38-.38H8a1 1 0 0 0-1 1v6.29c0 .39.32.71.71.71Z\"></svg>", !1, !0, !1), Ne = /*#__PURE__*/ m("<svg><path d=\"M6.17 10A4.17 4.17 0 0 1 2 5.83c0-.46.37-.83.83-.83H6a1 1 0 0 1 1 1v3.17c0 .46-.37.83-.83.83Z\"></svg>", !1, !0, !1), Pe = /*#__PURE__*/ m("<svg><path d=\"M9 12v5\"></svg>", !1, !0, !1), Fe = /*#__PURE__*/ m("<svg><path d=\"M15 12v5\"></svg>", !1, !0, !1);
function j(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			je(),
			Me(),
			Ne(),
			Pe(),
			Fe()
		];
	} }));
}
j.displayName = "Anvil";
//#endregion
//#region src/icons/area-chart.tsx
var Ie = /*#__PURE__*/ m("<svg><path d=\"M3 3v16c0 1.1.9 2 2 2h16\"></svg>", !1, !0, !1), Le = /*#__PURE__*/ m("<svg><path d=\"m7.3 11.7 2.56-2.56a.2.2 0 0 1 .28 0l3.23 3.23a.2.2 0 0 0 .27.02l5.03-4.12a.2.2 0 0 1 .33.15V16a1 1 0 0 1-1 1H8a1 1 0 0 1-1-1v-3.59a1 1 0 0 1 .3-.7Z\"></svg>", !1, !0, !1);
function M(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [Ie(), Le()];
	} }));
}
M.displayName = "AreaChart";
//#endregion
//#region src/icons/arrow-down-from-line.tsx
var Re = /*#__PURE__*/ m("<svg><path d=\"m6 15 5.8 5.87c.1.17.29.17.4 0L18 15\"></svg>", !1, !0, !1), ze = /*#__PURE__*/ m("<svg><path d=\"M12 19V7\"></svg>", !1, !0, !1), Be = /*#__PURE__*/ m("<svg><path d=\"M5 3h14\"></svg>", !1, !0, !1);
function N(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			Re(),
			ze(),
			Be()
		];
	} }));
}
N.displayName = "ArrowDownFromLine";
//#endregion
//#region src/icons/arrow-down-left.tsx
var Ve = /*#__PURE__*/ m("<svg><path d=\"M17 17H7.5a.5.5 0 0 1-.5-.5V7\"></svg>", !1, !0, !1), He = /*#__PURE__*/ m("<svg><path d=\"m16 8-9 9\"></svg>", !1, !0, !1);
function P(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [Ve(), He()];
	} }));
}
P.displayName = "ArrowDownLeft";
//#endregion
//#region src/icons/arrow-down-right.tsx
var Ue = /*#__PURE__*/ m("<svg><path d=\"M7 17h9.5a.5.5 0 0 0 .5-.5V7\"></svg>", !1, !0, !1), We = /*#__PURE__*/ m("<svg><path d=\"m8 8 9 9\"></svg>", !1, !0, !1);
function F(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [Ue(), We()];
	} }));
}
F.displayName = "ArrowDownRight";
//#endregion
//#region src/icons/arrow-down-to-line.tsx
var Ge = /*#__PURE__*/ m("<svg><path d=\"m6 11 5.8 5.87c.1.17.29.17.4 0L18 11\"></svg>", !1, !0, !1), Ke = /*#__PURE__*/ m("<svg><path d=\"M12 15V3\"></svg>", !1, !0, !1), qe = /*#__PURE__*/ m("<svg><path d=\"M5 21h14\"></svg>", !1, !0, !1);
function I(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			Ge(),
			Ke(),
			qe()
		];
	} }));
}
I.displayName = "ArrowDownToLine";
//#endregion
//#region src/icons/arrow-down.tsx
var Je = /*#__PURE__*/ m("<svg><path d=\"m6 13 5.8 5.87c.1.17.29.17.4 0L18 13\"></svg>", !1, !0, !1), Ye = /*#__PURE__*/ m("<svg><path d=\"M12 17V5\"></svg>", !1, !0, !1);
function L(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [Je(), Ye()];
	} }));
}
L.displayName = "ArrowDown";
//#endregion
//#region src/icons/arrow-left-from-line.tsx
var Xe = /*#__PURE__*/ m("<svg><path d=\"m9 7-5.87 5.8c-.17.1-.17.29 0 .4L9 19\"></svg>", !1, !0, !1), Ze = /*#__PURE__*/ m("<svg><path d=\"M5 13h12\"></svg>", !1, !0, !1), Qe = /*#__PURE__*/ m("<svg><path d=\"M21 6v14\"></svg>", !1, !0, !1);
function R(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			Xe(),
			Ze(),
			Qe()
		];
	} }));
}
R.displayName = "ArrowLeftFromLine";
//#endregion
//#region src/icons/arrow-left-to-line.tsx
var $e = /*#__PURE__*/ m("<svg><path d=\"m13 6-5.87 5.8c-.17.1-.17.29 0 .4L13 18\"></svg>", !1, !0, !1), et = /*#__PURE__*/ m("<svg><path d=\"M9 12h12\"></svg>", !1, !0, !1), tt = /*#__PURE__*/ m("<svg><path d=\"M3 5v14\"></svg>", !1, !0, !1);
function z(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			$e(),
			et(),
			tt()
		];
	} }));
}
z.displayName = "ArrowLeftToLine";
//#endregion
//#region src/icons/arrow-left.tsx
var nt = /*#__PURE__*/ m("<svg><path d=\"m12 5-6.65 6.65a.5.5 0 0 0 0 .7L12 19\"></svg>", !1, !0, !1), rt = /*#__PURE__*/ m("<svg><path d=\"M6 12h13\"></svg>", !1, !0, !1);
function B(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [nt(), rt()];
	} }));
}
B.displayName = "ArrowLeft";
//#endregion
//#region src/icons/arrow-right-from-line.tsx
var it = /*#__PURE__*/ m("<svg><path d=\"M7 12h12\"></svg>", !1, !0, !1), at = /*#__PURE__*/ m("<svg><path d=\"M3 5v14\"></svg>", !1, !0, !1), ot = /*#__PURE__*/ m("<svg><path d=\"m15 6 5.85 5.65c.2.2.2.5 0 .7L15 18\"></svg>", !1, !0, !1);
function V(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			it(),
			at(),
			ot()
		];
	} }));
}
V.displayName = "ArrowRightFromLine";
//#endregion
//#region src/icons/arrow-right-to-line.tsx
var st = /*#__PURE__*/ m("<svg><path d=\"M3 12.05h12\"></svg>", !1, !0, !1), ct = /*#__PURE__*/ m("<svg><path d=\"M21 5v14\"></svg>", !1, !0, !1), lt = /*#__PURE__*/ m("<svg><path d=\"m11 6 5.65 5.65c.2.2.2.5 0 .7L11 18\"></svg>", !1, !0, !1);
function H(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			st(),
			ct(),
			lt()
		];
	} }));
}
H.displayName = "ArrowRightToLine";
//#endregion
//#region src/icons/arrow-right.tsx
var ut = /*#__PURE__*/ m("<svg><path d=\"m12 5 6.85 6.65c.2.2.2.5 0 .7L12 19\"></svg>", !1, !0, !1), dt = /*#__PURE__*/ m("<svg><path d=\"M18 12H5\"></svg>", !1, !0, !1);
function U(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [ut(), dt()];
	} }));
}
U.displayName = "ArrowRight";
//#endregion
//#region src/icons/arrow-up-from-line.tsx
var ft = /*#__PURE__*/ m("<svg><path d=\"m6 9 5.65-5.85c.2-.2.5-.2.7 0L18 9\"></svg>", !1, !0, !1), pt = /*#__PURE__*/ m("<svg><path d=\"M12 3.8V17\"></svg>", !1, !0, !1), mt = /*#__PURE__*/ m("<svg><path d=\"M5 21h14\"></svg>", !1, !0, !1);
function W(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			ft(),
			pt(),
			mt()
		];
	} }));
}
W.displayName = "ArrowUpFromLine";
//#endregion
//#region src/icons/arrow-up-left.tsx
var ht = /*#__PURE__*/ m("<svg><path d=\"m8 8 9 9\"></svg>", !1, !0, !1), gt = /*#__PURE__*/ m("<svg><path d=\"M7 17V7.5c0-.28.22-.5.5-.5H17\"></svg>", !1, !0, !1);
function G(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [ht(), gt()];
	} }));
}
G.displayName = "ArrowUpLeft";
//#endregion
//#region src/icons/arrow-up-right.tsx
var _t = /*#__PURE__*/ m("<svg><path d=\"M7 7h9.5c.28 0 .5.22.5.5V17\"></svg>", !1, !0, !1), vt = /*#__PURE__*/ m("<svg><path d=\"m7 17 9-9\"></svg>", !1, !0, !1);
function K(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [_t(), vt()];
	} }));
}
K.displayName = "ArrowUpRight";
//#endregion
//#region src/icons/arrow-up-to-line.tsx
var yt = /*#__PURE__*/ m("<svg><path d=\"m5 13 5.65-5.85c.2-.2.5-.2.7 0L17 13\"></svg>", !1, !0, !1), bt = /*#__PURE__*/ m("<svg><path d=\"M11 8v13.2\"></svg>", !1, !0, !1), xt = /*#__PURE__*/ m("<svg><path d=\"M5 3h14\"></svg>", !1, !0, !1);
function q(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			yt(),
			bt(),
			xt()
		];
	} }));
}
q.displayName = "ArrowUpToLine";
//#endregion
//#region src/icons/atom.tsx
var St = /*#__PURE__*/ m("<svg><g clip-path=url(#a)><ellipse cx=12.18 cy=12.18 rx=5.98 ry=11.25 transform=\"rotate(-45 12.18 12.18)\"></ellipse><ellipse cx=5.98 cy=11.25 rx=5.98 ry=11.25 transform=\"rotate(45 1.98 33.64)scale(-1 1)\"></ellipse><circle cx=12 cy=12 r=1></svg>", !1, !0, !1), Ct = /*#__PURE__*/ m("<svg><defs><clipPath id=a><rect width=24 height=24></svg>", !1, !0, !1);
function J(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [St(), Ct()];
	} }));
}
J.displayName = "Atom";
//#endregion
//#region src/icons/axe.tsx
var wt = /*#__PURE__*/ m("<svg><path d=\"M21.96 6.7a15 15 0 0 1-5.34 7.24l-.77-2a4 4 0 0 0-1.38-1.8L9.27 6.3c-.38-.28-.45-.83-.15-1.23l2.13-2.9c.3-.4.84-.5 1.22-.23l5.2 3.82q.95.7 2.14.78l2.14.14q.02 0 .01.02Z\"></svg>", !1, !0, !1), Tt = /*#__PURE__*/ m("<svg><path d=\"M14.55 10.37 7.61 19.8c-.77 1.05-2.1 1.36-3 .7-.89-.65-.99-2.02-.22-3.07L11.33 8\"></svg>", !1, !0, !1);
function Y(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [wt(), Tt()];
	} }));
}
Y.displayName = "Axe";
//#endregion
//#region src/icons/backpack.tsx
var Et = /*#__PURE__*/ m("<svg><path d=\"M6 22h12a2 2 0 0 0 2-2v-9a5 5 0 0 0-5-5H9a5 5 0 0 0-5 5v9c0 1.1.9 2 2 2Z\"></svg>", !1, !0, !1), Dt = /*#__PURE__*/ m("<svg><path d=\"M16 22v-6a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v6\"></svg>", !1, !0, !1), Ot = /*#__PURE__*/ m("<svg><path d=\"M9 10h6\"></svg>", !1, !0, !1), kt = /*#__PURE__*/ m("<svg><path d=\"M8 18h8\"></svg>", !1, !0, !1), At = /*#__PURE__*/ m("<svg><path d=\"M15 6V4a2 2 0 0 0-2-2h-2a2 2 0 0 0-2 2v2\"></svg>", !1, !0, !1);
function X(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			Et(),
			Dt(),
			Ot(),
			kt(),
			At()
		];
	} }));
}
X.displayName = "Backpack";
//#endregion
//#region src/icons/badge.tsx
var jt = /*#__PURE__*/ m("<svg><path d=\"m8.54 4.13-.97.02a3.5 3.5 0 0 0-3.42 3.42l-.02.97a.5.5 0 0 1-.14.34l-.67.7a3.5 3.5 0 0 0 0 4.84l.67.7a.5.5 0 0 1 .14.34l.02.97a3.5 3.5 0 0 0 3.42 3.42l.97.02a.5.5 0 0 1 .34.14l.7.67a3.5 3.5 0 0 0 4.84 0l.7-.67a.5.5 0 0 1 .34-.14l.97-.02a3.5 3.5 0 0 0 3.42-3.42l.02-.97a.5.5 0 0 1 .14-.34l.67-.7a3.5 3.5 0 0 0 0-4.84l-.67-.7a.5.5 0 0 1-.14-.34l-.02-.97a3.5 3.5 0 0 0-3.42-3.42l-.97-.02a.5.5 0 0 1-.34-.14l-.7-.67a3.5 3.5 0 0 0-4.84 0l-.7.67a.5.5 0 0 1-.34.14Z\"></svg>", !1, !0, !1);
function Z(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return jt();
	} }));
}
Z.displayName = "Badge";
//#endregion
//#region src/icons/banana.tsx
var Mt = /*#__PURE__*/ m("<svg><path d=\"M11.74 21.58c-1.38.26-4.27-.21-6.17-.7-.92-.24-1.4-1.16-1.2-2.08.17-.81.81-1.44 1.62-1.59C13.84 15.76 14.5 14.17 15.5 5V2.5c0-.28.22-.5.5-.5h2.5c.28 0 .5.22.5.5v2.33c.4.76 1.5 1.74 1.7 2.87.66 3.65-.23 7.6-2.58 10.47-1.44 1.75-3.3 2.83-6.38 3.41Z\"></svg>", !1, !0, !1);
function Q(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return Mt();
	} }));
}
Q.displayName = "Banana";
//#endregion
//#region src/icons/bar-chart.tsx
var Nt = /*#__PURE__*/ m("<svg><path d=\"M3 3v17a1 1 0 0 0 1 1h17\"></svg>", !1, !0, !1), Pt = /*#__PURE__*/ m("<svg><path d=\"M7 6h4\"></svg>", !1, !0, !1), Ft = /*#__PURE__*/ m("<svg><path d=\"M7 11h12\"></svg>", !1, !0, !1), It = /*#__PURE__*/ m("<svg><path d=\"M7 16h8\"></svg>", !1, !0, !1);
function $(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			Nt(),
			Pt(),
			Ft(),
			It()
		];
	} }));
}
$.displayName = "BarChart";
//#endregion
//#region src/icons/barcode-read.tsx
var Lt = /*#__PURE__*/ m("<svg><path d=\"M8.4 4H5a2 2 0 0 0-2 2v3.33M15.6 4H19a2 2 0 0 1 2 2v3.33M8.4 20H5a2 2 0 0 1-2-2v-3.33M15.6 20H19a2 2 0 0 0 2-2v-3.33\"></svg>", !1, !0, !1), Rt = /*#__PURE__*/ m("<svg><path d=\"M7 7v2m0 8v-5\"></svg>", !1, !0, !1), zt = /*#__PURE__*/ m("<svg><path d=\"M8 7v2m0 8v-5\"></svg>", !1, !0, !1), Bt = /*#__PURE__*/ m("<svg><path d=\"M12 7v2m0 8v-5\"></svg>", !1, !0, !1), Vt = /*#__PURE__*/ m("<svg><path d=\"M16 7v2m0 8v-5\"></svg>", !1, !0, !1), Ht = /*#__PURE__*/ m("<svg><path d=\"M17 7v2m0 8v-5\"></svg>", !1, !0, !1), Ut = /*#__PURE__*/ m("<svg><path d=\"M5 12h14\"></svg>", !1, !0, !1);
function Wt(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			Lt(),
			Rt(),
			zt(),
			Bt(),
			Vt(),
			Ht(),
			Ut()
		];
	} }));
}
Wt.displayName = "BarcodeRead";
//#endregion
//#region src/icons/barcode.tsx
var Gt = /*#__PURE__*/ m("<svg><path d=\"M3 5v14\"></svg>", !1, !0, !1), Kt = /*#__PURE__*/ m("<svg><path d=\"M8 5v14\"></svg>", !1, !0, !1), qt = /*#__PURE__*/ m("<svg><path d=\"M12 5v14\"></svg>", !1, !0, !1), Jt = /*#__PURE__*/ m("<svg><path d=\"M17 5v14\"></svg>", !1, !0, !1), Yt = /*#__PURE__*/ m("<svg><path d=\"M21 5v14\"></svg>", !1, !0, !1);
function Xt(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			Gt(),
			Kt(),
			qt(),
			Jt(),
			Yt()
		];
	} }));
}
Xt.displayName = "Barcode";
//#endregion
//#region src/icons/baseline.tsx
var Zt = /*#__PURE__*/ m("<svg><path d=\"M4 20h16\"></svg>", !1, !0, !1), Qt = /*#__PURE__*/ m("<svg><path d=\"M18 16 12.02 4.04a.02.02 0 0 0-.04 0L6 16\"></svg>", !1, !0, !1), $t = /*#__PURE__*/ m("<svg><path d=\"M8 12h8\"></svg>", !1, !0, !1);
function en(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			Zt(),
			Qt(),
			$t()
		];
	} }));
}
en.displayName = "Baseline";
//#endregion
//#region src/icons/battery-charging.tsx
var tn = /*#__PURE__*/ m("<svg><path d=\"M6 6H4a2 2 0 0 0-2 2v8c0 1.1.9 2 2 2h2m8-12h2a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-2\"></svg>", !1, !0, !1), nn = /*#__PURE__*/ m("<svg><path d=\"M22 10v4\"></svg>", !1, !0, !1), rn = /*#__PURE__*/ m("<svg><path d=\"m11 8-2.94 3.92q-.03.06.04.08h3.8q.07.02.04.08L9 16\"></svg>", !1, !0, !1);
function an(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			tn(),
			nn(),
			rn()
		];
	} }));
}
an.displayName = "BatteryCharging";
//#endregion
//#region src/icons/battery-low.tsx
var on = /*#__PURE__*/ m("<svg><rect width=16 height=12 x=2 y=6 rx=2></svg>", !1, !0, !1), sn = /*#__PURE__*/ m("<svg><path d=\"M22 10v4\"></svg>", !1, !0, !1), cn = /*#__PURE__*/ m("<svg><path d=\"M6 10v4\"></svg>", !1, !0, !1);
function ln(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			on(),
			sn(),
			cn()
		];
	} }));
}
ln.displayName = "BatteryLow";
//#endregion
//#region src/icons/battery-medium.tsx
var un = /*#__PURE__*/ m("<svg><rect width=16 height=12 x=2 y=6 rx=2></svg>", !1, !0, !1), dn = /*#__PURE__*/ m("<svg><path d=\"M22 10v4\"></svg>", !1, !0, !1), fn = /*#__PURE__*/ m("<svg><path d=\"M6 10v4\"></svg>", !1, !0, !1), pn = /*#__PURE__*/ m("<svg><path d=\"M10 10v4\"></svg>", !1, !0, !1);
function mn(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			un(),
			dn(),
			fn(),
			pn()
		];
	} }));
}
mn.displayName = "BatteryMedium";
//#endregion
//#region src/icons/battery-warning.tsx
var hn = /*#__PURE__*/ m("<svg><path d=\"M6 6H4a2 2 0 0 0-2 2v8c0 1.1.9 2 2 2h2m8-12h2a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-2\"></svg>", !1, !0, !1), gn = /*#__PURE__*/ m("<svg><path d=\"M22 10v4\"></svg>", !1, !0, !1), _n = /*#__PURE__*/ m("<svg><path d=\"M10 7v6\"></svg>", !1, !0, !1), vn = /*#__PURE__*/ m("<svg><path d=\"M10.01 17z\"></svg>", !1, !0, !1);
function yn(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			hn(),
			gn(),
			_n(),
			vn()
		];
	} }));
}
yn.displayName = "BatteryWarning";
//#endregion
//#region src/icons/battery.tsx
var bn = /*#__PURE__*/ m("<svg><rect width=16 height=12 x=2 y=6 rx=2></svg>", !1, !0, !1), xn = /*#__PURE__*/ m("<svg><path d=\"M22 10v4\"></svg>", !1, !0, !1);
function Sn(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [bn(), xn()];
	} }));
}
Sn.displayName = "Battery";
//#endregion
//#region src/icons/beaker.tsx
var Cn = /*#__PURE__*/ m("<svg><path d=\"M6 4v15c0 1.1.9 2 2 2h8a2 2 0 0 0 2-2V4\"></svg>", !1, !0, !1), wn = /*#__PURE__*/ m("<svg><path d=\"M6 14h12\"></svg>", !1, !0, !1), Tn = /*#__PURE__*/ m("<svg><path d=\"M4.5 3h15\"></svg>", !1, !0, !1);
function En(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			Cn(),
			wn(),
			Tn()
		];
	} }));
}
En.displayName = "Beaker";
//#endregion
//#region src/icons/bean-off.tsx
var Dn = /*#__PURE__*/ m("<svg><path d=\"M7.07 16.97 9.2 19.1a7 7 0 0 0 9.9 0l.53-.53a6.25 6.25 0 0 0 0-8.84 1 1 0 0 0-.42-.24l-2.57-.68a2 2 0 0 1-.81-.44\"></svg>", !1, !0, !1), On = /*#__PURE__*/ m("<svg><path d=\"M14.31 4.42a6.24 6.24 0 0 0-8.83 0l-.53.53A7 7 0 0 0 4.22 14\"></svg>", !1, !0, !1), kn = /*#__PURE__*/ m("<svg><path d=\"M13 11.46A4 4 0 0 0 18.46 10\"></svg>", !1, !0, !1), An = /*#__PURE__*/ m("<svg><path d=\"M11 8a4 4 0 0 1 3-3.87\"></svg>", !1, !0, !1), jn = /*#__PURE__*/ m("<svg><path d=\"M22 2 2 22\"></svg>", !1, !0, !1);
function Mn(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			Dn(),
			On(),
			kn(),
			An(),
			jn()
		];
	} }));
}
Mn.displayName = "BeanOff";
//#endregion
//#region src/icons/bean.tsx
var Nn = /*#__PURE__*/ m("<svg><path d=\"m19.2 9.48-2.57-.68a2 2 0 0 1-1.42-1.43l-.65-2.53a1 1 0 0 0-.25-.42 6.24 6.24 0 0 0-8.83 0l-.53.53a7 7 0 0 0 0 9.9l4.24 4.24a7 7 0 0 0 9.9 0l.53-.53a6.25 6.25 0 0 0 0-8.84 1 1 0 0 0-.42-.24Z\"></svg>", !1, !0, !1), Pn = /*#__PURE__*/ m("<svg><path d=\"M18.46 10A4 4 0 1 1 14 4.13\"></svg>", !1, !0, !1);
function Fn(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [Nn(), Pn()];
	} }));
}
Fn.displayName = "Bean";
//#endregion
//#region src/icons/beer.tsx
var In = /*#__PURE__*/ m("<svg><path d=\"M17 8v11a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V8\"></svg>", !1, !0, !1), Ln = /*#__PURE__*/ m("<svg><path d=\"m14.95 7.43.39.14A2 2 0 0 0 18 5.64V5.2c0-1.25-1.1-2.21-2.3-2.02l-1.3.2c-.57.1-1.15-.07-1.6-.45l-.51-.44a2 2 0 0 0-2.58 0l-.51.44c-.45.38-1.03.55-1.6.46l-1.3-.2c-1.2-.2-2.3.76-2.3 2v.46a2 2 0 0 0 2.66 1.93l.4-.14c.6-.22 1.27-.18 1.85.1 1.33.63 2.85.63 4.18 0a2.4 2.4 0 0 1 1.86-.1Z\"></svg>", !1, !0, !1), Rn = /*#__PURE__*/ m("<svg><path d=\"M17 11h1a3 3 0 1 1 0 6h-1z\"></svg>", !1, !0, !1), zn = /*#__PURE__*/ m("<svg><path d=\"M9 12v5\"></svg>", !1, !0, !1), Bn = /*#__PURE__*/ m("<svg><path d=\"M13 12v5\"></svg>", !1, !0, !1);
function Vn(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			In(),
			Ln(),
			Rn(),
			zn(),
			Bn()
		];
	} }));
}
Vn.displayName = "Beer";
//#endregion
//#region src/icons/bell-off.tsx
var Hn = /*#__PURE__*/ m("<svg><path d=\"M9 3.81A6 6 0 0 1 12 3c3.44 0 6.22 2.95 6.22 6.59V13\"></svg>", !1, !0, !1), Un = /*#__PURE__*/ m("<svg><path d=\"M6.5 6.5a7 7 0 0 0-.72 3.09v3.82q0 .88-.38 1.68l-1.02 2.17q-.38.8-.38 1.69V19h15\"></svg>", !1, !0, !1), Wn = /*#__PURE__*/ m("<svg><path d=\"M10 22h4\"></svg>", !1, !0, !1), Gn = /*#__PURE__*/ m("<svg><path d=\"m2 2 20 20\"></svg>", !1, !0, !1);
function Kn(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			Hn(),
			Un(),
			Wn(),
			Gn()
		];
	} }));
}
Kn.displayName = "BellOff";
//#endregion
//#region src/icons/bell-ring.tsx
var qn = /*#__PURE__*/ m("<svg><path d=\"M5.78 9.59C5.78 5.95 8.56 3 12 3s6.22 2.95 6.22 6.59v3.82q0 .89.38 1.68l1.02 2.17q.38.8.38 1.69V19H4v-.05q0-.89.38-1.69L5.4 15.1q.38-.8.38-1.68z\"></svg>", !1, !0, !1), Jn = /*#__PURE__*/ m("<svg><path d=\"M10 22h4\"></svg>", !1, !0, !1), Yn = /*#__PURE__*/ m("<svg><path d=\"M2 8c.17-.83.5-3.5 3-6\"></svg>", !1, !0, !1), Xn = /*#__PURE__*/ m("<svg><path d=\"M19 2c.83.83 2.6 3.2 3 6\"></svg>", !1, !0, !1);
function Zn(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			qn(),
			Jn(),
			Yn(),
			Xn()
		];
	} }));
}
Zn.displayName = "BellRing";
//#endregion
//#region src/icons/bell.tsx
var Qn = /*#__PURE__*/ m("<svg><path d=\"M5.78 9.59C5.78 5.95 8.56 3 12 3s6.22 2.95 6.22 6.59v3.82q0 .89.38 1.68l1.02 2.17q.38.8.38 1.69V19H4v-.05q0-.89.38-1.69L5.4 15.1q.38-.8.38-1.68z\"></svg>", !1, !0, !1), $n = /*#__PURE__*/ m("<svg><path d=\"M10 22h4\"></svg>", !1, !0, !1);
function er(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [Qn(), $n()];
	} }));
}
er.displayName = "Bell";
//#endregion
//#region src/icons/binoculars.tsx
var tr = /*#__PURE__*/ m("<svg><path d=\"m3.6 11.91-1.2 1.55a2 2 0 0 0-.4 1.22V19c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V8a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v2.7a2 2 0 0 1-.4 1.21Z\"></svg>", !1, !0, !1), nr = /*#__PURE__*/ m("<svg><path d=\"M2 16h20\"></svg>", !1, !0, !1), rr = /*#__PURE__*/ m("<svg><path d=\"m20.4 11.91 1.2 1.55a2 2 0 0 1 .4 1.22V19a2 2 0 0 1-2 2h-4a2 2 0 0 1-2-2V8a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2.7a2 2 0 0 0 .4 1.21Z\"></svg>", !1, !0, !1), ir = /*#__PURE__*/ m("<svg><path d=\"M10 10h4\"></svg>", !1, !0, !1), ar = /*#__PURE__*/ m("<svg><path d=\"M9 7V5a2 2 0 1 0-4 0v2\"></svg>", !1, !0, !1), or = /*#__PURE__*/ m("<svg><path d=\"M19 7V5a2 2 0 1 0-4 0v2\"></svg>", !1, !0, !1);
function sr(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			tr(),
			nr(),
			rr(),
			ir(),
			ar(),
			or()
		];
	} }));
}
sr.displayName = "Binoculars";
//#endregion
//#region src/icons/bird.tsx
var cr = /*#__PURE__*/ m("<svg><path d=\"m2 20 1.41-2m0 0 9.4-13.33A3.95 3.95 0 0 1 20 6.95V10a8 8 0 0 1-8 8z\"></svg>", !1, !0, !1), lr = /*#__PURE__*/ m("<svg><path d=\"M7 18a6 6 0 0 0 4-10.47\"></svg>", !1, !0, !1), ur = /*#__PURE__*/ m("<svg><path d=\"m20 7 1.92.48q.03.01 0 .04L20 8\"></svg>", !1, !0, !1), dr = /*#__PURE__*/ m("<svg><path d=\"M10 18v3\"></svg>", !1, !0, !1), fr = /*#__PURE__*/ m("<svg><path d=\"M14 18v3\"></svg>", !1, !0, !1), pr = /*#__PURE__*/ m("<svg><path d=\"M16.01 7H16\"></svg>", !1, !0, !1);
function mr(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			cr(),
			lr(),
			ur(),
			dr(),
			fr(),
			pr()
		];
	} }));
}
mr.displayName = "Bird";
//#endregion
//#region src/icons/bitcoin.tsx
var hr = /*#__PURE__*/ m("<svg><path d=\"m10.11 2.79-2.2 17.86\"></svg>", !1, !0, !1), gr = /*#__PURE__*/ m("<svg><path d=\"m7.85 4.5 5.46.67a3.5 3.5 0 1 1-.85 6.95L7 11.45\"></svg>", !1, !0, !1), _r = /*#__PURE__*/ m("<svg><path d=\"m7.07 11.46 5.46.67a3.5 3.5 0 0 1-.86 6.94l-5.45-.67\"></svg>", !1, !0, !1), vr = /*#__PURE__*/ m("<svg><path d=\"m14.09 3.23-.25 1.99M11.9 21.1l.25-1.98\"></svg>", !1, !0, !1);
function yr(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			hr(),
			gr(),
			_r(),
			vr()
		];
	} }));
}
yr.displayName = "Bitcoin";
//#endregion
//#region src/icons/blend.tsx
var br = /*#__PURE__*/ m("<svg><circle cx=15 cy=9 r=7></svg>", !1, !0, !1), xr = /*#__PURE__*/ m("<svg><circle cx=9 cy=15 r=7></svg>", !1, !0, !1);
function Sr(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [br(), xr()];
	} }));
}
Sr.displayName = "Blend";
//#endregion
//#region src/icons/blocks.tsx
var Cr = /*#__PURE__*/ m("<svg><path d=\"M2 14h8m-8 0v7a1 1 0 0 0 1 1h7m-8-8V7a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v7m0 0h7a1 1 0 0 1 1 1v6a1 1 0 0 1-1 1h-7m0-8v8\"></svg>", !1, !0, !1), wr = /*#__PURE__*/ m("<svg><rect width=8 height=8 x=14 y=2 rx=1></svg>", !1, !0, !1);
function Tr(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [Cr(), wr()];
	} }));
}
Tr.displayName = "Blocks";
//#endregion
//#region src/icons/bluetooth-connected.tsx
var Er = /*#__PURE__*/ m("<svg><path d=\"M12 12V2.12q.02-.08.09-.03l4.87 4.87q.03.04 0 .08zm0 0v9.88q.02.08.09.03l4.87-4.87a.05.05 0 0 0 0-.08zm0 0L7 7m5 5-5 5\"></svg>", !1, !0, !1), Dr = /*#__PURE__*/ m("<svg><path d=\"M18 12h3\"></svg>", !1, !0, !1), Or = /*#__PURE__*/ m("<svg><path d=\"M3 12h3\"></svg>", !1, !0, !1);
function kr(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			Er(),
			Dr(),
			Or()
		];
	} }));
}
kr.displayName = "BluetoothConnected";
//#endregion
//#region src/icons/bluetooth-off.tsx
var Ar = /*#__PURE__*/ m("<svg><path d=\"m12 12-5 5\"></svg>", !1, !0, !1), jr = /*#__PURE__*/ m("<svg><path d=\"m15 9 1.96-1.96a.05.05 0 0 0 0-.08L12.1 2.1a.05.05 0 0 0-.09.03V6\"></svg>", !1, !0, !1), Mr = /*#__PURE__*/ m("<svg><path d=\"M12 12v9.88q.02.08.09.03L17 17\"></svg>", !1, !0, !1), Nr = /*#__PURE__*/ m("<svg><path d=\"m2 2 20 20\"></svg>", !1, !0, !1);
function Pr(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			Ar(),
			jr(),
			Mr(),
			Nr()
		];
	} }));
}
Pr.displayName = "BluetoothOff";
//#endregion
//#region src/icons/bluetooth-searching.tsx
var Fr = /*#__PURE__*/ m("<svg><path d=\"M12 12V2.12q.02-.08.09-.03l4.87 4.87q.03.04 0 .08zm0 0v9.88q.02.08.09.03l4.87-4.87a.05.05 0 0 0 0-.08zm0 0L7 7m5 5-5 5\"></svg>", !1, !0, !1), Ir = /*#__PURE__*/ m("<svg><path d=\"M21 9a5 5 0 0 1 0 6\"></svg>", !1, !0, !1), Lr = /*#__PURE__*/ m("<svg><path d=\"M18 12.01z\"></svg>", !1, !0, !1);
function Rr(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			Fr(),
			Ir(),
			Lr()
		];
	} }));
}
Rr.displayName = "BluetoothSearching";
//#endregion
//#region src/icons/bluetooth.tsx
var zr = /*#__PURE__*/ m("<svg><path d=\"M12 12V2.12q.02-.08.09-.03l4.87 4.87q.03.04 0 .08zm0 0v9.88q.02.08.09.03l4.87-4.87a.05.05 0 0 0 0-.08zm0 0L7 7m5 5-5 5\"></svg>", !1, !0, !1);
function Br(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return zr();
	} }));
}
Br.displayName = "Bluetooth";
//#endregion
//#region src/icons/bolt.tsx
var Vr = /*#__PURE__*/ m("<svg><path d=\"M3 8.18a2 2 0 0 1 1.03-1.75l7-3.89a2 2 0 0 1 1.94 0l7 3.89A2 2 0 0 1 21 8.18v7.64a2 2 0 0 1-1.03 1.75l-7 3.89a2 2 0 0 1-1.94 0l-7-3.89A2 2 0 0 1 3 15.82z\"></svg>", !1, !0, !1), Hr = /*#__PURE__*/ m("<svg><circle cx=12 cy=12 r=4></svg>", !1, !0, !1);
function Ur(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [Vr(), Hr()];
	} }));
}
Ur.displayName = "Bolt";
//#endregion
//#region src/icons/bomb.tsx
var Wr = /*#__PURE__*/ m("<svg><g clip-path=url(#a)><circle cx=9.21 cy=15.11 r=7></circle><path d=\"m11 9.16 2.22-3.33a1 1 0 0 1 1.38-.28l1.67 1.11a1 1 0 0 1 .28 1.39l-2.22 3.33\"></path><path d=\"m16 6 .25-.33a3.26 3.26 0 0 1 5.66 3.07l-.47 1.28\"></svg>", !1, !0, !1), Gr = /*#__PURE__*/ m("<svg><defs><clipPath id=a><rect width=24 height=24></svg>", !1, !0, !1);
function Kr(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [Wr(), Gr()];
	} }));
}
Kr.displayName = "Bomb";
//#endregion
//#region src/icons/book-bookmark.tsx
var qr = /*#__PURE__*/ m("<svg><path d=\"M20 17H6.5A2.5 2.5 0 0 0 4 19.5M20 17v4a1 1 0 0 1-1 1H6.5A2.5 2.5 0 0 1 4 19.5M20 17V3a1 1 0 0 0-1-1H7a3 3 0 0 0-3 3v14.5\"></svg>", !1, !0, !1), Jr = /*#__PURE__*/ m("<svg><path d=\"M16 2v6.92q-.01.06-.07.04l-2.9-1.45h-.05l-2.9 1.45a.05.05 0 0 1-.08-.04V2\"></svg>", !1, !0, !1);
function Yr(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [qr(), Jr()];
	} }));
}
Yr.displayName = "BookBookmark";
//#endregion
//#region src/icons/book-copy.tsx
var Xr = /*#__PURE__*/ m("<svg><path d=\"M3 20.25V10.1C3 8.94 3.92 8 5.06 8H6M3 20.25c0 .97.77 1.75 1.72 1.75h8.6a.7.7 0 0 0 .68-.7V20m-11 .25c0-.97.77-1.75 1.72-1.75H7.5\"></svg>", !1, !0, !1), Zr = /*#__PURE__*/ m("<svg><path d=\"M21 12.5h-9.28c-.95 0-1.72.78-1.72 1.75m11-1.75v2.8c0 .39-.3.7-.69.7h-8.6c-.94 0-1.71-.78-1.71-1.75m11-1.75V2.7a.7.7 0 0 0-.69-.7h-8.25C10.92 2 10 2.94 10 4.1v10.15\"></svg>", !1, !0, !1);
function Qr(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [Xr(), Zr()];
	} }));
}
Qr.displayName = "BookCopy";
//#endregion
//#region src/icons/book-open-check.tsx
var $r = /*#__PURE__*/ m("<svg><path d=\"M22 16v1.15c0 1.12-.9 2.03-2 2.03h-2.05c-1.92 0-3.8.57-5.4 1.65a1 1 0 0 1-1.1 0 9.7 9.7 0 0 0-5.4-1.65H4c-1.1 0-2-.9-2-2.03V5.02C2 3.91 2.9 3 4 3h2.05c1.92 0 3.8.58 5.4 1.66.34.22.76.22 1.1 0A9.7 9.7 0 0 1 17.94 3H20c1.1 0 2 .9 2 2.02v1.04\"></svg>", !1, !0, !1), ei = /*#__PURE__*/ m("<svg><path d=\"M12 5v15\"></svg>", !1, !0, !1), ti = /*#__PURE__*/ m("<svg><path d=\"m16 12.08 2.46 1.97q.04.03.07 0L22 10.08\"></svg>", !1, !0, !1);
function ni(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			$r(),
			ei(),
			ti()
		];
	} }));
}
ni.displayName = "BookOpenCheck";
//#endregion
//#region src/icons/book-open-text.tsx
var ri = /*#__PURE__*/ m("<svg><path d=\"M17.95 19.18H20c1.1 0 2-.9 2-2.03V5.02C22 3.91 21.1 3 20 3h-2.05c-1.92 0-3.8.58-5.4 1.66a1 1 0 0 1-1.1 0A9.7 9.7 0 0 0 6.06 3H4c-1.1 0-2 .9-2 2.02v12.13c0 1.12.9 2.03 2 2.03h2.05c1.92 0 3.8.57 5.4 1.65.34.23.76.23 1.1 0a9.7 9.7 0 0 1 5.4-1.65Z\"></svg>", !1, !0, !1), ii = /*#__PURE__*/ m("<svg><path d=\"M12 5v15\"></svg>", !1, !0, !1), ai = /*#__PURE__*/ m("<svg><path d=\"M6 9h2\"></svg>", !1, !0, !1), oi = /*#__PURE__*/ m("<svg><path d=\"M16 9h2\"></svg>", !1, !0, !1), si = /*#__PURE__*/ m("<svg><path d=\"M6 13h2\"></svg>", !1, !0, !1), ci = /*#__PURE__*/ m("<svg><path d=\"M16 13h2\"></svg>", !1, !0, !1);
function li(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			ri(),
			ii(),
			ai(),
			oi(),
			si(),
			ci()
		];
	} }));
}
li.displayName = "BookOpenText";
//#endregion
//#region src/icons/book-open.tsx
var ui = /*#__PURE__*/ m("<svg><path d=\"M17.95 19.18H20c1.1 0 2-.9 2-2.03V5.02C22 3.91 21.1 3 20 3h-2.05c-1.92 0-3.8.58-5.4 1.66a1 1 0 0 1-1.1 0A9.7 9.7 0 0 0 6.06 3H4c-1.1 0-2 .9-2 2.02v12.13c0 1.12.9 2.03 2 2.03h2.05c1.92 0 3.8.57 5.4 1.65.34.23.76.23 1.1 0a9.7 9.7 0 0 1 5.4-1.65Z\"></svg>", !1, !0, !1), di = /*#__PURE__*/ m("<svg><path d=\"M12 5v15\"></svg>", !1, !0, !1);
function fi(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [ui(), di()];
	} }));
}
fi.displayName = "BookOpen";
//#endregion
//#region src/icons/book-up.tsx
var pi = /*#__PURE__*/ m("<svg><path d=\"M20 17H6.5A2.5 2.5 0 0 0 4 19.5M20 17v4a1 1 0 0 1-1 1H6.5A2.5 2.5 0 0 1 4 19.5M20 17V3a1 1 0 0 0-1-1H7a3 3 0 0 0-3 3v14.5\"></svg>", !1, !0, !1), mi = /*#__PURE__*/ m("<svg><path d=\"M12 7v6\"></svg>", !1, !0, !1), hi = /*#__PURE__*/ m("<svg><path d=\"m9 10 2.96-2.96a.05.05 0 0 1 .08 0L15 10\"></svg>", !1, !0, !1);
function gi(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			pi(),
			mi(),
			hi()
		];
	} }));
}
gi.displayName = "BookUp";
//#endregion
//#region src/icons/book.tsx
var _i = /*#__PURE__*/ m("<svg><path d=\"M20 17H6.5A2.5 2.5 0 0 0 4 19.5M20 17v4a1 1 0 0 1-1 1H6.5A2.5 2.5 0 0 1 4 19.5M20 17V3a1 1 0 0 0-1-1H7a3 3 0 0 0-3 3v14.5\"></svg>", !1, !0, !1);
function vi(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return _i();
	} }));
}
vi.displayName = "Book";
//#endregion
//#region src/icons/bookmark-check.tsx
var yi = /*#__PURE__*/ m("<svg><path d=\"m12.52 18.09 4.96 3a1 1 0 0 0 1.52-.86V4a1 1 0 0 0-1-1H6a1 1 0 0 0-1 1v16.23a1 1 0 0 0 1.52.86l4.96-3a1 1 0 0 1 1.04 0\"></svg>", !1, !0, !1), bi = /*#__PURE__*/ m("<svg><path d=\"m9 10 1.86 1.86q.14.12.28 0L15 8\"></svg>", !1, !0, !1);
function xi(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [yi(), bi()];
	} }));
}
xi.displayName = "BookmarkCheck";
//#endregion
//#region src/icons/bookmark-minus.tsx
var Si = /*#__PURE__*/ m("<svg><path d=\"m12.52 18.09 4.96 3a1 1 0 0 0 1.52-.86V4a1 1 0 0 0-1-1H6a1 1 0 0 0-1 1v16.23a1 1 0 0 0 1.52.86l4.96-3a1 1 0 0 1 1.04 0\"></svg>", !1, !0, !1), Ci = /*#__PURE__*/ m("<svg><path d=\"M9 11h6\"></svg>", !1, !0, !1);
function wi(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [Si(), Ci()];
	} }));
}
wi.displayName = "BookmarkMinus";
//#endregion
//#region src/icons/bookmark-plus.tsx
var Ti = /*#__PURE__*/ m("<svg><path d=\"m12.52 18.09 4.96 3a1 1 0 0 0 1.52-.86V4a1 1 0 0 0-1-1H6a1 1 0 0 0-1 1v16.23a1 1 0 0 0 1.52.86l4.96-3a1 1 0 0 1 1.04 0\"></svg>", !1, !0, !1), Ei = /*#__PURE__*/ m("<svg><path d=\"M9 11h6\"></svg>", !1, !0, !1), Di = /*#__PURE__*/ m("<svg><path d=\"M12 8v6\"></svg>", !1, !0, !1);
function Oi(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			Ti(),
			Ei(),
			Di()
		];
	} }));
}
Oi.displayName = "BookmarkPlus";
//#endregion
//#region src/icons/bookmark-x.tsx
var ki = /*#__PURE__*/ m("<svg><path d=\"m12.52 18.09 4.96 3a1 1 0 0 0 1.52-.86V4a1 1 0 0 0-1-1H6a1 1 0 0 0-1 1v16.23a1 1 0 0 0 1.52.86l4.96-3a1 1 0 0 1 1.04 0\"></svg>", !1, !0, !1), Ai = /*#__PURE__*/ m("<svg><path d=\"m15 7-6 6\"></svg>", !1, !0, !1), ji = /*#__PURE__*/ m("<svg><path d=\"m9 7 6 6\"></svg>", !1, !0, !1);
function Mi(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			ki(),
			Ai(),
			ji()
		];
	} }));
}
Mi.displayName = "BookmarkX";
//#endregion
//#region src/icons/bookmark.tsx
var Ni = /*#__PURE__*/ m("<svg><path d=\"M5 4a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v16.23a1 1 0 0 1-1.52.86l-4.96-3a1 1 0 0 0-1.04 0l-4.96 3A1 1 0 0 1 5 20.23z\"></svg>", !1, !0, !1);
function Pi(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return Ni();
	} }));
}
Pi.displayName = "Bookmark";
//#endregion
//#region src/icons/boom-box.tsx
var Fi = /*#__PURE__*/ m("<svg><rect width=20 height=12 x=2 y=9 rx=2></svg>", !1, !0, !1), Ii = /*#__PURE__*/ m("<svg><path d=\"M20 9V5a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v4\"></svg>", !1, !0, !1), Li = /*#__PURE__*/ m("<svg><path d=\"M8 8v1\"></svg>", !1, !0, !1), Ri = /*#__PURE__*/ m("<svg><path d=\"M12 8v1\"></svg>", !1, !0, !1), zi = /*#__PURE__*/ m("<svg><path d=\"M16 8v1\"></svg>", !1, !0, !1), Bi = /*#__PURE__*/ m("<svg><circle cx=8 cy=15 r=2></svg>", !1, !0, !1), Vi = /*#__PURE__*/ m("<svg><circle cx=16 cy=15 r=2></svg>", !1, !0, !1);
function Hi(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			Fi(),
			Ii(),
			Li(),
			Ri(),
			zi(),
			Bi(),
			Vi()
		];
	} }));
}
Hi.displayName = "BoomBox";
//#endregion
//#region src/icons/bot-off.tsx
var Ui = /*#__PURE__*/ m("<svg><path d=\"M20 20H6a2 2 0 0 1-2-2v-8c0-1.1.9-2 2-2h2m5.5 0H18a2 2 0 0 1 2 2v4.5\"></svg>", !1, !0, !1), Wi = /*#__PURE__*/ m("<svg><path d=\"M12 6V4.05a.1.1 0 0 0-.05-.05H10\"></svg>", !1, !0, !1), Gi = /*#__PURE__*/ m("<svg><path d=\"M9 13v2\"></svg>", !1, !0, !1), Ki = /*#__PURE__*/ m("<svg><path d=\"M2 14h2\"></svg>", !1, !0, !1), qi = /*#__PURE__*/ m("<svg><path d=\"M22 14h-2\"></svg>", !1, !0, !1), Ji = /*#__PURE__*/ m("<svg><path d=\"m2 2 20 20\"></svg>", !1, !0, !1);
function Yi(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			Ui(),
			Wi(),
			Gi(),
			Ki(),
			qi(),
			Ji()
		];
	} }));
}
Yi.displayName = "BotOff";
//#endregion
//#region src/icons/bot-smile.tsx
var Xi = /*#__PURE__*/ m("<svg><path d=\"M5 9c0-1.1.9-2 2-2h10a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-2.04a2 2 0 0 0-1.56.75l-1.01 1.26a.5.5 0 0 1-.78 0l-1-1.26A2 2 0 0 0 9.03 19H7a2 2 0 0 1-2-2z\"></svg>", !1, !0, !1), Zi = /*#__PURE__*/ m("<svg><path d=\"M5 16H4a2 2 0 0 1-2-2v-2c0-1.1.9-2 2-2h1\"></svg>", !1, !0, !1), Qi = /*#__PURE__*/ m("<svg><path d=\"M19 16h1a2 2 0 0 0 2-2v-2a2 2 0 0 0-2-2h-1\"></svg>", !1, !0, !1), $i = /*#__PURE__*/ m("<svg><path d=\"M12 3v4\"></svg>", !1, !0, !1), ea = /*#__PURE__*/ m("<svg><path d=\"M9 3h6\"></svg>", !1, !0, !1), ta = /*#__PURE__*/ m("<svg><path d=\"M14.5 14.5c-.52.6-1.4 1-2.5 1q-1.79.01-2.5-1\"></svg>", !1, !0, !1), na = /*#__PURE__*/ m("<svg><circle cx=9 cy=11 r=0.5></svg>", !1, !0, !1), ra = /*#__PURE__*/ m("<svg><circle cx=15 cy=11 r=0.5></svg>", !1, !0, !1);
function ia(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			Xi(),
			Zi(),
			Qi(),
			$i(),
			ea(),
			ta(),
			na(),
			ra()
		];
	} }));
}
ia.displayName = "BotSmile";
//#endregion
//#region src/icons/bot.tsx
var aa = /*#__PURE__*/ m("<svg><rect width=16 height=12 x=4 y=8 rx=2></svg>", !1, !0, !1), oa = /*#__PURE__*/ m("<svg><path d=\"M12 8V4.05a.1.1 0 0 0-.05-.05H8\"></svg>", !1, !0, !1), sa = /*#__PURE__*/ m("<svg><path d=\"M9 13v2\"></svg>", !1, !0, !1), ca = /*#__PURE__*/ m("<svg><path d=\"M15 13v2\"></svg>", !1, !0, !1), la = /*#__PURE__*/ m("<svg><path d=\"M2 14h2\"></svg>", !1, !0, !1), ua = /*#__PURE__*/ m("<svg><path d=\"M22 14h-2\"></svg>", !1, !0, !1);
function da(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			aa(),
			oa(),
			sa(),
			ca(),
			la(),
			ua()
		];
	} }));
}
da.displayName = "Bot";
//#endregion
//#region src/icons/box.tsx
var fa = /*#__PURE__*/ m("<svg><path d=\"m3.5 7.5 8.1 4.32a1 1 0 0 0 .8 0l8.1-4.32\"></svg>", !1, !0, !1), pa = /*#__PURE__*/ m("<svg><path d=\"M12 12v9.5\"></svg>", !1, !0, !1), ma = /*#__PURE__*/ m("<svg><path d=\"m12.49 2.27 8 4.44a1 1 0 0 1 .51.88v8.82a1 1 0 0 1-.51.88l-8 4.44a1 1 0 0 1-.98 0l-8-4.44A1 1 0 0 1 3 16.4V7.6c0-.36.2-.7.51-.88l8-4.44a1 1 0 0 1 .98 0Z\"></svg>", !1, !0, !1);
function ha(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			fa(),
			pa(),
			ma()
		];
	} }));
}
ha.displayName = "Box";
//#endregion
//#region src/icons/boxes.tsx
var ga = /*#__PURE__*/ m("<svg><path d=\"m7.5 5 4.26 1.96q.24.07.48 0L16.5 5\"></svg>", !1, !0, !1), _a = /*#__PURE__*/ m("<svg><path d=\"m12.5 14 4.26 1.96q.24.07.48 0L21.5 14\"></svg>", !1, !0, !1), va = /*#__PURE__*/ m("<svg><path d=\"m2.5 14 4.26 1.96q.24.07.48 0L11.5 14\"></svg>", !1, !0, !1), ya = /*#__PURE__*/ m("<svg><path d=\"M12 7v11.5\"></svg>", !1, !0, !1), ba = /*#__PURE__*/ m("<svg><path d=\"M7 16v5\"></svg>", !1, !0, !1), xa = /*#__PURE__*/ m("<svg><path d=\"M17 16v5\"></svg>", !1, !0, !1), Sa = /*#__PURE__*/ m("<svg><path d=\"m12.48 2.27 4 2.2a1 1 0 0 1 .52.87v4.32a1 1 0 0 1-.52.87l-4 2.2a1 1 0 0 1-.96 0l-4-2.2A1 1 0 0 1 7 9.66V5.34c0-.36.2-.7.52-.87l4-2.2a1 1 0 0 1 .96 0\"></svg>", !1, !0, !1), Ca = /*#__PURE__*/ m("<svg><path d=\"m7.48 11.27 4 2.2a1 1 0 0 1 .52.87v4.32a1 1 0 0 1-.52.87l-4 2.2a1 1 0 0 1-.96 0l-4-2.2a1 1 0 0 1-.52-.87v-4.32c0-.36.2-.7.52-.87l4-2.2a1 1 0 0 1 .96 0\"></svg>", !1, !0, !1), wa = /*#__PURE__*/ m("<svg><path d=\"m17.48 11.27 4 2.2a1 1 0 0 1 .52.87v4.32a1 1 0 0 1-.52.87l-4 2.2a1 1 0 0 1-.96 0l-4-2.2a1 1 0 0 1-.52-.87v-4.32c0-.36.2-.7.52-.87l4-2.2a1 1 0 0 1 .96 0\"></svg>", !1, !0, !1);
function Ta(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			ga(),
			_a(),
			va(),
			ya(),
			ba(),
			xa(),
			Sa(),
			Ca(),
			wa()
		];
	} }));
}
Ta.displayName = "Boxes";
//#endregion
//#region src/icons/braces.tsx
var Ea = /*#__PURE__*/ m("<svg><path d=\"M16 3h1a2 2 0 0 1 2 2v4.76a2 2 0 0 0 1.1 1.8l.54.26a.2.2 0 0 1 0 .36l-.53.27A2 2 0 0 0 19 14.24V19a2 2 0 0 1-2 2h-1\"></svg>", !1, !0, !1), Da = /*#__PURE__*/ m("<svg><path d=\"M8 21H7a2 2 0 0 1-2-2v-4.76a2 2 0 0 0-1.1-1.8l-.54-.26a.2.2 0 0 1 0-.36l.53-.27A2 2 0 0 0 5 9.76V5c0-1.1.9-2 2-2h1\"></svg>", !1, !0, !1);
function Oa(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [Ea(), Da()];
	} }));
}
Oa.displayName = "Braces";
//#endregion
//#region src/icons/brain-circuit.tsx
var ka = /*#__PURE__*/ m("<svg><path d=\"M7 4c.27-1.17 1.3-2 2.5-2h1.59c.5 0 .91.4.91.91V21.1c0 .5-.4.91-.91.91H9.5c-1.2 0-2.24-.83-2.51-2\"></svg>", !1, !0, !1), Aa = /*#__PURE__*/ m("<svg><path d=\"M17 4c-.27-1.17-1.3-2-2.5-2h-1.6a.9.9 0 0 0-.91.91V21.1c0 .5.4.91.91.91h1.58c1.2 0 2.24-.83 2.51-2\"></svg>", !1, !0, !1), ja = /*#__PURE__*/ m("<svg><path d=\"M5 15a3 3 0 1 1 0-6\"></svg>", !1, !0, !1), Ma = /*#__PURE__*/ m("<svg><path d=\"M19 15a3 3 0 1 0 0-6\"></svg>", !1, !0, !1), Na = /*#__PURE__*/ m("<svg><path d=\"M12 12v5a4 4 0 0 0 4-4v-1\"></svg>", !1, !0, !1), Pa = /*#__PURE__*/ m("<svg><path d=\"M16 12a1 1 0 1 0 0-2 1 1 0 0 0 0 2\"></svg>", !1, !0, !1), Fa = /*#__PURE__*/ m("<svg><path d=\"M8 13a1 1 0 1 0 0-2 1 1 0 0 0 0 2\"></svg>", !1, !0, !1), Ia = /*#__PURE__*/ m("<svg><path d=\"M9 12h3\"></svg>", !1, !0, !1), La = /*#__PURE__*/ m("<svg><path d=\"M9 17c0 1.1.9 2 2 2h1v-2\"></svg>", !1, !0, !1), Ra = /*#__PURE__*/ m("<svg><path d=\"M15 7a1 1 0 0 0-1-1h-2v1\"></svg>", !1, !0, !1), za = /*#__PURE__*/ m("<svg><path d=\"M19 15c.67 1.33 1.2 4.2-2 5\"></svg>", !1, !0, !1), Ba = /*#__PURE__*/ m("<svg><path d=\"M17 4c1.33.33 3.6 1.8 2 5\"></svg>", !1, !0, !1), Va = /*#__PURE__*/ m("<svg><path d=\"M7 4c-1.33.33-3.6 1.8-2 5\"></svg>", !1, !0, !1), Ha = /*#__PURE__*/ m("<svg><path d=\"M5 15c-.67 1.33-1.2 4.2 2 5\"></svg>", !1, !0, !1);
function Ua(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			ka(),
			Aa(),
			ja(),
			Ma(),
			Na(),
			Pa(),
			Fa(),
			Ia(),
			La(),
			Ra(),
			za(),
			Ba(),
			Va(),
			Ha()
		];
	} }));
}
Ua.displayName = "BrainCircuit";
//#endregion
//#region src/icons/brain-cog.tsx
var Wa = /*#__PURE__*/ m("<svg><path d=\"M20 18.5c0 1.8-1.64 3.5-3.67 3.5h-.1a4 4 0 0 1-3.39-1.7l-.42-.7c-.15-.25-.58-.25-.73 0l-.43.7A4 4 0 0 1 7.88 22h-.1c-2.04 0-4.29-1.5-3.68-4\"></svg>", !1, !0, !1), Ga = /*#__PURE__*/ m("<svg><path d=\"m10.24 8.14.3.64\"></svg>", !1, !0, !1), Ka = /*#__PURE__*/ m("<svg><path d=\"m13.76 15.86-.3-.64\"></svg>", !1, !0, !1), qa = /*#__PURE__*/ m("<svg><path d=\"m8.78 13.46-.64.3\"></svg>", !1, !0, !1), Ja = /*#__PURE__*/ m("<svg><path d=\"m15.86 10.24-.64.3\"></svg>", !1, !0, !1), Ya = /*#__PURE__*/ m("<svg><path d=\"M18 5.5C18 3.7 16.77 2 15.25 2h-.08c-1.08 0-2.06.66-2.54 1.7l-.32.7a.3.3 0 0 1-.55 0l-.31-.7A2.8 2.8 0 0 0 8.9 2h-.08C7.3 2 5.62 3.5 6.08 6\"></svg>", !1, !0, !1), Xa = /*#__PURE__*/ m("<svg><path d=\"M3.91 10C1.71 11.24.64 16.86 5 18\"></svg>", !1, !0, !1), Za = /*#__PURE__*/ m("<svg><path d=\"M20.09 10c2.19 1.24 3.27 6.86-1.09 8\"></svg>", !1, !0, !1), Qa = /*#__PURE__*/ m("<svg><path d=\"M3.7 10.6a3.5 3.5 0 0 1 3.26-5.57\"></svg>", !1, !0, !1), $a = /*#__PURE__*/ m("<svg><path d=\"M20.26 10.6A3.5 3.5 0 0 0 17 5.03\"></svg>", !1, !0, !1), eo = /*#__PURE__*/ m("<svg><circle cx=12 cy=12 r=3></svg>", !1, !0, !1), to = /*#__PURE__*/ m("<svg><path d=\"m13.4 8.25-.34.94\"></svg>", !1, !0, !1), no = /*#__PURE__*/ m("<svg><path d=\"m14.8 13.06.95.34\"></svg>", !1, !0, !1), ro = /*#__PURE__*/ m("<svg><path d=\"m9.2 10.94-.95-.34\"></svg>", !1, !0, !1), io = /*#__PURE__*/ m("<svg><path d=\"m10.94 14.8-.34.95\"></svg>", !1, !0, !1);
function ao(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			Wa(),
			Ga(),
			Ka(),
			qa(),
			Ja(),
			Ya(),
			Xa(),
			Za(),
			Qa(),
			$a(),
			eo(),
			to(),
			no(),
			ro(),
			io()
		];
	} }));
}
ao.displayName = "BrainCog";
//#endregion
//#region src/icons/brick-wall.tsx
var oo = /*#__PURE__*/ m("<svg><rect width=18 height=18 x=3 y=3 rx=2></svg>", !1, !0, !1), so = /*#__PURE__*/ m("<svg><path d=\"M3 9h18\"></svg>", !1, !0, !1), co = /*#__PURE__*/ m("<svg><path d=\"M3 15h18\"></svg>", !1, !0, !1), lo = /*#__PURE__*/ m("<svg><path d=\"M8 3v6\"></svg>", !1, !0, !1), uo = /*#__PURE__*/ m("<svg><path d=\"M8 15v6\"></svg>", !1, !0, !1), fo = /*#__PURE__*/ m("<svg><path d=\"M16 3v6\"></svg>", !1, !0, !1), po = /*#__PURE__*/ m("<svg><path d=\"M12 9v6\"></svg>", !1, !0, !1), mo = /*#__PURE__*/ m("<svg><path d=\"M16 15v6\"></svg>", !1, !0, !1);
function ho(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			oo(),
			so(),
			co(),
			lo(),
			uo(),
			fo(),
			po(),
			mo()
		];
	} }));
}
ho.displayName = "BrickWall";
//#endregion
//#region src/icons/briefcase-conveyor-belt.tsx
var go = /*#__PURE__*/ m("<svg><path d=\"M18.4 6H5.6C4.72 6 4 6.58 4 7.29v6.42c0 .71.72 1.29 1.6 1.29h12.8c.88 0 1.6-.58 1.6-1.29V7.3c0-.72-.72-1.3-1.6-1.3\"></svg>", !1, !0, !1), _o = /*#__PURE__*/ m("<svg><path d=\"M8 15V3.44C8 2.64 8.9 2 10 2h4c1.1 0 2 .65 2 1.44V15\"></svg>", !1, !0, !1), vo = /*#__PURE__*/ m("<svg><path d=\"M4 19h16\"></svg>", !1, !0, !1), yo = /*#__PURE__*/ m("<svg><path d=\"M6 19v2\"></svg>", !1, !0, !1), bo = /*#__PURE__*/ m("<svg><path d=\"M10 19v2\"></svg>", !1, !0, !1), xo = /*#__PURE__*/ m("<svg><path d=\"M14 19v2\"></svg>", !1, !0, !1), So = /*#__PURE__*/ m("<svg><path d=\"M18 19v2\"></svg>", !1, !0, !1);
function Co(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			go(),
			_o(),
			vo(),
			yo(),
			bo(),
			xo(),
			So()
		];
	} }));
}
Co.displayName = "BriefcaseConveyorBelt";
//#endregion
//#region src/icons/briefcase-medical.tsx
var wo = /*#__PURE__*/ m("<svg><rect width=20 height=14 x=2 y=6 rx=2></svg>", !1, !0, !1), To = /*#__PURE__*/ m("<svg><path d=\"M8 6V4c0-1.1.9-2 2-2h4a2 2 0 0 1 2 2v2\"></svg>", !1, !0, !1), Eo = /*#__PURE__*/ m("<svg><path d=\"M6 6v14\"></svg>", !1, !0, !1), Do = /*#__PURE__*/ m("<svg><path d=\"M18 6v14\"></svg>", !1, !0, !1), Oo = /*#__PURE__*/ m("<svg><path d=\"M12 11v4\"></svg>", !1, !0, !1), ko = /*#__PURE__*/ m("<svg><path d=\"M10 13h4\"></svg>", !1, !0, !1);
function Ao(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			wo(),
			To(),
			Eo(),
			Do(),
			Oo(),
			ko()
		];
	} }));
}
Ao.displayName = "BriefcaseMedical";
//#endregion
//#region src/icons/briefcase.tsx
var jo = /*#__PURE__*/ m("<svg><rect width=20 height=14 x=2 y=6 rx=2></svg>", !1, !0, !1), Mo = /*#__PURE__*/ m("<svg><path d=\"M8 20V4c0-1.1.9-2 2-2h4a2 2 0 0 1 2 2v16\"></svg>", !1, !0, !1);
function No(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [jo(), Mo()];
	} }));
}
No.displayName = "Briefcase";
//#endregion
//#region src/icons/brush.tsx
var Po = /*#__PURE__*/ m("<svg><path d=\"m2.25 21.32 2.5-6.67A1 1 0 0 1 5.7 14h12.62a1 1 0 0 1 .93.65l2.5 6.67a.5.5 0 0 1-.46.68H2.72a.5.5 0 0 1-.47-.68\"></svg>", !1, !0, !1), Fo = /*#__PURE__*/ m("<svg><path d=\"M6 14a2 2 0 1 1 0-4h4\"></svg>", !1, !0, !1), Io = /*#__PURE__*/ m("<svg><path d=\"M14 10h4a2 2 0 1 1 0 4\"></svg>", !1, !0, !1), Lo = /*#__PURE__*/ m("<svg><path d=\"M10 10V4a2 2 0 1 1 4 0v6\"></svg>", !1, !0, !1), Ro = /*#__PURE__*/ m("<svg><path d=\"m8 22 1-4\"></svg>", !1, !0, !1), zo = /*#__PURE__*/ m("<svg><path d=\"m16 22-1-4\"></svg>", !1, !0, !1);
function Bo(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			Po(),
			Fo(),
			Io(),
			Lo(),
			Ro(),
			zo()
		];
	} }));
}
Bo.displayName = "Brush";
//#endregion
//#region src/icons/bug-off.tsx
var Vo = /*#__PURE__*/ m("<svg><path d=\"M18 12.5V10a3 3 0 0 0-3-3h-2\"></svg>", !1, !0, !1), Ho = /*#__PURE__*/ m("<svg><path d=\"M17 17.32A6 6 0 0 1 6 14v-4a3 3 0 0 1 1.34-2.5\"></svg>", !1, !0, !1), Uo = /*#__PURE__*/ m("<svg><path d=\"M3 5v1a3 3 0 0 0 3 3m15-4v1a3 3 0 0 1-3 3\"></svg>", !1, !0, !1), Wo = /*#__PURE__*/ m("<svg><path d=\"M3 21v-1a3 3 0 0 1 3-3\"></svg>", !1, !0, !1), Go = /*#__PURE__*/ m("<svg><path d=\"m8 2 1.5 1.5\"></svg>", !1, !0, !1), Ko = /*#__PURE__*/ m("<svg><path d=\"M14.5 3.5 16 2\"></svg>", !1, !0, !1), qo = /*#__PURE__*/ m("<svg><path d=\"M3 13h3m12.5 0H21\"></svg>", !1, !0, !1), Jo = /*#__PURE__*/ m("<svg><path d=\"M12 12v8\"></svg>", !1, !0, !1), Yo = /*#__PURE__*/ m("<svg><path d=\"M15 7V6a3 3 0 0 0-5.24-2\"></svg>", !1, !0, !1), Xo = /*#__PURE__*/ m("<svg><path d=\"m2 2 20 20\"></svg>", !1, !0, !1);
function Zo(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			Vo(),
			Ho(),
			Uo(),
			Wo(),
			Go(),
			Ko(),
			qo(),
			Jo(),
			Yo(),
			Xo()
		];
	} }));
}
Zo.displayName = "BugOff";
//#endregion
//#region src/icons/bug-play.tsx
var Qo = /*#__PURE__*/ m("<svg><path d=\"M18 10a3 3 0 0 0-3-3H9a3 3 0 0 0-3 3v4a6 6 0 0 0 4 5.66\"></svg>", !1, !0, !1), $o = /*#__PURE__*/ m("<svg><path d=\"M3 5v1a3 3 0 0 0 3 3m15-4v1a3 3 0 0 1-3 3\"></svg>", !1, !0, !1), es = /*#__PURE__*/ m("<svg><path d=\"M3 21v-1a3 3 0 0 1 3-3\"></svg>", !1, !0, !1), ts = /*#__PURE__*/ m("<svg><path d=\"m8 2 1.5 1.5\"></svg>", !1, !0, !1), ns = /*#__PURE__*/ m("<svg><path d=\"M14.5 3.5 16 2\"></svg>", !1, !0, !1), rs = /*#__PURE__*/ m("<svg><path d=\"M3 13h3\"></svg>", !1, !0, !1), is = /*#__PURE__*/ m("<svg><path d=\"M15 7V6a3 3 0 1 0-6 0v1\"></svg>", !1, !0, !1), as = /*#__PURE__*/ m("<svg><path d=\"M20.87 16.31 15 13.48a.7.7 0 0 0-1 .63v6.6a.7.7 0 0 0 1.08.6l5.87-3.78a.7.7 0 0 0-.08-1.22Z\"></svg>", !1, !0, !1);
function os(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			Qo(),
			$o(),
			es(),
			ts(),
			ns(),
			rs(),
			is(),
			as()
		];
	} }));
}
os.displayName = "BugPlay";
//#endregion
//#region src/icons/bug.tsx
var ss = /*#__PURE__*/ m("<svg><path d=\"M12 20a6 6 0 0 1-6-6v-4a3 3 0 0 1 3-3h6a3 3 0 0 1 3 3v4a6 6 0 0 1-6 6Z\"></svg>", !1, !0, !1), cs = /*#__PURE__*/ m("<svg><path d=\"M3 5v1a3 3 0 0 0 3 3m15-4v1a3 3 0 0 1-3 3\"></svg>", !1, !0, !1), ls = /*#__PURE__*/ m("<svg><path d=\"M3 21v-1a3 3 0 0 1 3-3m15 4v-1a3 3 0 0 0-3-3\"></svg>", !1, !0, !1), us = /*#__PURE__*/ m("<svg><path d=\"m8 2 1.5 1.5\"></svg>", !1, !0, !1), ds = /*#__PURE__*/ m("<svg><path d=\"M14.5 3.5 16 2\"></svg>", !1, !0, !1), fs = /*#__PURE__*/ m("<svg><path d=\"M3 13h3m12 0h3\"></svg>", !1, !0, !1), ps = /*#__PURE__*/ m("<svg><path d=\"M12 11v9\"></svg>", !1, !0, !1), ms = /*#__PURE__*/ m("<svg><path d=\"M15 7V6a3 3 0 1 0-6 0v1\"></svg>", !1, !0, !1);
function hs(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			ss(),
			cs(),
			ls(),
			us(),
			ds(),
			fs(),
			ps(),
			ms()
		];
	} }));
}
hs.displayName = "Bug";
//#endregion
//#region src/icons/building.tsx
var gs = /*#__PURE__*/ m("<svg><rect width=16 height=20 x=4 y=2 rx=2></svg>", !1, !0, !1), _s = /*#__PURE__*/ m("<svg><path d=\"M8.01 6H8\"></svg>", !1, !0, !1), vs = /*#__PURE__*/ m("<svg><path d=\"M8.01 10H8\"></svg>", !1, !0, !1), ys = /*#__PURE__*/ m("<svg><path d=\"M8.01 14H8\"></svg>", !1, !0, !1), bs = /*#__PURE__*/ m("<svg><path d=\"M12.01 6H12\"></svg>", !1, !0, !1), xs = /*#__PURE__*/ m("<svg><path d=\"M12.01 10H12\"></svg>", !1, !0, !1), Ss = /*#__PURE__*/ m("<svg><path d=\"M12.01 14H12\"></svg>", !1, !0, !1), Cs = /*#__PURE__*/ m("<svg><path d=\"M16.01 6H16\"></svg>", !1, !0, !1), ws = /*#__PURE__*/ m("<svg><path d=\"M16.01 10H16\"></svg>", !1, !0, !1), Ts = /*#__PURE__*/ m("<svg><path d=\"M16.01 14H16\"></svg>", !1, !0, !1), Es = /*#__PURE__*/ m("<svg><path d=\"M15 22v-3a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v3\"></svg>", !1, !0, !1);
function Ds(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			gs(),
			_s(),
			vs(),
			ys(),
			bs(),
			xs(),
			Ss(),
			Cs(),
			ws(),
			Ts(),
			Es()
		];
	} }));
}
Ds.displayName = "Building";
//#endregion
//#region src/icons/cable.tsx
var Os = /*#__PURE__*/ m("<svg><path d=\"M4 10h2a2 2 0 0 0 2-2V6a1 1 0 0 0-1-1H3a1 1 0 0 0-1 1v2c0 1.1.9 2 2 2Z\"></svg>", !1, !0, !1), ks = /*#__PURE__*/ m("<svg><path d=\"M18 14h2a2 2 0 0 1 2 2v2a1 1 0 0 1-1 1h-4a1 1 0 0 1-1-1v-2c0-1.1.9-2 2-2Z\"></svg>", !1, !0, !1), As = /*#__PURE__*/ m("<svg><path d=\"M3 3v2\"></svg>", !1, !0, !1), js = /*#__PURE__*/ m("<svg><path d=\"M17 21v-2\"></svg>", !1, !0, !1), Ms = /*#__PURE__*/ m("<svg><path d=\"M7 3v2\"></svg>", !1, !0, !1), Ns = /*#__PURE__*/ m("<svg><path d=\"M21 21v-2\"></svg>", !1, !0, !1), Ps = /*#__PURE__*/ m("<svg><path d=\"M5 10v7.5a3.5 3.5 0 1 0 7 0v-11a3.5 3.5 0 1 1 7 0V14\"></svg>", !1, !0, !1);
function Fs(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			Os(),
			ks(),
			As(),
			js(),
			Ms(),
			Ns(),
			Ps()
		];
	} }));
}
Fs.displayName = "Cable";
//#endregion
//#region src/icons/cake-slice.tsx
var Is = /*#__PURE__*/ m("<svg><path d=\"m10.5 5.55 3.04-2.22c.29-.2.66-.25.97-.09 3.2 1.6 5.87 5.19 6.45 7.57q.04.2.04.39V20a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1v-7.98a2 2 0 0 1 .82-1.62L7 8.1\"></svg>", !1, !0, !1), Ls = /*#__PURE__*/ m("<svg><path d=\"M3 13h13\"></svg>", !1, !0, !1), Rs = /*#__PURE__*/ m("<svg><path d=\"M3 17h13\"></svg>", !1, !0, !1), zs = /*#__PURE__*/ m("<svg><circle cx=9 cy=7 r=2></svg>", !1, !0, !1);
function Bs(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			Is(),
			Ls(),
			Rs(),
			zs()
		];
	} }));
}
Bs.displayName = "CakeSlice";
//#endregion
//#region src/icons/calculator-2.tsx
var Vs = /*#__PURE__*/ m("<svg><path d=\"M6 2h12a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V4c0-1.1.9-2 2-2Z\"></svg>", !1, !0, !1), Hs = /*#__PURE__*/ m("<svg><path d=\"M9 6h6a1 1 0 0 1 1 1v2a1 1 0 0 1-1 1H9a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1Z\"></svg>", !1, !0, !1), Us = /*#__PURE__*/ m("<svg><path d=\"M8.01 14H8\"></svg>", !1, !0, !1), Ws = /*#__PURE__*/ m("<svg><path d=\"M12.01 14H12\"></svg>", !1, !0, !1), Gs = /*#__PURE__*/ m("<svg><path d=\"M12.01 18H12\"></svg>", !1, !0, !1), Ks = /*#__PURE__*/ m("<svg><path d=\"M8.01 18H8\"></svg>", !1, !0, !1), qs = /*#__PURE__*/ m("<svg><path d=\"M16.01 14H16\"></svg>", !1, !0, !1), Js = /*#__PURE__*/ m("<svg><path d=\"M16.01 18H16\"></svg>", !1, !0, !1);
function Ys(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			Vs(),
			Hs(),
			Us(),
			Ws(),
			Gs(),
			Ks(),
			qs(),
			Js()
		];
	} }));
}
Ys.displayName = "Calculator2";
//#endregion
//#region src/icons/calculator.tsx
var Xs = /*#__PURE__*/ m("<svg><rect width=16 height=20 x=4 y=2 rx=2></svg>", !1, !0, !1), Zs = /*#__PURE__*/ m("<svg><path d=\"M8 6h8\"></svg>", !1, !0, !1), Qs = /*#__PURE__*/ m("<svg><path d=\"M8.01 10H8\"></svg>", !1, !0, !1), $s = /*#__PURE__*/ m("<svg><path d=\"M8.01 14H8\"></svg>", !1, !0, !1), ec = /*#__PURE__*/ m("<svg><path d=\"M12.01 14H12\"></svg>", !1, !0, !1), tc = /*#__PURE__*/ m("<svg><path d=\"M12.01 18H12\"></svg>", !1, !0, !1), nc = /*#__PURE__*/ m("<svg><path d=\"M16 14v4\"></svg>", !1, !0, !1), rc = /*#__PURE__*/ m("<svg><path d=\"M8.01 18H8\"></svg>", !1, !0, !1), ic = /*#__PURE__*/ m("<svg><path d=\"M12.01 10H12\"></svg>", !1, !0, !1), ac = /*#__PURE__*/ m("<svg><path d=\"M16.01 10H16\"></svg>", !1, !0, !1);
function oc(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			Xs(),
			Zs(),
			Qs(),
			$s(),
			ec(),
			tc(),
			nc(),
			rc(),
			ic(),
			ac()
		];
	} }));
}
oc.displayName = "Calculator";
//#endregion
//#region src/icons/calendar-check.tsx
var sc = /*#__PURE__*/ m("<svg><path d=\"M19 4H5a2 2 0 0 0-2 2v14c0 1.1.9 2 2 2h14a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2\"></svg>", !1, !0, !1), cc = /*#__PURE__*/ m("<svg><path d=\"M8 2v4\"></svg>", !1, !0, !1), lc = /*#__PURE__*/ m("<svg><path d=\"M16 2v4\"></svg>", !1, !0, !1), uc = /*#__PURE__*/ m("<svg><path d=\"M3 10h18\"></svg>", !1, !0, !1), dc = /*#__PURE__*/ m("<svg><path d=\"m9 16.4 1.93 1.54q.07.05.13 0L15 14\"></svg>", !1, !0, !1);
function fc(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			sc(),
			cc(),
			lc(),
			uc(),
			dc()
		];
	} }));
}
fc.displayName = "CalendarCheck";
//#endregion
//#region src/icons/calendar-clock.tsx
var pc = /*#__PURE__*/ m("<svg><path d=\"M21 8V6a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14c0 1.1.9 2 2 2h4\"></svg>", !1, !0, !1), mc = /*#__PURE__*/ m("<svg><path d=\"M8 2v4\"></svg>", !1, !0, !1), hc = /*#__PURE__*/ m("<svg><path d=\"M16 2v4\"></svg>", !1, !0, !1), gc = /*#__PURE__*/ m("<svg><path d=\"M3 10h8\"></svg>", !1, !0, !1), _c = /*#__PURE__*/ m("<svg><circle cx=17 cy=17 r=5></svg>", !1, !0, !1), vc = /*#__PURE__*/ m("<svg><path d=\"M17 15v2.51l1.5.99\"></svg>", !1, !0, !1);
function yc(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			pc(),
			mc(),
			hc(),
			gc(),
			_c(),
			vc()
		];
	} }));
}
yc.displayName = "CalendarClock";
//#endregion
//#region src/icons/calendar-days.tsx
var bc = /*#__PURE__*/ m("<svg><path d=\"M19 4H5a2 2 0 0 0-2 2v14c0 1.1.9 2 2 2h14a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2\"></svg>", !1, !0, !1), xc = /*#__PURE__*/ m("<svg><path d=\"M8 2v4\"></svg>", !1, !0, !1), Sc = /*#__PURE__*/ m("<svg><path d=\"M16 2v4\"></svg>", !1, !0, !1), Cc = /*#__PURE__*/ m("<svg><path d=\"M3 10h18\"></svg>", !1, !0, !1), wc = /*#__PURE__*/ m("<svg><circle cx=8 cy=14 r=0.5></svg>", !1, !0, !1), Tc = /*#__PURE__*/ m("<svg><circle cx=8 cy=18 r=0.5></svg>", !1, !0, !1), Ec = /*#__PURE__*/ m("<svg><circle cx=12 cy=18 r=0.5></svg>", !1, !0, !1), Dc = /*#__PURE__*/ m("<svg><circle cx=16 cy=18 r=0.5></svg>", !1, !0, !1), Oc = /*#__PURE__*/ m("<svg><circle cx=12 cy=14 r=0.5></svg>", !1, !0, !1), kc = /*#__PURE__*/ m("<svg><circle cx=16 cy=14 r=0.5></svg>", !1, !0, !1);
function Ac(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			bc(),
			xc(),
			Sc(),
			Cc(),
			wc(),
			Tc(),
			Ec(),
			Dc(),
			Oc(),
			kc()
		];
	} }));
}
Ac.displayName = "CalendarDays";
//#endregion
//#region src/icons/calendar-heart.tsx
var jc = /*#__PURE__*/ m("<svg><path d=\"M21 12V6a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14c0 1.1.9 2 2 2h8\"></svg>", !1, !0, !1), Mc = /*#__PURE__*/ m("<svg><path d=\"M8 2v4\"></svg>", !1, !0, !1), Nc = /*#__PURE__*/ m("<svg><path d=\"M16 2v4\"></svg>", !1, !0, !1), Pc = /*#__PURE__*/ m("<svg><path d=\"M3 10h18\"></svg>", !1, !0, !1), Fc = /*#__PURE__*/ m("<svg><path d=\"m18.07 16.6.42.48h.02l.42-.48c1.1-1.25 3.07-.42 3.07 1.3 0 .53-.22 1.05-.6 1.4l-2.83 2.67a.1.1 0 0 1-.14 0l-2.83-2.66c-.38-.36-.6-.88-.6-1.42 0-1.71 1.97-2.54 3.07-1.29\"></svg>", !1, !0, !1);
function Ic(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			jc(),
			Mc(),
			Nc(),
			Pc(),
			Fc()
		];
	} }));
}
Ic.displayName = "CalendarHeart";
//#endregion
//#region src/icons/calendar-minus-2.tsx
var Lc = /*#__PURE__*/ m("<svg><path d=\"M5 4h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6c0-1.1.9-2 2-2\"></svg>", !1, !0, !1), Rc = /*#__PURE__*/ m("<svg><path d=\"M8 2v4\"></svg>", !1, !0, !1), zc = /*#__PURE__*/ m("<svg><path d=\"M16 2v4\"></svg>", !1, !0, !1), Bc = /*#__PURE__*/ m("<svg><path d=\"M3 10h18\"></svg>", !1, !0, !1), Vc = /*#__PURE__*/ m("<svg><path d=\"M10 16h4\"></svg>", !1, !0, !1);
function Hc(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			Lc(),
			Rc(),
			zc(),
			Bc(),
			Vc()
		];
	} }));
}
Hc.displayName = "CalendarMinus2";
//#endregion
//#region src/icons/calendar-minus.tsx
var Uc = /*#__PURE__*/ m("<svg><path d=\"M21 15V6a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14c0 1.1.9 2 2 2h8\"></svg>", !1, !0, !1), Wc = /*#__PURE__*/ m("<svg><path d=\"M8 2v4\"></svg>", !1, !0, !1), Gc = /*#__PURE__*/ m("<svg><path d=\"M16 2v4\"></svg>", !1, !0, !1), Kc = /*#__PURE__*/ m("<svg><path d=\"M3 10h18\"></svg>", !1, !0, !1), qc = /*#__PURE__*/ m("<svg><path d=\"M16 19h6\"></svg>", !1, !0, !1);
function Jc(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			Uc(),
			Wc(),
			Gc(),
			Kc(),
			qc()
		];
	} }));
}
Jc.displayName = "CalendarMinus";
//#endregion
//#region src/icons/calendar-plus-2.tsx
var Yc = /*#__PURE__*/ m("<svg><path d=\"M5 4h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6c0-1.1.9-2 2-2\"></svg>", !1, !0, !1), Xc = /*#__PURE__*/ m("<svg><path d=\"M8 2v4\"></svg>", !1, !0, !1), Zc = /*#__PURE__*/ m("<svg><path d=\"M16 2v4\"></svg>", !1, !0, !1), Qc = /*#__PURE__*/ m("<svg><path d=\"M3 10h18\"></svg>", !1, !0, !1), $c = /*#__PURE__*/ m("<svg><path d=\"M10 16h4\"></svg>", !1, !0, !1), el = /*#__PURE__*/ m("<svg><path d=\"M12 14v4\"></svg>", !1, !0, !1);
function tl(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			Yc(),
			Xc(),
			Zc(),
			Qc(),
			$c(),
			el()
		];
	} }));
}
tl.displayName = "CalendarPlus2";
//#endregion
//#region src/icons/calendar-plus.tsx
var nl = /*#__PURE__*/ m("<svg><path d=\"M21 12V6a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14c0 1.1.9 2 2 2h8\"></svg>", !1, !0, !1), rl = /*#__PURE__*/ m("<svg><path d=\"M8 2v4\"></svg>", !1, !0, !1), il = /*#__PURE__*/ m("<svg><path d=\"M16 2v4\"></svg>", !1, !0, !1), al = /*#__PURE__*/ m("<svg><path d=\"M3 10h18\"></svg>", !1, !0, !1), ol = /*#__PURE__*/ m("<svg><path d=\"M16 19h6\"></svg>", !1, !0, !1), sl = /*#__PURE__*/ m("<svg><path d=\"M19 16v6\"></svg>", !1, !0, !1);
function cl(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			nl(),
			rl(),
			il(),
			al(),
			ol(),
			sl()
		];
	} }));
}
cl.displayName = "CalendarPlus";
//#endregion
//#region src/icons/calendar-range.tsx
var ll = /*#__PURE__*/ m("<svg><rect width=18 height=18 x=3 y=3 rx=2></svg>", !1, !0, !1), ul = /*#__PURE__*/ m("<svg><path d=\"M8 2v3\"></svg>", !1, !0, !1), dl = /*#__PURE__*/ m("<svg><path d=\"M16 2v3\"></svg>", !1, !0, !1), fl = /*#__PURE__*/ m("<svg><path d=\"M3 9h18\"></svg>", !1, !0, !1), pl = /*#__PURE__*/ m("<svg><path d=\"M7.01 13H7\"></svg>", !1, !0, !1), ml = /*#__PURE__*/ m("<svg><path d=\"M17.01 17H17\"></svg>", !1, !0, !1), hl = /*#__PURE__*/ m("<svg><path d=\"M11 13h6\"></svg>", !1, !0, !1), gl = /*#__PURE__*/ m("<svg><path d=\"M7 17h6\"></svg>", !1, !0, !1);
function _l(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			ll(),
			ul(),
			dl(),
			fl(),
			pl(),
			ml(),
			hl(),
			gl()
		];
	} }));
}
_l.displayName = "CalendarRange";
//#endregion
//#region src/icons/calendar-search.tsx
var vl = /*#__PURE__*/ m("<svg><path d=\"M21 11V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14c0 1.1.9 2 2 2h7\"></svg>", !1, !0, !1), yl = /*#__PURE__*/ m("<svg><path d=\"M8 2v3\"></svg>", !1, !0, !1), bl = /*#__PURE__*/ m("<svg><path d=\"M16 2v3\"></svg>", !1, !0, !1), xl = /*#__PURE__*/ m("<svg><path d=\"M3 9h18\"></svg>", !1, !0, !1), Sl = /*#__PURE__*/ m("<svg><circle cx=18 cy=17 r=3></svg>", !1, !0, !1), Cl = /*#__PURE__*/ m("<svg><path d=\"M20.5 19.5 22 21\"></svg>", !1, !0, !1);
function wl(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			vl(),
			yl(),
			bl(),
			xl(),
			Sl(),
			Cl()
		];
	} }));
}
wl.displayName = "CalendarSearch";
//#endregion
//#region src/icons/calendar-x.tsx
var Tl = /*#__PURE__*/ m("<svg><path d=\"M19 4H5a2 2 0 0 0-2 2v14c0 1.1.9 2 2 2h14a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2\"></svg>", !1, !0, !1), El = /*#__PURE__*/ m("<svg><path d=\"M8 2v4\"></svg>", !1, !0, !1), Dl = /*#__PURE__*/ m("<svg><path d=\"M16 2v4\"></svg>", !1, !0, !1), Ol = /*#__PURE__*/ m("<svg><path d=\"M3 10h18\"></svg>", !1, !0, !1), kl = /*#__PURE__*/ m("<svg><path d=\"m10 14 4 4\"></svg>", !1, !0, !1), Al = /*#__PURE__*/ m("<svg><path d=\"m10 18 4-4\"></svg>", !1, !0, !1);
function jl(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			Tl(),
			El(),
			Dl(),
			Ol(),
			kl(),
			Al()
		];
	} }));
}
jl.displayName = "CalendarX";
//#endregion
//#region src/icons/calendar.tsx
var Ml = /*#__PURE__*/ m("<svg><rect width=18 height=18 x=3 y=4 rx=2></svg>", !1, !0, !1), Nl = /*#__PURE__*/ m("<svg><path d=\"M8 2v4\"></svg>", !1, !0, !1), Pl = /*#__PURE__*/ m("<svg><path d=\"M16 2v4\"></svg>", !1, !0, !1), Fl = /*#__PURE__*/ m("<svg><path d=\"M3 10h18\"></svg>", !1, !0, !1);
function Il(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			Ml(),
			Nl(),
			Pl(),
			Fl()
		];
	} }));
}
Il.displayName = "Calendar";
//#endregion
//#region src/icons/candy.tsx
var Ll = /*#__PURE__*/ m("<svg><path d=\"M6.86 21.85a4.2 4.2 0 0 0-2.32-1.18l-1-.16a.1.1 0 0 1-.04-.05l-.1-.86a4 4 0 0 0-1.13-2.33c-.25-.26-.06-.68.3-.68l4.1.03a1 1 0 0 1 1 1l-.1 3.96c0 .36-.45.53-.71.27Z\"></svg>", !1, !0, !1), Rl = /*#__PURE__*/ m("<svg><path d=\"M10 8.5v9\"></svg>", !1, !0, !1), zl = /*#__PURE__*/ m("<svg><rect width=8.42 height=12.61 rx=4.21 transform=\"matrix(.7071 .7071 -.72774 .68586 13.61 4.7)\"></svg>", !1, !0, !1), Bl = /*#__PURE__*/ m("<svg><path d=\"M21.73 6.73A4 4 0 0 1 20.6 4.4l-.1-.86a.1.1 0 0 0-.04-.05l-1-.16a4.2 4.2 0 0 1-2.32-1.18c-.26-.26-.7-.09-.72.27l-.1 3.95a1 1 0 0 0 1.01 1.01l4.1.03c.36 0 .55-.42.3-.68Z\"></svg>", !1, !0, !1), Vl = /*#__PURE__*/ m("<svg><path d=\"M14 6.5v9\"></svg>", !1, !0, !1);
function Hl(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			Ll(),
			Rl(),
			zl(),
			Bl(),
			Vl()
		];
	} }));
}
Hl.displayName = "Candy";
//#endregion
//#region src/icons/cannabis.tsx
var Ul = /*#__PURE__*/ m("<svg><path d=\"M12.01 2.01C10.1 3.98 9.82 7.36 9.97 8.9q0 0 0 0 .05.14.03.1C8.97 7.85 5.79 6 3.05 6a.1.1 0 0 0-.05.05c.11 2.65 2.68 4.87 3.92 5.9q.02.04-.02.05A6.1 6.1 0 0 0 2 14.95q0 .05.03.07c1 .5 2.97.97 5.9.98q.03.01.02.05C6.5 18.48 6.97 18.03 6 20.93q0 .06.05.07c.71-.04 4.44-.58 5.9-2.96a.03.03 0 0 1 .06 0c1.46 2.38 5.32 3.03 6.03 3.07q.06-.01.05-.07c-.96-2.9-.63-2.56-2.08-5q-.01-.03.02-.04c2.93 0 4.9-.49 5.9-.98a.1.1 0 0 0 .02-.07A6.1 6.1 0 0 0 17.08 12q-.05-.02-.02-.05c1.25-.9 3.74-3.15 3.98-5.87a.1.1 0 0 0-.05-.05c-2.66-.14-5.77 1.79-6.93 2.91a.03.03 0 0 1-.05-.02c.12-1.6-.06-5-1.93-6.9a.1.1 0 0 0-.07 0Z\"></svg>", !1, !0, !1), Wl = /*#__PURE__*/ m("<svg><path d=\"M12 18.5V22\"></svg>", !1, !0, !1);
function Gl(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [Ul(), Wl()];
	} }));
}
Gl.displayName = "Cannabis";
//#endregion
//#region src/icons/captions-off.tsx
var Kl = /*#__PURE__*/ m("<svg><path d=\"M21 15.5V7a2 2 0 0 0-2-2h-8.5M19 19H5a2 2 0 0 1-2-2V7c0-1.1.9-2 2-2\"></svg>", !1, !0, !1), ql = /*#__PURE__*/ m("<svg><path d=\"M7 11h2\"></svg>", !1, !0, !1), Jl = /*#__PURE__*/ m("<svg><path d=\"M16.5 11h.5\"></svg>", !1, !0, !1), Yl = /*#__PURE__*/ m("<svg><path d=\"M7 15h4\"></svg>", !1, !0, !1), Xl = /*#__PURE__*/ m("<svg><path d=\"m2 2 20 20\"></svg>", !1, !0, !1);
function Zl(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			Kl(),
			ql(),
			Jl(),
			Yl(),
			Xl()
		];
	} }));
}
Zl.displayName = "CaptionsOff";
//#endregion
//#region src/icons/captions.tsx
var Ql = /*#__PURE__*/ m("<svg><path d=\"M5 19h14a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v10c0 1.1.9 2 2 2Z\"></svg>", !1, !0, !1), $l = /*#__PURE__*/ m("<svg><path d=\"M7 11h2\"></svg>", !1, !0, !1), eu = /*#__PURE__*/ m("<svg><path d=\"M15 15h2\"></svg>", !1, !0, !1), tu = /*#__PURE__*/ m("<svg><path d=\"M13 11h4\"></svg>", !1, !0, !1), nu = /*#__PURE__*/ m("<svg><path d=\"M7 15h4\"></svg>", !1, !0, !1);
function ru(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			Ql(),
			$l(),
			eu(),
			tu(),
			nu()
		];
	} }));
}
ru.displayName = "Captions";
//#endregion
//#region src/icons/car-front.tsx
var iu = /*#__PURE__*/ m("<svg><rect width=18 height=8 x=3 y=10 rx=2></svg>", !1, !0, !1), au = /*#__PURE__*/ m("<svg><path d=\"m19 10-1.5-3.74A2 2 0 0 0 15.65 5h-7.3A2 2 0 0 0 6.5 6.26L5 10\"></svg>", !1, !0, !1), ou = /*#__PURE__*/ m("<svg><path d=\"M5 10 3 7\"></svg>", !1, !0, !1), su = /*#__PURE__*/ m("<svg><path d=\"m19 10 2-3\"></svg>", !1, !0, !1), cu = /*#__PURE__*/ m("<svg><path d=\"M5 18v2\"></svg>", !1, !0, !1), lu = /*#__PURE__*/ m("<svg><path d=\"M19 18v2\"></svg>", !1, !0, !1), uu = /*#__PURE__*/ m("<svg><path d=\"M7.01 14H7\"></svg>", !1, !0, !1), du = /*#__PURE__*/ m("<svg><path d=\"M17.01 14H17\"></svg>", !1, !0, !1);
function fu(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			iu(),
			au(),
			ou(),
			su(),
			cu(),
			lu(),
			uu(),
			du()
		];
	} }));
}
fu.displayName = "CarFront";
//#endregion
//#region src/icons/car-taxi-front.tsx
var pu = /*#__PURE__*/ m("<svg><rect width=18 height=8 x=3 y=10 rx=2></svg>", !1, !0, !1), mu = /*#__PURE__*/ m("<svg><path d=\"m19 10-1.5-3.74A2 2 0 0 0 15.65 5h-7.3A2 2 0 0 0 6.5 6.26L5 10\"></svg>", !1, !0, !1), hu = /*#__PURE__*/ m("<svg><path d=\"M5 10 3 7\"></svg>", !1, !0, !1), gu = /*#__PURE__*/ m("<svg><path d=\"m19 10 2-3\"></svg>", !1, !0, !1), _u = /*#__PURE__*/ m("<svg><path d=\"M5 18v2\"></svg>", !1, !0, !1), vu = /*#__PURE__*/ m("<svg><path d=\"M19 18v2\"></svg>", !1, !0, !1), yu = /*#__PURE__*/ m("<svg><path d=\"M7.01 14H7\"></svg>", !1, !0, !1), bu = /*#__PURE__*/ m("<svg><path d=\"M17.01 14H17\"></svg>", !1, !0, !1), xu = /*#__PURE__*/ m("<svg><path d=\"M10 2h4\"></svg>", !1, !0, !1);
function Su(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			pu(),
			mu(),
			hu(),
			gu(),
			_u(),
			vu(),
			yu(),
			bu(),
			xu()
		];
	} }));
}
Su.displayName = "CarTaxiFront";
//#endregion
//#region src/icons/caravan.tsx
var Cu = /*#__PURE__*/ m("<svg><path d=\"M18 19V9a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v8c0 1.1.9 2 2 2h2m12 0h-8m8 0h3a1 1 0 0 0 1-1v-1\"></svg>", !1, !0, !1), wu = /*#__PURE__*/ m("<svg><circle cx=8 cy=19 r=2></svg>", !1, !0, !1), Tu = /*#__PURE__*/ m("<svg><path d=\"M14 19v-9a1 1 0 0 0-1-1h-2a1 1 0 0 0-1 1v9\"></svg>", !1, !0, !1), Eu = /*#__PURE__*/ m("<svg><path d=\"M2 9h3a1 1 0 0 1 1 1v2a1 1 0 0 1-1 1H2\"></svg>", !1, !0, !1);
function Du(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			Cu(),
			wu(),
			Tu(),
			Eu()
		];
	} }));
}
Du.displayName = "Caravan";
//#endregion
//#region src/icons/carrot.tsx
var Ou = /*#__PURE__*/ m("<svg><path d=\"m3.75 21.68 10.2-5.07a5.1 5.1 0 0 0 1.3-8.14 4.94 4.94 0 0 0-8 1.42L2.4 20.32c-.4.87.5 1.78 1.35 1.36Z\"></svg>", !1, !0, !1), ku = /*#__PURE__*/ m("<svg><path d=\"m15.38 8.6 4.36-.9a2.06 2.06 0 0 1 2.45 2.24c-.16 1.6-2 2.4-3.27 1.42zm0 0L12.8 5.3a2.08 2.08 0 0 1 1.48-3.38 2.1 2.1 0 0 1 2.12 2.6z\"></svg>", !1, !0, !1), Au = /*#__PURE__*/ m("<svg><path d=\"m6 14 1.5 1.5\"></svg>", !1, !0, !1), ju = /*#__PURE__*/ m("<svg><path d=\"m14 16-2-2.5\"></svg>", !1, !0, !1);
function Mu(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			Ou(),
			ku(),
			Au(),
			ju()
		];
	} }));
}
Mu.displayName = "Carrot";
//#endregion
//#region src/icons/cassette-tape.tsx
var Nu = /*#__PURE__*/ m("<svg><path d=\"M4 20h16a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v12c0 1.1.9 2 2 2Z\"></svg>", !1, !0, !1), Pu = /*#__PURE__*/ m("<svg><path d=\"M10 10a2 2 0 1 1-4 0 2 2 0 0 1 4 0Z\"></svg>", !1, !0, !1), Fu = /*#__PURE__*/ m("<svg><path d=\"M18 10a2 2 0 1 1-4 0 2 2 0 0 1 4 0Z\"></svg>", !1, !0, !1), Iu = /*#__PURE__*/ m("<svg><path d=\"M8 12h8\"></svg>", !1, !0, !1), Lu = /*#__PURE__*/ m("<svg><path d=\"m6 20 .81-3.24a1 1 0 0 1 .97-.76h8.44a1 1 0 0 1 .97.76L18 20\"></svg>", !1, !0, !1);
function Ru(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			Nu(),
			Pu(),
			Fu(),
			Iu(),
			Lu()
		];
	} }));
}
Ru.displayName = "CassetteTape";
//#endregion
//#region src/icons/castle.tsx
var zu = /*#__PURE__*/ m("<svg><path d=\"M2 11h20M2 11v8c0 1.1.9 2 2 2h16a2 2 0 0 0 2-2v-8M2 11V9m20 2V9\"></svg>", !1, !0, !1), Bu = /*#__PURE__*/ m("<svg><path d=\"M6 5h12M6 5v6h12V5M6 5V3m12 2V3\"></svg>", !1, !0, !1), Vu = /*#__PURE__*/ m("<svg><path d=\"M10 5V3\"></svg>", !1, !0, !1), Hu = /*#__PURE__*/ m("<svg><path d=\"M14 5V3\"></svg>", !1, !0, !1), Uu = /*#__PURE__*/ m("<svg><path d=\"M15 21v-3a3 3 0 1 0-6 0v3\"></svg>", !1, !0, !1);
function Wu(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			zu(),
			Bu(),
			Vu(),
			Hu(),
			Uu()
		];
	} }));
}
Wu.displayName = "Castle";
//#endregion
//#region src/icons/cat.tsx
var Gu = /*#__PURE__*/ m("<svg><path d=\"m3.97 10.25-.85-6.02c-.07-.5.24-.97.74-1.01 1.45-.12 3.85.2 6.11 2.12q.03.03.06 0c.53-.32 2-.75 3.94.01h.05c1.08-1.08 3.7-2.84 6.25-2.22.44.1.69.55.62 1l-.86 6.16q-.02.22.03.42c3.68 14.2-20.73 13.24-16.15.04q.1-.25.05-.5Z\"></svg>", !1, !0, !1), Ku = /*#__PURE__*/ m("<svg><path d=\"M8.01 13H8\"></svg>", !1, !0, !1), qu = /*#__PURE__*/ m("<svg><path d=\"M16.01 13H16\"></svg>", !1, !0, !1), Ju = /*#__PURE__*/ m("<svg><path d=\"M11 17h2\"></svg>", !1, !0, !1);
function Yu(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			Gu(),
			Ku(),
			qu(),
			Ju()
		];
	} }));
}
Yu.displayName = "Cat";
//#endregion
//#region src/icons/cctv-off.tsx
var Xu = /*#__PURE__*/ m("<svg><path d=\"m2.1 9.14.93.38V9.5l.02-.02zM4.8 4.89a1 1 0 0 0-.59-1.27c-.52-.2-1.1.07-1.3.59l.95.34zm-1.62 7.17-.4.91zm12.65 3.91a1 1 0 0 0-.52-1.3c-.5-.22-1.1.01-1.32.52l.92.4zm-2.5.28.41-.91zM2.12 9.14l.94.34 1.74-4.59-.94-.34-.94-.34-1.74 4.58zm1.06 2.92.4-.92c-.54-.23-.85-.9-.54-1.62l-.92-.38-.92-.4a3.15 3.15 0 0 0 1.58 4.23zm11.73 3.52-.92-.4a.3.3 0 0 1-.14.15q-.1.02-.1 0l-.41.92-.4.92a2.24 2.24 0 0 0 2.89-1.2zm-1.57.67.4-.92-10.17-4.2-.4.93-.38.92 10.16 4.2z\"></svg>", !1, !0, !1), Zu = /*#__PURE__*/ m("<svg><path d=\"M10.9 3.8c-.5-.22-1.1 0-1.32.51-.22.5 0 1.1.51 1.31l.41-.91zm6.35 3.8-.4.91zm.52 1.46-.92-.39zm-2 2.05c-.21.5.02 1.09.53 1.3.5.22 1.1-.01 1.32-.52l-.92-.39zM10.5 4.7l-.4.91 6.74 2.9.4-.92.41-.92-6.74-2.89zm7.27 4.35-.92-.39-1.07 2.44.92.39.92.4 1.07-2.45zm-.52-1.46-.4.91v.01l.02.02q.01.04-.02.13l.92.4.92.38c.46-1.03.07-2.3-1.04-2.77z\"></svg>", !1, !0, !1), Qu = /*#__PURE__*/ m("<svg><path d=\"m20.34 14.5 1.6-3.62-.01-.02-5.1.34\"></svg>", !1, !0, !1), $u = /*#__PURE__*/ m("<svg><path d=\"M2 21v-4\"></svg>", !1, !0, !1), ed = /*#__PURE__*/ m("<svg><path d=\"M2 19h3.35a1 1 0 0 0 .91-.6L8 14.5\"></svg>", !1, !0, !1), td = /*#__PURE__*/ m("<svg><path d=\"M7.01 8.5H7\"></svg>", !1, !0, !1), nd = /*#__PURE__*/ m("<svg><path d=\"m2 2 20 20\"></svg>", !1, !0, !1);
function rd(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			Xu(),
			Zu(),
			Qu(),
			$u(),
			ed(),
			td(),
			nd()
		];
	} }));
}
rd.displayName = "CctvOff";
//#endregion
//#region src/icons/cctv.tsx
var id = /*#__PURE__*/ m("<svg><path d=\"m3.17 12.06-.4.91zM2.1 9.14l.92.38V9.5l.02-.02zm12.79 6.44.92.4zm-1.57.67.4-.91zm3.92-8.65-.4.91zm.52 1.46-.92-.39zM7 3.2l.4-.91zM3.85 4.55l-.92-.39-.01.02-.01.03zM6.99 3.2l-.4.92 10.25 4.4.4-.92.41-.92L7.4 2.28zm10.78 5.86-.92-.39-2.87 6.52.92.4.92.38 2.87-6.52zm-4.44 7.2.4-.93-10.17-4.2-.4.93-.38.92 10.16 4.2zM2.1 9.13l.94.34 1.74-4.59-.94-.34-.94-.34-1.74 4.58zm1.06 2.92.4-.92c-.54-.23-.85-.9-.54-1.62l-.92-.38-.92-.4a3.15 3.15 0 0 0 1.58 4.23zm11.73 3.52-.92-.4a.3.3 0 0 1-.14.15q-.1.02-.1 0l-.41.92-.4.92a2.24 2.24 0 0 0 2.89-1.2zm2.35-7.98-.4.91v.01l.02.02q.01.04-.02.13l.92.4.92.38c.46-1.03.07-2.3-1.04-2.77zM6.99 3.2l.4-.91a3.47 3.47 0 0 0-4.46 1.87l.92.39.92.39c.34-.78 1.2-1.09 1.81-.82z\"></svg>", !1, !0, !1), ad = /*#__PURE__*/ m("<svg><path d=\"m15.9 13.33 3.22 3.88h.02l2.8-6.33-.01-.02-5.1.34\"></svg>", !1, !0, !1), od = /*#__PURE__*/ m("<svg><path d=\"M2 21v-4\"></svg>", !1, !0, !1), sd = /*#__PURE__*/ m("<svg><path d=\"M2 19h3.35a1 1 0 0 0 .91-.6L8 14.5\"></svg>", !1, !0, !1), cd = /*#__PURE__*/ m("<svg><path d=\"M7.01 8.5H7\"></svg>", !1, !0, !1);
function ld(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			id(),
			ad(),
			od(),
			sd(),
			cd()
		];
	} }));
}
ld.displayName = "Cctv";
//#endregion
//#region src/icons/chart-candlestick.tsx
var ud = /*#__PURE__*/ m("<svg><path d=\"M3 3v16c0 1.1.9 2 2 2h16\"></svg>", !1, !0, !1), dd = /*#__PURE__*/ m("<svg><rect width=4 height=6 x=7 y=9 rx=1></svg>", !1, !0, !1), fd = /*#__PURE__*/ m("<svg><rect width=4 height=8 x=15 y=5 rx=1></svg>", !1, !0, !1), pd = /*#__PURE__*/ m("<svg><path d=\"M17 5V3\"></svg>", !1, !0, !1), md = /*#__PURE__*/ m("<svg><path d=\"M17 13v3\"></svg>", !1, !0, !1), hd = /*#__PURE__*/ m("<svg><path d=\"M9 15v2\"></svg>", !1, !0, !1), gd = /*#__PURE__*/ m("<svg><path d=\"M9 9V5\"></svg>", !1, !0, !1);
function _d(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			ud(),
			dd(),
			fd(),
			pd(),
			md(),
			hd(),
			gd()
		];
	} }));
}
_d.displayName = "ChartCandlestick";
//#endregion
//#region src/icons/chart-gantt.tsx
var vd = /*#__PURE__*/ m("<svg><path d=\"M3 3v16c0 1.1.9 2 2 2h16\"></svg>", !1, !0, !1), yd = /*#__PURE__*/ m("<svg><path d=\"M10 6h8\"></svg>", !1, !0, !1), bd = /*#__PURE__*/ m("<svg><path d=\"M8 11h7\"></svg>", !1, !0, !1), xd = /*#__PURE__*/ m("<svg><path d=\"M12 16h6\"></svg>", !1, !0, !1);
function Sd(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			vd(),
			yd(),
			bd(),
			xd()
		];
	} }));
}
Sd.displayName = "ChartGantt";
//#endregion
//#region src/icons/chart-line.tsx
var Cd = /*#__PURE__*/ m("<svg><path d=\"M3 3v16c0 1.1.9 2 2 2h16\"></svg>", !1, !0, !1), wd = /*#__PURE__*/ m("<svg><path d=\"m7 13 3.53-3.98h.03l4.7 4.96h.03L20 8\"></svg>", !1, !0, !1);
function Td(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [Cd(), wd()];
	} }));
}
Td.displayName = "ChartLine";
//#endregion
//#region src/icons/chart-network.tsx
var Ed = /*#__PURE__*/ m("<svg><path d=\"M3 3v16c0 1.1.9 2 2 2h16\"></svg>", !1, !0, !1), Dd = /*#__PURE__*/ m("<svg><circle cx=12 cy=6 r=2></svg>", !1, !0, !1), Od = /*#__PURE__*/ m("<svg><circle cx=16 cy=12 r=2></svg>", !1, !0, !1), kd = /*#__PURE__*/ m("<svg><circle cx=9 cy=15 r=2></svg>", !1, !0, !1), Ad = /*#__PURE__*/ m("<svg><path d=\"m20 4-6 1.5\"></svg>", !1, !0, !1), jd = /*#__PURE__*/ m("<svg><path d=\"m13 8 1.5 2.5\"></svg>", !1, !0, !1), Md = /*#__PURE__*/ m("<svg><path d=\"m14 13-3 1\"></svg>", !1, !0, !1);
function Nd(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			Ed(),
			Dd(),
			Od(),
			kd(),
			Ad(),
			jd(),
			Md()
		];
	} }));
}
Nd.displayName = "ChartNetwork";
//#endregion
//#region src/icons/chart-quadrant.tsx
var Pd = /*#__PURE__*/ m("<svg><path d=\"M3 3v16c0 1.1.9 2 2 2h16\"></svg>", !1, !0, !1), Fd = /*#__PURE__*/ m("<svg><path d=\"M13 3v18\"></svg>", !1, !0, !1), Id = /*#__PURE__*/ m("<svg><path d=\"M3 12h18\"></svg>", !1, !0, !1), Ld = /*#__PURE__*/ m("<svg><circle cx=7.5 cy=7.5 r=0.5></svg>", !1, !0, !1), Rd = /*#__PURE__*/ m("<svg><circle cx=17.5 cy=5.5 r=0.5></svg>", !1, !0, !1), zd = /*#__PURE__*/ m("<svg><circle cx=7.5 cy=16.5 r=0.5></svg>", !1, !0, !1), Bd = /*#__PURE__*/ m("<svg><circle cx=19.5 cy=16.5 r=0.5></svg>", !1, !0, !1);
function Vd(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			Pd(),
			Fd(),
			Id(),
			Ld(),
			Rd(),
			zd(),
			Bd()
		];
	} }));
}
Vd.displayName = "ChartQuadrant";
//#endregion
//#region src/icons/chart-scatter.tsx
var Hd = /*#__PURE__*/ m("<svg><path d=\"M3 3v16c0 1.1.9 2 2 2h16\"></svg>", !1, !0, !1), Ud = /*#__PURE__*/ m("<svg><circle cx=18.5 cy=5.5 r=0.5></svg>", !1, !0, !1), Wd = /*#__PURE__*/ m("<svg><circle cx=7.5 cy=16.5 r=0.5></svg>", !1, !0, !1), Gd = /*#__PURE__*/ m("<svg><circle cx=12.5 cy=11.5 r=0.5></svg>", !1, !0, !1), Kd = /*#__PURE__*/ m("<svg><circle cx=17.5 cy=15.5 r=0.5></svg>", !1, !0, !1), qd = /*#__PURE__*/ m("<svg><circle cx=7.5 cy=7.5 r=0.5></svg>", !1, !0, !1);
function Jd(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			Hd(),
			Ud(),
			Wd(),
			Gd(),
			Kd(),
			qd()
		];
	} }));
}
Jd.displayName = "ChartScatter";
//#endregion
//#region src/icons/chart-spline.tsx
var Yd = /*#__PURE__*/ m("<svg><path d=\"M3 3v16c0 1.1.9 2 2 2h16\"></svg>", !1, !0, !1), Xd = /*#__PURE__*/ m("<svg><path d=\"M7 16c0-2.5 1.5-10.5 6-5 2.92 3.57 5.33-3.17 5-6\"></svg>", !1, !0, !1);
function Zd(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [Yd(), Xd()];
	} }));
}
Zd.displayName = "ChartSpline";
//#endregion
//#region src/icons/chat-bubble-left-right.tsx
var Qd = /*#__PURE__*/ m("<svg><path d=\"M18 7.9V5.57A1.6 1.6 0 0 0 16.4 4H3.6C2.72 4 2 4.7 2 5.57v11.04c0 .32.37.5.64.31l2.94-2.14q.42-.3.95-.3H8\"></svg>", !1, !0, !1), $d = /*#__PURE__*/ m("<svg><path d=\"M15 17.67H9.4c-.77 0-1.4-.65-1.4-1.45V9.45C8 8.65 8.63 8 9.4 8h11.2c.77 0 1.4.65 1.4 1.45v10.19c0 .3-.33.47-.56.29l-2.57-1.98a1.4 1.4 0 0 0-.83-.28z\"></svg>", !1, !0, !1), ef = /*#__PURE__*/ m("<svg><path d=\"M12 11h6\"></svg>", !1, !0, !1), tf = /*#__PURE__*/ m("<svg><path d=\"M12 14h4\"></svg>", !1, !0, !1);
function nf(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			Qd(),
			$d(),
			ef(),
			tf()
		];
	} }));
}
nf.displayName = "ChatBubbleLeftRight";
//#endregion
//#region src/icons/chat.tsx
var rf = /*#__PURE__*/ m("<svg><path d=\"M2 6c0-1.1.9-2 2-2h16a2 2 0 0 1 2 2v9.3a2 2 0 0 1-2 2H7.66a2 2 0 0 0-1.19.4L2.8 20.4A.5.5 0 0 1 2 20z\"></svg>", !1, !0, !1), af = /*#__PURE__*/ m("<svg><path d=\"M6 8h11\"></svg>", !1, !0, !1), of = /*#__PURE__*/ m("<svg><path d=\"M6 13h9\"></svg>", !1, !0, !1);
function sf(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			rf(),
			af(),
			of()
		];
	} }));
}
sf.displayName = "Chat";
//#endregion
//#region src/icons/check-check.tsx
var cf = /*#__PURE__*/ m("<svg><path d=\"m2 11.61 5.28 5.24c.2.2.55.2.75 0L19 5.5\"></svg>", !1, !0, !1), lf = /*#__PURE__*/ m("<svg><path d=\"m22 9-7.65 8.12a.5.5 0 0 1-.71.02L13 16.5\"></svg>", !1, !0, !1);
function uf(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [cf(), lf()];
	} }));
}
uf.displayName = "CheckCheck";
//#endregion
//#region src/icons/check.tsx
var df = /*#__PURE__*/ m("<svg><path d=\"m4 11.61 5.28 5.24c.2.2.55.2.75 0L20 6\"></svg>", !1, !0, !1);
function ff(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return df();
	} }));
}
ff.displayName = "Check";
//#endregion
//#region src/icons/chef-hat.tsx
var pf = /*#__PURE__*/ m("<svg><path d=\"M5.63 11.88A4.2 4.2 0 0 1 3 8a4 4 0 0 1 4-4h1.21q.28-.02.44-.24a4.06 4.06 0 0 1 6.7 0q.16.23.44.24H17a4 4 0 0 1 4 4c0 1.73-1.1 3.3-2.63 3.88a.6.6 0 0 0-.37.5V19a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2v-6.61a.6.6 0 0 0-.37-.5Z\"></svg>", !1, !0, !1), mf = /*#__PURE__*/ m("<svg><path d=\"M6 16h12\"></svg>", !1, !0, !1), hf = /*#__PURE__*/ m("<svg><path d=\"M10 11v5\"></svg>", !1, !0, !1), gf = /*#__PURE__*/ m("<svg><path d=\"M14 11v5\"></svg>", !1, !0, !1);
function _f(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			pf(),
			mf(),
			hf(),
			gf()
		];
	} }));
}
_f.displayName = "ChefHat";
//#endregion
//#region src/icons/cherry.tsx
var vf = /*#__PURE__*/ m("<svg><path d=\"M6.99 13.59c-6.72-3.36-6.55 8.83-.1 8.4h.21c6.46.43 6.63-11.76-.09-8.4z\"></svg>", !1, !0, !1), yf = /*#__PURE__*/ m("<svg><path d=\"M7 13.5C8.67 12 12 7.6 12 2\"></svg>", !1, !0, !1), bf = /*#__PURE__*/ m("<svg><path d=\"M17 13.5C16.33 10.33 14 5 12 2\"></svg>", !1, !0, !1), xf = /*#__PURE__*/ m("<svg><path d=\"M21.98 7C17.5 8 13.02 4.53 12 2.03l.01-.03c4.48-.98 8.96 2.5 9.97 4.99z\"></svg>", !1, !0, !1), Sf = /*#__PURE__*/ m("<svg><path d=\"M16.99 13.59c-6.72-3.36-6.55 8.83-.1 8.4h.21c6.46.43 6.63-11.76-.09-8.4z\"></svg>", !1, !0, !1);
function Cf(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			vf(),
			yf(),
			bf(),
			xf(),
			Sf()
		];
	} }));
}
Cf.displayName = "Cherry";
//#endregion
//#region src/icons/chevron-down.tsx
var wf = /*#__PURE__*/ m("<svg><path d=\"m6 9 5.65 5.65c.2.2.5.2.7 0L18 9\"></svg>", !1, !0, !1);
function Tf(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return wf();
	} }));
}
Tf.displayName = "ChevronDown";
//#endregion
//#region src/icons/chevron-left.tsx
var Ef = /*#__PURE__*/ m("<svg><path d=\"m15 6-5.85 5.65c-.2.2-.2.5 0 .7L15 18\"></svg>", !1, !0, !1);
function Df(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return Ef();
	} }));
}
Df.displayName = "ChevronLeft";
//#endregion
//#region src/icons/chevron-right.tsx
var Of = /*#__PURE__*/ m("<svg><path d=\"m9 6 5.85 5.65c.2.2.2.5 0 .7L9 18\"></svg>", !1, !0, !1);
function kf(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return Of();
	} }));
}
kf.displayName = "ChevronRight";
//#endregion
//#region src/icons/chevron-up.tsx
var Af = /*#__PURE__*/ m("<svg><path d=\"m6 15 5.65-5.65c.2-.2.5-.2.7 0L18 15\"></svg>", !1, !0, !1);
function jf(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return Af();
	} }));
}
jf.displayName = "ChevronUp";
//#endregion
//#region src/icons/chevrons-down-up.tsx
var Mf = /*#__PURE__*/ m("<svg><path d=\"m7 4 4.7 4.87a.4.4 0 0 0 .6 0L17 4\"></svg>", !1, !0, !1), Nf = /*#__PURE__*/ m("<svg><path d=\"m7 20 4.65-4.65c.2-.2.5-.2.7 0L17 20\"></svg>", !1, !0, !1);
function Pf(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [Mf(), Nf()];
	} }));
}
Pf.displayName = "ChevronsDownUp";
//#endregion
//#region src/icons/chevrons-down.tsx
var Ff = /*#__PURE__*/ m("<svg><path d=\"m7 6 4.7 4.87a.4.4 0 0 0 .6 0L17 6\"></svg>", !1, !0, !1), If = /*#__PURE__*/ m("<svg><path d=\"m7 13 4.7 4.87a.4.4 0 0 0 .6 0L17 13\"></svg>", !1, !0, !1);
function Lf(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [Ff(), If()];
	} }));
}
Lf.displayName = "ChevronsDown";
//#endregion
//#region src/icons/chevrons-left-right.tsx
var Rf = /*#__PURE__*/ m("<svg><path d=\"m15 7 4.87 4.7a.4.4 0 0 1 0 .6L15 17\"></svg>", !1, !0, !1), zf = /*#__PURE__*/ m("<svg><path d=\"m9 7-4.87 4.7a.4.4 0 0 0 0 .6L9 17\"></svg>", !1, !0, !1);
function Bf(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [Rf(), zf()];
	} }));
}
Bf.displayName = "ChevronsLeftRight";
//#endregion
//#region src/icons/chevrons-left.tsx
var Vf = /*#__PURE__*/ m("<svg><path d=\"m18 7-4.87 4.7a.4.4 0 0 0 0 .6L18 17\"></svg>", !1, !0, !1), Hf = /*#__PURE__*/ m("<svg><path d=\"m11 7-4.87 4.7a.4.4 0 0 0 0 .6L11 17\"></svg>", !1, !0, !1);
function Uf(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [Vf(), Hf()];
	} }));
}
Uf.displayName = "ChevronsLeft";
//#endregion
//#region src/icons/chevrons-right.tsx
var Wf = /*#__PURE__*/ m("<svg><path d=\"m6 7 4.87 4.7a.4.4 0 0 1 0 .6L6 17\"></svg>", !1, !0, !1), Gf = /*#__PURE__*/ m("<svg><path d=\"m13 7 4.87 4.7a.4.4 0 0 1 0 .6L13 17\"></svg>", !1, !0, !1);
function Kf(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [Wf(), Gf()];
	} }));
}
Kf.displayName = "ChevronsRight";
//#endregion
//#region src/icons/chevrons-up-down.tsx
var qf = /*#__PURE__*/ m("<svg><path d=\"m7 9 4.65-4.65c.2-.2.5-.2.7 0L17 9\"></svg>", !1, !0, !1), Jf = /*#__PURE__*/ m("<svg><path d=\"m7 15 4.65 4.65c.2.2.5.2.7 0L17 15\"></svg>", !1, !0, !1);
function Yf(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [qf(), Jf()];
	} }));
}
Yf.displayName = "ChevronsUpDown";
//#endregion
//#region src/icons/chevrons-up.tsx
var Xf = /*#__PURE__*/ m("<svg><path d=\"m7 11 4.65-4.65c.2-.2.5-.2.7 0L17 11\"></svg>", !1, !0, !1), Zf = /*#__PURE__*/ m("<svg><path d=\"m7 18 4.65-4.65c.2-.2.5-.2.7 0L17 18\"></svg>", !1, !0, !1);
function Qf(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [Xf(), Zf()];
	} }));
}
Qf.displayName = "ChevronsUp";
//#endregion
//#region src/icons/cigarette-off.tsx
var $f = /*#__PURE__*/ m("<svg><path d=\"M21.5 16a.5.5 0 0 0 .5-.5V13a1 1 0 0 0-1-1\"></svg>", !1, !0, !1), ep = /*#__PURE__*/ m("<svg><path d=\"M12 12H3a1 1 0 0 0-1 1v2a1 1 0 0 0 1 1h13\"></svg>", !1, !0, !1), tp = /*#__PURE__*/ m("<svg><path d=\"M15 3c0 3 2.5 3.5 3 6\"></svg>", !1, !0, !1), np = /*#__PURE__*/ m("<svg><path d=\"M19 3c0 3 2.5 3.5 3 6\"></svg>", !1, !0, !1), rp = /*#__PURE__*/ m("<svg><path d=\"M7 12v4\"></svg>", !1, !0, !1), ip = /*#__PURE__*/ m("<svg><path d=\"m2 2 20 20\"></svg>", !1, !0, !1);
function ap(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			$f(),
			ep(),
			tp(),
			np(),
			rp(),
			ip()
		];
	} }));
}
ap.displayName = "CigaretteOff";
//#endregion
//#region src/icons/cigarette.tsx
var op = /*#__PURE__*/ m("<svg><path d=\"M21 12a1 1 0 0 1 1 1v2a1 1 0 0 1-1 1\"></svg>", !1, !0, !1), sp = /*#__PURE__*/ m("<svg><path d=\"M17 12H3a1 1 0 0 0-1 1v2a1 1 0 0 0 1 1h14\"></svg>", !1, !0, !1), cp = /*#__PURE__*/ m("<svg><path d=\"M15 3c0 3 2.5 3.5 3 6\"></svg>", !1, !0, !1), lp = /*#__PURE__*/ m("<svg><path d=\"M19 3c0 3 2.5 3.5 3 6\"></svg>", !1, !0, !1), up = /*#__PURE__*/ m("<svg><path d=\"M7 12v4\"></svg>", !1, !0, !1);
function dp(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			op(),
			sp(),
			cp(),
			lp(),
			up()
		];
	} }));
}
dp.displayName = "Cigarette";
//#endregion
//#region src/icons/circle-arrow-down.tsx
var fp = /*#__PURE__*/ m("<svg><path d=\"m8 12 3.87 3.91c.07.12.19.12.26 0L16 12\"></svg>", !1, !0, !1), pp = /*#__PURE__*/ m("<svg><path d=\"M12 15V8\"></svg>", !1, !0, !1), mp = /*#__PURE__*/ m("<svg><circle cx=12 cy=12 r=10></svg>", !1, !0, !1);
function hp(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			fp(),
			pp(),
			mp()
		];
	} }));
}
hp.displayName = "CircleArrowDown";
//#endregion
//#region src/icons/circle-arrow-left.tsx
var gp = /*#__PURE__*/ m("<svg><path d=\"m12 8-3.91 3.87c-.12.07-.12.19 0 .26L12 16\"></svg>", !1, !0, !1), _p = /*#__PURE__*/ m("<svg><path d=\"M9 12h7\"></svg>", !1, !0, !1), vp = /*#__PURE__*/ m("<svg><path d=\"M12 22a10 10 0 1 1 0-20 10 10 0 0 1 0 20\"></svg>", !1, !0, !1);
function yp(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			gp(),
			_p(),
			vp()
		];
	} }));
}
yp.displayName = "CircleArrowLeft";
//#endregion
//#region src/icons/circle-arrow-out-up-left.tsx
var bp = /*#__PURE__*/ m("<svg><path d=\"m3 3 8 8\"></svg>", !1, !0, !1), xp = /*#__PURE__*/ m("<svg><path d=\"M2 8V2.5c0-.28.22-.5.5-.5H8\"></svg>", !1, !0, !1), Sp = /*#__PURE__*/ m("<svg><path d=\"M2 12A10 10 0 1 0 12 2\"></svg>", !1, !0, !1);
function Cp(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			bp(),
			xp(),
			Sp()
		];
	} }));
}
Cp.displayName = "CircleArrowOutUpLeft";
//#endregion
//#region src/icons/circle-arrow-out-up-right.tsx
var wp = /*#__PURE__*/ m("<svg><path d=\"M16 2h5.5c.28 0 .5.22.5.5V8\"></svg>", !1, !0, !1), Tp = /*#__PURE__*/ m("<svg><path d=\"m13 11 8-8\"></svg>", !1, !0, !1), Ep = /*#__PURE__*/ m("<svg><path d=\"M22 12A10 10 0 1 1 12 2\"></svg>", !1, !0, !1);
function Dp(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			wp(),
			Tp(),
			Ep()
		];
	} }));
}
Dp.displayName = "CircleArrowOutUpRight";
//#endregion
//#region src/icons/circle-arrow-right.tsx
var Op = /*#__PURE__*/ m("<svg><path d=\"m12 8 3.91 3.87c.12.07.12.19 0 .26L12 16\"></svg>", !1, !0, !1), kp = /*#__PURE__*/ m("<svg><path d=\"M15 12H8\"></svg>", !1, !0, !1), Ap = /*#__PURE__*/ m("<svg><path d=\"M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20\"></svg>", !1, !0, !1);
function jp(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			Op(),
			kp(),
			Ap()
		];
	} }));
}
jp.displayName = "CircleArrowRight";
//#endregion
//#region src/icons/circle-arrow-up.tsx
var Mp = /*#__PURE__*/ m("<svg><path d=\"m8 12 3.87-3.91c.07-.12.19-.12.26 0L16 12\"></svg>", !1, !0, !1), Np = /*#__PURE__*/ m("<svg><path d=\"M12 9v7\"></svg>", !1, !0, !1), Pp = /*#__PURE__*/ m("<svg><path d=\"M22 12a10 10 0 1 0-20 0 10 10 0 0 0 20 0\"></svg>", !1, !0, !1);
function Fp(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			Mp(),
			Np(),
			Pp()
		];
	} }));
}
Fp.displayName = "CircleArrowUp";
//#endregion
//#region src/icons/circle-check-big.tsx
var Ip = /*#__PURE__*/ m("<svg><path d=\"M21.54 9A10 10 0 1 1 15 2.46\"></svg>", !1, !0, !1), Lp = /*#__PURE__*/ m("<svg><path d=\"m9.5 10.5 2.23 1.85a1 1 0 0 0 1.44-.23L21 3\"></svg>", !1, !0, !1);
function Rp(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [Ip(), Lp()];
	} }));
}
Rp.displayName = "CircleCheckBig";
//#endregion
//#region src/icons/circle-check.tsx
var zp = /*#__PURE__*/ m("<svg><circle cx=12 cy=12 r=10></svg>", !1, !0, !1), Bp = /*#__PURE__*/ m("<svg><path d=\"m9 13 1.73 1.35a1 1 0 0 0 1.44-.23L15 10\"></svg>", !1, !0, !1);
function Vp(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [zp(), Bp()];
	} }));
}
Vp.displayName = "CircleCheck";
//#endregion
//#region src/icons/circle-chevron-down.tsx
var Hp = /*#__PURE__*/ m("<svg><path d=\"m8 10 3.76 3.9c.13.13.35.13.48 0L16 10\"></svg>", !1, !0, !1), Up = /*#__PURE__*/ m("<svg><circle cx=12 cy=12 r=10></svg>", !1, !0, !1);
function Wp(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [Hp(), Up()];
	} }));
}
Wp.displayName = "CircleChevronDown";
//#endregion
//#region src/icons/circle-chevron-left.tsx
var Gp = /*#__PURE__*/ m("<svg><path d=\"m14 16-3.65-3.65a.5.5 0 0 1 0-.7L14 8\"></svg>", !1, !0, !1), Kp = /*#__PURE__*/ m("<svg><path d=\"M12 2a10 10 0 1 1 0 20 10 10 0 0 1 0-20\"></svg>", !1, !0, !1);
function qp(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [Gp(), Kp()];
	} }));
}
qp.displayName = "CircleChevronLeft";
//#endregion
//#region src/icons/circle-chevron-right.tsx
var Jp = /*#__PURE__*/ m("<svg><path d=\"m10 16 3.65-3.65a.5.5 0 0 0 0-.7L10 8\"></svg>", !1, !0, !1), Yp = /*#__PURE__*/ m("<svg><path d=\"M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20\"></svg>", !1, !0, !1);
function Xp(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [Jp(), Yp()];
	} }));
}
Xp.displayName = "CircleChevronRight";
//#endregion
//#region src/icons/circle-chevron-up.tsx
var Zp = /*#__PURE__*/ m("<svg><path d=\"m8 14 3.65-3.65c.2-.2.5-.2.7 0L16 14\"></svg>", !1, !0, !1), Qp = /*#__PURE__*/ m("<svg><path d=\"M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20\"></svg>", !1, !0, !1);
function $p(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [Zp(), Qp()];
	} }));
}
$p.displayName = "CircleChevronUp";
//#endregion
//#region src/icons/circle-dollar-sign.tsx
var em = /*#__PURE__*/ m("<svg><circle cx=12 cy=12 r=10></svg>", !1, !0, !1), tm = /*#__PURE__*/ m("<svg><path d=\"M12 6v12\"></svg>", !1, !0, !1), nm = /*#__PURE__*/ m("<svg><path d=\"M16 8h-6a2 2 0 1 0 0 4h4a2 2 0 1 1 0 4H8\"></svg>", !1, !0, !1);
function rm(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			em(),
			tm(),
			nm()
		];
	} }));
}
rm.displayName = "CircleDollarSign";
//#endregion
//#region src/icons/circle-dot-dashed.tsx
var im = /*#__PURE__*/ m("<svg><path d=\"M21.81 10.05a10 10 0 0 1 0 3.9m-1.5-7.5a10 10 0 0 0-2.75-2.77m-3.6-1.49a10 10 0 0 0-3.91 0m-3.6 1.5q-1.66 1.1-2.77 2.75m-1.49 3.6a10 10 0 0 0 0 3.91m1.5 3.6a10 10 0 0 0 2.75 2.77m3.6 1.49a10 10 0 0 0 3.91 0m3.6-1.5a10 10 0 0 0 2.77-2.75\"></svg>", !1, !0, !1), am = /*#__PURE__*/ m("<svg><circle cx=12 cy=12 r=1></svg>", !1, !0, !1);
function om(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [im(), am()];
	} }));
}
om.displayName = "CircleDotDashed";
//#endregion
//#region src/icons/circle-dot.tsx
var sm = /*#__PURE__*/ m("<svg><circle cx=12 cy=12 r=10></svg>", !1, !0, !1), cm = /*#__PURE__*/ m("<svg><circle cx=12 cy=12 r=1></svg>", !1, !0, !1);
function lm(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [sm(), cm()];
	} }));
}
lm.displayName = "CircleDot";
//#endregion
//#region src/icons/circle-equal.tsx
var um = /*#__PURE__*/ m("<svg><circle cx=12 cy=12 r=10></svg>", !1, !0, !1), dm = /*#__PURE__*/ m("<svg><path d=\"M7 10h10\"></svg>", !1, !0, !1), fm = /*#__PURE__*/ m("<svg><path d=\"M7 14h10\"></svg>", !1, !0, !1);
function pm(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			um(),
			dm(),
			fm()
		];
	} }));
}
pm.displayName = "CircleEqual";
//#endregion
//#region src/icons/circle-fading-arrow-up.tsx
var mm = /*#__PURE__*/ m("<svg><path d=\"M20 18a10 10 0 0 0-8-16\"></svg>", !1, !0, !1), hm = /*#__PURE__*/ m("<svg><path d=\"M17 20.66a10 10 0 0 1-7 1.14\"></svg>", !1, !0, !1), gm = /*#__PURE__*/ m("<svg><path d=\"M6 20a10 10 0 0 1-2.66-3\"></svg>", !1, !0, !1), _m = /*#__PURE__*/ m("<svg><path d=\"M2.05 13a10 10 0 0 1 .15-3\"></svg>", !1, !0, !1), vm = /*#__PURE__*/ m("<svg><path d=\"M4 6q.46-.6 1-1.14\"></svg>", !1, !0, !1), ym = /*#__PURE__*/ m("<svg><path d=\"M12 8v8\"></svg>", !1, !0, !1), bm = /*#__PURE__*/ m("<svg><path d=\"m8 12 3.96-3.96a.05.05 0 0 1 .08 0L16 12\"></svg>", !1, !0, !1);
function xm(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			mm(),
			hm(),
			gm(),
			_m(),
			vm(),
			ym(),
			bm()
		];
	} }));
}
xm.displayName = "CircleFadingArrowUp";
//#endregion
//#region src/icons/circle-fading-plus.tsx
var Sm = /*#__PURE__*/ m("<svg><path d=\"M20 18a10 10 0 0 0-8-16\"></svg>", !1, !0, !1), Cm = /*#__PURE__*/ m("<svg><path d=\"M17 20.66a10 10 0 0 1-7 1.14\"></svg>", !1, !0, !1), wm = /*#__PURE__*/ m("<svg><path d=\"M6 20a10 10 0 0 1-2.66-3\"></svg>", !1, !0, !1), Tm = /*#__PURE__*/ m("<svg><path d=\"M2.05 13a10 10 0 0 1 .15-3\"></svg>", !1, !0, !1), Em = /*#__PURE__*/ m("<svg><path d=\"M4 6q.46-.6 1-1.14\"></svg>", !1, !0, !1), Dm = /*#__PURE__*/ m("<svg><path d=\"M12 8v8\"></svg>", !1, !0, !1), Om = /*#__PURE__*/ m("<svg><path d=\"M8 12h8\"></svg>", !1, !0, !1);
function km(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			Sm(),
			Cm(),
			wm(),
			Tm(),
			Em(),
			Dm(),
			Om()
		];
	} }));
}
km.displayName = "CircleFadingPlus";
//#endregion
//#region src/icons/circle-gauge.tsx
var Am = /*#__PURE__*/ m("<svg><path d=\"M15 2.46A10 10 0 1 0 21.54 9\"></svg>", !1, !0, !1), jm = /*#__PURE__*/ m("<svg><circle cx=12 cy=12 r=2></svg>", !1, !0, !1), Mm = /*#__PURE__*/ m("<svg><path d=\"m13.5 10.5 5-5\"></svg>", !1, !0, !1);
function Nm(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			Am(),
			jm(),
			Mm()
		];
	} }));
}
Nm.displayName = "CircleGauge";
//#endregion
//#region src/icons/circle-letter-c.tsx
var Pm = /*#__PURE__*/ m("<svg><circle cx=12 cy=12 r=10></svg>", !1, !0, !1), Fm = /*#__PURE__*/ m("<svg><path d=\"M14.65 15a4 4 0 1 1 0-6\"></svg>", !1, !0, !1);
function Im(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [Pm(), Fm()];
	} }));
}
Im.displayName = "CircleLetterC";
//#endregion
//#region src/icons/circle-letter-p-off.tsx
var Lm = /*#__PURE__*/ m("<svg><path d=\"M5 4.86a10 10 0 0 1 14.18 14.1\"></svg>", !1, !0, !1), Rm = /*#__PURE__*/ m("<svg><path d=\"M15.13 21.5A10 10 0 0 1 2 12a10 10 0 0 1 .46-3\"></svg>", !1, !0, !1), zm = /*#__PURE__*/ m("<svg><path d=\"M9 8.5c0-.28.22-.5.5-.5H13a2 2 0 1 1 0 4h-1\"></svg>", !1, !0, !1), Bm = /*#__PURE__*/ m("<svg><path d=\"M9 15v1\"></svg>", !1, !0, !1), Vm = /*#__PURE__*/ m("<svg><path d=\"m2 2 20 20\"></svg>", !1, !0, !1);
function Hm(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			Lm(),
			Rm(),
			zm(),
			Bm(),
			Vm()
		];
	} }));
}
Hm.displayName = "CircleLetterPOff";
//#endregion
//#region src/icons/circle-letter-p.tsx
var Um = /*#__PURE__*/ m("<svg><circle cx=12 cy=12 r=10></svg>", !1, !0, !1), Wm = /*#__PURE__*/ m("<svg><path d=\"M9 12V8.5c0-.28.22-.5.5-.5H13a2 2 0 1 1 0 4zm0 0v4\"></svg>", !1, !0, !1);
function Gm(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [Um(), Wm()];
	} }));
}
Gm.displayName = "CircleLetterP";
//#endregion
//#region src/icons/circle-minus.tsx
var Km = /*#__PURE__*/ m("<svg><circle cx=12 cy=12 r=10></svg>", !1, !0, !1), qm = /*#__PURE__*/ m("<svg><path d=\"M8 12h8\"></svg>", !1, !0, !1);
function Jm(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [Km(), qm()];
	} }));
}
Jm.displayName = "CircleMinus";
//#endregion
//#region src/icons/circle-pause.tsx
var Ym = /*#__PURE__*/ m("<svg><circle cx=12 cy=12 r=10></svg>", !1, !0, !1), Xm = /*#__PURE__*/ m("<svg><path d=\"M10 15V9\"></svg>", !1, !0, !1), Zm = /*#__PURE__*/ m("<svg><path d=\"M14 15V9\"></svg>", !1, !0, !1);
function Qm(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			Ym(),
			Xm(),
			Zm()
		];
	} }));
}
Qm.displayName = "CirclePause";
//#endregion
//#region src/icons/circle-percent.tsx
var $m = /*#__PURE__*/ m("<svg><circle cx=12 cy=12 r=10></svg>", !1, !0, !1), eh = /*#__PURE__*/ m("<svg><path d=\"m15 9-6 6\"></svg>", !1, !0, !1), th = /*#__PURE__*/ m("<svg><path d=\"M9.01 9H9\"></svg>", !1, !0, !1), nh = /*#__PURE__*/ m("<svg><path d=\"M15.01 15H15\"></svg>", !1, !0, !1);
function rh(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			$m(),
			eh(),
			th(),
			nh()
		];
	} }));
}
rh.displayName = "CirclePercent";
//#endregion
//#region src/icons/circle-pile.tsx
var ih = /*#__PURE__*/ m("<svg><circle cx=12 cy=5 r=2></svg>", !1, !0, !1), ah = /*#__PURE__*/ m("<svg><circle cx=12 cy=19 r=2></svg>", !1, !0, !1), oh = /*#__PURE__*/ m("<svg><circle cx=8 cy=12 r=2></svg>", !1, !0, !1), sh = /*#__PURE__*/ m("<svg><circle cx=4 cy=19 r=2></svg>", !1, !0, !1), ch = /*#__PURE__*/ m("<svg><circle cx=16 cy=12 r=2></svg>", !1, !0, !1), lh = /*#__PURE__*/ m("<svg><circle cx=20 cy=19 r=2></svg>", !1, !0, !1);
function uh(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			ih(),
			ah(),
			oh(),
			sh(),
			ch(),
			lh()
		];
	} }));
}
uh.displayName = "CirclePile";
//#endregion
//#region src/icons/circle-play.tsx
var dh = /*#__PURE__*/ m("<svg><circle cx=12 cy=12 r=10></svg>", !1, !0, !1), fh = /*#__PURE__*/ m("<svg><path d=\"M9 8.8v6.4a1 1 0 0 0 1.53.84l5.11-3.2a1 1 0 0 0 0-1.69l-5.11-3.2A1 1 0 0 0 9 8.8Z\"></svg>", !1, !0, !1);
function ph(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [dh(), fh()];
	} }));
}
ph.displayName = "CirclePlay";
//#endregion
//#region src/icons/circle-plus.tsx
var mh = /*#__PURE__*/ m("<svg><path d=\"M12 8v8\"></svg>", !1, !0, !1), hh = /*#__PURE__*/ m("<svg><path d=\"M8 12h8\"></svg>", !1, !0, !1), gh = /*#__PURE__*/ m("<svg><circle cx=12 cy=12 r=10></svg>", !1, !0, !1);
function _h(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			mh(),
			hh(),
			gh()
		];
	} }));
}
_h.displayName = "CirclePlus";
//#endregion
//#region src/icons/circle-power.tsx
var vh = /*#__PURE__*/ m("<svg><circle cx=12 cy=12 r=10></svg>", !1, !0, !1), yh = /*#__PURE__*/ m("<svg><path d=\"M8 9a5 5 0 1 0 8 0\"></svg>", !1, !0, !1), bh = /*#__PURE__*/ m("<svg><path d=\"M12 11V7\"></svg>", !1, !0, !1);
function xh(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			vh(),
			yh(),
			bh()
		];
	} }));
}
xh.displayName = "CirclePower";
//#endregion
//#region src/icons/circle-question-mark.tsx
var Sh = /*#__PURE__*/ m("<svg><circle cx=12 cy=12 r=10></svg>", !1, !0, !1), Ch = /*#__PURE__*/ m("<svg><path d=\"M9 9c.89-3.1 5.85-2.16 5.45 1.11-.11.92-1.06 1.4-1.76 1.99q-.4.32-.69.9\"></svg>", !1, !0, !1), wh = /*#__PURE__*/ m("<svg><path d=\"M12.01 17H12\"></svg>", !1, !0, !1);
function Th(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			Sh(),
			Ch(),
			wh()
		];
	} }));
}
Th.displayName = "CircleQuestionMark";
//#endregion
//#region src/icons/circle-slash-2.tsx
var Eh = /*#__PURE__*/ m("<svg><circle cx=12 cy=12 r=10></svg>", !1, !0, !1), Dh = /*#__PURE__*/ m("<svg><path d=\"M2 22 22 2\"></svg>", !1, !0, !1);
function Oh(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [Eh(), Dh()];
	} }));
}
Oh.displayName = "CircleSlash2";
//#endregion
//#region src/icons/circle-slash.tsx
var kh = /*#__PURE__*/ m("<svg><circle cx=12 cy=12 r=10></svg>", !1, !0, !1), Ah = /*#__PURE__*/ m("<svg><path d=\"m15 9-6 6\"></svg>", !1, !0, !1);
function jh(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [kh(), Ah()];
	} }));
}
jh.displayName = "CircleSlash";
//#endregion
//#region src/icons/circle-user.tsx
var Mh = /*#__PURE__*/ m("<svg><path d=\"M12 15a4 4 0 1 0 0-8 4 4 0 0 0 0 8\"></svg>", !1, !0, !1), Nh = /*#__PURE__*/ m("<svg><path d=\"M18 20c0-2.76-2.69-5-6-5s-6 2.24-6 5\"></svg>", !1, !0, !1), Ph = /*#__PURE__*/ m("<svg><circle cx=12 cy=12 r=10></svg>", !1, !0, !1);
function Fh(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			Mh(),
			Nh(),
			Ph()
		];
	} }));
}
Fh.displayName = "CircleUser";
//#endregion
//#region src/icons/circle-x.tsx
var Ih = /*#__PURE__*/ m("<svg><circle cx=12 cy=12 r=10></svg>", !1, !0, !1), Lh = /*#__PURE__*/ m("<svg><path d=\"m9 9 6 6\"></svg>", !1, !0, !1), Rh = /*#__PURE__*/ m("<svg><path d=\"m15 9-6 6\"></svg>", !1, !0, !1);
function zh(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			Ih(),
			Lh(),
			Rh()
		];
	} }));
}
zh.displayName = "CircleX";
//#endregion
//#region src/icons/circle.tsx
var Bh = /*#__PURE__*/ m("<svg><circle cx=12 cy=12 r=10></svg>", !1, !0, !1);
function Vh(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return Bh();
	} }));
}
Vh.displayName = "Circle";
//#endregion
//#region src/icons/citrus.tsx
var Hh = /*#__PURE__*/ m("<svg><path d=\"M8.07 4.34a8.21 8.21 0 0 0 11.57 11.57\"></svg>", !1, !0, !1), Uh = /*#__PURE__*/ m("<svg><path d=\"M14.2 22c2.77 0 5.32-1.09 7.37-2.66a.5.5 0 0 0 .04-.73L5.38 2.38a.5.5 0 0 0-.72.04A12 12 0 0 0 2 9.88C2 16.58 7.46 22 14.2 22Z\"></svg>", !1, !0, !1), Wh = /*#__PURE__*/ m("<svg><path d=\"M6.5 10H12a2 2 0 0 1 2 2v5.5\"></svg>", !1, !0, !1), Gh = /*#__PURE__*/ m("<svg><path d=\"M13.5 10.5 9 15\"></svg>", !1, !0, !1);
function Kh(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			Hh(),
			Uh(),
			Wh(),
			Gh()
		];
	} }));
}
Kh.displayName = "Citrus";
//#endregion
//#region src/icons/clapperboard.tsx
var qh = /*#__PURE__*/ m("<svg><path d=\"M3 11v8c0 1.1.9 2 2 2h14a2 2 0 0 0 2-2v-8\"></svg>", !1, !0, !1), Jh = /*#__PURE__*/ m("<svg><path d=\"M3 11h18\"></svg>", !1, !0, !1), Yh = /*#__PURE__*/ m("<svg><path d=\"m3 11 17-5\"></svg>", !1, !0, !1), Xh = /*#__PURE__*/ m("<svg><path d=\"m7 6 3 3\"></svg>", !1, !0, !1), Zh = /*#__PURE__*/ m("<svg><path d=\"M12.5 4.5 15 7\"></svg>", !1, !0, !1), Qh = /*#__PURE__*/ m("<svg><path d=\"m3 11-.53-2.14a2 2 0 0 1 1.37-2.4L17 2.59a2 2 0 0 1 2.5 1.43L20 6\"></svg>", !1, !0, !1);
function $h(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			qh(),
			Jh(),
			Yh(),
			Xh(),
			Zh(),
			Qh()
		];
	} }));
}
$h.displayName = "Clapperboard";
//#endregion
//#region src/icons/clipboard-check.tsx
var eg = /*#__PURE__*/ m("<svg><path d=\"M8 4H6a2 2 0 0 0-2 2v14c0 1.1.9 2 2 2h12a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2h-2\"></svg>", !1, !0, !1), tg = /*#__PURE__*/ m("<svg><rect width=8 height=4 x=8 y=2 rx=2></svg>", !1, !0, !1), ng = /*#__PURE__*/ m("<svg><path d=\"m9 14.12 1.98 1.98q.14.12.28 0L15 12\"></svg>", !1, !0, !1);
function rg(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			eg(),
			tg(),
			ng()
		];
	} }));
}
rg.displayName = "ClipboardCheck";
//#endregion
//#region src/icons/clipboard-copy.tsx
var ig = /*#__PURE__*/ m("<svg><path d=\"M20 10V6a2 2 0 0 0-2-2h-2\"></svg>", !1, !0, !1), ag = /*#__PURE__*/ m("<svg><path d=\"M20 14h-8\"></svg>", !1, !0, !1), og = /*#__PURE__*/ m("<svg><path d=\"m15 18-3.99-3.96a.05.05 0 0 1 0-.08L15 10\"></svg>", !1, !0, !1), sg = /*#__PURE__*/ m("<svg><path d=\"M8 4H6a2 2 0 0 0-2 2v14c0 1.1.9 2 2 2h12a2 2 0 0 0 2-2v-2\"></svg>", !1, !0, !1), cg = /*#__PURE__*/ m("<svg><path d=\"M9 6h6a1 1 0 0 0 1-1V3a1 1 0 0 0-1-1H9a1 1 0 0 0-1 1v2a1 1 0 0 0 1 1Z\"></svg>", !1, !0, !1);
function lg(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			ig(),
			ag(),
			og(),
			sg(),
			cg()
		];
	} }));
}
lg.displayName = "ClipboardCopy";
//#endregion
//#region src/icons/clipboard-list.tsx
var ug = /*#__PURE__*/ m("<svg><path d=\"M8 4H6a2 2 0 0 0-2 2v14c0 1.1.9 2 2 2h12a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2h-2\"></svg>", !1, !0, !1), dg = /*#__PURE__*/ m("<svg><rect width=8 height=4 x=8 y=2 rx=2></svg>", !1, !0, !1), fg = /*#__PURE__*/ m("<svg><path d=\"M12 18h4\"></svg>", !1, !0, !1), pg = /*#__PURE__*/ m("<svg><path d=\"M12 14h4\"></svg>", !1, !0, !1), mg = /*#__PURE__*/ m("<svg><path d=\"M12 10h4\"></svg>", !1, !0, !1), hg = /*#__PURE__*/ m("<svg><circle cx=8 cy=18 r=0.5></svg>", !1, !0, !1), gg = /*#__PURE__*/ m("<svg><circle cx=8 cy=14 r=0.5></svg>", !1, !0, !1), _g = /*#__PURE__*/ m("<svg><circle cx=8 cy=10 r=0.5></svg>", !1, !0, !1);
function vg(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			ug(),
			dg(),
			fg(),
			pg(),
			mg(),
			hg(),
			gg(),
			_g()
		];
	} }));
}
vg.displayName = "ClipboardList";
//#endregion
//#region src/icons/clipboard-paste.tsx
var yg = /*#__PURE__*/ m("<svg><path d=\"M20 8V6a2 2 0 0 0-2-2h-2\"></svg>", !1, !0, !1), bg = /*#__PURE__*/ m("<svg><path d=\"M11 14h8\"></svg>", !1, !0, !1), xg = /*#__PURE__*/ m("<svg><path d=\"m16 18 3.99-3.96a.05.05 0 0 0 0-.08L16 10\"></svg>", !1, !0, !1), Sg = /*#__PURE__*/ m("<svg><path d=\"M8 4H6a2 2 0 0 0-2 2v14c0 1.1.9 2 2 2h12a2 2 0 0 0 2-2\"></svg>", !1, !0, !1), Cg = /*#__PURE__*/ m("<svg><path d=\"M9 6h6a1 1 0 0 0 1-1V3a1 1 0 0 0-1-1H9a1 1 0 0 0-1 1v2a1 1 0 0 0 1 1Z\"></svg>", !1, !0, !1);
function wg(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			yg(),
			bg(),
			xg(),
			Sg(),
			Cg()
		];
	} }));
}
wg.displayName = "ClipboardPaste";
//#endregion
//#region src/icons/clipboard-pen-line.tsx
var Tg = /*#__PURE__*/ m("<svg><path d=\"M19.73 5A2 2 0 0 0 18 4h-2\"></svg>", !1, !0, !1), Eg = /*#__PURE__*/ m("<svg><path d=\"M8 4H6a2 2 0 0 0-2 2v14c0 1.1.9 2 2 2h12a2 2 0 0 0 2-2\"></svg>", !1, !0, !1), Dg = /*#__PURE__*/ m("<svg><path d=\"M8 18h1\"></svg>", !1, !0, !1), Og = /*#__PURE__*/ m("<svg><path d=\"m13 17.98.82-3.3a1 1 0 0 1 .24-.4l4.72-4.73a1.89 1.89 0 1 1 2.67 2.67l-4.72 4.72a1 1 0 0 1-.42.24l-3.29.82q-.02 0-.02-.02Z\"></svg>", !1, !0, !1), kg = /*#__PURE__*/ m("<svg><path d=\"M9 6h6a1 1 0 0 0 1-1V3a1 1 0 0 0-1-1H9a1 1 0 0 0-1 1v2a1 1 0 0 0 1 1Z\"></svg>", !1, !0, !1);
function Ag(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			Tg(),
			Eg(),
			Dg(),
			Og(),
			kg()
		];
	} }));
}
Ag.displayName = "ClipboardPenLine";
//#endregion
//#region src/icons/clipboard-pen.tsx
var jg = /*#__PURE__*/ m("<svg><path d=\"M20 8V6a2 2 0 0 0-2-2h-2\"></svg>", !1, !0, !1), Mg = /*#__PURE__*/ m("<svg><path d=\"M8 4H6a2 2 0 0 0-2 2v14c0 1.1.9 2 2 2h1.5\"></svg>", !1, !0, !1), Ng = /*#__PURE__*/ m("<svg><path d=\"m11.5 21.97.93-3.7a1 1 0 0 1 .27-.47l5.3-5.3a2.12 2.12 0 0 1 3 3l-5.3 5.3a1 1 0 0 1-.47.27l-3.7.92z\"></svg>", !1, !0, !1), Pg = /*#__PURE__*/ m("<svg><path d=\"M9 6h6a1 1 0 0 0 1-1V3a1 1 0 0 0-1-1H9a1 1 0 0 0-1 1v2a1 1 0 0 0 1 1Z\"></svg>", !1, !0, !1);
function Fg(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			jg(),
			Mg(),
			Ng(),
			Pg()
		];
	} }));
}
Fg.displayName = "ClipboardPen";
//#endregion
//#region src/icons/clipboard-plus.tsx
var Ig = /*#__PURE__*/ m("<svg><path d=\"M8 4H6a2 2 0 0 0-2 2v14c0 1.1.9 2 2 2h12a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2h-2\"></svg>", !1, !0, !1), Lg = /*#__PURE__*/ m("<svg><path d=\"M14 2h-4a2 2 0 1 0 0 4h4a2 2 0 1 0 0-4\"></svg>", !1, !0, !1), Rg = /*#__PURE__*/ m("<svg><path d=\"M12 11v6\"></svg>", !1, !0, !1), zg = /*#__PURE__*/ m("<svg><path d=\"M9 14h6\"></svg>", !1, !0, !1);
function Bg(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			Ig(),
			Lg(),
			Rg(),
			zg()
		];
	} }));
}
Bg.displayName = "ClipboardPlus";
//#endregion
//#region src/icons/clipboard-type.tsx
var Vg = /*#__PURE__*/ m("<svg><path d=\"M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6c0-1.1.9-2 2-2h2\"></svg>", !1, !0, !1), Hg = /*#__PURE__*/ m("<svg><path d=\"M9 12.5v-1.45q0-.05.05-.05h5.9q.05 0 .05.05v1.45\"></svg>", !1, !0, !1), Ug = /*#__PURE__*/ m("<svg><path d=\"M9 6h6a1 1 0 0 0 1-1V3a1 1 0 0 0-1-1H9a1 1 0 0 0-1 1v2a1 1 0 0 0 1 1Z\"></svg>", !1, !0, !1), Wg = /*#__PURE__*/ m("<svg><path d=\"M12 11v6\"></svg>", !1, !0, !1), Gg = /*#__PURE__*/ m("<svg><path d=\"M11 17h2\"></svg>", !1, !0, !1);
function Kg(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			Vg(),
			Hg(),
			Ug(),
			Wg(),
			Gg()
		];
	} }));
}
Kg.displayName = "ClipboardType";
//#endregion
//#region src/icons/clipboard-x.tsx
var qg = /*#__PURE__*/ m("<svg><path d=\"M8 4H6a2 2 0 0 0-2 2v14c0 1.1.9 2 2 2h12a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2h-2\"></svg>", !1, !0, !1), Jg = /*#__PURE__*/ m("<svg><path d=\"M14 2h-4a2 2 0 1 0 0 4h4a2 2 0 1 0 0-4\"></svg>", !1, !0, !1), Yg = /*#__PURE__*/ m("<svg><path d=\"m9 11 6 6\"></svg>", !1, !0, !1), Xg = /*#__PURE__*/ m("<svg><path d=\"m9 17 6-6\"></svg>", !1, !0, !1);
function Zg(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			qg(),
			Jg(),
			Yg(),
			Xg()
		];
	} }));
}
Zg.displayName = "ClipboardX";
//#endregion
//#region src/icons/clipboard.tsx
var Qg = /*#__PURE__*/ m("<svg><path d=\"M8 4H6a2 2 0 0 0-2 2v14c0 1.1.9 2 2 2h12a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2h-2\"></svg>", !1, !0, !1), $g = /*#__PURE__*/ m("<svg><rect width=8 height=4 x=8 y=2 rx=2></svg>", !1, !0, !1), e_ = /*#__PURE__*/ m("<svg><path d=\"M8 10h4\"></svg>", !1, !0, !1), t_ = /*#__PURE__*/ m("<svg><path d=\"M8 14h8\"></svg>", !1, !0, !1), n_ = /*#__PURE__*/ m("<svg><path d=\"M8 18h5\"></svg>", !1, !0, !1);
function r_(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			Qg(),
			$g(),
			e_(),
			t_(),
			n_()
		];
	} }));
}
r_.displayName = "Clipboard";
//#endregion
//#region src/icons/clock-arrow-left.tsx
var i_ = /*#__PURE__*/ m("<svg><path d=\"M22 12a10 10 0 1 0-10 10\"></svg>", !1, !0, !1), a_ = /*#__PURE__*/ m("<svg><path d=\"m18 13-3.91 3.9c-.12.05-.12.15 0 .2L18 21\"></svg>", !1, !0, !1), o_ = /*#__PURE__*/ m("<svg><path d=\"M15 17h7\"></svg>", !1, !0, !1), s_ = /*#__PURE__*/ m("<svg><path d=\"M12 6v5l1 1\"></svg>", !1, !0, !1);
function c_(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			i_(),
			a_(),
			o_(),
			s_()
		];
	} }));
}
c_.displayName = "ClockArrowLeft";
//#endregion
//#region src/icons/cloud-cog.tsx
var l_ = /*#__PURE__*/ m("<svg><path d=\"M6 15c-1.67-.1-3-1.53-3-3.27a3.23 3.23 0 0 1 3.18-3.29c0-3 2.37-5.44 5.3-5.44a5.3 5.3 0 0 1 4.86 3.3l.42-.03A4.3 4.3 0 0 1 21 10.64\"></svg>", !1, !0, !1), u_ = /*#__PURE__*/ m("<svg><circle cx=14 cy=15 r=3></svg>", !1, !0, !1), d_ = /*#__PURE__*/ m("<svg><path d=\"M11 15h-1\"></svg>", !1, !0, !1), f_ = /*#__PURE__*/ m("<svg><path d=\"M17 15h1\"></svg>", !1, !0, !1), p_ = /*#__PURE__*/ m("<svg><path d=\"M14 11v1\"></svg>", !1, !0, !1), m_ = /*#__PURE__*/ m("<svg><path d=\"M14 18v1\"></svg>", !1, !0, !1), h_ = /*#__PURE__*/ m("<svg><path d=\"m17 12-.5.5\"></svg>", !1, !0, !1), g_ = /*#__PURE__*/ m("<svg><path d=\"m11.5 17.5-.5.5\"></svg>", !1, !0, !1), __ = /*#__PURE__*/ m("<svg><path d=\"M11.5 12.5 11 12\"></svg>", !1, !0, !1), v_ = /*#__PURE__*/ m("<svg><path d=\"m16.5 17.5.5.5\"></svg>", !1, !0, !1);
function y_(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			l_(),
			u_(),
			d_(),
			f_(),
			p_(),
			m_(),
			h_(),
			g_(),
			__(),
			v_()
		];
	} }));
}
y_.displayName = "CloudCog";
//#endregion
//#region src/icons/cloud-download.tsx
var b_ = /*#__PURE__*/ m("<svg><path d=\"M20 14.45c.62-.76 1-1.74 1-2.81a4.3 4.3 0 0 0-4.67-4.35A5.3 5.3 0 0 0 11.47 4a5.4 5.4 0 0 0-5.3 5.45A3.23 3.23 0 0 0 3 12.73c0 .94.38 1.78 1 2.38\"></svg>", !1, !0, !1), x_ = /*#__PURE__*/ m("<svg><path d=\"M12 20v-7\"></svg>", !1, !0, !1), S_ = /*#__PURE__*/ m("<svg><path d=\"m9 17 2.96 2.96q.04.03.08 0L15 17\"></svg>", !1, !0, !1);
function C_(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			b_(),
			x_(),
			S_()
		];
	} }));
}
C_.displayName = "CloudDownload";
//#endregion
//#region src/icons/cloud-drizzle.tsx
var w_ = /*#__PURE__*/ m("<svg><path d=\"M20.79 14q.21-.65.21-1.36a4.3 4.3 0 0 0-4.67-4.35A5.3 5.3 0 0 0 11.47 5a5.4 5.4 0 0 0-5.3 5.45A3.23 3.23 0 0 0 3 13.73c0 1.38.83 2.56 2 3.04\"></svg>", !1, !0, !1), T_ = /*#__PURE__*/ m("<svg><path d=\"M9 15v-1\"></svg>", !1, !0, !1), E_ = /*#__PURE__*/ m("<svg><path d=\"M9 20v-1\"></svg>", !1, !0, !1), D_ = /*#__PURE__*/ m("<svg><path d=\"M13 22v-1\"></svg>", !1, !0, !1), O_ = /*#__PURE__*/ m("<svg><path d=\"M17 19v1\"></svg>", !1, !0, !1), k_ = /*#__PURE__*/ m("<svg><path d=\"M13.01 17 13 16\"></svg>", !1, !0, !1), A_ = /*#__PURE__*/ m("<svg><path d=\"M17 14v1\"></svg>", !1, !0, !1);
function j_(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			w_(),
			T_(),
			E_(),
			D_(),
			O_(),
			k_(),
			A_()
		];
	} }));
}
j_.displayName = "CloudDrizzle";
//#endregion
//#region src/icons/cloud-fog.tsx
var M_ = /*#__PURE__*/ m("<svg><path d=\"M20.79 14q.21-.65.21-1.36a4.3 4.3 0 0 0-4.67-4.35A5.3 5.3 0 0 0 11.47 5a5.4 5.4 0 0 0-5.3 5.45A3.23 3.23 0 0 0 3 13.73c0 1.38.83 2.56 2 3.04\"></svg>", !1, !0, !1), N_ = /*#__PURE__*/ m("<svg><path d=\"M9 17h8\"></svg>", !1, !0, !1), P_ = /*#__PURE__*/ m("<svg><path d=\"M11 21h8\"></svg>", !1, !0, !1);
function F_(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			M_(),
			N_(),
			P_()
		];
	} }));
}
F_.displayName = "CloudFog";
//#endregion
//#region src/icons/cloud-hail.tsx
var I_ = /*#__PURE__*/ m("<svg><path d=\"M20.79 14q.21-.65.21-1.36a4.3 4.3 0 0 0-4.67-4.35A5.3 5.3 0 0 0 11.47 5a5.4 5.4 0 0 0-5.3 5.45A3.23 3.23 0 0 0 3 13.73c0 1.38.83 2.56 2 3.04\"></svg>", !1, !0, !1), L_ = /*#__PURE__*/ m("<svg><path d=\"M9 15v2\"></svg>", !1, !0, !1), R_ = /*#__PURE__*/ m("<svg><path d=\"M13 16v2\"></svg>", !1, !0, !1), z_ = /*#__PURE__*/ m("<svg><path d=\"M17 15v2\"></svg>", !1, !0, !1), B_ = /*#__PURE__*/ m("<svg><path d=\"M9.01 21z\"></svg>", !1, !0, !1), V_ = /*#__PURE__*/ m("<svg><path d=\"M13.01 22z\"></svg>", !1, !0, !1), H_ = /*#__PURE__*/ m("<svg><path d=\"M17.01 21H17\"></svg>", !1, !0, !1);
function U_(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			I_(),
			L_(),
			R_(),
			z_(),
			B_(),
			V_(),
			H_()
		];
	} }));
}
U_.displayName = "CloudHail";
//#endregion
//#region src/icons/cloud-lightning.tsx
var W_ = /*#__PURE__*/ m("<svg><path d=\"m12.5 13-2.45 3.71q-.03.07.04.08h3.81q.07.02.04.08L11 21\"></svg>", !1, !0, !1), G_ = /*#__PURE__*/ m("<svg><path d=\"M18 16.81c1.74-.54 3-2.2 3-4.17a4.3 4.3 0 0 0-4.67-4.35A5.3 5.3 0 0 0 11.47 5a5.4 5.4 0 0 0-5.3 5.45A3.23 3.23 0 0 0 3 13.73C3 15.53 4.42 17 6.18 17\"></svg>", !1, !0, !1);
function K_(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [W_(), G_()];
	} }));
}
K_.displayName = "CloudLightning";
//#endregion
//#region src/icons/cloud-moon-rain.tsx
var q_ = /*#__PURE__*/ m("<svg><path d=\"M5 20.96a2.46 2.46 0 0 1 .47-4.88 4.12 4.12 0 0 1 7.9-1.61l.34-.02A3.28 3.28 0 0 1 16.74 19\"></svg>", !1, !0, !1), J_ = /*#__PURE__*/ m("<svg><path d=\"M9 19v2\"></svg>", !1, !0, !1), Y_ = /*#__PURE__*/ m("<svg><path d=\"M13 20v2\"></svg>", !1, !0, !1), X_ = /*#__PURE__*/ m("<svg><path d=\"M18.5 12.3a5.5 5.5 0 0 0 1.77-3.12c.13-.61-.45-1.09-1.08-1.04-3.77.3-4.29-1.85-4.28-3.53 0-.61-.5-1.13-1.08-.94a5 5 0 0 0-3.4 4.31\"></svg>", !1, !0, !1);
function Z_(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			q_(),
			J_(),
			Y_(),
			X_()
		];
	} }));
}
Z_.displayName = "CloudMoonRain";
//#endregion
//#region src/icons/cloud-moon.tsx
var Q_ = /*#__PURE__*/ m("<svg><path d=\"M9.59 12a4.1 4.1 0 0 1 3.79 2.47l.33-.02a3.28 3.28 0 1 1 0 6.55H5.47A2.46 2.46 0 0 1 3 18.55a2.46 2.46 0 0 1 2.47-2.47A4.1 4.1 0 0 1 9.6 12Z\"></svg>", !1, !0, !1), $_ = /*#__PURE__*/ m("<svg><path d=\"M18.5 12.3a5.5 5.5 0 0 0 1.77-3.12c.13-.61-.45-1.09-1.08-1.04-3.77.3-4.29-1.85-4.28-3.53 0-.61-.5-1.13-1.08-.94a5 5 0 0 0-3.4 4.31\"></svg>", !1, !0, !1);
function ev(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [Q_(), $_()];
	} }));
}
ev.displayName = "CloudMoon";
//#endregion
//#region src/icons/cloud-off.tsx
var tv = /*#__PURE__*/ m("<svg><path d=\"M20.79 15q.21-.65.21-1.36a4.3 4.3 0 0 0-4.67-4.35A5.3 5.3 0 0 0 11.47 6\"></svg>", !1, !0, !1), nv = /*#__PURE__*/ m("<svg><path d=\"M7.37 8a5.5 5.5 0 0 0-1.2 3.45A3.23 3.23 0 0 0 3 14.73C3 16.53 4.42 18 6.18 18H18\"></svg>", !1, !0, !1), rv = /*#__PURE__*/ m("<svg><path d=\"m2 2 20 20\"></svg>", !1, !0, !1);
function iv(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			tv(),
			nv(),
			rv()
		];
	} }));
}
iv.displayName = "CloudOff";
//#endregion
//#region src/icons/cloud-rain-wind.tsx
var av = /*#__PURE__*/ m("<svg><path d=\"M20.79 14q.21-.65.21-1.36a4.3 4.3 0 0 0-4.67-4.35A5.3 5.3 0 0 0 11.47 5a5.4 5.4 0 0 0-5.3 5.45A3.23 3.23 0 0 0 3 13.73c0 1.38.83 2.56 2 3.04\"></svg>", !1, !0, !1), ov = /*#__PURE__*/ m("<svg><path d=\"M9.76 15 8 19.68\"></svg>", !1, !0, !1), sv = /*#__PURE__*/ m("<svg><path d=\"m13.53 16.24-1.76 4.68\"></svg>", !1, !0, !1), cv = /*#__PURE__*/ m("<svg><path d=\"M17.76 15 16 19.68\"></svg>", !1, !0, !1);
function lv(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			av(),
			ov(),
			sv(),
			cv()
		];
	} }));
}
lv.displayName = "CloudRainWind";
//#endregion
//#region src/icons/cloud-rain.tsx
var uv = /*#__PURE__*/ m("<svg><path d=\"M20.79 14q.21-.65.21-1.36a4.3 4.3 0 0 0-4.67-4.35A5.3 5.3 0 0 0 11.47 5a5.4 5.4 0 0 0-5.3 5.45A3.23 3.23 0 0 0 3 13.73c0 1.38.83 2.56 2 3.04\"></svg>", !1, !0, !1), dv = /*#__PURE__*/ m("<svg><path d=\"M9 15v5\"></svg>", !1, !0, !1), fv = /*#__PURE__*/ m("<svg><path d=\"M13 17v5\"></svg>", !1, !0, !1), pv = /*#__PURE__*/ m("<svg><path d=\"M17 15v5\"></svg>", !1, !0, !1);
function mv(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			uv(),
			dv(),
			fv(),
			pv()
		];
	} }));
}
mv.displayName = "CloudRain";
//#endregion
//#region src/icons/cloud-snow.tsx
var hv = /*#__PURE__*/ m("<svg><g clip-path=url(#a)><path d=\"M20.79 14q.21-.65.21-1.36a4.3 4.3 0 0 0-4.67-4.35A5.3 5.3 0 0 0 11.47 5a5.4 5.4 0 0 0-5.3 5.45A3.23 3.23 0 0 0 3 13.73c0 1.38.83 2.56 2 3.04\"></path><path d=\"M9.01 16z\"></path><path d=\"M9.01 20z\"></path><path d=\"M13.01 21z\"></path><path d=\"M17.01 20H17\"></path><path d=\"M13.01 17z\"></path><path d=\"M17.01 16H17\"></svg>", !1, !0, !1), gv = /*#__PURE__*/ m("<svg><defs><clipPath id=a><rect width=24 height=24></svg>", !1, !0, !1);
function _v(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [hv(), gv()];
	} }));
}
_v.displayName = "CloudSnow";
//#endregion
//#region src/icons/cloud-sun-rain.tsx
var vv = /*#__PURE__*/ m("<svg><path d=\"M16.74 19q.26-.6.26-1.27a3.3 3.3 0 0 0-3.63-3.27 4.12 4.12 0 0 0-7.9 1.63A2.46 2.46 0 0 0 5 20.95\"></svg>", !1, !0, !1), yv = /*#__PURE__*/ m("<svg><path d=\"M9 19v2\"></svg>", !1, !0, !1), bv = /*#__PURE__*/ m("<svg><path d=\"M13 20v2\"></svg>", !1, !0, !1), xv = /*#__PURE__*/ m("<svg><path d=\"M11 8.11A4 4 0 0 1 15.81 11\"></svg>", !1, !0, !1), Sv = /*#__PURE__*/ m("<svg><path d=\"M13 2v2.5\"></svg>", !1, !0, !1), Cv = /*#__PURE__*/ m("<svg><path d=\"M17.5 5.5 19 4\"></svg>", !1, !0, !1), wv = /*#__PURE__*/ m("<svg><path d=\"M19 9.5h2.5\"></svg>", !1, !0, !1), Tv = /*#__PURE__*/ m("<svg><path d=\"M8.5 5.5 6.5 4\"></svg>", !1, !0, !1);
function Ev(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			vv(),
			yv(),
			bv(),
			xv(),
			Sv(),
			Cv(),
			wv(),
			Tv()
		];
	} }));
}
Ev.displayName = "CloudSunRain";
//#endregion
//#region src/icons/cloud-sun.tsx
var Dv = /*#__PURE__*/ m("<svg><path d=\"M9.59 12a4.1 4.1 0 0 1 3.79 2.47l.33-.02a3.28 3.28 0 1 1 0 6.55H5.47A2.46 2.46 0 0 1 3 18.55a2.46 2.46 0 0 1 2.47-2.47A4.1 4.1 0 0 1 9.6 12Z\"></svg>", !1, !0, !1), Ov = /*#__PURE__*/ m("<svg><path d=\"M11 8.11A4 4 0 0 1 15.81 11\"></svg>", !1, !0, !1), kv = /*#__PURE__*/ m("<svg><path d=\"M13 2v2.5\"></svg>", !1, !0, !1), Av = /*#__PURE__*/ m("<svg><path d=\"M17.5 5.5 19 4\"></svg>", !1, !0, !1), jv = /*#__PURE__*/ m("<svg><path d=\"M19 9.5h2.5\"></svg>", !1, !0, !1), Mv = /*#__PURE__*/ m("<svg><path d=\"M8.5 5.5 6.5 4\"></svg>", !1, !0, !1);
function Nv(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			Dv(),
			Ov(),
			kv(),
			Av(),
			jv(),
			Mv()
		];
	} }));
}
Nv.displayName = "CloudSun";
//#endregion
//#region src/icons/cloud-upload.tsx
var Pv = /*#__PURE__*/ m("<svg><path d=\"M20 14.45c.62-.76 1-1.74 1-2.81a4.3 4.3 0 0 0-4.67-4.35A5.3 5.3 0 0 0 11.47 4a5.4 5.4 0 0 0-5.3 5.45A3.23 3.23 0 0 0 3 12.73c0 .94.38 1.78 1 2.38\"></svg>", !1, !0, !1), Fv = /*#__PURE__*/ m("<svg><path d=\"M12 14v7\"></svg>", !1, !0, !1), Iv = /*#__PURE__*/ m("<svg><path d=\"m9 17 2.96-2.96a.05.05 0 0 1 .08 0L15 17\"></svg>", !1, !0, !1);
function Lv(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			Pv(),
			Fv(),
			Iv()
		];
	} }));
}
Lv.displayName = "CloudUpload";
//#endregion
//#region src/icons/cloud.tsx
var Rv = /*#__PURE__*/ m("<svg><path d=\"M11.47 6a5.3 5.3 0 0 1 4.87 3.3l.42-.03A4.3 4.3 0 0 1 21 13.64 4.3 4.3 0 0 1 16.76 18H6.18A3.23 3.23 0 0 1 3 14.73a3.23 3.23 0 0 1 3.18-3.29c0-3 2.37-5.44 5.3-5.44Z\"></svg>", !1, !0, !1);
function zv(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return Rv();
	} }));
}
zv.displayName = "Cloud";
//#endregion
//#region src/icons/clover.tsx
var Bv = /*#__PURE__*/ m("<svg><path d=\"M7.8 3.8a2.67 2.67 0 0 1 3.82 0l.37.38H12l.37-.37a2.67 2.67 0 0 1 3.83 0 2.9 2.9 0 0 1-.01 3.98 2.9 2.9 0 0 1 4 0 2.67 2.67 0 0 1 0 3.83l-.38.37V12l.37.37a2.67 2.67 0 0 1 0 3.83 2.96 2.96 0 0 1-4.03 0 2.9 2.9 0 0 1 .05 3.98 2.67 2.67 0 0 1-3.83 0l-.37-.37H12l-.37.37a2.67 2.67 0 0 1-3.83 0 2.9 2.9 0 0 1 0-3.98 2.9 2.9 0 0 1-3.98 0 2.67 2.67 0 0 1 0-3.83l.37-.37V12l-.37-.37a2.67 2.67 0 0 1 0-3.83 2.9 2.9 0 0 1 3.98 0 2.9 2.9 0 0 1 0-3.98Z\"></svg>", !1, !0, !1), Vv = /*#__PURE__*/ m("<svg><path d=\"M2 22 16.5 7.5\"></svg>", !1, !0, !1), Hv = /*#__PURE__*/ m("<svg><path d=\"m7.5 7.5 9 9\"></svg>", !1, !0, !1);
function Uv(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			Bv(),
			Vv(),
			Hv()
		];
	} }));
}
Uv.displayName = "Clover";
//#endregion
//#region src/icons/club.tsx
var Wv = /*#__PURE__*/ m("<svg><path d=\"M2 14a5.8 5.8 0 0 1 4-5.51V8a6 6 0 1 1 12 0v.49l.01.01A5.8 5.8 0 0 1 22 14a6 6 0 0 1-10.01 4.48A6 6 0 0 1 2 14Z\"></svg>", !1, !0, !1), Gv = /*#__PURE__*/ m("<svg><path d=\"M12 18.5V22\"></svg>", !1, !0, !1);
function Kv(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [Wv(), Gv()];
	} }));
}
Kv.displayName = "Club";
//#endregion
//#region src/icons/code-xml.tsx
var qv = /*#__PURE__*/ m("<svg><path d=\"m18 8 3.86 3.86a.2.2 0 0 1 0 .28L18 16\"></svg>", !1, !0, !1), Jv = /*#__PURE__*/ m("<svg><path d=\"m6 8-3.86 3.86a.2.2 0 0 0 0 .28L6 16\"></svg>", !1, !0, !1), Yv = /*#__PURE__*/ m("<svg><path d=\"m14 4-4 16\"></svg>", !1, !0, !1);
function Xv(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			qv(),
			Jv(),
			Yv()
		];
	} }));
}
Xv.displayName = "CodeXml";
//#endregion
//#region src/icons/code.tsx
var Zv = /*#__PURE__*/ m("<svg><path d=\"m16 6 5.86 5.86a.2.2 0 0 1 0 .28L16 18\"></svg>", !1, !0, !1), Qv = /*#__PURE__*/ m("<svg><path d=\"m8 6-5.86 5.86a.2.2 0 0 0 0 .28L8 18\"></svg>", !1, !0, !1);
function $v(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [Zv(), Qv()];
	} }));
}
$v.displayName = "Code";
//#endregion
//#region src/icons/coffee-bean.tsx
var ey = /*#__PURE__*/ m("<svg><path d=\"M17.66 17.66c-3.9 3.9-9.6 4.54-12.73 1.41s-2.5-8.82 1.41-12.73c3.9-3.9 9.6-4.54 12.73-1.41s2.5 8.82-1.41 12.73Z\"></svg>", !1, !0, !1), ty = /*#__PURE__*/ m("<svg><path d=\"M19.07 4.94c-2 .6-6.57 1.99-7.08 7.07-.49 4.99-5.06 6.48-7.07 7.07\"></svg>", !1, !0, !1);
function ny(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [ey(), ty()];
	} }));
}
ny.displayName = "CoffeeBean";
//#endregion
//#region src/icons/cog.tsx
var ry = /*#__PURE__*/ m("<svg><circle cx=12 cy=12 r=8></svg>", !1, !0, !1), iy = /*#__PURE__*/ m("<svg><path d=\"M12 2v2\"></svg>", !1, !0, !1), ay = /*#__PURE__*/ m("<svg><path d=\"M12 20v2\"></svg>", !1, !0, !1), oy = /*#__PURE__*/ m("<svg><path d=\"M2 12h2\"></svg>", !1, !0, !1), sy = /*#__PURE__*/ m("<svg><path d=\"M16 12h6\"></svg>", !1, !0, !1), cy = /*#__PURE__*/ m("<svg><path d=\"M19.07 4.93 18 6\"></svg>", !1, !0, !1), ly = /*#__PURE__*/ m("<svg><path d=\"m9 15-4.07 4.07\"></svg>", !1, !0, !1), uy = /*#__PURE__*/ m("<svg><path d=\"M4.93 4.93 9 9\"></svg>", !1, !0, !1), dy = /*#__PURE__*/ m("<svg><path d=\"m18 18 1.07 1.07\"></svg>", !1, !0, !1), fy = /*#__PURE__*/ m("<svg><circle cx=12 cy=12 r=4></svg>", !1, !0, !1), py = /*#__PURE__*/ m("<svg><path d=\"m15.83 2.76-.39.93M8.17 21.24l.39-.93\"></svg>", !1, !0, !1), my = /*#__PURE__*/ m("<svg><path d=\"m21.24 8.17-.92.39\"></svg>", !1, !0, !1), hy = /*#__PURE__*/ m("<svg><path d=\"m3.69 15.44-.93.39\"></svg>", !1, !0, !1), gy = /*#__PURE__*/ m("<svg><path d=\"m21.24 15.83-.93-.39\"></svg>", !1, !0, !1), _y = /*#__PURE__*/ m("<svg><path d=\"m3.69 8.56-.93-.39\"></svg>", !1, !0, !1), vy = /*#__PURE__*/ m("<svg><path d=\"m15.83 21.24-.39-.93\"></svg>", !1, !0, !1), yy = /*#__PURE__*/ m("<svg><path d=\"m8.56 3.69-.39-.93\"></svg>", !1, !0, !1);
function by(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			ry(),
			iy(),
			ay(),
			oy(),
			sy(),
			cy(),
			ly(),
			uy(),
			dy(),
			fy(),
			py(),
			my(),
			hy(),
			gy(),
			_y(),
			vy(),
			yy()
		];
	} }));
}
by.displayName = "Cog";
//#endregion
//#region src/icons/coin.tsx
var xy = /*#__PURE__*/ m("<svg><circle cx=12 cy=12 r=8></svg>", !1, !0, !1), Sy = /*#__PURE__*/ m("<svg><path d=\"M11 9h.8q.18.02.2.2V15\"></svg>", !1, !0, !1);
function Cy(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [xy(), Sy()];
	} }));
}
Cy.displayName = "Coin";
//#endregion
//#region src/icons/column-chart-plain-increasing.tsx
var wy = /*#__PURE__*/ m("<svg><path d=\"M5 21v-6\"></svg>", !1, !0, !1), Ty = /*#__PURE__*/ m("<svg><path d=\"M19 3v18\"></svg>", !1, !0, !1), Ey = /*#__PURE__*/ m("<svg><path d=\"M12 21V9\"></svg>", !1, !0, !1);
function Dy(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			wy(),
			Ty(),
			Ey()
		];
	} }));
}
Dy.displayName = "ColumnChartPlainIncreasing";
//#endregion
//#region src/icons/column-chart.tsx
var Oy = /*#__PURE__*/ m("<svg><path d=\"M3 3v17a1 1 0 0 0 1 1h17\"></svg>", !1, !0, !1), ky = /*#__PURE__*/ m("<svg><path d=\"M8 17v-4\"></svg>", !1, !0, !1), Ay = /*#__PURE__*/ m("<svg><path d=\"M13 5v12\"></svg>", !1, !0, !1), jy = /*#__PURE__*/ m("<svg><path d=\"M18 17V9\"></svg>", !1, !0, !1);
function My(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			Oy(),
			ky(),
			Ay(),
			jy()
		];
	} }));
}
My.displayName = "ColumnChart";
//#endregion
//#region src/icons/columns-2.tsx
var Ny = /*#__PURE__*/ m("<svg><rect width=18 height=18 x=3 y=3 rx=2></svg>", !1, !0, !1), Py = /*#__PURE__*/ m("<svg><path d=\"M12 3v18\"></svg>", !1, !0, !1);
function Fy(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [Ny(), Py()];
	} }));
}
Fy.displayName = "Columns2";
//#endregion
//#region src/icons/columns-3.tsx
var Iy = /*#__PURE__*/ m("<svg><rect width=18 height=18 x=3 y=3 rx=2></svg>", !1, !0, !1), Ly = /*#__PURE__*/ m("<svg><path d=\"M9 3v18\"></svg>", !1, !0, !1), Ry = /*#__PURE__*/ m("<svg><path d=\"M15 3v18\"></svg>", !1, !0, !1);
function zy(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			Iy(),
			Ly(),
			Ry()
		];
	} }));
}
zy.displayName = "Columns3";
//#endregion
//#region src/icons/combine.tsx
var By = /*#__PURE__*/ m("<svg><rect width=7 height=7 x=3 y=3 rx=1></svg>", !1, !0, !1), Vy = /*#__PURE__*/ m("<svg><rect width=7 height=7 x=14 y=14 rx=1></svg>", !1, !0, !1), Hy = /*#__PURE__*/ m("<svg><path d=\"M3 14v2c0 1.1.9 2 2 2h5\"></svg>", !1, !0, !1), Uy = /*#__PURE__*/ m("<svg><path d=\"m7 15 2.99 2.99V18L7 21\"></svg>", !1, !0, !1), Wy = /*#__PURE__*/ m("<svg><path d=\"M14 3a1 1 0 0 1 1 1v5a1 1 0 0 1-1 1\"></svg>", !1, !0, !1), Gy = /*#__PURE__*/ m("<svg><path d=\"M19 3a1 1 0 0 1 1 1v5a1 1 0 0 1-1 1\"></svg>", !1, !0, !1);
function Ky(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			By(),
			Vy(),
			Hy(),
			Uy(),
			Wy(),
			Gy()
		];
	} }));
}
Ky.displayName = "Combine";
//#endregion
//#region src/icons/command.tsx
var qy = /*#__PURE__*/ m("<svg><path d=\"M9 9H6a3 3 0 1 1 3-3zm0 0h6M9 9v9a3 3 0 1 1-3-3h12a3 3 0 1 1-3 3V9m0 0h3a3 3 0 1 0-3-3z\"></svg>", !1, !0, !1);
function Jy(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return qy();
	} }));
}
Jy.displayName = "Command";
//#endregion
//#region src/icons/compass.tsx
var Yy = /*#__PURE__*/ m("<svg><circle cx=12 cy=12 r=10></svg>", !1, !0, !1), Xy = /*#__PURE__*/ m("<svg><path d=\"m13.05 14.32-4.67 1.55a.2.2 0 0 1-.25-.25l1.55-4.67a2 2 0 0 1 1.27-1.27l4.67-1.55c.16-.06.3.1.25.25l-1.55 4.67a2 2 0 0 1-1.27 1.27\"></svg>", !1, !0, !1);
function Zy(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [Yy(), Xy()];
	} }));
}
Zy.displayName = "Compass";
//#endregion
//#region src/icons/component.tsx
var Qy = /*#__PURE__*/ m("<svg><path d=\"m12.68 2.7 2.16 2.16a1 1 0 0 1 0 1.42l-2.16 2.16a1 1 0 0 1-1.42 0L9.11 6.28a1 1 0 0 1 0-1.42l2.15-2.15a1 1 0 0 1 1.42 0Z\"></svg>", !1, !0, !1), $y = /*#__PURE__*/ m("<svg><path d=\"m6.28 9.16 2.16 2.16a1 1 0 0 1 0 1.42l-2.16 2.15a1 1 0 0 1-1.42 0l-2.15-2.15a1 1 0 0 1 0-1.42l2.15-2.16a1 1 0 0 1 1.42 0\"></svg>", !1, !0, !1), eb = /*#__PURE__*/ m("<svg><path d=\"m19.14 9.1 2.15 2.16a1 1 0 0 1 0 1.42l-2.15 2.16a1 1 0 0 1-1.42 0l-2.16-2.16a1 1 0 0 1 0-1.42l2.16-2.15a1 1 0 0 1 1.42 0Z\"></svg>", !1, !0, !1), tb = /*#__PURE__*/ m("<svg><path d=\"m12.74 15.56 2.15 2.16a1 1 0 0 1 0 1.42l-2.15 2.15a1 1 0 0 1-1.42 0l-2.16-2.15a1 1 0 0 1 0-1.42l2.16-2.16a1 1 0 0 1 1.42 0\"></svg>", !1, !0, !1);
function nb(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			Qy(),
			$y(),
			eb(),
			tb()
		];
	} }));
}
nb.displayName = "Component";
//#endregion
//#region src/icons/computer.tsx
var rb = /*#__PURE__*/ m("<svg><rect width=20 height=8 x=2 y=14 rx=2></svg>", !1, !0, !1), ib = /*#__PURE__*/ m("<svg><rect width=16 height=12 x=4 y=2 rx=2></svg>", !1, !0, !1), ab = /*#__PURE__*/ m("<svg><path d=\"M8 6h1\"></svg>", !1, !0, !1), ob = /*#__PURE__*/ m("<svg><path d=\"M6.01 18H6\"></svg>", !1, !0, !1), sb = /*#__PURE__*/ m("<svg><path d=\"M12 18h6\"></svg>", !1, !0, !1);
function cb(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			rb(),
			ib(),
			ab(),
			ob(),
			sb()
		];
	} }));
}
cb.displayName = "Computer";
//#endregion
//#region src/icons/concierge-bell.tsx
var lb = /*#__PURE__*/ m("<svg><path d=\"M3 20h18a1 1 0 0 0 1-1v-1a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v1a1 1 0 0 0 1 1Z\"></svg>", !1, !0, !1), ub = /*#__PURE__*/ m("<svg><path d=\"M4 16a8 8 0 1 1 16 0\"></svg>", !1, !0, !1), db = /*#__PURE__*/ m("<svg><path d=\"M12 8V4\"></svg>", !1, !0, !1), fb = /*#__PURE__*/ m("<svg><path d=\"M10 4h4\"></svg>", !1, !0, !1);
function pb(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			lb(),
			ub(),
			db(),
			fb()
		];
	} }));
}
pb.displayName = "ConciergeBell";
//#endregion
//#region src/icons/cone.tsx
var mb = /*#__PURE__*/ m("<svg><ellipse cx=12 cy=19 rx=9 ry=3></svg>", !1, !0, !1), hb = /*#__PURE__*/ m("<svg><path d=\"m3 19 8.11-16.43a.98.98 0 0 1 1.78 0L21 19\"></svg>", !1, !0, !1);
function gb(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [mb(), hb()];
	} }));
}
gb.displayName = "Cone";
//#endregion
//#region src/icons/construction.tsx
var _b = /*#__PURE__*/ m("<svg><rect width=20 height=8 x=2 y=6 rx=1></svg>", !1, !0, !1), vb = /*#__PURE__*/ m("<svg><path d=\"M7 3v2\"></svg>", !1, !0, !1), yb = /*#__PURE__*/ m("<svg><path d=\"M7 14v7\"></svg>", !1, !0, !1), bb = /*#__PURE__*/ m("<svg><path d=\"M17 3v3\"></svg>", !1, !0, !1), xb = /*#__PURE__*/ m("<svg><path d=\"M17 14v7\"></svg>", !1, !0, !1), Sb = /*#__PURE__*/ m("<svg><path d=\"M2.5 6.5 10 14\"></svg>", !1, !0, !1), Cb = /*#__PURE__*/ m("<svg><path d=\"m8 6 8 8\"></svg>", !1, !0, !1), wb = /*#__PURE__*/ m("<svg><path d=\"m14 6 7.5 7.5\"></svg>", !1, !0, !1);
function Tb(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			_b(),
			vb(),
			yb(),
			bb(),
			xb(),
			Sb(),
			Cb(),
			wb()
		];
	} }));
}
Tb.displayName = "Construction";
//#endregion
//#region src/icons/contact-round.tsx
var Eb = /*#__PURE__*/ m("<svg><rect width=18 height=18 x=3 y=3 rx=2></svg>", !1, !0, !1), Db = /*#__PURE__*/ m("<svg><circle cx=12 cy=11 r=4></svg>", !1, !0, !1), Ob = /*#__PURE__*/ m("<svg><path d=\"M8 2v2\"></svg>", !1, !0, !1), kb = /*#__PURE__*/ m("<svg><path d=\"M16 2v2\"></svg>", !1, !0, !1), Ab = /*#__PURE__*/ m("<svg><path d=\"M18 21a6 6 0 0 0-12 0\"></svg>", !1, !0, !1);
function jb(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			Eb(),
			Db(),
			Ob(),
			kb(),
			Ab()
		];
	} }));
}
jb.displayName = "ContactRound";
//#endregion
//#region src/icons/contact.tsx
var Mb = /*#__PURE__*/ m("<svg><rect width=18 height=18 x=3 y=3 rx=2></svg>", !1, !0, !1), Nb = /*#__PURE__*/ m("<svg><circle cx=12 cy=10 r=3></svg>", !1, !0, !1), Pb = /*#__PURE__*/ m("<svg><path d=\"M7 21v-2c0-1.1.9-2 2-2h6a2 2 0 0 1 2 2v2\"></svg>", !1, !0, !1), Fb = /*#__PURE__*/ m("<svg><path d=\"M8 2v2\"></svg>", !1, !0, !1), Ib = /*#__PURE__*/ m("<svg><path d=\"M16 2v2\"></svg>", !1, !0, !1);
function Lb(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			Mb(),
			Nb(),
			Pb(),
			Fb(),
			Ib()
		];
	} }));
}
Lb.displayName = "Contact";
//#endregion
//#region src/icons/cookie.tsx
var Rb = /*#__PURE__*/ m("<svg><path d=\"M21.93 13.55A10.06 10.06 0 0 1 12 22 10 10 0 0 1 2 12c0-5 3.66-9.18 8.45-9.93.3-.05.55.19.58.48A5 5 0 0 0 16 7h.02c.53 0 .98.47.98 1a5 5 0 0 0 4.45 4.97c.3.03.53.29.48.58Z\"></svg>", !1, !0, !1), zb = /*#__PURE__*/ m("<svg><path d=\"M8.01 8H8\"></svg>", !1, !0, !1), Bb = /*#__PURE__*/ m("<svg><path d=\"M8.01 14H8\"></svg>", !1, !0, !1), Vb = /*#__PURE__*/ m("<svg><path d=\"M12.01 17H12\"></svg>", !1, !0, !1), Hb = /*#__PURE__*/ m("<svg><path d=\"M22.01 8H22\"></svg>", !1, !0, !1), Ub = /*#__PURE__*/ m("<svg><path d=\"M21.01 3H21\"></svg>", !1, !0, !1), Wb = /*#__PURE__*/ m("<svg><path d=\"M16.01 2H16\"></svg>", !1, !0, !1), Gb = /*#__PURE__*/ m("<svg><path d=\"M12.01 12H12\"></svg>", !1, !0, !1), Kb = /*#__PURE__*/ m("<svg><path d=\"M16.01 16H16\"></svg>", !1, !0, !1);
function qb(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			Rb(),
			zb(),
			Bb(),
			Vb(),
			Hb(),
			Ub(),
			Wb(),
			Gb(),
			Kb()
		];
	} }));
}
qb.displayName = "Cookie";
//#endregion
//#region src/icons/cooking-pot.tsx
var Jb = /*#__PURE__*/ m("<svg><path d=\"M4 12v8c0 1.1.9 2 2 2h12a2 2 0 0 0 2-2v-8\"></svg>", !1, !0, !1), Yb = /*#__PURE__*/ m("<svg><path d=\"M2 12h20\"></svg>", !1, !0, !1), Xb = /*#__PURE__*/ m("<svg><path d=\"m4 8 16-4\"></svg>", !1, !0, !1), Zb = /*#__PURE__*/ m("<svg><path d=\"m8.69 5.96-.24-.98a2 2 0 0 1 1.48-2.4l1.95-.47a2 2 0 0 1 2.4 1.47l.24.98\"></svg>", !1, !0, !1);
function Qb(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			Jb(),
			Yb(),
			Xb(),
			Zb()
		];
	} }));
}
Qb.displayName = "CookingPot";
//#endregion
//#region src/icons/copy-check.tsx
var $b = /*#__PURE__*/ m("<svg><path d=\"M4 16a2 2 0 0 1-2-2V4c0-1.1.9-2 2-2h10a2 2 0 0 1 2 2\"></svg>", !1, !0, !1), ex = /*#__PURE__*/ m("<svg><path d=\"M20 8H10a2 2 0 0 0-2 2v10c0 1.1.9 2 2 2h10a2 2 0 0 0 2-2V10a2 2 0 0 0-2-2\"></svg>", !1, !0, !1), tx = /*#__PURE__*/ m("<svg><path d=\"m12 15.12 1.98 1.98q.14.12.28 0L18 13\"></svg>", !1, !0, !1);
function nx(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			$b(),
			ex(),
			tx()
		];
	} }));
}
nx.displayName = "CopyCheck";
//#endregion
//#region src/icons/copy-minus.tsx
var rx = /*#__PURE__*/ m("<svg><path d=\"M4 16a2 2 0 0 1-2-2V4c0-1.1.9-2 2-2h10a2 2 0 0 1 2 2\"></svg>", !1, !0, !1), ix = /*#__PURE__*/ m("<svg><path d=\"M10 8h10a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H10a2 2 0 0 1-2-2V10c0-1.1.9-2 2-2Z\"></svg>", !1, !0, !1), ax = /*#__PURE__*/ m("<svg><path d=\"M12 15h6\"></svg>", !1, !0, !1);
function ox(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			rx(),
			ix(),
			ax()
		];
	} }));
}
ox.displayName = "CopyMinus";
//#endregion
//#region src/icons/copy-plus.tsx
var sx = /*#__PURE__*/ m("<svg><path d=\"M4 16a2 2 0 0 1-2-2V4c0-1.1.9-2 2-2h10a2 2 0 0 1 2 2\"></svg>", !1, !0, !1), cx = /*#__PURE__*/ m("<svg><path d=\"M10 8h10a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H10a2 2 0 0 1-2-2V10c0-1.1.9-2 2-2Z\"></svg>", !1, !0, !1), lx = /*#__PURE__*/ m("<svg><path d=\"M12 15h6\"></svg>", !1, !0, !1), ux = /*#__PURE__*/ m("<svg><path d=\"M15 12v6\"></svg>", !1, !0, !1);
function dx(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			sx(),
			cx(),
			lx(),
			ux()
		];
	} }));
}
dx.displayName = "CopyPlus";
//#endregion
//#region src/icons/copy-slash.tsx
var fx = /*#__PURE__*/ m("<svg><path d=\"M4 16a2 2 0 0 1-2-2V4c0-1.1.9-2 2-2h10a2 2 0 0 1 2 2\"></svg>", !1, !0, !1), px = /*#__PURE__*/ m("<svg><path d=\"M10 8h10a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H10a2 2 0 0 1-2-2V10c0-1.1.9-2 2-2Z\"></svg>", !1, !0, !1), mx = /*#__PURE__*/ m("<svg><path d=\"m12 18 6-6\"></svg>", !1, !0, !1);
function hx(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			fx(),
			px(),
			mx()
		];
	} }));
}
hx.displayName = "CopySlash";
//#endregion
//#region src/icons/copy-x.tsx
var gx = /*#__PURE__*/ m("<svg><path d=\"M4 16a2 2 0 0 1-2-2V4c0-1.1.9-2 2-2h10a2 2 0 0 1 2 2\"></svg>", !1, !0, !1), _x = /*#__PURE__*/ m("<svg><path d=\"M20 8H10a2 2 0 0 0-2 2v10c0 1.1.9 2 2 2h10a2 2 0 0 0 2-2V10a2 2 0 0 0-2-2\"></svg>", !1, !0, !1), vx = /*#__PURE__*/ m("<svg><path d=\"m12 12 6 6\"></svg>", !1, !0, !1), yx = /*#__PURE__*/ m("<svg><path d=\"m12 18 6-6\"></svg>", !1, !0, !1);
function bx(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			gx(),
			_x(),
			vx(),
			yx()
		];
	} }));
}
bx.displayName = "CopyX";
//#endregion
//#region src/icons/copy.tsx
var xx = /*#__PURE__*/ m("<svg><path d=\"M4 16a2 2 0 0 1-2-2V4c0-1.1.9-2 2-2h10a2 2 0 0 1 2 2\"></svg>", !1, !0, !1), Sx = /*#__PURE__*/ m("<svg><rect width=14 height=14 x=8 y=8 rx=2></svg>", !1, !0, !1);
function Cx(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [xx(), Sx()];
	} }));
}
Cx.displayName = "Copy";
//#endregion
//#region src/icons/corner-down-left.tsx
var wx = /*#__PURE__*/ m("<svg><path d=\"M20 4v7a4 4 0 0 1-4 4H4\"></svg>", !1, !0, !1), Tx = /*#__PURE__*/ m("<svg><path d=\"m9 10-4.96 4.96a.05.05 0 0 0 0 .08L9 20\"></svg>", !1, !0, !1);
function Ex(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [wx(), Tx()];
	} }));
}
Ex.displayName = "CornerDownLeft";
//#endregion
//#region src/icons/corner-down-right.tsx
var Dx = /*#__PURE__*/ m("<svg><path d=\"M4 4v7a4 4 0 0 0 4 4h12\"></svg>", !1, !0, !1), Ox = /*#__PURE__*/ m("<svg><path d=\"m15 10 4.96 4.96q.03.04 0 .08L15 20\"></svg>", !1, !0, !1);
function kx(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [Dx(), Ox()];
	} }));
}
kx.displayName = "CornerDownRight";
//#endregion
//#region src/icons/corner-left-down.tsx
var Ax = /*#__PURE__*/ m("<svg><path d=\"M20 4h-7a4 4 0 0 0-4 4v12\"></svg>", !1, !0, !1), jx = /*#__PURE__*/ m("<svg><path d=\"m14 15-4.96 4.96a.05.05 0 0 1-.08 0L4 15\"></svg>", !1, !0, !1);
function Mx(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [Ax(), jx()];
	} }));
}
Mx.displayName = "CornerLeftDown";
//#endregion
//#region src/icons/corner-left-up.tsx
var Nx = /*#__PURE__*/ m("<svg><path d=\"M20 20h-7a4 4 0 0 1-4-4V4\"></svg>", !1, !0, !1), Px = /*#__PURE__*/ m("<svg><path d=\"M14 9 9.04 4.04a.05.05 0 0 0-.08 0L4 9\"></svg>", !1, !0, !1);
function Fx(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [Nx(), Px()];
	} }));
}
Fx.displayName = "CornerLeftUp";
//#endregion
//#region src/icons/corner-right-down.tsx
var Ix = /*#__PURE__*/ m("<svg><path d=\"M4 4h7a4 4 0 0 1 4 4v12\"></svg>", !1, !0, !1), Lx = /*#__PURE__*/ m("<svg><path d=\"m10 15 4.96 4.96q.04.03.08 0L20 15\"></svg>", !1, !0, !1);
function Rx(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [Ix(), Lx()];
	} }));
}
Rx.displayName = "CornerRightDown";
//#endregion
//#region src/icons/corner-right-up.tsx
var zx = /*#__PURE__*/ m("<svg><path d=\"M4 20h7a4 4 0 0 0 4-4V4\"></svg>", !1, !0, !1), Bx = /*#__PURE__*/ m("<svg><path d=\"m10 9 4.96-4.96a.05.05 0 0 1 .08 0L20 9\"></svg>", !1, !0, !1);
function Vx(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [zx(), Bx()];
	} }));
}
Vx.displayName = "CornerRightUp";
//#endregion
//#region src/icons/corner-up-left.tsx
var Hx = /*#__PURE__*/ m("<svg><path d=\"M20 20v-7a4 4 0 0 0-4-4H4\"></svg>", !1, !0, !1), Ux = /*#__PURE__*/ m("<svg><path d=\"M9 14 4.04 9.04a.05.05 0 0 1 0-.08L9 4\"></svg>", !1, !0, !1);
function Wx(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [Hx(), Ux()];
	} }));
}
Wx.displayName = "CornerUpLeft";
//#endregion
//#region src/icons/corner-up-right.tsx
var Gx = /*#__PURE__*/ m("<svg><path d=\"M4 20v-7a4 4 0 0 1 4-4h12\"></svg>", !1, !0, !1), Kx = /*#__PURE__*/ m("<svg><path d=\"m15 14 4.96-4.96a.05.05 0 0 0 0-.08L15 4\"></svg>", !1, !0, !1);
function qx(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [Gx(), Kx()];
	} }));
}
qx.displayName = "CornerUpRight";
//#endregion
//#region src/icons/cpu-2.tsx
var Jx = /*#__PURE__*/ m("<svg><path d=\"M6 4h12a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6c0-1.1.9-2 2-2Z\"></svg>", !1, !0, !1), Yx = /*#__PURE__*/ m("<svg><path d=\"M14 8h1a1 1 0 0 1 1 1v1\"></svg>", !1, !0, !1), Xx = /*#__PURE__*/ m("<svg><path d=\"M16 14v1a1 1 0 0 1-1 1h-1\"></svg>", !1, !0, !1), Zx = /*#__PURE__*/ m("<svg><path d=\"M10 16H9a1 1 0 0 1-1-1v-1\"></svg>", !1, !0, !1), Qx = /*#__PURE__*/ m("<svg><path d=\"M10 8H9a1 1 0 0 0-1 1v1\"></svg>", !1, !0, !1), $x = /*#__PURE__*/ m("<svg><path d=\"M7 2v2\"></svg>", !1, !0, !1), eS = /*#__PURE__*/ m("<svg><path d=\"M12 2v2\"></svg>", !1, !0, !1), tS = /*#__PURE__*/ m("<svg><path d=\"M17 2v2\"></svg>", !1, !0, !1), nS = /*#__PURE__*/ m("<svg><path d=\"M20 7h2\"></svg>", !1, !0, !1), rS = /*#__PURE__*/ m("<svg><path d=\"M20 12h2\"></svg>", !1, !0, !1), iS = /*#__PURE__*/ m("<svg><path d=\"M20 17h2\"></svg>", !1, !0, !1), aS = /*#__PURE__*/ m("<svg><path d=\"M4 7H2\"></svg>", !1, !0, !1), oS = /*#__PURE__*/ m("<svg><path d=\"M4 12H2\"></svg>", !1, !0, !1), sS = /*#__PURE__*/ m("<svg><path d=\"M4 17H2\"></svg>", !1, !0, !1), cS = /*#__PURE__*/ m("<svg><path d=\"M7 20v2\"></svg>", !1, !0, !1), lS = /*#__PURE__*/ m("<svg><path d=\"M12 20v2\"></svg>", !1, !0, !1), uS = /*#__PURE__*/ m("<svg><path d=\"M17 20v2\"></svg>", !1, !0, !1);
function dS(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			Jx(),
			Yx(),
			Xx(),
			Zx(),
			Qx(),
			$x(),
			eS(),
			tS(),
			nS(),
			rS(),
			iS(),
			aS(),
			oS(),
			sS(),
			cS(),
			lS(),
			uS()
		];
	} }));
}
dS.displayName = "Cpu2";
//#endregion
//#region src/icons/cpu-ai.tsx
var fS = /*#__PURE__*/ m("<svg><rect width=16 height=16 x=4 y=4 rx=2></svg>", !1, !0, !1), pS = /*#__PURE__*/ m("<svg><path d=\"M7 2v2\"></svg>", !1, !0, !1), mS = /*#__PURE__*/ m("<svg><path d=\"M12 2v2\"></svg>", !1, !0, !1), hS = /*#__PURE__*/ m("<svg><path d=\"M17 2v2\"></svg>", !1, !0, !1), gS = /*#__PURE__*/ m("<svg><path d=\"M20 7h2\"></svg>", !1, !0, !1), _S = /*#__PURE__*/ m("<svg><path d=\"M20 12h2\"></svg>", !1, !0, !1), vS = /*#__PURE__*/ m("<svg><path d=\"M20 17h2\"></svg>", !1, !0, !1), yS = /*#__PURE__*/ m("<svg><path d=\"M4 7H2\"></svg>", !1, !0, !1), bS = /*#__PURE__*/ m("<svg><path d=\"M4 12H2\"></svg>", !1, !0, !1), xS = /*#__PURE__*/ m("<svg><path d=\"M4 17H2\"></svg>", !1, !0, !1), SS = /*#__PURE__*/ m("<svg><path d=\"M7 20v2\"></svg>", !1, !0, !1), CS = /*#__PURE__*/ m("<svg><path d=\"M12 20v2\"></svg>", !1, !0, !1), wS = /*#__PURE__*/ m("<svg><path d=\"M17 20v2\"></svg>", !1, !0, !1), TS = /*#__PURE__*/ m("<svg><path d=\"M12 15v-4a2 2 0 1 0-4 0v4\"></svg>", !1, !0, !1), ES = /*#__PURE__*/ m("<svg><path d=\"M8 13h4\"></svg>", !1, !0, !1), DS = /*#__PURE__*/ m("<svg><path d=\"M16 9v6\"></svg>", !1, !0, !1);
function OS(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			fS(),
			pS(),
			mS(),
			hS(),
			gS(),
			_S(),
			vS(),
			yS(),
			bS(),
			xS(),
			SS(),
			CS(),
			wS(),
			TS(),
			ES(),
			DS()
		];
	} }));
}
OS.displayName = "CpuAi";
//#endregion
//#region src/icons/cpu.tsx
var kS = /*#__PURE__*/ m("<svg><rect width=16 height=16 x=4 y=4 rx=2></svg>", !1, !0, !1), AS = /*#__PURE__*/ m("<svg><rect width=8 height=8 x=8 y=8 rx=1></svg>", !1, !0, !1), jS = /*#__PURE__*/ m("<svg><path d=\"M7 2v2\"></svg>", !1, !0, !1), MS = /*#__PURE__*/ m("<svg><path d=\"M12 2v2\"></svg>", !1, !0, !1), NS = /*#__PURE__*/ m("<svg><path d=\"M17 2v2\"></svg>", !1, !0, !1), PS = /*#__PURE__*/ m("<svg><path d=\"M20 7h2\"></svg>", !1, !0, !1), FS = /*#__PURE__*/ m("<svg><path d=\"M20 12h2\"></svg>", !1, !0, !1), IS = /*#__PURE__*/ m("<svg><path d=\"M20 17h2\"></svg>", !1, !0, !1), LS = /*#__PURE__*/ m("<svg><path d=\"M4 7H2\"></svg>", !1, !0, !1), RS = /*#__PURE__*/ m("<svg><path d=\"M4 12H2\"></svg>", !1, !0, !1), zS = /*#__PURE__*/ m("<svg><path d=\"M4 17H2\"></svg>", !1, !0, !1), BS = /*#__PURE__*/ m("<svg><path d=\"M7 20v2\"></svg>", !1, !0, !1), VS = /*#__PURE__*/ m("<svg><path d=\"M12 20v2\"></svg>", !1, !0, !1), HS = /*#__PURE__*/ m("<svg><path d=\"M17 20v2\"></svg>", !1, !0, !1);
function US(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			kS(),
			AS(),
			jS(),
			MS(),
			NS(),
			PS(),
			FS(),
			IS(),
			LS(),
			RS(),
			zS(),
			BS(),
			VS(),
			HS()
		];
	} }));
}
US.displayName = "Cpu";
//#endregion
//#region src/icons/creative-commons.tsx
var WS = /*#__PURE__*/ m("<svg><circle cx=12 cy=12 r=10></svg>", !1, !0, !1), GS = /*#__PURE__*/ m("<svg><path d=\"M10 14.83a3 3 0 1 1 0-5.66\"></svg>", !1, !0, !1), KS = /*#__PURE__*/ m("<svg><path d=\"M17 14.83a3 3 0 1 1 0-5.66\"></svg>", !1, !0, !1);
function qS(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			WS(),
			GS(),
			KS()
		];
	} }));
}
qS.displayName = "CreativeCommons";
//#endregion
//#region src/icons/credit-card-disabled.tsx
var JS = /*#__PURE__*/ m("<svg><path d=\"M2 10v7c0 1.1.9 2 2 2h7m-9-9V7c0-1.1.9-2 2-2h16a2 2 0 0 1 2 2v3M2 10h20m0 0v1\"></svg>", !1, !0, !1), YS = /*#__PURE__*/ m("<svg><circle cx=18 cy=17 r=3></svg>", !1, !0, !1), XS = /*#__PURE__*/ m("<svg><path d=\"m16 16 4 2\"></svg>", !1, !0, !1);
function ZS(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			JS(),
			YS(),
			XS()
		];
	} }));
}
ZS.displayName = "CreditCardDisabled";
//#endregion
//#region src/icons/credit-card-plus.tsx
var QS = /*#__PURE__*/ m("<svg><path d=\"M2 10v7c0 1.1.9 2 2 2h7m-9-9V7c0-1.1.9-2 2-2h16a2 2 0 0 1 2 2v3M2 10h20m0 0v3\"></svg>", !1, !0, !1), $S = /*#__PURE__*/ m("<svg><path d=\"M15 18h6\"></svg>", !1, !0, !1), eC = /*#__PURE__*/ m("<svg><path d=\"M18 15v6\"></svg>", !1, !0, !1);
function tC(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			QS(),
			$S(),
			eC()
		];
	} }));
}
tC.displayName = "CreditCardPlus";
//#endregion
//#region src/icons/credit-card.tsx
var nC = /*#__PURE__*/ m("<svg><path d=\"M2 10v7c0 1.1.9 2 2 2h16a2 2 0 0 0 2-2v-7M2 10V7c0-1.1.9-2 2-2h16a2 2 0 0 1 2 2v3M2 10h20\"></svg>", !1, !0, !1);
function rC(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return nC();
	} }));
}
rC.displayName = "CreditCard";
//#endregion
//#region src/icons/croissant.tsx
var iC = /*#__PURE__*/ m("<svg><path d=\"m18.72 6.8-.82.58-.03-.04-.02-.05zm-2.53-4.4.81-.58.03.04.03.05zm-.28-.15-.03 1zm2.26 5.73.6.8zm-2.27 1.8-.6-.8c.42-.32.75-.6 1.1-.88s.71-.58 1.17-.92l.6.8.6.8c-.42.3-.75.58-1.1.86-.34.28-.7.58-1.17.93zm2.82-2.98-.87.5-2.53-4.4.87-.5.87-.5 2.52 4.4zm-2.53-4.4-.81.59q.18.25.5.26l.03-1 .02-1c.43.02.82.23 1.07.57zm-.28-.15-.03 1a10 10 0 0 0-4.88.9l-.46-.89-.45-.89a12 12 0 0 1 5.84-1.11zm2.26 5.73-.6-.8.27-.24.02-.03-.02.05-.02.13q0 .08.03.17t.05.12l.82-.58.8-.59a1.5 1.5 0 0 1 .05 1.74 3 3 0 0 1-.8.83z\"></svg>", !1, !0, !1), aC = /*#__PURE__*/ m("<svg><path d=\"M17.58 3.9a1 1 0 1 1-1.02-1.72l.51.86zm1.6 4.54a1 1 0 0 1-.72-1.86l.36.93zm-2.11-5.4-.51-.86c2.16-1.28 4.48-.55 5.4 1.11a3 3 0 0 1 .06 2.86 5 5 0 0 1-2.83 2.29l-.37-.93-.36-.93c1.09-.43 1.58-.94 1.77-1.32.18-.36.15-.7-.01-1-.33-.59-1.36-1.12-2.64-.36z\"></svg>", !1, !0, !1), oC = /*#__PURE__*/ m("<svg><path d=\"m10.19 18.22.33-.94-.05-.02-.05-.01zm-4.94-1.15-.33.94.05.02.05.01zm-.23-.23.95-.31zm6.15.52.94.34zm1.07-2.69-.93-.35-.54 1.32c-.17.41-.35.84-.54 1.38l.94.34.94.34c.18-.49.34-.88.51-1.29s.36-.84.56-1.38zm-2.05 3.55.23-.97-4.94-1.16-.23.98-.23.97 4.94 1.15zm-4.94-1.15.33-.95q.28.1.4.41l-.96.31-.95.31c.13.4.45.72.85.86zm-.23-.23.95-.31a10 10 0 0 1-.53-4.93l-.99-.17-.98-.18c-.37 2-.06 3.88.6 5.9zm6.15.52-.94-.34-.16.33-.01.02.03-.03.12-.06a.5.5 0 0 1 .31 0l-.33.94-.33.94a1.5 1.5 0 0 0 1.68-.45c.3-.32.47-.74.57-1z\"></svg>", !1, !0, !1), sC = /*#__PURE__*/ m("<svg><path d=\"m3.4 10.61-.43.91zm9.76 4.5.42-.9zm3.34-4.4.77-.64zm-6.88-8.1.77-.65zm-1.01-.2-.46-.9zM2.94 9.37l.93.35zm13.42 4.84-.78-.63zM3.39 10.6l-.42.91 9.77 4.5.42-.9.42-.9L3.81 9.7zm13.11.1.77-.64-6.88-8.1-.77.64-.76.64 6.88 8.11zm-7.9-8.3-.45-.9C6.37 2.42 3.62 4.73 2 9.01l.94.36.93.35c1.44-3.8 3.84-5.74 5.2-6.42zm1.02.2.77-.65a1.8 1.8 0 0 0-2.24-.45l.46.9.45.89h-.11l-.1-.05zm6.74 11.6.78.63c1.12-1.38 1.29-3.4.13-4.77l-.77.64-.76.65c.43.5.47 1.44-.16 2.22zm-3.2.9-.42.92c1.54.7 3.34.11 4.4-1.2l-.78-.62-.78-.63c-.59.73-1.44.89-2 .63zm-9.77-4.5.42-.9.04.02.01.03.01-.04-.93-.35L2 9.02c-.36.95 0 2.05.97 2.5z\"></svg>", !1, !0, !1), cC = /*#__PURE__*/ m("<svg><path d=\"M7.07 18a1 1 0 0 0-1.92-.56l.96.29zm4.83.2a1 1 0 1 0-2-.16l1 .08zm-5.8-.47-.95-.28c-.71 2.42.7 4.43 2.55 4.85.94.21 1.97 0 2.79-.74q1.21-1.11 1.41-3.36l-1-.08-1-.09c-.1 1.17-.45 1.77-.76 2.06q-.46.4-1 .26c-.7-.16-1.47-1-1.07-2.34z\"></svg>", !1, !0, !1);
function lC(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			iC(),
			aC(),
			oC(),
			sC(),
			cC()
		];
	} }));
}
lC.displayName = "Croissant";
//#endregion
//#region src/icons/crosshair.tsx
var uC = /*#__PURE__*/ m("<svg><circle cx=12 cy=12 r=10></svg>", !1, !0, !1), dC = /*#__PURE__*/ m("<svg><path d=\"M12 2v4\"></svg>", !1, !0, !1), fC = /*#__PURE__*/ m("<svg><path d=\"M12 18v4\"></svg>", !1, !0, !1), pC = /*#__PURE__*/ m("<svg><path d=\"M18 12h4\"></svg>", !1, !0, !1), mC = /*#__PURE__*/ m("<svg><path d=\"M2 12h4\"></svg>", !1, !0, !1);
function hC(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			uC(),
			dC(),
			fC(),
			pC(),
			mC()
		];
	} }));
}
hC.displayName = "Crosshair";
//#endregion
//#region src/icons/crown-3.tsx
var gC = /*#__PURE__*/ m("<svg><path d=\"m11.86 7.08-3.01 5.28a.16.16 0 0 1-.23.06L4.25 9.5a.16.16 0 0 0-.24.18l2.17 8.7c.09.37.41.62.78.62h10.08c.37 0 .7-.25.78-.61L20 9.68a.16.16 0 0 0-.24-.18l-4.37 2.92a.16.16 0 0 1-.23-.06l-3-5.28a.16.16 0 0 0-.29 0Z\"></svg>", !1, !0, !1), _C = /*#__PURE__*/ m("<svg><circle cx=12 cy=5 r=1></svg>", !1, !0, !1), vC = /*#__PURE__*/ m("<svg><circle cx=21 cy=8 r=1></svg>", !1, !0, !1), yC = /*#__PURE__*/ m("<svg><circle cx=3 cy=8 r=1></svg>", !1, !0, !1);
function bC(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			gC(),
			_C(),
			vC(),
			yC()
		];
	} }));
}
bC.displayName = "Crown3";
//#endregion
//#region src/icons/crown.tsx
var xC = /*#__PURE__*/ m("<svg><path d=\"M2.13 5.5a.2.2 0 0 1 .3-.21l5.4 3.6c.09.06.22.02.28-.08l3.72-6.5a.2.2 0 0 1 .34 0l3.72 6.5c.06.1.2.14.29.07l5.39-3.6a.2.2 0 0 1 .3.22L19.2 16.24a1 1 0 0 1-.97.76H5.78a1 1 0 0 1-.97-.76z\"></svg>", !1, !0, !1), SC = /*#__PURE__*/ m("<svg><path d=\"M5 21h14\"></svg>", !1, !0, !1);
function CC(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [xC(), SC()];
	} }));
}
CC.displayName = "Crown";
//#endregion
//#region src/icons/cuboid.tsx
var wC = /*#__PURE__*/ m("<svg><path d=\"M2 10.08v5.95c0 .71.36 1.37.94 1.75l6.04 3.9c.63.41 1.42.43 2.06.04l9.97-6.02c.61-.37.99-1.05.99-1.78V7.97c0-.71-.36-1.37-.94-1.75l-6.04-3.9a1.9 1.9 0 0 0-2.06-.04L2.99 8.3C2.38 8.67 2 9.35 2 10.08Z\"></svg>", !1, !0, !1), TC = /*#__PURE__*/ m("<svg><path d=\"M10 13.5v8\"></svg>", !1, !0, !1), EC = /*#__PURE__*/ m("<svg><path d=\"m2.5 9 7 4.2a1 1 0 0 0 1 .01L21.5 7\"></svg>", !1, !0, !1);
function DC(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			wC(),
			TC(),
			EC()
		];
	} }));
}
DC.displayName = "Cuboid";
//#endregion
//#region src/icons/currency.tsx
var OC = /*#__PURE__*/ m("<svg><circle cx=12 cy=12 r=8></svg>", !1, !0, !1), kC = /*#__PURE__*/ m("<svg><path d=\"m3 3 3 3\"></svg>", !1, !0, !1), AC = /*#__PURE__*/ m("<svg><path d=\"m21 21-3-3\"></svg>", !1, !0, !1), jC = /*#__PURE__*/ m("<svg><path d=\"m3 21 3-3\"></svg>", !1, !0, !1), MC = /*#__PURE__*/ m("<svg><path d=\"m21 3-3 3\"></svg>", !1, !0, !1);
function NC(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			OC(),
			kC(),
			AC(),
			jC(),
			MC()
		];
	} }));
}
NC.displayName = "Currency";
//#endregion
//#region src/icons/cylinder.tsx
var PC = /*#__PURE__*/ m("<svg><ellipse cx=12 cy=5 rx=9 ry=3></svg>", !1, !0, !1), FC = /*#__PURE__*/ m("<svg><path d=\"M3 5v14c0 1.66 4.03 3 9 3s9-1.34 9-3V5\"></svg>", !1, !0, !1);
function IC(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [PC(), FC()];
	} }));
}
IC.displayName = "Cylinder";
//#endregion
//#region src/icons/dam.tsx
var LC = /*#__PURE__*/ m("<svg><path d=\"M7 21h3.88a1 1 0 0 0 1-1.11l-1.78-16a1 1 0 0 0-1-.89H7a1 1 0 0 0-1 1v16a1 1 0 0 0 1 1Z\"></svg>", !1, !0, !1), RC = /*#__PURE__*/ m("<svg><path d=\"M6 18H2\"></svg>", !1, !0, !1), zC = /*#__PURE__*/ m("<svg><path d=\"M6 14H2\"></svg>", !1, !0, !1), BC = /*#__PURE__*/ m("<svg><path d=\"M6 10H2\"></svg>", !1, !0, !1), VC = /*#__PURE__*/ m("<svg><path d=\"M6 6H2\"></svg>", !1, !0, !1), HC = /*#__PURE__*/ m("<svg><path d=\"M11.54 13.5c1.22.8 3.32 1.64 5.46.36 1.21-.73 2.5-1.5 5 0\"></svg>", !1, !0, !1), UC = /*#__PURE__*/ m("<svg><path d=\"M12 18.77c1.25.7 3.1 1.22 5 .09 1.21-.73 2.5-1.5 5 0\"></svg>", !1, !0, !1);
function WC(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			LC(),
			RC(),
			zC(),
			BC(),
			VC(),
			HC(),
			UC()
		];
	} }));
}
WC.displayName = "Dam";
//#endregion
//#region src/icons/database-backup.tsx
var GC = /*#__PURE__*/ m("<svg><ellipse cx=12 cy=5 rx=9 ry=3></svg>", !1, !0, !1), KC = /*#__PURE__*/ m("<svg><path d=\"M8.5 14.76C5.27 14.31 3 13.24 3 12\"></svg>", !1, !0, !1), qC = /*#__PURE__*/ m("<svg><path d=\"M21 10V5\"></svg>", !1, !0, !1), JC = /*#__PURE__*/ m("<svg><path d=\"M10 21.93c-4-.3-7-1.5-7-2.93V5\"></svg>", !1, !0, !1), YC = /*#__PURE__*/ m("<svg><path d=\"M14.54 16a4 4 0 1 1 .46 4.65\"></svg>", !1, !0, !1), XC = /*#__PURE__*/ m("<svg><path d=\"m14.5 12-.45 3.57a.5.5 0 0 0 .36.55l3.09.88\"></svg>", !1, !0, !1);
function ZC(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			GC(),
			KC(),
			qC(),
			JC(),
			YC(),
			XC()
		];
	} }));
}
ZC.displayName = "DatabaseBackup";
//#endregion
//#region src/icons/database-search.tsx
var QC = /*#__PURE__*/ m("<svg><path d=\"M21 5c0 1.66-4.03 3-9 3S3 6.66 3 5s4.03-3 9-3 9 1.34 9 3Z\"></svg>", !1, !0, !1), $C = /*#__PURE__*/ m("<svg><path d=\"M11.5 15C6.76 14.9 3 13.6 3 12\"></svg>", !1, !0, !1), ew = /*#__PURE__*/ m("<svg><path d=\"M12 22c-4.97 0-9-1.34-9-3V5\"></svg>", !1, !0, !1), tw = /*#__PURE__*/ m("<svg><path d=\"M21 11.5V5\"></svg>", !1, !0, !1), nw = /*#__PURE__*/ m("<svg><circle cx=18 cy=18 r=3></svg>", !1, !0, !1), rw = /*#__PURE__*/ m("<svg><path d=\"m22 22-1.5-1.5\"></svg>", !1, !0, !1);
function iw(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			QC(),
			$C(),
			ew(),
			tw(),
			nw(),
			rw()
		];
	} }));
}
iw.displayName = "DatabaseSearch";
//#endregion
//#region src/icons/database-zap.tsx
var aw = /*#__PURE__*/ m("<svg><ellipse cx=12 cy=5 rx=9 ry=3></svg>", !1, !0, !1), ow = /*#__PURE__*/ m("<svg><path d=\"M15 14.83q-1.42.17-3 .17c-4.97 0-9-1.34-9-3\"></svg>", !1, !0, !1), sw = /*#__PURE__*/ m("<svg><path d=\"M21 9V5\"></svg>", !1, !0, !1), cw = /*#__PURE__*/ m("<svg><path d=\"M14 21.93q-.96.06-2 .07c-4.97 0-9-1.34-9-3V5\"></svg>", !1, !0, !1), lw = /*#__PURE__*/ m("<svg><path d=\"m20.5 14-2.45 3.71q-.02.07.04.08h3.81q.07.02.04.08L19 22\"></svg>", !1, !0, !1);
function uw(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			aw(),
			ow(),
			sw(),
			cw(),
			lw()
		];
	} }));
}
uw.displayName = "DatabaseZap";
//#endregion
//#region src/icons/database.tsx
var dw = /*#__PURE__*/ m("<svg><ellipse cx=12 cy=5 rx=9 ry=3></svg>", !1, !0, !1), fw = /*#__PURE__*/ m("<svg><path d=\"M21 12c0 1.66-4.03 3-9 3s-9-1.34-9-3\"></svg>", !1, !0, !1), pw = /*#__PURE__*/ m("<svg><path d=\"M3 5v14c0 1.66 4.03 3 9 3s9-1.34 9-3V5\"></svg>", !1, !0, !1);
function mw(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			dw(),
			fw(),
			pw()
		];
	} }));
}
mw.displayName = "Database";
//#endregion
//#region src/icons/delete.tsx
var hw = /*#__PURE__*/ m("<svg><path d=\"m2.33 12.74 6.4 5.73c.38.34.87.53 1.38.53h9.84c1.13 0 2.05-.9 2.05-2V7c0-1.1-.92-2-2.05-2h-9.84c-.5 0-1 .19-1.38.53l-6.4 5.73a.98.98 0 0 0 0 1.48Z\"></svg>", !1, !0, !1), gw = /*#__PURE__*/ m("<svg><path d=\"m12 9 6 6\"></svg>", !1, !0, !1), _w = /*#__PURE__*/ m("<svg><path d=\"m18 9-6 6\"></svg>", !1, !0, !1);
function vw(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			hw(),
			gw(),
			_w()
		];
	} }));
}
vw.displayName = "Delete";
//#endregion
//#region src/icons/dessert.tsx
var yw = /*#__PURE__*/ m("<svg><path d=\"M10 3.2c-3.77.68-6.76 3.18-7.64 6.37-.25.93-.4 1.9-.34 2.87.05.92.73 1.72 1.62 1.94a2 2 0 0 0 2.48-1.94V12a2 2 0 1 1 4 0v4a2 2 0 1 0 4 0v-4a2 2 0 1 1 4 0v.44a2 2 0 0 0 2.49 1.94 2.1 2.1 0 0 0 1.6-1.94q.04-.72-.09-1.44c-.27-3.92-3.68-7.13-8.12-7.85\"></svg>", !1, !0, !1), bw = /*#__PURE__*/ m("<svg><path d=\"M4.08 14A6 6 0 0 0 4 15c0 3.87 3.58 7 8 7s8-3.13 8-7q0-.5-.08-1\"></svg>", !1, !0, !1), xw = /*#__PURE__*/ m("<svg><circle cx=12 cy=4 r=2></svg>", !1, !0, !1);
function Sw(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			yw(),
			bw(),
			xw()
		];
	} }));
}
Sw.displayName = "Dessert";
//#endregion
//#region src/icons/diameter.tsx
var Cw = /*#__PURE__*/ m("<svg><path d=\"M6 4a10 10 0 0 1 14 14\"></svg>", !1, !0, !1), ww = /*#__PURE__*/ m("<svg><path d=\"M18 20A10 10 0 0 1 4 6\"></svg>", !1, !0, !1), Tw = /*#__PURE__*/ m("<svg><circle cx=5 cy=5 r=2></svg>", !1, !0, !1), Ew = /*#__PURE__*/ m("<svg><circle cx=19 cy=19 r=2></svg>", !1, !0, !1), Dw = /*#__PURE__*/ m("<svg><path d=\"m6.5 6.5 11 11\"></svg>", !1, !0, !1);
function Ow(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			Cw(),
			ww(),
			Tw(),
			Ew(),
			Dw()
		];
	} }));
}
Ow.displayName = "Diameter";
//#endregion
//#region src/icons/diamond-minus.tsx
var kw = /*#__PURE__*/ m("<svg><path d=\"m2.58 10.61 8.03-8.03a1.97 1.97 0 0 1 2.78 0l8.03 8.03c.77.77.77 2.01 0 2.78l-8.03 8.03c-.77.77-2.01.77-2.78 0L2.58 13.4a1.97 1.97 0 0 1 0-2.78Z\"></svg>", !1, !0, !1), Aw = /*#__PURE__*/ m("<svg><path d=\"M8 12h8\"></svg>", !1, !0, !1);
function jw(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [kw(), Aw()];
	} }));
}
jw.displayName = "DiamondMinus";
//#endregion
//#region src/icons/diamond-percent.tsx
var Mw = /*#__PURE__*/ m("<svg><path d=\"m2.58 10.61 8.03-8.03a1.97 1.97 0 0 1 2.78 0l8.03 8.03c.77.77.77 2.01 0 2.78l-8.03 8.03c-.77.77-2.01.77-2.78 0L2.58 13.4a1.97 1.97 0 0 1 0-2.78Z\"></svg>", !1, !0, !1), Nw = /*#__PURE__*/ m("<svg><path d=\"m9.53 14.48 4.94-4.95\"></svg>", !1, !0, !1), Pw = /*#__PURE__*/ m("<svg><path d=\"M14.5 14.5h.01\"></svg>", !1, !0, !1), Fw = /*#__PURE__*/ m("<svg><path d=\"M9.51 9.5H9.5\"></svg>", !1, !0, !1);
function Iw(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			Mw(),
			Nw(),
			Pw(),
			Fw()
		];
	} }));
}
Iw.displayName = "DiamondPercent";
//#endregion
//#region src/icons/diamond-plus.tsx
var Lw = /*#__PURE__*/ m("<svg><path d=\"m2.58 10.61 8.03-8.03a1.97 1.97 0 0 1 2.78 0l8.03 8.03c.77.77.77 2.01 0 2.78l-8.03 8.03c-.77.77-2.01.77-2.78 0L2.58 13.4a1.97 1.97 0 0 1 0-2.78Z\"></svg>", !1, !0, !1), Rw = /*#__PURE__*/ m("<svg><path d=\"M8 12h8\"></svg>", !1, !0, !1), zw = /*#__PURE__*/ m("<svg><path d=\"M12 8v8\"></svg>", !1, !0, !1);
function Bw(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			Lw(),
			Rw(),
			zw()
		];
	} }));
}
Bw.displayName = "DiamondPlus";
//#endregion
//#region src/icons/diamond.tsx
var Vw = /*#__PURE__*/ m("<svg><path d=\"m2.58 10.61 8.03-8.03a1.97 1.97 0 0 1 2.78 0l8.03 8.03c.77.77.77 2.01 0 2.78l-8.03 8.03c-.77.77-2.01.77-2.78 0L2.58 13.4a1.97 1.97 0 0 1 0-2.78Z\"></svg>", !1, !0, !1);
function Hw(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return Vw();
	} }));
}
Hw.displayName = "Diamond";
//#endregion
//#region src/icons/diff.tsx
var Uw = /*#__PURE__*/ m("<svg><path d=\"M5 21h14\"></svg>", !1, !0, !1), Ww = /*#__PURE__*/ m("<svg><path d=\"M5 10h14\"></svg>", !1, !0, !1), Gw = /*#__PURE__*/ m("<svg><path d=\"M12 3v14\"></svg>", !1, !0, !1);
function Kw(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			Uw(),
			Ww(),
			Gw()
		];
	} }));
}
Kw.displayName = "Diff";
//#endregion
//#region src/icons/disc.tsx
var qw = /*#__PURE__*/ m("<svg><circle cx=12 cy=12 r=10></svg>", !1, !0, !1), Jw = /*#__PURE__*/ m("<svg><circle cx=12 cy=12 r=2></svg>", !1, !0, !1);
function Yw(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [qw(), Jw()];
	} }));
}
Yw.displayName = "Disc";
//#endregion
//#region src/icons/divide.tsx
var Xw = /*#__PURE__*/ m("<svg><path d=\"M5 12h14\"></svg>", !1, !0, !1), Zw = /*#__PURE__*/ m("<svg><circle cx=12 cy=7 r=1></svg>", !1, !0, !1), Qw = /*#__PURE__*/ m("<svg><circle cx=12 cy=17 r=1></svg>", !1, !0, !1);
function $w(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			Xw(),
			Zw(),
			Qw()
		];
	} }));
}
$w.displayName = "Divide";
//#endregion
//#region src/icons/dna.tsx
var eT = /*#__PURE__*/ m("<svg><g clip-path=url(#a)><path d=\"M1.36 12.35c-.48.25-.69.87-.46 1.38s.8.72 1.29.46l-.42-.92zM12 12l.23-1zm10.61-.33c.5-.24.72-.85.5-1.37a.93.93 0 0 0-1.27-.5l.39.93zm-20.84 1.6.42.92c1.36-.72 2.5-1.29 3.91-1.55 1.4-.27 3.14-.24 5.67.37L12 12l.23-1c-2.7-.66-4.7-.72-6.43-.4a15 15 0 0 0-4.44 1.75zM12 12l-.23 1c3.03.74 5.16.72 6.86.33 1.67-.39 2.91-1.14 3.98-1.66l-.38-.94-.39-.94c-1.25.61-2.18 1.2-3.58 1.52-1.36.32-3.19.37-6.03-.32z\"></path><path d=\"M15.72 1.28a.93.93 0 0 1 1.37-.02c.37.4.37 1.05-.01 1.46L16.4 2zm-2 6.71c-.16.55-.7.85-1.22.68-.5-.17-.78-.75-.6-1.29l.91.3zM16.4 2l.68.72c-1.47 1.58-2.6 2.87-3.35 5.27l-.92-.3-.92-.31c.9-2.88 2.32-4.47 3.83-6.1z\"></path><path d=\"M10.17 16.34c.18-.54.74-.83 1.24-.65s.77.77.58 1.3l-.9-.32zM8.3 22.7a.93.93 0 0 1-1.36.07 1.1 1.1 0 0 1-.04-1.45l.7.69zm2.78-6.02L12 17c-1 3-2.53 4.37-3.69 5.7l-.7-.7-.7-.7c1.27-1.45 2.44-2.45 3.27-4.96z\"></path><path d=\"M14.3 6.27a.92.92 0 0 0-1.35-.22c-.44.33-.55.98-.24 1.44l.8-.61zm-.72 2.53c.31.46.91.56 1.35.22s.54-.98.24-1.44l-.8.6zm-.08-1.92-.79.6.87 1.32.8-.61.79-.61-.88-1.31z\"></path><path d=\"M17.5 11.07a.92.92 0 0 0-1.35-.22c-.44.33-.54.98-.23 1.44l.79-.61zm-1 2.1c.3.45.9.55 1.35.21.43-.33.54-.98.23-1.44l-.79.61zm.2-1.5-.78.62.58.87.79-.6.8-.62-.59-.87z\"></path><path d=\"M7.8 11.28a.92.92 0 0 0-1.35-.23c-.44.34-.55.99-.24 1.45l.8-.61zm-1.3 1.65c.3.46.91.56 1.35.22.44-.33.54-.98.23-1.44l-.79.61zM7 11.9l-.8.6.3.44.8-.6.78-.62-.29-.43z\"></path><path d=\"M10.42 15.2a.92.92 0 0 0-1.35-.22c-.44.34-.54.98-.24 1.44l.8-.6zm-.71 2.53c.3.46.9.56 1.34.22.44-.33.55-.98.24-1.44l-.8.61zm-.09-1.92-.79.61.88 1.31.79-.6.79-.62-.87-1.3z\"></path><path d=\"M16.67 2.45a.92.92 0 0 0-1.35-.22c-.44.34-.54.98-.23 1.44l.79-.6zm.46 4.28c.3.46.9.56 1.34.22s.55-.98.24-1.44l-.8.6zm-1.25-3.67-.8.61 2.05 3.06.79-.61.79-.61-2.04-3.06z\"></path><path d=\"M21.33 9.44A.92.92 0 0 0 20 9.2c-.44.34-.55.99-.24 1.45l.8-.61zm-1 2.09c.3.46.91.56 1.35.22s.54-.98.24-1.44l-.8.6zm.21-1.48-.8.6.6.88.78-.61.8-.61-.59-.87z\"></path><path d=\"M6.58 16.84a.92.92 0 0 0-1.34-.23c-.44.34-.55.99-.24 1.45l.8-.61zm.46 4.27c.3.46.9.56 1.35.22.43-.33.54-.98.23-1.44l-.79.61zm-3.08-8.2a.92.92 0 0 0-1.35-.22c-.43.33-.54.98-.23 1.44l.79-.61zm-1.3 1.65c.31.46.92.56 1.35.23s.55-.99.24-1.45l-.8.61zm3.13 2.89-.8.6 2.05 3.06.8-.6.78-.62-2.04-3.05zm-2.62-3.93-.8.6.3.44.79-.6.8-.62-.3-.43z\"></svg>", !1, !0, !1), tT = /*#__PURE__*/ m("<svg><defs><clipPath id=a><rect width=24 height=24></svg>", !1, !0, !1);
function nT(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [eT(), tT()];
	} }));
}
nT.displayName = "Dna";
//#endregion
//#region src/icons/dollar-sign.tsx
var rT = /*#__PURE__*/ m("<svg><path d=\"M11 3v18\"></svg>", !1, !0, !1), iT = /*#__PURE__*/ m("<svg><path d=\"M15 6H9a3 3 0 0 0 0 6h4.36\"></svg>", !1, !0, !1), aT = /*#__PURE__*/ m("<svg><path d=\"M9.45 12H13a3 3 0 1 1 0 6H7\"></svg>", !1, !0, !1);
function oT(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			rT(),
			iT(),
			aT()
		];
	} }));
}
oT.displayName = "DollarSign";
//#endregion
//#region src/icons/download.tsx
var sT = /*#__PURE__*/ m("<svg><path d=\"M3 15v4c0 1.1.9 2 2 2h14a2 2 0 0 0 2-2v-4\"></svg>", !1, !0, !1), cT = /*#__PURE__*/ m("<svg><path d=\"m6 10 5.3 5.3a1 1 0 0 0 1.4 0L18 10\"></svg>", !1, !0, !1), lT = /*#__PURE__*/ m("<svg><path d=\"M12 3v11\"></svg>", !1, !0, !1);
function uT(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			sT(),
			cT(),
			lT()
		];
	} }));
}
uT.displayName = "Download";
//#endregion
//#region src/icons/draft-book.tsx
var dT = /*#__PURE__*/ m("<svg><path d=\"M4 18v2c0 1.1.9 2 2 2h13.86M4 18h15.86M4 18V4c0-1.1.9-2 2-2h12a2 2 0 0 1 2 2v13.86q-.01.13-.14.14m.14 4h-.14m0-4-.58.54a2 2 0 0 0 0 2.92l.58.54\"></svg>", !1, !0, !1), fT = /*#__PURE__*/ m("<svg><path d=\"M9.6 14H12m2.4 0H12m0 0V6m0 0H8.5a.5.5 0 0 0-.5.5v1.28M12 6h3.5c.28 0 .5.22.5.5v1.28\"></svg>", !1, !0, !1);
function pT(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [dT(), fT()];
	} }));
}
pT.displayName = "DraftBook";
//#endregion
//#region src/icons/drafting-compass.tsx
var mT = /*#__PURE__*/ m("<svg><circle cx=12 cy=5 r=2></svg>", !1, !0, !1), hT = /*#__PURE__*/ m("<svg><path d=\"M11 7 3 21\"></svg>", !1, !0, !1), gT = /*#__PURE__*/ m("<svg><path d=\"m13 7 1.71 3\"></svg>", !1, !0, !1), _T = /*#__PURE__*/ m("<svg><path d=\"M19.1 17.68 21 21\"></svg>", !1, !0, !1), vT = /*#__PURE__*/ m("<svg><path d=\"M19 12.14a9.97 9.97 0 0 1-14 0\"></svg>", !1, !0, !1);
function yT(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			mT(),
			hT(),
			gT(),
			_T(),
			vT()
		];
	} }));
}
yT.displayName = "DraftingCompass";
//#endregion
//#region src/icons/ear-off.tsx
var bT = /*#__PURE__*/ m("<svg><path d=\"M6.32 6.5q-.15.45-.22.93L6 8\"></svg>", !1, !0, !1), xT = /*#__PURE__*/ m("<svg><path d=\"M16.18 16.7a2 2 0 0 0-.25.64l-.2 1A4.54 4.54 0 0 1 11.28 22h-.12A4.4 4.4 0 0 1 7 19\"></svg>", !1, !0, !1), ST = /*#__PURE__*/ m("<svg><path d=\"M9 3.03A6.5 6.5 0 0 1 19 8.5v.62q0 1.64-.5 3.18\"></svg>", !1, !0, !1), CT = /*#__PURE__*/ m("<svg><path d=\"m2 2 20 20\"></svg>", !1, !0, !1), wT = /*#__PURE__*/ m("<svg><path d=\"M12 6.06q.24-.06.5-.06C13.88 6 15 7.34 15 9\"></svg>", !1, !0, !1), TT = /*#__PURE__*/ m("<svg><path d=\"M11.95 12c-.17.65-.74 1.33-1.95 2\"></svg>", !1, !0, !1);
function ET(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			bT(),
			xT(),
			ST(),
			CT(),
			wT(),
			TT()
		];
	} }));
}
ET.displayName = "EarOff";
//#endregion
//#region src/icons/ear.tsx
var DT = /*#__PURE__*/ m("<svg><path d=\"m6 8 .1-.57A6.5 6.5 0 0 1 19 8.5v.62c0 1.88-.51 3.73-1.48 5.35l-1.34 2.23a2 2 0 0 0-.25.64l-.2 1A4.54 4.54 0 0 1 11.28 22h-.12A4.4 4.4 0 0 1 7 19\"></svg>", !1, !0, !1), OT = /*#__PURE__*/ m("<svg><path d=\"M10 9c0-1.66 1.12-3 2.5-3S15 7.34 15 9\"></svg>", !1, !0, !1), kT = /*#__PURE__*/ m("<svg><path d=\"M10 9c1.5.83 3.62 3 0 5\"></svg>", !1, !0, !1);
function AT(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			DT(),
			OT(),
			kT()
		];
	} }));
}
AT.displayName = "Ear";
//#endregion
//#region src/icons/equal.tsx
var jT = /*#__PURE__*/ m("<svg><path d=\"M5 15h14\"></svg>", !1, !0, !1), MT = /*#__PURE__*/ m("<svg><path d=\"M5 9h14\"></svg>", !1, !0, !1);
function NT(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [jT(), MT()];
	} }));
}
NT.displayName = "Equal";
//#endregion
//#region src/icons/equalizer.tsx
var PT = /*#__PURE__*/ m("<svg><path d=\"M2 10v4\"></svg>", !1, !0, !1), FT = /*#__PURE__*/ m("<svg><path d=\"M22 10v4\"></svg>", !1, !0, !1), IT = /*#__PURE__*/ m("<svg><path d=\"M6 6v12\"></svg>", !1, !0, !1), LT = /*#__PURE__*/ m("<svg><path d=\"M18 5v13\"></svg>", !1, !0, !1), RT = /*#__PURE__*/ m("<svg><path d=\"M10 3v17.5\"></svg>", !1, !0, !1), zT = /*#__PURE__*/ m("<svg><path d=\"M14 8v8\"></svg>", !1, !0, !1);
function BT(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			PT(),
			FT(),
			IT(),
			LT(),
			RT(),
			zT()
		];
	} }));
}
BT.displayName = "Equalizer";
//#endregion
//#region src/icons/eraser.tsx
var VT = /*#__PURE__*/ m("<svg><path d=\"M22 21h-9m0 0H8.46a1 1 0 0 1-.76-.35L2.6 14.7a1 1 0 0 1 .05-1.35L13.3 2.7a1 1 0 0 1 1.42 0l7.12 7.12a1 1 0 0 1 .03 1.38z\"></svg>", !1, !0, !1), HT = /*#__PURE__*/ m("<svg><path d=\"M5.64 10.59 14 19\"></svg>", !1, !0, !1);
function UT(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [VT(), HT()];
	} }));
}
UT.displayName = "Eraser";
//#endregion
//#region src/icons/euro.tsx
var WT = /*#__PURE__*/ m("<svg><path d=\"M19 5.07a8 8 0 1 0 0 13.86\"></svg>", !1, !0, !1), GT = /*#__PURE__*/ m("<svg><path d=\"M4 9h11\"></svg>", !1, !0, !1), KT = /*#__PURE__*/ m("<svg><path d=\"M4 14h8\"></svg>", !1, !0, !1);
function qT(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			WT(),
			GT(),
			KT()
		];
	} }));
}
qT.displayName = "Euro";
//#endregion
//#region src/icons/external-link.tsx
var JT = /*#__PURE__*/ m("<svg><path d=\"M18 13v7.58c0 .23-.19.42-.42.42H3.42a.4.4 0 0 1-.42-.42V6.42c0-.23.19-.42.42-.42H11\"></svg>", !1, !0, !1), YT = /*#__PURE__*/ m("<svg><path d=\"M15 3h5.5c.28 0 .5.22.5.5V9\"></svg>", !1, !0, !1), XT = /*#__PURE__*/ m("<svg><path d=\"M10 14 20 4\"></svg>", !1, !0, !1);
function ZT(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			JT(),
			YT(),
			XT()
		];
	} }));
}
ZT.displayName = "ExternalLink";
//#endregion
//#region src/icons/eye-closed.tsx
var QT = /*#__PURE__*/ m("<svg><path d=\"M21 8c0 3.31-4.03 6-9 6s-9-2.69-9-6\"></svg>", !1, !0, !1), $T = /*#__PURE__*/ m("<svg><path d=\"m5 12-3 3\"></svg>", !1, !0, !1), eE = /*#__PURE__*/ m("<svg><path d=\"m19 12 3 3\"></svg>", !1, !0, !1), tE = /*#__PURE__*/ m("<svg><path d=\"m9 14-1 4\"></svg>", !1, !0, !1), nE = /*#__PURE__*/ m("<svg><path d=\"m14 14 1 4\"></svg>", !1, !0, !1);
function rE(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			QT(),
			$T(),
			eE(),
			tE(),
			nE()
		];
	} }));
}
rE.displayName = "EyeClosed";
//#endregion
//#region src/icons/eye.tsx
var iE = /*#__PURE__*/ m("<svg><circle cx=12 cy=12 r=3></svg>", !1, !0, !1), aE = /*#__PURE__*/ m("<svg><path d=\"M2 12C5 6.72 13.2-.68 22 12\"></svg>", !1, !0, !1), oE = /*#__PURE__*/ m("<svg><path d=\"M22 12.02c-3 5.29-11.2 12.68-20 0\"></svg>", !1, !0, !1);
function sE(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			iE(),
			aE(),
			oE()
		];
	} }));
}
sE.displayName = "Eye";
//#endregion
//#region src/icons/fast-forward.tsx
var cE = /*#__PURE__*/ m("<svg><path d=\"M11.3 10.6a1.8 1.8 0 0 1 0 2.8L4.45 19c-.98.8-2.45.1-2.45-1.17V6.17A1.5 1.5 0 0 1 4.45 5z\"></svg>", !1, !0, !1), lE = /*#__PURE__*/ m("<svg><path d=\"M21.58 10.84c.73.6.73 1.72 0 2.32L14.45 19c-.98.8-2.45.1-2.45-1.17V6.17A1.5 1.5 0 0 1 14.45 5z\"></svg>", !1, !0, !1);
function uE(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [cE(), lE()];
	} }));
}
uE.displayName = "FastForward";
//#endregion
//#region src/icons/file-check-2.tsx
var dE = /*#__PURE__*/ m("<svg><path d=\"M20 13V8.83a2 2 0 0 0-.59-1.42L14.6 2.6a2 2 0 0 0-1.43-.6H6a2 2 0 0 0-2 2v16c0 1.1.9 2 2 2h5\"></svg>", !1, !0, !1), fE = /*#__PURE__*/ m("<svg><path d=\"M13 2v4.29c0 .94.9 1.71 2 1.71h5\"></svg>", !1, !0, !1), pE = /*#__PURE__*/ m("<svg><path d=\"m14 19.08 2.46 1.97q.04.03.07 0L20 17.08\"></svg>", !1, !0, !1);
function mE(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			dE(),
			fE(),
			pE()
		];
	} }));
}
mE.displayName = "FileCheck2";
//#endregion
//#region src/icons/file-check.tsx
var hE = /*#__PURE__*/ m("<svg><path d=\"M4 4c0-1.1.9-2 2-2h7.17a2 2 0 0 1 1.42.59L19.4 7.4a2 2 0 0 1 .6 1.43V20a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z\"></svg>", !1, !0, !1), gE = /*#__PURE__*/ m("<svg><path d=\"M13 2v4.29c0 .94.9 1.71 2 1.71h5\"></svg>", !1, !0, !1), _E = /*#__PURE__*/ m("<svg><path d=\"m9 15 2.46 1.97q.04.02.07 0L15 13\"></svg>", !1, !0, !1);
function vE(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			hE(),
			gE(),
			_E()
		];
	} }));
}
vE.displayName = "FileCheck";
//#endregion
//#region src/icons/file-clock.tsx
var yE = /*#__PURE__*/ m("<svg><path d=\"M16 22h2a2 2 0 0 0 2-2V8.83a2 2 0 0 0-.59-1.42L14.6 2.6a2 2 0 0 0-1.43-.6H6a2 2 0 0 0-2 2v3\"></svg>", !1, !0, !1), bE = /*#__PURE__*/ m("<svg><path d=\"M13 2v4.29c0 .94.9 1.71 2 1.71h5\"></svg>", !1, !0, !1), xE = /*#__PURE__*/ m("<svg><path d=\"M8 14v1.97q0 .04.02.04L9.5 17\"></svg>", !1, !0, !1), SE = /*#__PURE__*/ m("<svg><circle cx=8 cy=16 r=6></svg>", !1, !0, !1);
function CE(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			yE(),
			bE(),
			xE(),
			SE()
		];
	} }));
}
CE.displayName = "FileClock";
//#endregion
//#region src/icons/file-code-corner.tsx
var wE = /*#__PURE__*/ m("<svg><path d=\"M14 22h4a2 2 0 0 0 2-2V8.83a2 2 0 0 0-.59-1.42L14.6 2.6a2 2 0 0 0-1.43-.6H6a2 2 0 0 0-2 2v9\"></svg>", !1, !0, !1), TE = /*#__PURE__*/ m("<svg><path d=\"M13 2v5c0 1.1.9 2 2 2h5\"></svg>", !1, !0, !1), EE = /*#__PURE__*/ m("<svg><path d=\"m8 17 2.24 2.5q0 0 0 0L8 22\"></svg>", !1, !0, !1), DE = /*#__PURE__*/ m("<svg><path d=\"m4.25 17-2.24 2.5q0 0 0 0L4.25 22\"></svg>", !1, !0, !1);
function OE(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			wE(),
			TE(),
			EE(),
			DE()
		];
	} }));
}
OE.displayName = "FileCodeCorner";
//#endregion
//#region src/icons/file-code.tsx
var kE = /*#__PURE__*/ m("<svg><path d=\"M4 4c0-1.1.9-2 2-2h7.17a2 2 0 0 1 1.42.59L19.4 7.4a2 2 0 0 1 .6 1.43V20a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z\"></svg>", !1, !0, !1), AE = /*#__PURE__*/ m("<svg><path d=\"M13 2v5c0 1.1.9 2 2 2h5\"></svg>", !1, !0, !1), jE = /*#__PURE__*/ m("<svg><path d=\"m14 13 2.24 2.5q0 0 0 0L14 18\"></svg>", !1, !0, !1), ME = /*#__PURE__*/ m("<svg><path d=\"m10.25 13-2.24 2.5q0 0 0 0l2.24 2.5\"></svg>", !1, !0, !1);
function NE(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			kE(),
			AE(),
			jE(),
			ME()
		];
	} }));
}
NE.displayName = "FileCode";
//#endregion
//#region src/icons/file-diff.tsx
var PE = /*#__PURE__*/ m("<svg><path d=\"M4 4c0-1.1.9-2 2-2h8.17a2 2 0 0 1 1.42.59L19.4 6.4a2 2 0 0 1 .6 1.43V20a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z\"></svg>", !1, !0, !1), FE = /*#__PURE__*/ m("<svg><path d=\"M12 7v6\"></svg>", !1, !0, !1), IE = /*#__PURE__*/ m("<svg><path d=\"M9 10h6\"></svg>", !1, !0, !1), LE = /*#__PURE__*/ m("<svg><path d=\"M9 17h6\"></svg>", !1, !0, !1);
function RE(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			PE(),
			FE(),
			IE(),
			LE()
		];
	} }));
}
RE.displayName = "FileDiff";
//#endregion
//#region src/icons/file-input.tsx
var zE = /*#__PURE__*/ m("<svg><path d=\"M13 2v4.29c0 .94.9 1.71 2 1.71h5\"></svg>", !1, !0, !1), BE = /*#__PURE__*/ m("<svg><path d=\"M2 14h10\"></svg>", !1, !0, !1), VE = /*#__PURE__*/ m("<svg><path d=\"m9 11 2.96 2.96q.03.04 0 .08L9 17\"></svg>", !1, !0, !1), HE = /*#__PURE__*/ m("<svg><path d=\"M4 10V4c0-1.1.9-2 2-2h7.17a2 2 0 0 1 1.42.59L19.4 7.4a2 2 0 0 1 .6 1.43V20a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-2\"></svg>", !1, !0, !1);
function UE(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			zE(),
			BE(),
			VE(),
			HE()
		];
	} }));
}
UE.displayName = "FileInput";
//#endregion
//#region src/icons/file-json-2.tsx
var WE = /*#__PURE__*/ m("<svg><path d=\"M13 22h5a2 2 0 0 0 2-2V8.83a2 2 0 0 0-.59-1.42L14.6 2.6a2 2 0 0 0-1.43-.6H6a2 2 0 0 0-2 2v7\"></svg>", !1, !0, !1), GE = /*#__PURE__*/ m("<svg><path d=\"M13 2v4.29c0 .94.9 1.71 2 1.71h5\"></svg>", !1, !0, !1), KE = /*#__PURE__*/ m("<svg><path d=\"M8 15a1 1 0 0 1 1 1v1.28a1 1 0 0 0 .43.82l.51.36q.04.04 0 .08l-.51.36a1 1 0 0 0-.43.82V21a1 1 0 0 1-1 1\"></svg>", !1, !0, !1), qE = /*#__PURE__*/ m("<svg><path d=\"M4 15a1 1 0 0 0-1 1v1.28a1 1 0 0 1-.43.82l-.51.36a.05.05 0 0 0 0 .08l.51.36a1 1 0 0 1 .43.82V21a1 1 0 0 0 1 1\"></svg>", !1, !0, !1);
function JE(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			WE(),
			GE(),
			KE(),
			qE()
		];
	} }));
}
JE.displayName = "FileJson2";
//#endregion
//#region src/icons/file-json.tsx
var YE = /*#__PURE__*/ m("<svg><path d=\"M4 4c0-1.1.9-2 2-2h7.17a2 2 0 0 1 1.42.59L19.4 7.4a2 2 0 0 1 .6 1.43V20a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z\"></svg>", !1, !0, !1), XE = /*#__PURE__*/ m("<svg><path d=\"M13 2v4.29c0 .94.9 1.71 2 1.71h5\"></svg>", !1, !0, !1), ZE = /*#__PURE__*/ m("<svg><path d=\"M14 12a1 1 0 0 1 1 1v.87c0 .33.17.63.45.8l.48.29q.04.04 0 .08l-.48.29a1 1 0 0 0-.45.8V17a1 1 0 0 1-1 1\"></svg>", !1, !0, !1), QE = /*#__PURE__*/ m("<svg><path d=\"M10 12a1 1 0 0 0-1 1v.87c0 .33-.17.63-.45.8l-.48.29a.05.05 0 0 0 0 .08l.48.29c.28.17.45.47.45.8V17a1 1 0 0 0 1 1\"></svg>", !1, !0, !1);
function $E(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			YE(),
			XE(),
			ZE(),
			QE()
		];
	} }));
}
$E.displayName = "FileJson";
//#endregion
//#region src/icons/file-lock.tsx
var eD = /*#__PURE__*/ m("<svg><path d=\"M14 22h4a2 2 0 0 0 2-2V8.83a2 2 0 0 0-.59-1.42L14.6 2.6a2 2 0 0 0-1.43-.6H6a2 2 0 0 0-2 2v5\"></svg>", !1, !0, !1), tD = /*#__PURE__*/ m("<svg><path d=\"M13 2v4.29c0 .94.9 1.71 2 1.71h5\"></svg>", !1, !0, !1), nD = /*#__PURE__*/ m("<svg><rect width=8 height=5 x=2 y=17 rx=1></svg>", !1, !0, !1), rD = /*#__PURE__*/ m("<svg><path d=\"M8 17v-2a2 2 0 1 0-4 0v2\"></svg>", !1, !0, !1);
function iD(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			eD(),
			tD(),
			nD(),
			rD()
		];
	} }));
}
iD.displayName = "FileLock";
//#endregion
//#region src/icons/file-minus-2.tsx
var aD = /*#__PURE__*/ m("<svg><path d=\"M18 22H6a2 2 0 0 1-2-2V4c0-1.1.9-2 2-2h7.17a2 2 0 0 1 1.42.59L19.4 7.4a2 2 0 0 1 .6 1.43V14\"></svg>", !1, !0, !1), oD = /*#__PURE__*/ m("<svg><path d=\"M13 2v4.29c0 .94.9 1.71 2 1.71h5\"></svg>", !1, !0, !1), sD = /*#__PURE__*/ m("<svg><path d=\"M14 18h6\"></svg>", !1, !0, !1);
function cD(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			aD(),
			oD(),
			sD()
		];
	} }));
}
cD.displayName = "FileMinus2";
//#endregion
//#region src/icons/file-minus.tsx
var lD = /*#__PURE__*/ m("<svg><path d=\"M4 4c0-1.1.9-2 2-2h7.17a2 2 0 0 1 1.42.59L19.4 7.4a2 2 0 0 1 .6 1.43V20a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z\"></svg>", !1, !0, !1), uD = /*#__PURE__*/ m("<svg><path d=\"M13 2v4.29c0 .94.9 1.71 2 1.71h5\"></svg>", !1, !0, !1), dD = /*#__PURE__*/ m("<svg><path d=\"M9 15h6\"></svg>", !1, !0, !1);
function fD(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			lD(),
			uD(),
			dD()
		];
	} }));
}
fD.displayName = "FileMinus";
//#endregion
//#region src/icons/file-output.tsx
var pD = /*#__PURE__*/ m("<svg><path d=\"M4.27 21c.34.6.99 1 1.73 1h12a2 2 0 0 0 2-2V8.83a2 2 0 0 0-.59-1.42L14.6 2.6a2 2 0 0 0-1.43-.6H6a2 2 0 0 0-2 2v3\"></svg>", !1, !0, !1), mD = /*#__PURE__*/ m("<svg><path d=\"M13 2v4.29c0 .94.9 1.71 2 1.71h5\"></svg>", !1, !0, !1), hD = /*#__PURE__*/ m("<svg><path d=\"M12 14H2\"></svg>", !1, !0, !1), gD = /*#__PURE__*/ m("<svg><path d=\"m5 11-2.96 2.96a.05.05 0 0 0 0 .08L5 17\"></svg>", !1, !0, !1);
function _D(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			pD(),
			mD(),
			hD(),
			gD()
		];
	} }));
}
_D.displayName = "FileOutput";
//#endregion
//#region src/icons/file-plus-2.tsx
var vD = /*#__PURE__*/ m("<svg><path d=\"M20 13V8.83a2 2 0 0 0-.59-1.42L14.6 2.6a2 2 0 0 0-1.43-.6H6a2 2 0 0 0-2 2v16c0 1.1.9 2 2 2h6\"></svg>", !1, !0, !1), yD = /*#__PURE__*/ m("<svg><path d=\"M13 2v4.29c0 .94.9 1.71 2 1.71h5\"></svg>", !1, !0, !1), bD = /*#__PURE__*/ m("<svg><path d=\"M17 16v6\"></svg>", !1, !0, !1), xD = /*#__PURE__*/ m("<svg><path d=\"M14 19h6\"></svg>", !1, !0, !1);
function SD(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			vD(),
			yD(),
			bD(),
			xD()
		];
	} }));
}
SD.displayName = "FilePlus2";
//#endregion
//#region src/icons/file-plus.tsx
var CD = /*#__PURE__*/ m("<svg><path d=\"M4 4c0-1.1.9-2 2-2h7.17a2 2 0 0 1 1.42.59L19.4 7.4a2 2 0 0 1 .6 1.43V20a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z\"></svg>", !1, !0, !1), wD = /*#__PURE__*/ m("<svg><path d=\"M13 2v4.29c0 .94.9 1.71 2 1.71h5\"></svg>", !1, !0, !1), TD = /*#__PURE__*/ m("<svg><path d=\"M12 12v6\"></svg>", !1, !0, !1), ED = /*#__PURE__*/ m("<svg><path d=\"M9 15h6\"></svg>", !1, !0, !1);
function DD(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			CD(),
			wD(),
			TD(),
			ED()
		];
	} }));
}
DD.displayName = "FilePlus";
//#endregion
//#region src/icons/file-question-mark.tsx
var OD = /*#__PURE__*/ m("<svg><path d=\"M4 4c0-1.1.9-2 2-2h7.17a2 2 0 0 1 1.42.59L19.4 7.4a2 2 0 0 1 .6 1.43V20a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z\"></svg>", !1, !0, !1), kD = /*#__PURE__*/ m("<svg><path d=\"M9 10c.42-1.17 1.57-2 2.91-2C13.61 8 15 9.34 15 11s-2 2.5-3.09 3\"></svg>", !1, !0, !1), AD = /*#__PURE__*/ m("<svg><path d=\"M12.01 18z\"></svg>", !1, !0, !1);
function jD(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			OD(),
			kD(),
			AD()
		];
	} }));
}
jD.displayName = "FileQuestionMark";
//#endregion
//#region src/icons/file-search-2.tsx
var MD = /*#__PURE__*/ m("<svg><path d=\"M20 12V8.83a2 2 0 0 0-.59-1.42L14.6 2.6a2 2 0 0 0-1.43-.6H6a2 2 0 0 0-2 2v16c0 1.1.9 2 2 2h4\"></svg>", !1, !0, !1), ND = /*#__PURE__*/ m("<svg><path d=\"M13 2v4.29c0 .94.9 1.71 2 1.71h5\"></svg>", !1, !0, !1), PD = /*#__PURE__*/ m("<svg><circle cx=15 cy=17 r=3></svg>", !1, !0, !1), FD = /*#__PURE__*/ m("<svg><path d=\"M17.5 19.5 20 22\"></svg>", !1, !0, !1);
function ID(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			MD(),
			ND(),
			PD(),
			FD()
		];
	} }));
}
ID.displayName = "FileSearch2";
//#endregion
//#region src/icons/file-symlink.tsx
var LD = /*#__PURE__*/ m("<svg><path d=\"M4 11V4c0-1.1.9-2 2-2h7.17a2 2 0 0 1 1.42.59L19.4 7.4a2 2 0 0 1 .6 1.43V20a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-3c0-1.1.9-2 2-2h4\"></svg>", !1, !0, !1), RD = /*#__PURE__*/ m("<svg><path d=\"m8 12 2.96 2.96q.03.04 0 .08L8 18\"></svg>", !1, !0, !1), zD = /*#__PURE__*/ m("<svg><path d=\"M14 3v5a1 1 0 0 0 1 1h5\"></svg>", !1, !0, !1);
function BD(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			LD(),
			RD(),
			zD()
		];
	} }));
}
BD.displayName = "FileSymlink";
//#endregion
//#region src/icons/file-text.tsx
var VD = /*#__PURE__*/ m("<svg><path d=\"M4 4c0-1.1.9-2 2-2h7.17a2 2 0 0 1 1.42.59L19.4 7.4a2 2 0 0 1 .6 1.43V20a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z\"></svg>", !1, !0, !1), HD = /*#__PURE__*/ m("<svg><path d=\"M13 2v5c0 1.1.9 2 2 2h5\"></svg>", !1, !0, !1), UD = /*#__PURE__*/ m("<svg><path d=\"M8 10h2\"></svg>", !1, !0, !1), WD = /*#__PURE__*/ m("<svg><path d=\"M8 14h8\"></svg>", !1, !0, !1), GD = /*#__PURE__*/ m("<svg><path d=\"M8 18h8\"></svg>", !1, !0, !1);
function KD(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			VD(),
			HD(),
			UD(),
			WD(),
			GD()
		];
	} }));
}
KD.displayName = "FileText";
//#endregion
//#region src/icons/file-volume.tsx
var qD = /*#__PURE__*/ m("<svg><path d=\"M4 10V4c0-1.1.9-2 2-2h7.17a2 2 0 0 1 1.42.59L19.4 7.4a2 2 0 0 1 .6 1.43V20a2 2 0 0 1-2 2h-3\"></svg>", !1, !0, !1), JD = /*#__PURE__*/ m("<svg><path d=\"M13 2v5c0 1.1.9 2 2 2h5\"></svg>", !1, !0, !1), YD = /*#__PURE__*/ m("<svg><path d=\"M3 19.07v-3.14a1 1 0 0 1 1-1h1.4a1 1 0 0 0 .66-.25l1.11-.96a.5.5 0 0 1 .83.38v6.94a.5.5 0 0 1-.79.41l-1.73-1.2a1 1 0 0 0-.57-.18H4a1 1 0 0 1-1-1\"></svg>", !1, !0, !1), XD = /*#__PURE__*/ m("<svg><path d=\"M11.99 14.53c.76.79 1.82 2.98.02 5.5\"></svg>", !1, !0, !1);
function ZD(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			qD(),
			JD(),
			YD(),
			XD()
		];
	} }));
}
ZD.displayName = "FileVolume";
//#endregion
//#region src/icons/file-x-2.tsx
var QD = /*#__PURE__*/ m("<svg><path d=\"M20 13V8.83a2 2 0 0 0-.59-1.42L14.6 2.6a2 2 0 0 0-1.43-.6H6a2 2 0 0 0-2 2v16c0 1.1.9 2 2 2h5\"></svg>", !1, !0, !1), $D = /*#__PURE__*/ m("<svg><path d=\"M13 2v4.29c0 .94.9 1.71 2 1.71h5\"></svg>", !1, !0, !1), eO = /*#__PURE__*/ m("<svg><path d=\"m15 22 5-5\"></svg>", !1, !0, !1), tO = /*#__PURE__*/ m("<svg><path d=\"m15 17 5 5\"></svg>", !1, !0, !1);
function nO(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			QD(),
			$D(),
			eO(),
			tO()
		];
	} }));
}
nO.displayName = "FileX2";
//#endregion
//#region src/icons/file-x.tsx
var rO = /*#__PURE__*/ m("<svg><path d=\"M4 4c0-1.1.9-2 2-2h7.17a2 2 0 0 1 1.42.59L19.4 7.4a2 2 0 0 1 .6 1.43V20a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z\"></svg>", !1, !0, !1), iO = /*#__PURE__*/ m("<svg><path d=\"M13 2v4.29c0 .94.9 1.71 2 1.71h5\"></svg>", !1, !0, !1), aO = /*#__PURE__*/ m("<svg><path d=\"m9.5 17.5 5-5\"></svg>", !1, !0, !1), oO = /*#__PURE__*/ m("<svg><path d=\"m9.5 12.5 5 5\"></svg>", !1, !0, !1);
function sO(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			rO(),
			iO(),
			aO(),
			oO()
		];
	} }));
}
sO.displayName = "FileX";
//#endregion
//#region src/icons/file.tsx
var cO = /*#__PURE__*/ m("<svg><path d=\"M4 4c0-1.1.9-2 2-2h7.17a2 2 0 0 1 1.42.59L19.4 7.4a2 2 0 0 1 .6 1.43V20a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z\"></svg>", !1, !0, !1), lO = /*#__PURE__*/ m("<svg><path d=\"M13 2v5c0 1.1.9 2 2 2h5\"></svg>", !1, !0, !1);
function uO(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [cO(), lO()];
	} }));
}
uO.displayName = "File";
//#endregion
//#region src/icons/film.tsx
var dO = /*#__PURE__*/ m("<svg><rect width=18 height=18 x=3 y=3 rx=2></svg>", !1, !0, !1), fO = /*#__PURE__*/ m("<svg><path d=\"M7 3v18M17 3v18\"></svg>", !1, !0, !1), pO = /*#__PURE__*/ m("<svg><path d=\"M3 12h18\"></svg>", !1, !0, !1), mO = /*#__PURE__*/ m("<svg><path d=\"M3 16.5h4\"></svg>", !1, !0, !1), hO = /*#__PURE__*/ m("<svg><path d=\"M3 7.5h4\"></svg>", !1, !0, !1), gO = /*#__PURE__*/ m("<svg><path d=\"M17 7.5h4\"></svg>", !1, !0, !1), _O = /*#__PURE__*/ m("<svg><path d=\"M17 16.5h4\"></svg>", !1, !0, !1);
function vO(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			dO(),
			fO(),
			pO(),
			mO(),
			hO(),
			gO(),
			_O()
		];
	} }));
}
vO.displayName = "Film";
//#endregion
//#region src/icons/finger-print.tsx
var yO = /*#__PURE__*/ m("<svg><path d=\"M20 6c-1.61-2.43-4.87-4-8-4C7.03 2 2 5 2 12\"></svg>", !1, !0, !1), bO = /*#__PURE__*/ m("<svg><path d=\"M2 16v3\"></svg>", !1, !0, !1), xO = /*#__PURE__*/ m("<svg><path d=\"M21.5 10c.5 1.5.5 5 .5 7\"></svg>", !1, !0, !1), SO = /*#__PURE__*/ m("<svg><path d=\"M17.78 10.5q.21.75.22 1.5v8\"></svg>", !1, !0, !1), CO = /*#__PURE__*/ m("<svg><path d=\"M15 6.87A5.7 5.7 0 0 0 12 6a6.1 6.1 0 0 0-5.11 3\"></svg>", !1, !0, !1), wO = /*#__PURE__*/ m("<svg><path d=\"M6 13v7\"></svg>", !1, !0, !1), TO = /*#__PURE__*/ m("<svg><path d=\"M10 22v-3\"></svg>", !1, !0, !1), EO = /*#__PURE__*/ m("<svg><path d=\"M14 22v-5m-4-2v-3a2 2 0 1 1 4 0v1\"></svg>", !1, !0, !1);
function DO(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			yO(),
			bO(),
			xO(),
			SO(),
			CO(),
			wO(),
			TO(),
			EO()
		];
	} }));
}
DO.displayName = "FingerPrint";
//#endregion
//#region src/icons/flame.tsx
var OO = /*#__PURE__*/ m("<svg><path d=\"M5 15c0-1.27.4-1.97 1-3v.01a2.56 2.56 0 0 0 3.63 1.72c.51-.26.88-.76 1-1.32.2-.88-.1-1.7-.4-2.6l-.01-.03c-.77-2.2-.99-5.19 1.7-6.74q.07-.03.08.04c.08 2.19 3.28 6.07 5.36 8.26q.64.65 1.09 1.46c.34.66.55 1.28.55 2.2a7 7 0 1 1-14 0Z\"></svg>", !1, !0, !1);
function kO(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return OO();
	} }));
}
kO.displayName = "Flame";
//#endregion
//#region src/icons/flask-conical-off.tsx
var AO = /*#__PURE__*/ m("<svg><path d=\"m9.35 9.5-4.92 9.91A1.8 1.8 0 0 0 6.03 22h11.24a3 3 0 0 0 2.6-1.5l.13-.22\"></svg>", !1, !0, !1), jO = /*#__PURE__*/ m("<svg><path d=\"m14.45 9.1-.14-.27A3 3 0 0 1 14 7.5V2\"></svg>", !1, !0, !1), MO = /*#__PURE__*/ m("<svg><path d=\"M10 4.5V2\"></svg>", !1, !0, !1), NO = /*#__PURE__*/ m("<svg><path d=\"M8 2h8\"></svg>", !1, !0, !1), PO = /*#__PURE__*/ m("<svg><path d=\"M7.5 15H15\"></svg>", !1, !0, !1), FO = /*#__PURE__*/ m("<svg><path d=\"m2 2 20 20\"></svg>", !1, !0, !1);
function IO(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			AO(),
			jO(),
			MO(),
			NO(),
			PO(),
			FO()
		];
	} }));
}
IO.displayName = "FlaskConicalOff";
//#endregion
//#region src/icons/flask-conical.tsx
var LO = /*#__PURE__*/ m("<svg><path d=\"M10 2v5.5a3 3 0 0 1-.31 1.33L4.43 19.41A1.8 1.8 0 0 0 6.03 22h11.94a1.8 1.8 0 0 0 1.6-2.59L14.31 8.83A3 3 0 0 1 14 7.5V2\"></svg>", !1, !0, !1), RO = /*#__PURE__*/ m("<svg><path d=\"M8 2h8\"></svg>", !1, !0, !1), zO = /*#__PURE__*/ m("<svg><path d=\"M7.5 15h9\"></svg>", !1, !0, !1);
function BO(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			LO(),
			RO(),
			zO()
		];
	} }));
}
BO.displayName = "FlaskConical";
//#endregion
//#region src/icons/folder-check.tsx
var VO = /*#__PURE__*/ m("<svg><path d=\"M9.17 3H4a2 2 0 0 0-2 2v13c0 1.1.9 2 2 2h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-6.17a2 2 0 0 1-1.42-.59L10.6 3.6A2 2 0 0 0 9.17 3\"></svg>", !1, !0, !1), HO = /*#__PURE__*/ m("<svg><path d=\"m9 13.08 2.46 1.97q.04.03.07 0L15 11.08\"></svg>", !1, !0, !1);
function UO(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [VO(), HO()];
	} }));
}
UO.displayName = "FolderCheck";
//#endregion
//#region src/icons/folder-down.tsx
var WO = /*#__PURE__*/ m("<svg><path d=\"M9.17 3H4a2 2 0 0 0-2 2v13c0 1.1.9 2 2 2h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-6.17a2 2 0 0 1-1.42-.59L10.6 3.6A2 2 0 0 0 9.17 3\"></svg>", !1, !0, !1), GO = /*#__PURE__*/ m("<svg><path d=\"M12 15v-5\"></svg>", !1, !0, !1), KO = /*#__PURE__*/ m("<svg><path d=\"m9 13 2.96 2.96q.04.03.08 0L15 13\"></svg>", !1, !0, !1);
function qO(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			WO(),
			GO(),
			KO()
		];
	} }));
}
qO.displayName = "FolderDown";
//#endregion
//#region src/icons/folder-heart.tsx
var JO = /*#__PURE__*/ m("<svg><path d=\"M10 20H4a2 2 0 0 1-2-2V5c0-1.1.9-2 2-2h5.17a2 2 0 0 1 1.42.59L12.4 5.4a2 2 0 0 0 1.42.59H20a2 2 0 0 1 2 2v3\"></svg>", !1, !0, !1), YO = /*#__PURE__*/ m("<svg><path d=\"m17.51 15.7.47.56h.04l.47-.55c1.25-1.47 3.51-.5 3.51 1.5 0 .63-.25 1.23-.68 1.65l-3.24 3.1a.1.1 0 0 1-.16 0l-3.24-3.1A2.3 2.3 0 0 1 14 17.2c0-2 2.26-2.97 3.51-1.5\"></svg>", !1, !0, !1);
function XO(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [JO(), YO()];
	} }));
}
XO.displayName = "FolderHeart";
//#endregion
//#region src/icons/folder-lock.tsx
var ZO = /*#__PURE__*/ m("<svg><path d=\"M10 20H4a2 2 0 0 1-2-2V5c0-1.1.9-2 2-2h5.17a2 2 0 0 1 1.42.59L12.4 5.4a2 2 0 0 0 1.42.59H20a2 2 0 0 1 2 2v2\"></svg>", !1, !0, !1), QO = /*#__PURE__*/ m("<svg><rect width=8 height=5 x=14 y=17 rx=1></svg>", !1, !0, !1), $O = /*#__PURE__*/ m("<svg><path d=\"M20 17v-2a2 2 0 1 0-4 0v2\"></svg>", !1, !0, !1);
function ek(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			ZO(),
			QO(),
			$O()
		];
	} }));
}
ek.displayName = "FolderLock";
//#endregion
//#region src/icons/folder-minus.tsx
var tk = /*#__PURE__*/ m("<svg><path d=\"M9.17 3H4a2 2 0 0 0-2 2v13c0 1.1.9 2 2 2h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-6.17a2 2 0 0 1-1.42-.59L10.6 3.6A2 2 0 0 0 9.17 3\"></svg>", !1, !0, !1), nk = /*#__PURE__*/ m("<svg><path d=\"M9 13h6\"></svg>", !1, !0, !1);
function rk(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [tk(), nk()];
	} }));
}
rk.displayName = "FolderMinus";
//#endregion
//#region src/icons/folder-open.tsx
var ik = /*#__PURE__*/ m("<svg><path d=\"M20 10V8a2 2 0 0 0-2-2h-4.17a2 2 0 0 1-1.42-.59L10.6 3.6A2 2 0 0 0 9.17 3H4a2 2 0 0 0-2 2v13c0 1.1.9 2 2 2h14.36a2 2 0 0 0 1.96-1.6l1.44-7.2a1 1 0 0 0-.98-1.2zm0 0H10a2 2 0 0 0-1.6.8L6 14\"></svg>", !1, !0, !1);
function ak(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return ik();
	} }));
}
ak.displayName = "FolderOpen";
//#endregion
//#region src/icons/folder-plus.tsx
var ok = /*#__PURE__*/ m("<svg><path d=\"M9.17 3H4a2 2 0 0 0-2 2v13c0 1.1.9 2 2 2h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-6.17a2 2 0 0 1-1.42-.59L10.6 3.6A2 2 0 0 0 9.17 3\"></svg>", !1, !0, !1), sk = /*#__PURE__*/ m("<svg><path d=\"M12 10v6\"></svg>", !1, !0, !1), ck = /*#__PURE__*/ m("<svg><path d=\"M9 13h6\"></svg>", !1, !0, !1);
function lk(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			ok(),
			sk(),
			ck()
		];
	} }));
}
lk.displayName = "FolderPlus";
//#endregion
//#region src/icons/folder-root.tsx
var uk = /*#__PURE__*/ m("<svg><path d=\"M9.17 3H4a2 2 0 0 0-2 2v13c0 1.1.9 2 2 2h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-6.17a2 2 0 0 1-1.42-.59L10.6 3.6A2 2 0 0 0 9.17 3\"></svg>", !1, !0, !1), dk = /*#__PURE__*/ m("<svg><path d=\"M12 20v-5\"></svg>", !1, !0, !1), fk = /*#__PURE__*/ m("<svg><circle cx=12 cy=13 r=2></svg>", !1, !0, !1);
function pk(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			uk(),
			dk(),
			fk()
		];
	} }));
}
pk.displayName = "FolderRoot";
//#endregion
//#region src/icons/folder-search-2.tsx
var mk = /*#__PURE__*/ m("<svg><path d=\"M10 20H4a2 2 0 0 1-2-2V5c0-1.1.9-2 2-2h5.17a2 2 0 0 1 1.42.59L12.4 5.4a2 2 0 0 0 1.42.59H20a2 2 0 0 1 2 2v4\"></svg>", !1, !0, !1), hk = /*#__PURE__*/ m("<svg><circle cx=16 cy=16 r=3></svg>", !1, !0, !1), gk = /*#__PURE__*/ m("<svg><path d=\"M18.5 18.5 21 21\"></svg>", !1, !0, !1);
function _k(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			mk(),
			hk(),
			gk()
		];
	} }));
}
_k.displayName = "FolderSearch2";
//#endregion
//#region src/icons/folder-search.tsx
var vk = /*#__PURE__*/ m("<svg><path d=\"M9.17 3H4a2 2 0 0 0-2 2v13c0 1.1.9 2 2 2h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-6.17a2 2 0 0 1-1.42-.59L10.6 3.6A2 2 0 0 0 9.17 3\"></svg>", !1, !0, !1), yk = /*#__PURE__*/ m("<svg><circle cx=11.5 cy=12.5 r=2.5></svg>", !1, !0, !1), bk = /*#__PURE__*/ m("<svg><path d=\"m14 15 1 1\"></svg>", !1, !0, !1);
function xk(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			vk(),
			yk(),
			bk()
		];
	} }));
}
xk.displayName = "FolderSearch";
//#endregion
//#region src/icons/folder-up.tsx
var Sk = /*#__PURE__*/ m("<svg><path d=\"M9.17 3H4a2 2 0 0 0-2 2v13c0 1.1.9 2 2 2h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-6.17a2 2 0 0 1-1.42-.59L10.6 3.6A2 2 0 0 0 9.17 3\"></svg>", !1, !0, !1), Ck = /*#__PURE__*/ m("<svg><path d=\"M12 11v5\"></svg>", !1, !0, !1), wk = /*#__PURE__*/ m("<svg><path d=\"m9 13 2.96-2.96a.05.05 0 0 1 .08 0L15 13\"></svg>", !1, !0, !1);
function Tk(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			Sk(),
			Ck(),
			wk()
		];
	} }));
}
Tk.displayName = "FolderUp";
//#endregion
//#region src/icons/folder-x.tsx
var Ek = /*#__PURE__*/ m("<svg><path d=\"M9.17 3H4a2 2 0 0 0-2 2v13c0 1.1.9 2 2 2h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-6.17a2 2 0 0 1-1.42-.59L10.6 3.6A2 2 0 0 0 9.17 3\"></svg>", !1, !0, !1), Dk = /*#__PURE__*/ m("<svg><path d=\"m9.5 15.5 5-5\"></svg>", !1, !0, !1), Ok = /*#__PURE__*/ m("<svg><path d=\"m14.5 15.5-5-5\"></svg>", !1, !0, !1);
function kk(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			Ek(),
			Dk(),
			Ok()
		];
	} }));
}
kk.displayName = "FolderX";
//#endregion
//#region src/icons/folder.tsx
var Ak = /*#__PURE__*/ m("<svg><path d=\"M9.17 3H4a2 2 0 0 0-2 2v13c0 1.1.9 2 2 2h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-6.17a2 2 0 0 1-1.42-.59L10.6 3.6A2 2 0 0 0 9.17 3\"></svg>", !1, !0, !1);
function jk(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return Ak();
	} }));
}
jk.displayName = "Folder";
//#endregion
//#region src/icons/frown.tsx
var Mk = /*#__PURE__*/ m("<svg><circle cx=12 cy=12 r=10></svg>", !1, !0, !1), Nk = /*#__PURE__*/ m("<svg><circle cx=8 cy=10 r=0.5></svg>", !1, !0, !1), Pk = /*#__PURE__*/ m("<svg><circle cx=16 cy=10 r=0.5></svg>", !1, !0, !1), Fk = /*#__PURE__*/ m("<svg><path d=\"M8 16a4.6 4.6 0 0 1 8 0\"></svg>", !1, !0, !1);
function Ik(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			Mk(),
			Nk(),
			Pk(),
			Fk()
		];
	} }));
}
Ik.displayName = "Frown";
//#endregion
//#region src/icons/gallery-horizontal.tsx
var Lk = /*#__PURE__*/ m("<svg><path d=\"M2 3v18\"></svg>", !1, !0, !1), Rk = /*#__PURE__*/ m("<svg><path d=\"M22 3v18\"></svg>", !1, !0, !1), zk = /*#__PURE__*/ m("<svg><rect width=12 height=18 x=6 y=3 rx=2></svg>", !1, !0, !1);
function Bk(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			Lk(),
			Rk(),
			zk()
		];
	} }));
}
Bk.displayName = "GalleryHorizontal";
//#endregion
//#region src/icons/gallery-vertical.tsx
var Vk = /*#__PURE__*/ m("<svg><path d=\"M2.99 2h18\"></svg>", !1, !0, !1), Hk = /*#__PURE__*/ m("<svg><path d=\"M3.01 22h18\"></svg>", !1, !0, !1), Uk = /*#__PURE__*/ m("<svg><rect width=18 height=12 x=3 y=6 rx=2></svg>", !1, !0, !1);
function Wk(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			Vk(),
			Hk(),
			Uk()
		];
	} }));
}
Wk.displayName = "GalleryVertical";
//#endregion
//#region src/icons/gem.tsx
var Gk = /*#__PURE__*/ m("<svg><path d=\"M12.02 21.98h-.04L2.02 9.03A.02.02 0 0 1 2.04 9h19.92q.03 0 .02.03z\"></svg>", !1, !0, !1), Kk = /*#__PURE__*/ m("<svg><path d=\"m2 9 3.4-5.1A2 2 0 0 1 7.08 3h9.86a2 2 0 0 1 1.66.9L22 9\"></svg>", !1, !0, !1), qk = /*#__PURE__*/ m("<svg><path d=\"M10.67 3 8.32 8.3a2 2 0 0 0-.07 1.44L12 21\"></svg>", !1, !0, !1), Jk = /*#__PURE__*/ m("<svg><path d=\"m13.33 3 2.36 5.3a2 2 0 0 1 .06 1.44L12 21\"></svg>", !1, !0, !1);
function Yk(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			Gk(),
			Kk(),
			qk(),
			Jk()
		];
	} }));
}
Yk.displayName = "Gem";
//#endregion
//#region src/icons/generic-layout.tsx
var Xk = /*#__PURE__*/ m("<svg><rect width=18 height=18 x=3 y=3 rx=2></svg>", !1, !0, !1), Zk = /*#__PURE__*/ m("<svg><path d=\"M3 9h18\"></svg>", !1, !0, !1), Qk = /*#__PURE__*/ m("<svg><path d=\"M12 9v12\"></svg>", !1, !0, !1);
function $k(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			Xk(),
			Zk(),
			Qk()
		];
	} }));
}
$k.displayName = "GenericLayout";
//#endregion
//#region src/icons/gift.tsx
var eA = /*#__PURE__*/ m("<svg><rect width=16 height=10 x=4 y=11 rx=2></svg>", !1, !0, !1), tA = /*#__PURE__*/ m("<svg><path d=\"M5.5 11H4a1 1 0 0 1-1-1V8a1 1 0 0 1 1-1h16a1 1 0 0 1 1 1v2a1 1 0 0 1-1 1h-1.5\"></svg>", !1, !0, !1), nA = /*#__PURE__*/ m("<svg><path d=\"M12 7v14\"></svg>", !1, !0, !1), rA = /*#__PURE__*/ m("<svg><path d=\"M8 7 5.85 4.85A1.67 1.67 0 0 1 7.03 2h.42q.55 0 1.04.25l.34.16c.76.38 1.38 1 1.76 1.76L12 7\"></svg>", !1, !0, !1), iA = /*#__PURE__*/ m("<svg><path d=\"m16 7 2.15-2.15A1.67 1.67 0 0 0 16.97 2h-.42q-.55 0-1.04.25l-.34.16c-.76.38-1.38 1-1.76 1.76L12 7\"></svg>", !1, !0, !1);
function aA(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			eA(),
			tA(),
			nA(),
			rA(),
			iA()
		];
	} }));
}
aA.displayName = "Gift";
//#endregion
//#region src/icons/git-branch-minus.tsx
var oA = /*#__PURE__*/ m("<svg><path d=\"M9 18a3 3 0 1 1-6 0 3 3 0 0 1 6 0\"></svg>", !1, !0, !1), sA = /*#__PURE__*/ m("<svg><path d=\"M21 6a3 3 0 1 1-6 0 3 3 0 0 1 6 0\"></svg>", !1, !0, !1), cA = /*#__PURE__*/ m("<svg><path d=\"M15 6c-3.33-.33-9.8 1-9 9\"></svg>", !1, !0, !1), lA = /*#__PURE__*/ m("<svg><path d=\"M6 3v12\"></svg>", !1, !0, !1), uA = /*#__PURE__*/ m("<svg><path d=\"M15 18h6\"></svg>", !1, !0, !1);
function dA(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			oA(),
			sA(),
			cA(),
			lA(),
			uA()
		];
	} }));
}
dA.displayName = "GitBranchMinus";
//#endregion
//#region src/icons/git-branch-plus.tsx
var fA = /*#__PURE__*/ m("<svg><path d=\"M9 18a3 3 0 1 1-6 0 3 3 0 0 1 6 0\"></svg>", !1, !0, !1), pA = /*#__PURE__*/ m("<svg><path d=\"M21 6a3 3 0 1 1-6 0 3 3 0 0 1 6 0\"></svg>", !1, !0, !1), mA = /*#__PURE__*/ m("<svg><path d=\"M15 6c-3.33-.33-9.8 1-9 9\"></svg>", !1, !0, !1), hA = /*#__PURE__*/ m("<svg><path d=\"M6 3v12\"></svg>", !1, !0, !1), gA = /*#__PURE__*/ m("<svg><path d=\"M18 15v6\"></svg>", !1, !0, !1), _A = /*#__PURE__*/ m("<svg><path d=\"M15 18h6\"></svg>", !1, !0, !1);
function vA(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			fA(),
			pA(),
			mA(),
			hA(),
			gA(),
			_A()
		];
	} }));
}
vA.displayName = "GitBranchPlus";
//#endregion
//#region src/icons/git-branch.tsx
var yA = /*#__PURE__*/ m("<svg><circle cx=6 cy=18 r=3></svg>", !1, !0, !1), bA = /*#__PURE__*/ m("<svg><circle cx=18 cy=6 r=3></svg>", !1, !0, !1), xA = /*#__PURE__*/ m("<svg><path d=\"M15 6c-3.33-.33-9.8 1-9 9\"></svg>", !1, !0, !1), SA = /*#__PURE__*/ m("<svg><path d=\"M6 3v12\"></svg>", !1, !0, !1);
function CA(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			yA(),
			bA(),
			xA(),
			SA()
		];
	} }));
}
CA.displayName = "GitBranch";
//#endregion
//#region src/icons/git-commit-horizontal.tsx
var wA = /*#__PURE__*/ m("<svg><circle cx=12 cy=12 r=3></svg>", !1, !0, !1), TA = /*#__PURE__*/ m("<svg><path d=\"M9 12H3\"></svg>", !1, !0, !1), EA = /*#__PURE__*/ m("<svg><path d=\"M15 12h6\"></svg>", !1, !0, !1);
function DA(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			wA(),
			TA(),
			EA()
		];
	} }));
}
DA.displayName = "GitCommitHorizontal";
//#endregion
//#region src/icons/git-commit-vertical.tsx
var OA = /*#__PURE__*/ m("<svg><circle cx=12 cy=12 r=3></svg>", !1, !0, !1), kA = /*#__PURE__*/ m("<svg><path d=\"M12 9V3\"></svg>", !1, !0, !1), AA = /*#__PURE__*/ m("<svg><path d=\"M12 15v6\"></svg>", !1, !0, !1);
function jA(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			OA(),
			kA(),
			AA()
		];
	} }));
}
jA.displayName = "GitCommitVertical";
//#endregion
//#region src/icons/git-compare-arrows.tsx
var MA = /*#__PURE__*/ m("<svg><circle cx=3 cy=3 r=3 transform=\"matrix(1 0 0 -1 2 8)\"></svg>", !1, !0, !1), NA = /*#__PURE__*/ m("<svg><circle cx=3 cy=3 r=3 transform=\"matrix(1 0 0 -1 16 22)\"></svg>", !1, !0, !1), PA = /*#__PURE__*/ m("<svg><path d=\"M19 16V9a2 2 0 0 0-2-2h-5\"></svg>", !1, !0, !1), FA = /*#__PURE__*/ m("<svg><path d=\"M5 8v7c0 1.1.9 2 2 2h5\"></svg>", !1, !0, !1), IA = /*#__PURE__*/ m("<svg><path d=\"m9 14 2.96 2.96q.03.04 0 .08L9 20\"></svg>", !1, !0, !1), LA = /*#__PURE__*/ m("<svg><path d=\"M14.98 10 12 7.04a.05.05 0 0 1 0-.08L14.98 4\"></svg>", !1, !0, !1);
function RA(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			MA(),
			NA(),
			PA(),
			FA(),
			IA(),
			LA()
		];
	} }));
}
RA.displayName = "GitCompareArrows";
//#endregion
//#region src/icons/git-compare.tsx
var zA = /*#__PURE__*/ m("<svg><circle cx=3 cy=3 r=3 transform=\"matrix(1 0 0 -1 3 9)\"></svg>", !1, !0, !1), BA = /*#__PURE__*/ m("<svg><circle cx=3 cy=3 r=3 transform=\"matrix(1 0 0 -1 15 21)\"></svg>", !1, !0, !1), VA = /*#__PURE__*/ m("<svg><path d=\"M18 15V8a2 2 0 0 0-2-2h-3\"></svg>", !1, !0, !1), HA = /*#__PURE__*/ m("<svg><path d=\"M6 9v7c0 1.1.9 2 2 2h3\"></svg>", !1, !0, !1);
function UA(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			zA(),
			BA(),
			VA(),
			HA()
		];
	} }));
}
UA.displayName = "GitCompare";
//#endregion
//#region src/icons/git-fork.tsx
var WA = /*#__PURE__*/ m("<svg><circle cx=3 cy=3 r=3 transform=\"matrix(1 0 0 -1 3 9)\"></svg>", !1, !0, !1), GA = /*#__PURE__*/ m("<svg><circle cx=3 cy=3 r=3 transform=\"matrix(1 0 0 -1 15 9)\"></svg>", !1, !0, !1), KA = /*#__PURE__*/ m("<svg><circle cx=3 cy=3 r=3 transform=\"matrix(1 0 0 -1 9 21)\"></svg>", !1, !0, !1), qA = /*#__PURE__*/ m("<svg><path d=\"M6 9v2a1 1 0 0 0 1 1h10a1 1 0 0 0 1-1V9\"></svg>", !1, !0, !1), JA = /*#__PURE__*/ m("<svg><path d=\"M12 15v-3\"></svg>", !1, !0, !1);
function YA(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			WA(),
			GA(),
			KA(),
			qA(),
			JA()
		];
	} }));
}
YA.displayName = "GitFork";
//#endregion
//#region src/icons/git-merge.tsx
var XA = /*#__PURE__*/ m("<svg><circle cx=3 cy=3 r=3 transform=\"matrix(1 0 0 -1 3 9)\"></svg>", !1, !0, !1), ZA = /*#__PURE__*/ m("<svg><circle cx=3 cy=3 r=3 transform=\"matrix(1 0 0 -1 15 21)\"></svg>", !1, !0, !1), QA = /*#__PURE__*/ m("<svg><path d=\"M15 18c-3.33.33-9.8-1-9-9\"></svg>", !1, !0, !1), $A = /*#__PURE__*/ m("<svg><path d=\"M6 21V9\"></svg>", !1, !0, !1);
function ej(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			XA(),
			ZA(),
			QA(),
			$A()
		];
	} }));
}
ej.displayName = "GitMerge";
//#endregion
//#region src/icons/git-pull-request.tsx
var tj = /*#__PURE__*/ m("<svg><circle cx=3 cy=3 r=3 transform=\"matrix(1 0 0 -1 3 9)\"></svg>", !1, !0, !1), nj = /*#__PURE__*/ m("<svg><circle cx=3 cy=3 r=3 transform=\"matrix(1 0 0 -1 15 21)\"></svg>", !1, !0, !1), rj = /*#__PURE__*/ m("<svg><path d=\"M6 21V9\"></svg>", !1, !0, !1), ij = /*#__PURE__*/ m("<svg><path d=\"M18 15V8a2 2 0 0 0-2-2h-3\"></svg>", !1, !0, !1);
function aj(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			tj(),
			nj(),
			rj(),
			ij()
		];
	} }));
}
aj.displayName = "GitPullRequest";
//#endregion
//#region src/icons/globe-check.tsx
var oj = /*#__PURE__*/ m("<svg><path d=\"M11 2.05A10 10 0 1 0 22 12\"></svg>", !1, !0, !1), sj = /*#__PURE__*/ m("<svg><path d=\"M2 12h20\"></svg>", !1, !0, !1), cj = /*#__PURE__*/ m("<svg><path d=\"M11 2.31C9.27 3.43 8 7.34 8 12c0 5.52 1.8 10 4 10s4-4.48 4-10\"></svg>", !1, !0, !1), lj = /*#__PURE__*/ m("<svg><path d=\"m13 6 2.62 1.75c.21.14.5.1.67-.1L20 3\"></svg>", !1, !0, !1);
function uj(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			oj(),
			sj(),
			cj(),
			lj()
		];
	} }));
}
uj.displayName = "GlobeCheck";
//#endregion
//#region src/icons/globe-lock.tsx
var dj = /*#__PURE__*/ m("<svg><path d=\"M21.8 14A10 10 0 1 1 11 2.05\"></svg>", !1, !0, !1), fj = /*#__PURE__*/ m("<svg><path d=\"M2 12h8\"></svg>", !1, !0, !1), pj = /*#__PURE__*/ m("<svg><path d=\"M11 2.31C9.27 3.43 8 7.34 8 12c0 5.52 1.8 10 4 10 1.64 0 3.38-3.47 4-7\"></svg>", !1, !0, !1), mj = /*#__PURE__*/ m("<svg><rect width=8 height=5 x=13 y=6 rx=1></svg>", !1, !0, !1), hj = /*#__PURE__*/ m("<svg><path d=\"M15 5V4a2 2 0 1 1 4 0v1\"></svg>", !1, !0, !1);
function gj(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			dj(),
			fj(),
			pj(),
			mj(),
			hj()
		];
	} }));
}
gj.displayName = "GlobeLock";
//#endregion
//#region src/icons/globe-off.tsx
var _j = /*#__PURE__*/ m("<svg><path d=\"M21.17 16q.81-1.85.83-4A10 10 0 0 0 8 2.83\"></svg>", !1, !0, !1), vj = /*#__PURE__*/ m("<svg><path d=\"M4.86 5A10 10 0 0 0 19 19.14\"></svg>", !1, !0, !1), yj = /*#__PURE__*/ m("<svg><path d=\"M2 12h10\"></svg>", !1, !0, !1), bj = /*#__PURE__*/ m("<svg><path d=\"M17 12h5\"></svg>", !1, !0, !1), xj = /*#__PURE__*/ m("<svg><path d=\"M15.98 11c-.1-2.52-.62-4.74-1.36-6.36C13.76 2.7 12.76 2 12 2s-1.75.71-2.62 2.64\"></svg>", !1, !0, !1), Sj = /*#__PURE__*/ m("<svg><path d=\"M8.2 9Q8 10.42 8 12c0 2.93.54 5.53 1.38 7.36C10.25 21.3 11.25 22 12 22s1.75-.71 2.63-2.64c.42-.93.77-2.08 1.01-3.36\"></svg>", !1, !0, !1), Cj = /*#__PURE__*/ m("<svg><path d=\"m2 2 20 20\"></svg>", !1, !0, !1);
function wj(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			_j(),
			vj(),
			yj(),
			bj(),
			xj(),
			Sj(),
			Cj()
		];
	} }));
}
wj.displayName = "GlobeOff";
//#endregion
//#region src/icons/globe-x.tsx
var Tj = /*#__PURE__*/ m("<svg><path d=\"M11 2.05A10 10 0 1 0 22 12\"></svg>", !1, !0, !1), Ej = /*#__PURE__*/ m("<svg><path d=\"M2 12h20\"></svg>", !1, !0, !1), Dj = /*#__PURE__*/ m("<svg><path d=\"M11 2.31C9.27 3.43 8 7.34 8 12c0 5.52 1.8 10 4 10s4-4.48 4-10\"></svg>", !1, !0, !1), Oj = /*#__PURE__*/ m("<svg><path d=\"m15 3 5 5\"></svg>", !1, !0, !1), kj = /*#__PURE__*/ m("<svg><path d=\"m15 8 5-5\"></svg>", !1, !0, !1);
function Aj(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			Tj(),
			Ej(),
			Dj(),
			Oj(),
			kj()
		];
	} }));
}
Aj.displayName = "GlobeX";
//#endregion
//#region src/icons/globe.tsx
var jj = /*#__PURE__*/ m("<svg><circle cx=12 cy=12 r=10></svg>", !1, !0, !1), Mj = /*#__PURE__*/ m("<svg><path d=\"M2 12h20\"></svg>", !1, !0, !1), Nj = /*#__PURE__*/ m("<svg><path d=\"M12 2c.75 0 1.75.71 2.63 2.64A18 18 0 0 1 16 12c0 2.93-.54 5.53-1.37 7.36C13.75 21.3 12.75 22 12 22s-1.75-.71-2.62-2.64A18 18 0 0 1 8 12c0-2.93.54-5.53 1.38-7.36C10.25 2.7 11.25 2 12 2\"></svg>", !1, !0, !1);
function Pj(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			jj(),
			Mj(),
			Nj()
		];
	} }));
}
Pj.displayName = "Globe";
//#endregion
//#region src/icons/graduation-cap.tsx
var Fj = /*#__PURE__*/ m("<svg><path d=\"M22 16v-5.5m0 0-8.77 3.95a3 3 0 0 1-2.46 0L2.46 10.7a.77.77 0 0 1 0-1.42l8.3-3.74a3 3 0 0 1 2.47 0L21.1 9.1c.55.25.91.8.91 1.41Z\"></svg>", !1, !0, !1), Ij = /*#__PURE__*/ m("<svg><path d=\"M6 13v2.8c0 .74.3 1.25.95 1.68a9 9 0 0 0 9.94.04c.73-.46 1.11-.9 1.11-1.72V13\"></svg>", !1, !0, !1);
function Lj(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [Fj(), Ij()];
	} }));
}
Lj.displayName = "GraduationCap";
//#endregion
//#region src/icons/grid-2x2-plus.tsx
var Rj = /*#__PURE__*/ m("<svg><path d=\"M12 21H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h16a1 1 0 0 1 1 1v8\"></svg>", !1, !0, !1), zj = /*#__PURE__*/ m("<svg><path d=\"M3 12h18\"></svg>", !1, !0, !1), Bj = /*#__PURE__*/ m("<svg><path d=\"M12 3v18\"></svg>", !1, !0, !1), Vj = /*#__PURE__*/ m("<svg><path d=\"M19 16v6\"></svg>", !1, !0, !1), Hj = /*#__PURE__*/ m("<svg><path d=\"M16 19h6\"></svg>", !1, !0, !1);
function Uj(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			Rj(),
			zj(),
			Bj(),
			Vj(),
			Hj()
		];
	} }));
}
Uj.displayName = "Grid2x2Plus";
//#endregion
//#region src/icons/grid-2x2-x.tsx
var Wj = /*#__PURE__*/ m("<svg><path d=\"M12 21H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h16a1 1 0 0 1 1 1v8\"></svg>", !1, !0, !1), Gj = /*#__PURE__*/ m("<svg><path d=\"M3 12h18\"></svg>", !1, !0, !1), Kj = /*#__PURE__*/ m("<svg><path d=\"M12 3v18\"></svg>", !1, !0, !1), qj = /*#__PURE__*/ m("<svg><path d=\"m16 16 6 5\"></svg>", !1, !0, !1), Jj = /*#__PURE__*/ m("<svg><path d=\"m16 21 6-5\"></svg>", !1, !0, !1);
function Yj(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			Wj(),
			Gj(),
			Kj(),
			qj(),
			Jj()
		];
	} }));
}
Yj.displayName = "Grid2x2X";
//#endregion
//#region src/icons/grid-2x2.tsx
var Xj = /*#__PURE__*/ m("<svg><rect width=18 height=18 x=3 y=3 rx=1></svg>", !1, !0, !1), Zj = /*#__PURE__*/ m("<svg><path d=\"M3 12h18\"></svg>", !1, !0, !1), Qj = /*#__PURE__*/ m("<svg><path d=\"M12 3v18\"></svg>", !1, !0, !1);
function $j(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			Xj(),
			Zj(),
			Qj()
		];
	} }));
}
$j.displayName = "Grid2x2";
//#endregion
//#region src/icons/grid-3x3-plus.tsx
var eM = /*#__PURE__*/ m("<svg><path d=\"M12 21H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h16a1 1 0 0 1 1 1v8\"></svg>", !1, !0, !1), tM = /*#__PURE__*/ m("<svg><path d=\"M9 3v18\"></svg>", !1, !0, !1), nM = /*#__PURE__*/ m("<svg><path d=\"M15 3v12\"></svg>", !1, !0, !1), rM = /*#__PURE__*/ m("<svg><path d=\"M3 9h18\"></svg>", !1, !0, !1), iM = /*#__PURE__*/ m("<svg><path d=\"M3 15h12\"></svg>", !1, !0, !1), aM = /*#__PURE__*/ m("<svg><path d=\"M19 16v6\"></svg>", !1, !0, !1), oM = /*#__PURE__*/ m("<svg><path d=\"M16 19h6\"></svg>", !1, !0, !1);
function sM(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			eM(),
			tM(),
			nM(),
			rM(),
			iM(),
			aM(),
			oM()
		];
	} }));
}
sM.displayName = "Grid3x3Plus";
//#endregion
//#region src/icons/grid-3x3.tsx
var cM = /*#__PURE__*/ m("<svg><path d=\"M3 4a1 1 0 0 1 1-1h16a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1z\"></svg>", !1, !0, !1), lM = /*#__PURE__*/ m("<svg><path d=\"M9 3v18\"></svg>", !1, !0, !1), uM = /*#__PURE__*/ m("<svg><path d=\"M15 3v18\"></svg>", !1, !0, !1), dM = /*#__PURE__*/ m("<svg><path d=\"M3 9h18\"></svg>", !1, !0, !1), fM = /*#__PURE__*/ m("<svg><path d=\"M3 15h18\"></svg>", !1, !0, !1);
function pM(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			cM(),
			lM(),
			uM(),
			dM(),
			fM()
		];
	} }));
}
pM.displayName = "Grid3x3";
//#endregion
//#region src/icons/hammer.tsx
var mM = /*#__PURE__*/ m("<svg><path d=\"m12.5 7.5-8.15 9a2.12 2.12 0 0 0 3.15 2.85L16 10\"></svg>", !1, !0, !1), hM = /*#__PURE__*/ m("<svg><path d=\"m19.6 11.88-2.5-1.97a.8.8 0 0 0-1.07.07.8.8 0 0 1-1.1.04l-2.3-1.99a.76.76 0 0 1-.05-1.11c.25-.25.3-.64.05-.88-1.2-1.18-3.84-1.63-5.58-2.33q0 0 0 0c5.97-3.43 9.4-.31 11.08 1.8.2.26.12.63-.17.8a.27.27 0 0 0-.04.44l3.58 2.91M18.7 13 22 9\"></svg>", !1, !0, !1);
function gM(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [mM(), hM()];
	} }));
}
gM.displayName = "Hammer";
//#endregion
//#region src/icons/handbag.tsx
var _M = /*#__PURE__*/ m("<svg><path d=\"M20.25 21H3.75a1.5 1.5 0 0 1-1.48-1.73L3.74 9.7A2 2 0 0 1 5.72 8h12.56a2 2 0 0 1 1.98 1.7l1.47 9.57A1.5 1.5 0 0 1 20.25 21\"></svg>", !1, !0, !1), vM = /*#__PURE__*/ m("<svg><path d=\"M16 12V6a4 4 0 0 0-8 0v6\"></svg>", !1, !0, !1);
function yM(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [_M(), vM()];
	} }));
}
yM.displayName = "Handbag";
//#endregion
//#region src/icons/hashtag.tsx
var bM = /*#__PURE__*/ m("<svg><path d=\"M4 9h16\"></svg>", !1, !0, !1), xM = /*#__PURE__*/ m("<svg><path d=\"M4 15h16\"></svg>", !1, !0, !1), SM = /*#__PURE__*/ m("<svg><path d=\"m7 21 3-18\"></svg>", !1, !0, !1), CM = /*#__PURE__*/ m("<svg><path d=\"m14 21 3-18\"></svg>", !1, !0, !1);
function wM(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			bM(),
			xM(),
			SM(),
			CM()
		];
	} }));
}
wM.displayName = "Hashtag";
//#endregion
//#region src/icons/hat-glasses.tsx
var TM = /*#__PURE__*/ m("<svg><path d=\"m19 11-.68-6.15a2 2 0 0 0-2.89-1.57L14.02 4a2 2 0 0 1-1.1.2L9 3.8H7.74a2 2 0 0 0-1.98 1.72L5 11\"></svg>", !1, !0, !1), EM = /*#__PURE__*/ m("<svg><path d=\"M2 11h20\"></svg>", !1, !0, !1), DM = /*#__PURE__*/ m("<svg><circle cx=7 cy=18 r=3></svg>", !1, !0, !1), OM = /*#__PURE__*/ m("<svg><circle cx=17 cy=18 r=3></svg>", !1, !0, !1), kM = /*#__PURE__*/ m("<svg><path d=\"M10 18.5c.5-.83 2-2 4 0\"></svg>", !1, !0, !1);
function AM(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			TM(),
			EM(),
			DM(),
			OM(),
			kM()
		];
	} }));
}
AM.displayName = "HatGlasses";
//#endregion
//#region src/icons/headphones.tsx
var jM = /*#__PURE__*/ m("<svg><path d=\"M3 13.59V19c0 1.1.9 2 2 2h1a2 2 0 0 0 2-2v-3.41a2 2 0 0 0-2-2zm0 0V12a9 9 0 0 1 18 0v1.59m0 0V19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3.41c0-1.1.9-2 2-2z\"></svg>", !1, !0, !1);
function MM(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return jM();
	} }));
}
MM.displayName = "Headphones";
//#endregion
//#region src/icons/heart-crack.tsx
var NM = /*#__PURE__*/ m("<svg><path d=\"m11.96 7.7-1.19-1.28a5.07 5.07 0 1 0-7.06 7.25l8.1 7.16c.1.1.27.1.38 0l8.1-7.16a5.07 5.07 0 1 0-7.06-7.25L12.04 7.7z\"></svg>", !1, !0, !1), PM = /*#__PURE__*/ m("<svg><path d=\"m12 8-1 1.98.02.03 1.96.98v.03l-1.97 1.97V13L13 15\"></svg>", !1, !0, !1);
function FM(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [NM(), PM()];
	} }));
}
FM.displayName = "HeartCrack";
//#endregion
//#region src/icons/heart-off.tsx
var IM = /*#__PURE__*/ m("<svg><path d=\"m16.73 16.82-4.54 4.01c-.1.1-.27.1-.38 0l-8.1-7.16A5.07 5.07 0 0 1 5 5.25\"></svg>", !1, !0, !1), LM = /*#__PURE__*/ m("<svg><path d=\"m19 14.81 1.29-1.14a5.07 5.07 0 1 0-7.06-7.25L12.04 7.7h-.08l-1.19-1.27a5 5 0 0 0-1.27-1\"></svg>", !1, !0, !1), RM = /*#__PURE__*/ m("<svg><path d=\"m2 2 20 20\"></svg>", !1, !0, !1);
function zM(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			IM(),
			LM(),
			RM()
		];
	} }));
}
zM.displayName = "HeartOff";
//#endregion
//#region src/icons/heart.tsx
var BM = /*#__PURE__*/ m("<svg><g clip-path=url(#a)><path d=\"m11.96 7.7-1.19-1.28a5.07 5.07 0 1 0-7.06 7.25l8.1 7.16c.1.1.27.1.38 0l8.1-7.16a5.07 5.07 0 1 0-7.06-7.25L12.04 7.7z\"></svg>", !1, !0, !1), VM = /*#__PURE__*/ m("<svg><defs><clipPath id=a><rect width=24 height=24></svg>", !1, !0, !1);
function HM(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [BM(), VM()];
	} }));
}
HM.displayName = "Heart";
//#endregion
//#region src/icons/home.tsx
var UM = /*#__PURE__*/ m("<svg><path d=\"M3 9.47a1 1 0 0 1 .36-.77l8-6.67a1 1 0 0 1 1.28 0l8 6.67a1 1 0 0 1 .36.77V20a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1z\"></svg>", !1, !0, !1), WM = /*#__PURE__*/ m("<svg><path d=\"M9 21v-7a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v7\"></svg>", !1, !0, !1);
function GM(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [UM(), WM()];
	} }));
}
GM.displayName = "Home";
//#endregion
//#region src/icons/hotel.tsx
var KM = /*#__PURE__*/ m("<svg><rect width=16 height=20 x=4 y=2 rx=2></svg>", !1, !0, !1), qM = /*#__PURE__*/ m("<svg><path d=\"M8.01 7H8\"></svg>", !1, !0, !1), JM = /*#__PURE__*/ m("<svg><path d=\"M8.01 11H8\"></svg>", !1, !0, !1), YM = /*#__PURE__*/ m("<svg><path d=\"M12.01 7H12\"></svg>", !1, !0, !1), XM = /*#__PURE__*/ m("<svg><path d=\"M12.01 11H12\"></svg>", !1, !0, !1), ZM = /*#__PURE__*/ m("<svg><path d=\"M16.01 7H16\"></svg>", !1, !0, !1), QM = /*#__PURE__*/ m("<svg><path d=\"M16.01 11H16\"></svg>", !1, !0, !1), $M = /*#__PURE__*/ m("<svg><path d=\"M14 15v7m-4 0v-7\"></svg>", !1, !0, !1), eN = /*#__PURE__*/ m("<svg><path d=\"M9 15c.75-.87 3.5-1.73 6 0\"></svg>", !1, !0, !1);
function tN(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			KM(),
			qM(),
			JM(),
			YM(),
			XM(),
			ZM(),
			QM(),
			$M(),
			eN()
		];
	} }));
}
tN.displayName = "Hotel";
//#endregion
//#region src/icons/image-minus.tsx
var nN = /*#__PURE__*/ m("<svg><path d=\"M11 3H5a2 2 0 0 0-2 2v14c0 1.1.9 2 2 2h14a2 2 0 0 0 2-2v-8\"></svg>", !1, !0, !1), rN = /*#__PURE__*/ m("<svg><path d=\"m6 21 8.13-8.13a2 2 0 0 1 2.04-.48L21 14\"></svg>", !1, !0, !1), iN = /*#__PURE__*/ m("<svg><path d=\"M9 11a2 2 0 1 0 0-4 2 2 0 0 0 0 4\"></svg>", !1, !0, !1), aN = /*#__PURE__*/ m("<svg><path d=\"M16 5h6\"></svg>", !1, !0, !1);
function oN(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			nN(),
			rN(),
			iN(),
			aN()
		];
	} }));
}
oN.displayName = "ImageMinus";
//#endregion
//#region src/icons/image-off.tsx
var sN = /*#__PURE__*/ m("<svg><path d=\"M21 15V5a2 2 0 0 0-2-2H9\"></svg>", !1, !0, !1), cN = /*#__PURE__*/ m("<svg><path d=\"M20.32 20.5A2 2 0 0 1 19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 .5-1.32\"></svg>", !1, !0, !1), lN = /*#__PURE__*/ m("<svg><path d=\"m6 21 7-7\"></svg>", !1, !0, !1), uN = /*#__PURE__*/ m("<svg><path d=\"m18 12 3 3\"></svg>", !1, !0, !1), dN = /*#__PURE__*/ m("<svg><path d=\"M10.73 10a2 2 0 1 1-3.05-2.5\"></svg>", !1, !0, !1), fN = /*#__PURE__*/ m("<svg><path d=\"m2 2 20 20\"></svg>", !1, !0, !1);
function pN(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			sN(),
			cN(),
			lN(),
			uN(),
			dN(),
			fN()
		];
	} }));
}
pN.displayName = "ImageOff";
//#endregion
//#region src/icons/image-plus.tsx
var mN = /*#__PURE__*/ m("<svg><path d=\"M12 3H5a2 2 0 0 0-2 2v14c0 1.1.9 2 2 2h14a2 2 0 0 0 2-2v-7\"></svg>", !1, !0, !1), hN = /*#__PURE__*/ m("<svg><path d=\"m6 21 8.13-8.13a2 2 0 0 1 2.04-.48L21 14\"></svg>", !1, !0, !1), gN = /*#__PURE__*/ m("<svg><path d=\"M9 11a2 2 0 1 0 0-4 2 2 0 0 0 0 4\"></svg>", !1, !0, !1), _N = /*#__PURE__*/ m("<svg><path d=\"M19 2v6\"></svg>", !1, !0, !1), vN = /*#__PURE__*/ m("<svg><path d=\"M16 5h6\"></svg>", !1, !0, !1);
function yN(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			mN(),
			hN(),
			gN(),
			_N(),
			vN()
		];
	} }));
}
yN.displayName = "ImagePlus";
//#endregion
//#region src/icons/image.tsx
var bN = /*#__PURE__*/ m("<svg><rect width=18 height=18 x=3 y=3 rx=2></svg>", !1, !0, !1), xN = /*#__PURE__*/ m("<svg><path d=\"m6 21 8.13-8.13a2 2 0 0 1 2.04-.48L21 14\"></svg>", !1, !0, !1), SN = /*#__PURE__*/ m("<svg><circle cx=9 cy=9 r=2></svg>", !1, !0, !1);
function CN(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			bN(),
			xN(),
			SN()
		];
	} }));
}
CN.displayName = "Image";
//#endregion
//#region src/icons/images.tsx
var wN = /*#__PURE__*/ m("<svg><rect width=14 height=14 x=8 y=2 rx=2></svg>", !1, !0, !1), TN = /*#__PURE__*/ m("<svg><path d=\"m11 16 4.98-4.87a2 2 0 0 1 1.8-.53l4.22.84\"></svg>", !1, !0, !1), EN = /*#__PURE__*/ m("<svg><circle cx=13 cy=7 r=1></svg>", !1, !0, !1), DN = /*#__PURE__*/ m("<svg><path d=\"M3.47 8C2.66 8 2 8.66 2 9.47V20c0 1.1.9 2 2 2h10.44c.86 0 1.56-.7 1.56-1.56\"></svg>", !1, !0, !1);
function ON(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			wN(),
			TN(),
			EN(),
			DN()
		];
	} }));
}
ON.displayName = "Images";
//#endregion
//#region src/icons/infinity.tsx
var kN = /*#__PURE__*/ m("<svg><path d=\"M12 12 7.73 8.73C5.32 6.88 2 8.77 2 12s3.08 4.97 5.5 3.12zm0 0 4.5-3.27C18.92 6.88 22 8.77 22 12s-3.32 5.12-5.73 3.27z\"></svg>", !1, !0, !1);
function AN(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return kN();
	} }));
}
AN.displayName = "Infinity";
//#endregion
//#region src/icons/info.tsx
var jN = /*#__PURE__*/ m("<svg><circle cx=12 cy=12 r=10></svg>", !1, !0, !1), MN = /*#__PURE__*/ m("<svg><path d=\"M12 12v4\"></svg>", !1, !0, !1), NN = /*#__PURE__*/ m("<svg><circle cx=12 cy=8 r=0.5></svg>", !1, !0, !1);
function PN(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			jN(),
			MN(),
			NN()
		];
	} }));
}
PN.displayName = "Info";
//#endregion
//#region src/icons/key-round.tsx
var FN = /*#__PURE__*/ m("<svg><path d=\"M10 8q0 1.2.45 2.28c.18.43.1.95-.24 1.26L2.33 18.7a1 1 0 0 0-.33.74V21a1 1 0 0 0 1 1h2.98Q6 22 6 21.98v-1.96q0-.02.02-.02h2.96Q9 20 9 19.98v-2.96q0-.02.02-.02h1.53a1 1 0 0 0 .75-.33l2.25-2.51c.27-.3.7-.4 1.1-.31A6.02 6.02 0 0 0 22 8a6 6 0 0 0-12 0\"></svg>", !1, !0, !1), IN = /*#__PURE__*/ m("<svg><circle cx=16.5 cy=7.5 r=0.5></svg>", !1, !0, !1);
function LN(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [FN(), IN()];
	} }));
}
LN.displayName = "KeyRound";
//#endregion
//#region src/icons/key.tsx
var RN = /*#__PURE__*/ m("<svg><circle cx=7.5 cy=15.5 r=5.5></svg>", !1, !0, !1), zN = /*#__PURE__*/ m("<svg><path d=\"M11.5 11.5 20 2\"></svg>", !1, !0, !1), BN = /*#__PURE__*/ m("<svg><path d=\"m18.64 4.1 2.18 1.84a1 1 0 0 1 .08 1.45l-2.27 2.44a1 1 0 0 1-1.35.1l-1.99-1.55\"></svg>", !1, !0, !1);
function VN(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			RN(),
			zN(),
			BN()
		];
	} }));
}
VN.displayName = "Key";
//#endregion
//#region src/icons/laptop.tsx
var HN = /*#__PURE__*/ m("<svg><path d=\"M4.22 12V7c0-1.1.9-2 2-2h11.56a2 2 0 0 1 2 2v8.74a1 1 0 0 0 .12.49l1.44 2.58a.8.8 0 0 1-.7 1.19H3.36a.8.8 0 0 1-.7-1.19l1.44-2.58a1 1 0 0 0 .12-.49z\"></svg>", !1, !0, !1), UN = /*#__PURE__*/ m("<svg><path d=\"M5 16h14\"></svg>", !1, !0, !1);
function WN(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [HN(), UN()];
	} }));
}
WN.displayName = "Laptop";
//#endregion
//#region src/icons/laugh-wink.tsx
var GN = /*#__PURE__*/ m("<svg><path d=\"M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20\"></svg>", !1, !0, !1), KN = /*#__PURE__*/ m("<svg><path d=\"M8 9.5a.5.5 0 1 0 0-1 .5.5 0 0 0 0 1\"></svg>", !1, !0, !1), qN = /*#__PURE__*/ m("<svg><path d=\"M16.93 14.14c-2.45 5.15-7.41 5.15-9.86 0a.1.1 0 0 1 .09-.14h9.68a.1.1 0 0 1 .1.14Z\"></svg>", !1, !0, !1), JN = /*#__PURE__*/ m("<svg><path d=\"M13 9c.6-.94 1.69-1.68 3 0\"></svg>", !1, !0, !1);
function YN(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			GN(),
			KN(),
			qN(),
			JN()
		];
	} }));
}
YN.displayName = "LaughWink";
//#endregion
//#region src/icons/laugh.tsx
var XN = /*#__PURE__*/ m("<svg><path d=\"M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20\"></svg>", !1, !0, !1), ZN = /*#__PURE__*/ m("<svg><path d=\"M16.93 14.14c-2.45 5.15-7.41 5.15-9.86 0a.1.1 0 0 1 .09-.14h9.68a.1.1 0 0 1 .1.14Z\"></svg>", !1, !0, !1), QN = /*#__PURE__*/ m("<svg><path d=\"M8 10.5a.5.5 0 1 0 0-1 .5.5 0 0 0 0 1\"></svg>", !1, !0, !1), $N = /*#__PURE__*/ m("<svg><path d=\"M16 10.5a.5.5 0 1 0 0-1 .5.5 0 0 0 0 1\"></svg>", !1, !0, !1);
function eP(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			XN(),
			ZN(),
			QN(),
			$N()
		];
	} }));
}
eP.displayName = "Laugh";
//#endregion
//#region src/icons/layers.tsx
var tP = /*#__PURE__*/ m("<svg><path d=\"m3.25 6.37 7.86-3.92a2 2 0 0 1 1.78 0l7.86 3.92a.7.7 0 0 1 0 1.26l-7.86 3.92a2 2 0 0 1-1.78 0L3.25 7.63a.7.7 0 0 1 0-1.26\"></svg>", !1, !0, !1), nP = /*#__PURE__*/ m("<svg><path d=\"M2 12v.17c0 .28.16.53.42.64l8.78 3.84a2 2 0 0 0 1.6 0l8.78-3.84a.7.7 0 0 0 .42-.64V12\"></svg>", !1, !0, !1), rP = /*#__PURE__*/ m("<svg><path d=\"M2 17v.17c0 .28.16.53.42.64l8.78 3.84a2 2 0 0 0 1.6 0l8.78-3.84a.7.7 0 0 0 .42-.64V17\"></svg>", !1, !0, !1);
function iP(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			tP(),
			nP(),
			rP()
		];
	} }));
}
iP.displayName = "Layers";
//#endregion
//#region src/icons/layout-dashboard.tsx
var aP = /*#__PURE__*/ m("<svg><rect width=7 height=9 x=3 y=3 rx=0.5></svg>", !1, !0, !1), oP = /*#__PURE__*/ m("<svg><rect width=7 height=9 x=14 y=12 rx=0.5></svg>", !1, !0, !1), sP = /*#__PURE__*/ m("<svg><rect width=7 height=5 x=3 y=16 rx=0.5></svg>", !1, !0, !1), cP = /*#__PURE__*/ m("<svg><rect width=7 height=5 x=14 y=3 rx=0.5></svg>", !1, !0, !1);
function lP(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			aP(),
			oP(),
			sP(),
			cP()
		];
	} }));
}
lP.displayName = "LayoutDashboard";
//#endregion
//#region src/icons/layout-grid.tsx
var uP = /*#__PURE__*/ m("<svg><rect width=7 height=7 x=3 y=3 rx=0.5></svg>", !1, !0, !1), dP = /*#__PURE__*/ m("<svg><rect width=7 height=7 x=14 y=3 rx=0.5></svg>", !1, !0, !1), fP = /*#__PURE__*/ m("<svg><rect width=7 height=7 x=3 y=14 rx=0.5></svg>", !1, !0, !1), pP = /*#__PURE__*/ m("<svg><rect width=7 height=7 x=14 y=14 rx=0.5></svg>", !1, !0, !1);
function mP(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			uP(),
			dP(),
			fP(),
			pP()
		];
	} }));
}
mP.displayName = "LayoutGrid";
//#endregion
//#region src/icons/layout-kanban.tsx
var hP = /*#__PURE__*/ m("<svg><path d=\"M4 4h6\"></svg>", !1, !0, !1), gP = /*#__PURE__*/ m("<svg><path d=\"M14 4h6\"></svg>", !1, !0, !1), _P = /*#__PURE__*/ m("<svg><rect width=6 height=12 x=4 y=8 rx=2></svg>", !1, !0, !1), vP = /*#__PURE__*/ m("<svg><rect width=6 height=6 x=14 y=8 rx=2></svg>", !1, !0, !1);
function yP(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			hP(),
			gP(),
			_P(),
			vP()
		];
	} }));
}
yP.displayName = "LayoutKanban";
//#endregion
//#region src/icons/layout-list.tsx
var bP = /*#__PURE__*/ m("<svg><rect width=7 height=7 x=3 y=3 rx=1></svg>", !1, !0, !1), xP = /*#__PURE__*/ m("<svg><rect width=7 height=7 x=3 y=14 rx=1></svg>", !1, !0, !1), SP = /*#__PURE__*/ m("<svg><path d=\"M14 20h7\"></svg>", !1, !0, !1), CP = /*#__PURE__*/ m("<svg><path d=\"M14 15h7\"></svg>", !1, !0, !1), wP = /*#__PURE__*/ m("<svg><path d=\"M14 9h7\"></svg>", !1, !0, !1), TP = /*#__PURE__*/ m("<svg><path d=\"M14 4h7\"></svg>", !1, !0, !1);
function EP(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			bP(),
			xP(),
			SP(),
			CP(),
			wP(),
			TP()
		];
	} }));
}
EP.displayName = "LayoutList";
//#endregion
//#region src/icons/layout-panel-left.tsx
var DP = /*#__PURE__*/ m("<svg><path d=\"M20 3h-5a1 1 0 0 0-1 1v5a1 1 0 0 0 1 1h5a1 1 0 0 0 1-1V4a1 1 0 0 0-1-1\"></svg>", !1, !0, !1), OP = /*#__PURE__*/ m("<svg><path d=\"M20 14h-5a1 1 0 0 0-1 1v5a1 1 0 0 0 1 1h5a1 1 0 0 0 1-1v-5a1 1 0 0 0-1-1\"></svg>", !1, !0, !1), kP = /*#__PURE__*/ m("<svg><rect width=7 height=18 x=3 y=3 rx=1></svg>", !1, !0, !1);
function AP(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			DP(),
			OP(),
			kP()
		];
	} }));
}
AP.displayName = "LayoutPanelLeft";
//#endregion
//#region src/icons/layout-panel-right.tsx
var jP = /*#__PURE__*/ m("<svg><path d=\"M9 3H4a1 1 0 0 0-1 1v5a1 1 0 0 0 1 1h5a1 1 0 0 0 1-1V4a1 1 0 0 0-1-1\"></svg>", !1, !0, !1), MP = /*#__PURE__*/ m("<svg><path d=\"M9 14H4a1 1 0 0 0-1 1v5a1 1 0 0 0 1 1h5a1 1 0 0 0 1-1v-5a1 1 0 0 0-1-1\"></svg>", !1, !0, !1), NP = /*#__PURE__*/ m("<svg><path d=\"M21 3h-5a1 1 0 0 0-1 1v16a1 1 0 0 0 1 1h5a1 1 0 0 0 1-1V4a1 1 0 0 0-1-1\"></svg>", !1, !0, !1);
function PP(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			jP(),
			MP(),
			NP()
		];
	} }));
}
PP.displayName = "LayoutPanelRight";
//#endregion
//#region src/icons/layout-panel-top.tsx
var FP = /*#__PURE__*/ m("<svg><path d=\"M9 14H4a1 1 0 0 0-1 1v5a1 1 0 0 0 1 1h5a1 1 0 0 0 1-1v-5a1 1 0 0 0-1-1\"></svg>", !1, !0, !1), IP = /*#__PURE__*/ m("<svg><path d=\"M20 14h-5a1 1 0 0 0-1 1v5a1 1 0 0 0 1 1h5a1 1 0 0 0 1-1v-5a1 1 0 0 0-1-1\"></svg>", !1, !0, !1), LP = /*#__PURE__*/ m("<svg><rect width=18 height=7 x=3 y=3 rx=1></svg>", !1, !0, !1);
function RP(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			FP(),
			IP(),
			LP()
		];
	} }));
}
RP.displayName = "LayoutPanelTop";
//#endregion
//#region src/icons/layout-template.tsx
var zP = /*#__PURE__*/ m("<svg><path d=\"M10.71 14H4.3c-.72 0-1.3.45-1.3 1v5c0 .55.58 1 1.29 1h6.42c.71 0 1.29-.45 1.29-1v-5c0-.55-.58-1-1.29-1\"></svg>", !1, !0, !1), BP = /*#__PURE__*/ m("<svg><path d=\"M20.29 14H16.7c-.39 0-.71.45-.71 1v5c0 .55.32 1 .71 1h3.58c.39 0 .71-.45.71-1v-5c0-.55-.32-1-.71-1Z\"></svg>", !1, !0, !1), VP = /*#__PURE__*/ m("<svg><path d=\"M20 3H4a1 1 0 0 0-1 1v5a1 1 0 0 0 1 1h16a1 1 0 0 0 1-1V4a1 1 0 0 0-1-1\"></svg>", !1, !0, !1);
function HP(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			zP(),
			BP(),
			VP()
		];
	} }));
}
HP.displayName = "LayoutTemplate";
//#endregion
//#region src/icons/leaf.tsx
var UP = /*#__PURE__*/ m("<svg><g clip-path=url(#a)><path d=\"M5.77 16.89C4.38 11.07 5.28.16 19.88 2.77q.04 0 .04.04c2.6 14.6-8.3 15.5-14.12 14.11z\"></path><path d=\"M5 21.5c.5-7.5 6-10 6-10\"></svg>", !1, !0, !1), WP = /*#__PURE__*/ m("<svg><defs><clipPath id=a><rect width=24 height=24></svg>", !1, !0, !1);
function GP(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [UP(), WP()];
	} }));
}
GP.displayName = "Leaf";
//#endregion
//#region src/icons/link-2-off.tsx
var KP = /*#__PURE__*/ m("<svg><path d=\"M17 17a5 5 0 0 0 0-10h-1\"></svg>", !1, !0, !1), qP = /*#__PURE__*/ m("<svg><path d=\"M8 17H7A5 5 0 0 1 7 7\"></svg>", !1, !0, !1), JP = /*#__PURE__*/ m("<svg><path d=\"M7 12h5\"></svg>", !1, !0, !1), YP = /*#__PURE__*/ m("<svg><path d=\"m2 2 20 20\"></svg>", !1, !0, !1);
function XP(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			KP(),
			qP(),
			JP(),
			YP()
		];
	} }));
}
XP.displayName = "Link2Off";
//#endregion
//#region src/icons/link-2.tsx
var ZP = /*#__PURE__*/ m("<svg><path d=\"M8 7H7a5 5 0 0 0 0 10h1m8-10h1a5 5 0 0 1 0 10h-1\"></svg>", !1, !0, !1), QP = /*#__PURE__*/ m("<svg><path d=\"M7 12h9\"></svg>", !1, !0, !1);
function $P(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [ZP(), QP()];
	} }));
}
$P.displayName = "Link2";
//#endregion
//#region src/icons/link-off.tsx
var eF = /*#__PURE__*/ m("<svg><path d=\"m16 15 3.75-3.72a4.99 4.99 0 1 0-7.04-7.06\"></svg>", !1, !0, !1), tF = /*#__PURE__*/ m("<svg><path d=\"m8 9-3.75 3.72a4.99 4.99 0 1 0 7.04 7.06\"></svg>", !1, !0, !1), nF = /*#__PURE__*/ m("<svg><path d=\"m2 2 20 20\"></svg>", !1, !0, !1);
function rF(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			eF(),
			tF(),
			nF()
		];
	} }));
}
rF.displayName = "LinkOff";
//#endregion
//#region src/icons/link.tsx
var iF = /*#__PURE__*/ m("<svg><path d=\"M12.7 4.22a5 5 0 0 1 7.08 7.07l-2.83 2.83a5 5 0 0 1-7.07 0\"></svg>", !1, !0, !1), aF = /*#__PURE__*/ m("<svg><path d=\"M11.3 19.78a5 5 0 1 1-7.08-7.07l2.83-2.83a5 5 0 0 1 7.07 0\"></svg>", !1, !0, !1);
function oF(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [iF(), aF()];
	} }));
}
oF.displayName = "Link";
//#endregion
//#region src/icons/list-chevrons-down-up.tsx
var sF = /*#__PURE__*/ m("<svg><path d=\"m14 19 3.25-2.9a.4.4 0 0 1 .5 0L21 19\"></svg>", !1, !0, !1), cF = /*#__PURE__*/ m("<svg><path d=\"M3 5h7\"></svg>", !1, !0, !1), lF = /*#__PURE__*/ m("<svg><path d=\"M3 12h7\"></svg>", !1, !0, !1), uF = /*#__PURE__*/ m("<svg><path d=\"M3 19h7\"></svg>", !1, !0, !1), dF = /*#__PURE__*/ m("<svg><path d=\"m14 5 3.25 2.9c.14.13.36.13.5 0L21 5\"></svg>", !1, !0, !1);
function fF(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			sF(),
			cF(),
			lF(),
			uF(),
			dF()
		];
	} }));
}
fF.displayName = "ListChevronsDownUp";
//#endregion
//#region src/icons/list-chevrons-up-down.tsx
var pF = /*#__PURE__*/ m("<svg><path d=\"m14 8 3.25-2.9a.4.4 0 0 1 .5 0L21 8\"></svg>", !1, !0, !1), mF = /*#__PURE__*/ m("<svg><path d=\"m14 16 3.25 2.9c.14.13.36.13.5 0L21 16\"></svg>", !1, !0, !1), hF = /*#__PURE__*/ m("<svg><path d=\"M3 5h7\"></svg>", !1, !0, !1), gF = /*#__PURE__*/ m("<svg><path d=\"M3 12h7\"></svg>", !1, !0, !1), _F = /*#__PURE__*/ m("<svg><path d=\"M3 19h7\"></svg>", !1, !0, !1);
function vF(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			pF(),
			mF(),
			hF(),
			gF(),
			_F()
		];
	} }));
}
vF.displayName = "ListChevronsUpDown";
//#endregion
//#region src/icons/list-filter.tsx
var yF = /*#__PURE__*/ m("<svg><path d=\"M2 5h20\"></svg>", !1, !0, !1), bF = /*#__PURE__*/ m("<svg><path d=\"M6 12h12\"></svg>", !1, !0, !1), xF = /*#__PURE__*/ m("<svg><path d=\"M10 19h4\"></svg>", !1, !0, !1);
function SF(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			yF(),
			bF(),
			xF()
		];
	} }));
}
SF.displayName = "ListFilter";
//#endregion
//#region src/icons/list-ordered.tsx
var CF = /*#__PURE__*/ m("<svg><path d=\"M13 5h8\"></svg>", !1, !0, !1), wF = /*#__PURE__*/ m("<svg><path d=\"M13 12h8\"></svg>", !1, !0, !1), TF = /*#__PURE__*/ m("<svg><path d=\"M13 19h8\"></svg>", !1, !0, !1), EF = /*#__PURE__*/ m("<svg><path d=\"M4.5 4h1c.28 0 .5.22.5.5V10m0 0H4.5M6 10h1.5\"></svg>", !1, !0, !1), DF = /*#__PURE__*/ m("<svg><path d=\"m4.5 15.29.63-.54a1.63 1.63 0 1 1 2.12 2.47L6 18.29l-.97.83a.5.5 0 0 0 .32.88H9\"></svg>", !1, !0, !1);
function OF(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			CF(),
			wF(),
			TF(),
			EF(),
			DF()
		];
	} }));
}
OF.displayName = "ListOrdered";
//#endregion
//#region src/icons/list-todo.tsx
var kF = /*#__PURE__*/ m("<svg><path d=\"M13 5h8\"></svg>", !1, !0, !1), AF = /*#__PURE__*/ m("<svg><path d=\"M13 12h8\"></svg>", !1, !0, !1), jF = /*#__PURE__*/ m("<svg><path d=\"M13 19h8\"></svg>", !1, !0, !1), MF = /*#__PURE__*/ m("<svg><rect width=6 height=6 x=3 y=4 rx=1></svg>", !1, !0, !1), NF = /*#__PURE__*/ m("<svg><path d=\"m3 18 1.65 1.65c.2.2.5.2.7 0L9 16\"></svg>", !1, !0, !1);
function PF(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			kF(),
			AF(),
			jF(),
			MF(),
			NF()
		];
	} }));
}
PF.displayName = "ListTodo";
//#endregion
//#region src/icons/list.tsx
var FF = /*#__PURE__*/ m("<svg><circle cx=3 cy=5 r=1></svg>", !1, !0, !1), IF = /*#__PURE__*/ m("<svg><circle cx=3 cy=12 r=1></svg>", !1, !0, !1), LF = /*#__PURE__*/ m("<svg><circle cx=3 cy=19 r=1></svg>", !1, !0, !1), RF = /*#__PURE__*/ m("<svg><path d=\"M8 5h13\"></svg>", !1, !0, !1), zF = /*#__PURE__*/ m("<svg><path d=\"M8 12h13\"></svg>", !1, !0, !1), BF = /*#__PURE__*/ m("<svg><path d=\"M8 19h13\"></svg>", !1, !0, !1);
function VF(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			FF(),
			IF(),
			LF(),
			RF(),
			zF(),
			BF()
		];
	} }));
}
VF.displayName = "List";
//#endregion
//#region src/icons/lock-check.tsx
var HF = /*#__PURE__*/ m("<svg><path d=\"M21 13v-1a1 1 0 0 0-1-1H4a1 1 0 0 0-1 1v9a1 1 0 0 0 1 1h8\"></svg>", !1, !0, !1), UF = /*#__PURE__*/ m("<svg><path d=\"M7 11V7a5 5 0 0 1 10 0v4\"></svg>", !1, !0, !1), WF = /*#__PURE__*/ m("<svg><path d=\"m15 19.12 1.98 1.98q.14.12.28 0L21 17\"></svg>", !1, !0, !1);
function GF(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			HF(),
			UF(),
			WF()
		];
	} }));
}
GF.displayName = "LockCheck";
//#endregion
//#region src/icons/lock-keyhole.tsx
var KF = /*#__PURE__*/ m("<svg><path d=\"M20 10H4c-.55 0-1 .49-1 1.1v9.8c0 .61.45 1.1 1 1.1h16c.55 0 1-.49 1-1.1v-9.8c0-.61-.45-1.1-1-1.1\"></svg>", !1, !0, !1), qF = /*#__PURE__*/ m("<svg><path d=\"M7 10V6.44C7 4 9.24 2 12 2s5 1.99 5 4.44V10\"></svg>", !1, !0, !1), JF = /*#__PURE__*/ m("<svg><circle cx=12 cy=16 r=1></svg>", !1, !0, !1);
function YF(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			KF(),
			qF(),
			JF()
		];
	} }));
}
YF.displayName = "LockKeyhole";
//#endregion
//#region src/icons/lock-open-keyhole.tsx
var XF = /*#__PURE__*/ m("<svg><path d=\"M20 10H4c-.55 0-1 .49-1 1.1v9.8c0 .61.45 1.1 1 1.1h16c.55 0 1-.49 1-1.1v-9.8c0-.61-.45-1.1-1-1.1\"></svg>", !1, !0, !1), ZF = /*#__PURE__*/ m("<svg><path d=\"M16.87 5c-.52-1.87-2.5-3-4.87-3-2.76 0-5 1.99-5 4.44V10\"></svg>", !1, !0, !1), QF = /*#__PURE__*/ m("<svg><path d=\"M12 17a1 1 0 1 0 0-2 1 1 0 0 0 0 2\"></svg>", !1, !0, !1);
function $F(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			XF(),
			ZF(),
			QF()
		];
	} }));
}
$F.displayName = "LockOpenKeyhole";
//#endregion
//#region src/icons/lock-open.tsx
var eI = /*#__PURE__*/ m("<svg><path d=\"M20 11H4a1 1 0 0 0-1 1v9a1 1 0 0 0 1 1h16a1 1 0 0 0 1-1v-9a1 1 0 0 0-1-1\"></svg>", !1, !0, !1), tI = /*#__PURE__*/ m("<svg><path d=\"M17 6a5.1 5.1 0 0 0-5-4 5 5 0 0 0-5 5v4\"></svg>", !1, !0, !1);
function nI(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [eI(), tI()];
	} }));
}
nI.displayName = "LockOpen";
//#endregion
//#region src/icons/lock-square.tsx
var rI = /*#__PURE__*/ m("<svg><path d=\"M16.44 11H7.56a.55.55 0 0 0-.56.55v4.9c0 .3.25.55.56.55h8.88c.31 0 .56-.24.56-.55v-4.9c0-.3-.25-.55-.56-.55\"></svg>", !1, !0, !1), iI = /*#__PURE__*/ m("<svg><path d=\"M10 11V9.22C10 8 10.9 7 12 7s2 1 2 2.22V11\"></svg>", !1, !0, !1), aI = /*#__PURE__*/ m("<svg><path d=\"M19 21H5a2 2 0 0 1-2-2V5c0-1.1.9-2 2-2h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2\"></svg>", !1, !0, !1);
function oI(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			rI(),
			iI(),
			aI()
		];
	} }));
}
oI.displayName = "LockSquare";
//#endregion
//#region src/icons/lock.tsx
var sI = /*#__PURE__*/ m("<svg><rect width=18 height=11 x=3 y=11 rx=1></svg>", !1, !0, !1), cI = /*#__PURE__*/ m("<svg><path d=\"M7 11V7a5 5 0 0 1 10 0v4\"></svg>", !1, !0, !1);
function lI(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [sI(), cI()];
	} }));
}
lI.displayName = "Lock";
//#endregion
//#region src/icons/log-in.tsx
var uI = /*#__PURE__*/ m("<svg><path d=\"M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4\"></svg>", !1, !0, !1), dI = /*#__PURE__*/ m("<svg><path d=\"m10 7 5.08 4.23a1 1 0 0 1 0 1.54L10 17\"></svg>", !1, !0, !1), fI = /*#__PURE__*/ m("<svg><path d=\"M3 12h11\"></svg>", !1, !0, !1);
function pI(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			uI(),
			dI(),
			fI()
		];
	} }));
}
pI.displayName = "LogIn";
//#endregion
//#region src/icons/log-out.tsx
var mI = /*#__PURE__*/ m("<svg><path d=\"M9 21H5a2 2 0 0 1-2-2V5c0-1.1.9-2 2-2h4\"></svg>", !1, !0, !1), hI = /*#__PURE__*/ m("<svg><path d=\"m16 7 5.08 4.23a1 1 0 0 1 0 1.54L16 17\"></svg>", !1, !0, !1), gI = /*#__PURE__*/ m("<svg><path d=\"M9 12h11\"></svg>", !1, !0, !1);
function _I(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			mI(),
			hI(),
			gI()
		];
	} }));
}
_I.displayName = "LogOut";
//#endregion
//#region src/icons/mail-check.tsx
var vI = /*#__PURE__*/ m("<svg><path d=\"M22 13V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v12c0 1.1.9 2 2 2h7\"></svg>", !1, !0, !1), yI = /*#__PURE__*/ m("<svg><path d=\"m15 19 2.99 2 .02-.01L22 17\"></svg>", !1, !0, !1), bI = /*#__PURE__*/ m("<svg><path d=\"m2 8 9.1 4.55a2 2 0 0 0 1.8 0L22 8\"></svg>", !1, !0, !1);
function xI(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			vI(),
			yI(),
			bI()
		];
	} }));
}
xI.displayName = "MailCheck";
//#endregion
//#region src/icons/mail-minus.tsx
var SI = /*#__PURE__*/ m("<svg><path d=\"M22 15V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v12c0 1.1.9 2 2 2h8\"></svg>", !1, !0, !1), CI = /*#__PURE__*/ m("<svg><path d=\"M16 19h6\"></svg>", !1, !0, !1), wI = /*#__PURE__*/ m("<svg><path d=\"m2 8 9.1 4.55a2 2 0 0 0 1.8 0L22 8\"></svg>", !1, !0, !1);
function TI(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			SI(),
			CI(),
			wI()
		];
	} }));
}
TI.displayName = "MailMinus";
//#endregion
//#region src/icons/mail-open.tsx
var EI = /*#__PURE__*/ m("<svg><path d=\"M2 10.9a2 2 0 0 1 .66-1.5l8-7.2a2 2 0 0 1 2.68 0l8 7.2a2 2 0 0 1 .66 1.5V20a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2z\"></svg>", !1, !0, !1), DI = /*#__PURE__*/ m("<svg><path d=\"m3 10 7.9 5.26a2 2 0 0 0 2.2 0L21 10\"></svg>", !1, !0, !1);
function OI(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [EI(), DI()];
	} }));
}
OI.displayName = "MailOpen";
//#endregion
//#region src/icons/mail-plus.tsx
var kI = /*#__PURE__*/ m("<svg><path d=\"M12 20H4a2 2 0 0 1-2-2V6c0-1.1.9-2 2-2h16a2 2 0 0 1 2 2v6\"></svg>", !1, !0, !1), AI = /*#__PURE__*/ m("<svg><path d=\"M19 16v6\"></svg>", !1, !0, !1), jI = /*#__PURE__*/ m("<svg><path d=\"M16 19h6\"></svg>", !1, !0, !1), MI = /*#__PURE__*/ m("<svg><path d=\"m2 8 9.1 4.55a2 2 0 0 0 1.8 0L22 8\"></svg>", !1, !0, !1);
function NI(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			kI(),
			AI(),
			jI(),
			MI()
		];
	} }));
}
NI.displayName = "MailPlus";
//#endregion
//#region src/icons/mail-x.tsx
var PI = /*#__PURE__*/ m("<svg><path d=\"M13 20H4a2 2 0 0 1-2-2V6c0-1.1.9-2 2-2h16a2 2 0 0 1 2 2v7\"></svg>", !1, !0, !1), FI = /*#__PURE__*/ m("<svg><path d=\"m2 8 9.1 4.55a2 2 0 0 0 1.8 0L22 8\"></svg>", !1, !0, !1), II = /*#__PURE__*/ m("<svg><path d=\"m17 17 4 4\"></svg>", !1, !0, !1), LI = /*#__PURE__*/ m("<svg><path d=\"m17 21 4-4\"></svg>", !1, !0, !1);
function RI(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			PI(),
			FI(),
			II(),
			LI()
		];
	} }));
}
RI.displayName = "MailX";
//#endregion
//#region src/icons/mail.tsx
var zI = /*#__PURE__*/ m("<svg><path d=\"M2 18V6c0-1.1.9-2 2-2h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2\"></svg>", !1, !0, !1), BI = /*#__PURE__*/ m("<svg><path d=\"m2 8 9.1 4.55a2 2 0 0 0 1.8 0L22 8\"></svg>", !1, !0, !1);
function VI(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [zI(), BI()];
	} }));
}
VI.displayName = "Mail";
//#endregion
//#region src/icons/map-pin-check.tsx
var HI = /*#__PURE__*/ m("<svg><path d=\"m12.04 21.93 5.79-9.64a6.8 6.8 0 1 0-11.66 0l5.79 9.64q.04.05.08 0\"></svg>", !1, !0, !1), UI = /*#__PURE__*/ m("<svg><path d=\"m10 9.5 1.56 1.46q.04.03.07 0L14 8\"></svg>", !1, !0, !1);
function WI(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [HI(), UI()];
	} }));
}
WI.displayName = "MapPinCheck";
//#endregion
//#region src/icons/map-pin.tsx
var GI = /*#__PURE__*/ m("<svg><path d=\"m12.04 21.93 5.79-9.64a6.8 6.8 0 1 0-11.66 0l5.79 9.64q.04.05.08 0\"></svg>", !1, !0, !1), KI = /*#__PURE__*/ m("<svg><circle cx=12 cy=9 r=2></svg>", !1, !0, !1);
function qI(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [GI(), KI()];
	} }));
}
qI.displayName = "MapPin";
//#endregion
//#region src/icons/map-pinned.tsx
var JI = /*#__PURE__*/ m("<svg><path d=\"m12.04 12.94 3.2-5.03a3.84 3.84 0 1 0-6.48 0l3.2 5.03q.04.04.08 0\"></svg>", !1, !0, !1), YI = /*#__PURE__*/ m("<svg><circle cx=12 cy=5.5 r=0.5></svg>", !1, !0, !1), XI = /*#__PURE__*/ m("<svg><path d=\"m3 21 5.19-1.78a2 2 0 0 1 1.27-.01l4.83 1.59a2 2 0 0 0 1.25 0L21 19\"></svg>", !1, !0, !1), ZI = /*#__PURE__*/ m("<svg><path d=\"M21 11v8\"></svg>", !1, !0, !1), QI = /*#__PURE__*/ m("<svg><path d=\"M3 14v7\"></svg>", !1, !0, !1), $I = /*#__PURE__*/ m("<svg><path d=\"M9 11v8\"></svg>", !1, !0, !1), eL = /*#__PURE__*/ m("<svg><path d=\"M15 14v6\"></svg>", !1, !0, !1), tL = /*#__PURE__*/ m("<svg><path d=\"M9 10.5 3 14\"></svg>", !1, !0, !1), nL = /*#__PURE__*/ m("<svg><path d=\"m13 12.5 1.19.82a2 2 0 0 0 2.05.13L21 11\"></svg>", !1, !0, !1);
function rL(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			JI(),
			YI(),
			XI(),
			ZI(),
			QI(),
			$I(),
			eL(),
			tL(),
			nL()
		];
	} }));
}
rL.displayName = "MapPinned";
//#endregion
//#region src/icons/map.tsx
var iL = /*#__PURE__*/ m("<svg><path d=\"m3 8 4.74-3.26a2 2 0 0 1 2.2-.04l4.12 2.6a2 2 0 0 0 2.2-.04L21 4\"></svg>", !1, !0, !1), aL = /*#__PURE__*/ m("<svg><path d=\"m3 20 4.93-2.54a2 2 0 0 1 1.8-.01l4.3 2.11a2 2 0 0 0 1.77 0L21 17\"></svg>", !1, !0, !1), oL = /*#__PURE__*/ m("<svg><path d=\"M21 4v13\"></svg>", !1, !0, !1), sL = /*#__PURE__*/ m("<svg><path d=\"M3 8v12\"></svg>", !1, !0, !1), cL = /*#__PURE__*/ m("<svg><path d=\"M9 5v12\"></svg>", !1, !0, !1), lL = /*#__PURE__*/ m("<svg><path d=\"M15 8v11\"></svg>", !1, !0, !1);
function uL(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			iL(),
			aL(),
			oL(),
			sL(),
			cL(),
			lL()
		];
	} }));
}
uL.displayName = "Map";
//#endregion
//#region src/icons/meh-blank.tsx
var dL = /*#__PURE__*/ m("<svg><path d=\"M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20\"></svg>", !1, !0, !1), fL = /*#__PURE__*/ m("<svg><path d=\"M8 10.5a.5.5 0 1 0 0-1 .5.5 0 0 0 0 1\"></svg>", !1, !0, !1), pL = /*#__PURE__*/ m("<svg><path d=\"M16 10.5a.5.5 0 1 0 0-1 .5.5 0 0 0 0 1\"></svg>", !1, !0, !1);
function mL(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			dL(),
			fL(),
			pL()
		];
	} }));
}
mL.displayName = "MehBlank";
//#endregion
//#region src/icons/meh.tsx
var hL = /*#__PURE__*/ m("<svg><path d=\"M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20\"></svg>", !1, !0, !1), gL = /*#__PURE__*/ m("<svg><path d=\"M7 15h10\"></svg>", !1, !0, !1), _L = /*#__PURE__*/ m("<svg><path d=\"M8 10.5a.5.5 0 1 0 0-1 .5.5 0 0 0 0 1\"></svg>", !1, !0, !1), vL = /*#__PURE__*/ m("<svg><path d=\"M16 10.5a.5.5 0 1 0 0-1 .5.5 0 0 0 0 1\"></svg>", !1, !0, !1);
function yL(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			hL(),
			gL(),
			_L(),
			vL()
		];
	} }));
}
yL.displayName = "Meh";
//#endregion
//#region src/icons/menu-horizontal.tsx
var bL = /*#__PURE__*/ m("<svg><circle cx=5 cy=12 r=1></svg>", !1, !0, !1), xL = /*#__PURE__*/ m("<svg><circle cx=12 cy=12 r=1></svg>", !1, !0, !1), SL = /*#__PURE__*/ m("<svg><circle cx=19 cy=12 r=1></svg>", !1, !0, !1);
function CL(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			bL(),
			xL(),
			SL()
		];
	} }));
}
CL.displayName = "MenuHorizontal";
//#endregion
//#region src/icons/menu-vertical.tsx
var wL = /*#__PURE__*/ m("<svg><rect width=2 height=2 x=11 y=4 rx=1></svg>", !1, !0, !1), TL = /*#__PURE__*/ m("<svg><rect width=2 height=2 x=11 y=11 rx=1></svg>", !1, !0, !1), EL = /*#__PURE__*/ m("<svg><rect width=2 height=2 x=11 y=18 rx=1></svg>", !1, !0, !1);
function DL(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			wL(),
			TL(),
			EL()
		];
	} }));
}
DL.displayName = "MenuVertical";
//#endregion
//#region src/icons/menu.tsx
var OL = /*#__PURE__*/ m("<svg><path d=\"M4 5h15\"></svg>", !1, !0, !1), kL = /*#__PURE__*/ m("<svg><path d=\"M4 12h15\"></svg>", !1, !0, !1), AL = /*#__PURE__*/ m("<svg><path d=\"M4 19h15\"></svg>", !1, !0, !1);
function jL(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			OL(),
			kL(),
			AL()
		];
	} }));
}
jL.displayName = "Menu";
//#endregion
//#region src/icons/message-square-more.tsx
var ML = /*#__PURE__*/ m("<svg><path d=\"M14 19h6a2 2 0 0 0 2-2V5a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v16.6c0 .16.19.26.32.16L5.2 19.6A3 3 0 0 1 7 19z\"></svg>", !1, !0, !1), NL = /*#__PURE__*/ m("<svg><circle cx=8 cy=10 r=1></svg>", !1, !0, !1), PL = /*#__PURE__*/ m("<svg><circle cx=12 cy=10 r=1></svg>", !1, !0, !1), FL = /*#__PURE__*/ m("<svg><circle cx=16 cy=10 r=1></svg>", !1, !0, !1);
function IL(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			ML(),
			NL(),
			PL(),
			FL()
		];
	} }));
}
IL.displayName = "MessageSquareMore";
//#endregion
//#region src/icons/message-square-plus.tsx
var LL = /*#__PURE__*/ m("<svg><path d=\"M2 5c0-1.1.9-2 2-2h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H7a3 3 0 0 0-1.8.6l-2.88 2.16A.2.2 0 0 1 2 21.6z\"></svg>", !1, !0, !1), RL = /*#__PURE__*/ m("<svg><path d=\"M12 8v6\"></svg>", !1, !0, !1), zL = /*#__PURE__*/ m("<svg><path d=\"M9 11h6\"></svg>", !1, !0, !1);
function BL(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			LL(),
			RL(),
			zL()
		];
	} }));
}
BL.displayName = "MessageSquarePlus";
//#endregion
//#region src/icons/message-square-text.tsx
var VL = /*#__PURE__*/ m("<svg><path d=\"M2 5c0-1.1.9-2 2-2h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H7a3 3 0 0 0-1.8.6l-2.88 2.16A.2.2 0 0 1 2 21.6z\"></svg>", !1, !0, !1), HL = /*#__PURE__*/ m("<svg><path d=\"M7 7h8\"></svg>", !1, !0, !1), UL = /*#__PURE__*/ m("<svg><path d=\"M7 15h6\"></svg>", !1, !0, !1), WL = /*#__PURE__*/ m("<svg><path d=\"M7 11h10\"></svg>", !1, !0, !1);
function GL(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			VL(),
			HL(),
			UL(),
			WL()
		];
	} }));
}
GL.displayName = "MessageSquareText";
//#endregion
//#region src/icons/message-square.tsx
var KL = /*#__PURE__*/ m("<svg><path d=\"M2 5c0-1.1.9-2 2-2h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H7a3 3 0 0 0-1.8.6l-2.88 2.16A.2.2 0 0 1 2 21.6z\"></svg>", !1, !0, !1);
function qL(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return KL();
	} }));
}
qL.displayName = "MessageSquare";
//#endregion
//#region src/icons/mic-off.tsx
var JL = /*#__PURE__*/ m("<svg><path d=\"M9.17 4A3 3 0 0 1 15 5v5\"></svg>", !1, !0, !1), YL = /*#__PURE__*/ m("<svg><path d=\"M14 14.24A3 3 0 0 1 9 12V9\"></svg>", !1, !0, !1), XL = /*#__PURE__*/ m("<svg><path d=\"M18.84 13.5q.16-.73.16-1.5v-2\"></svg>", !1, !0, !1), ZL = /*#__PURE__*/ m("<svg><path d=\"M5 10v2a7 7 0 0 0 7 7m4-1.25A7 7 0 0 1 12 19m0 0v3\"></svg>", !1, !0, !1), QL = /*#__PURE__*/ m("<svg><path d=\"m2 2 20 20\"></svg>", !1, !0, !1);
function $L(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			JL(),
			YL(),
			XL(),
			ZL(),
			QL()
		];
	} }));
}
$L.displayName = "MicOff";
//#endregion
//#region src/icons/mic-vintage.tsx
var eR = /*#__PURE__*/ m("<svg><path d=\"M9 12a3 3 0 1 0 6 0V5a3 3 0 1 0-6 0m0 7V8.5M9 12h2M9 5v3.5M9 5h2M9 8.5h2\"></svg>", !1, !0, !1), tR = /*#__PURE__*/ m("<svg><path d=\"M5 10v2a7 7 0 0 0 7 7m0 0a7 7 0 0 0 7-7v-2m-7 9v3\"></svg>", !1, !0, !1);
function nR(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [eR(), tR()];
	} }));
}
nR.displayName = "MicVintage";
//#endregion
//#region src/icons/mic.tsx
var rR = /*#__PURE__*/ m("<svg><rect width=6 height=13 x=9 y=2 rx=3></svg>", !1, !0, !1), iR = /*#__PURE__*/ m("<svg><path d=\"M5 10v2a7 7 0 0 0 7 7m7-9v2a7 7 0 0 1-7 7m0 0v3\"></svg>", !1, !0, !1);
function aR(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [rR(), iR()];
	} }));
}
aR.displayName = "Mic";
//#endregion
//#region src/icons/minus.tsx
var oR = /*#__PURE__*/ m("<svg><path d=\"M5 12h14\"></svg>", !1, !0, !1);
function sR(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return oR();
	} }));
}
sR.displayName = "Minus";
//#endregion
//#region src/icons/monitor-pc.tsx
var cR = /*#__PURE__*/ m("<svg><path d=\"M10 5H3.4C2.63 5 2 5.64 2 6.43v7.14c0 .79.63 1.43 1.4 1.43H10\"></svg>", !1, !0, !1), lR = /*#__PURE__*/ m("<svg><path d=\"M9 16v3\"></svg>", !1, !0, !1), uR = /*#__PURE__*/ m("<svg><path d=\"M5 19h5\"></svg>", !1, !0, !1), dR = /*#__PURE__*/ m("<svg><path d=\"M14 7h8\"></svg>", !1, !0, !1), fR = /*#__PURE__*/ m("<svg><path d=\"M14 11h8\"></svg>", !1, !0, !1), pR = /*#__PURE__*/ m("<svg><rect width=8 height=18 x=14 y=3 rx=1></svg>", !1, !0, !1), mR = /*#__PURE__*/ m("<svg><path d=\"M18.01 17H18\"></svg>", !1, !0, !1);
function hR(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			cR(),
			lR(),
			uR(),
			dR(),
			fR(),
			pR(),
			mR()
		];
	} }));
}
hR.displayName = "MonitorPc";
//#endregion
//#region src/icons/monitor.tsx
var gR = /*#__PURE__*/ m("<svg><rect width=20 height=14 x=2 y=3 rx=3></svg>", !1, !0, !1), _R = /*#__PURE__*/ m("<svg><path d=\"M12 17v4\"></svg>", !1, !0, !1), vR = /*#__PURE__*/ m("<svg><path d=\"M8 21h8\"></svg>", !1, !0, !1);
function yR(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			gR(),
			_R(),
			vR()
		];
	} }));
}
yR.displayName = "Monitor";
//#endregion
//#region src/icons/moon-star.tsx
var bR = /*#__PURE__*/ m("<svg><path d=\"M12 21c4.57 0 7.92-3.38 8.82-7.8.12-.62-.4-1.14-1.03-1.12-8.53.34-8.45-4.73-7.98-7.92.09-.6-.38-1.16-.99-1.08A9 9 0 0 0 12 21\"></svg>", !1, !0, !1), xR = /*#__PURE__*/ m("<svg><path d=\"M19.54 3.26a1 1 0 0 0 .95.7h1.73l-1.4 1.01a1 1 0 0 0-.37 1.12L21 7.74l-1.4-1.02a1 1 0 0 0-1.18 0l-1.4 1.02.54-1.65a1 1 0 0 0-.37-1.12l-1.4-1.01h1.73a1 1 0 0 0 .95-.7L19 1.62z\"></svg>", !1, !0, !1);
function SR(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [bR(), xR()];
	} }));
}
SR.displayName = "MoonStar";
//#endregion
//#region src/icons/moon.tsx
var CR = /*#__PURE__*/ m("<svg><path d=\"M12 21c4.57 0 7.92-3.38 8.82-7.8.12-.62-.4-1.14-1.03-1.12-8.53.34-8.45-4.73-7.98-7.92.09-.6-.38-1.16-.99-1.08A9 9 0 0 0 12 21\"></svg>", !1, !0, !1);
function wR(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return CR();
	} }));
}
wR.displayName = "Moon";
//#endregion
//#region src/icons/mouse-pointer.tsx
var TR = /*#__PURE__*/ m("<svg><path d=\"M9.95 19.88 3.05 3.1a.05.05 0 0 1 .06-.06l16.77 6.9c.04.02.04.08 0 .1l-6.43 2.13a2 2 0 0 0-1.27 1.27l-2.14 6.42a.05.05 0 0 1-.1 0Z\"></svg>", !1, !0, !1), ER = /*#__PURE__*/ m("<svg><path d=\"m13 13 6 6\"></svg>", !1, !0, !1);
function DR(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [TR(), ER()];
	} }));
}
DR.displayName = "MousePointer";
//#endregion
//#region src/icons/navigation-2.tsx
var OR = /*#__PURE__*/ m("<svg><path d=\"M11.98 2.04h.04l7.96 18.92q0 .03-.02.02l-7.6-2.85a1 1 0 0 0-.71 0l-7.6 2.85a.02.02 0 0 1-.03-.02z\"></svg>", !1, !0, !1);
function kR(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return OR();
	} }));
}
kR.displayName = "Navigation2";
//#endregion
//#region src/icons/navigation.tsx
var AR = /*#__PURE__*/ m("<svg><g clip-path=url(#a)><path d=\"M21.96 2.02q.03-.01.02.02l-7.96 18.91q-.01.03-.04 0l-2.84-7.58a1 1 0 0 0-.5-.55l-7.6-3.8a.02.02 0 0 1 0-.04z\"></svg>", !1, !0, !1), jR = /*#__PURE__*/ m("<svg><defs><clipPath id=a><rect width=24 height=24></svg>", !1, !0, !1);
function MR(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [AR(), jR()];
	} }));
}
MR.displayName = "Navigation";
//#endregion
//#region src/icons/notification.tsx
var NR = /*#__PURE__*/ m("<svg><path d=\"M5 9a7 7 0 0 1 14 0v4.06a4 4 0 0 0 .42 1.78l1.16 2.32a4 4 0 0 1 .42 1.78V19H3v-.06a4 4 0 0 1 .42-1.78l1.16-2.32A4 4 0 0 0 5 13.06z\"></svg>", !1, !0, !1), PR = /*#__PURE__*/ m("<svg><path d=\"M10 22h4\"></svg>", !1, !0, !1);
function FR(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [NR(), PR()];
	} }));
}
FR.displayName = "Notification";
//#endregion
//#region src/icons/nut.tsx
var IR = /*#__PURE__*/ m("<svg><path d=\"M5 10c0 3.2 1.53 6.22 4.1 8.1l2.9 2.11M19 10c0 3.2-1.53 6.22-4.1 8.1L12 20.21m0 0V21\"></svg>", !1, !0, !1), LR = /*#__PURE__*/ m("<svg><path d=\"M12 3v1m0 0H8a5 5 0 0 0-5 5v.27c0 .36.35.61.7.5L6 9q0 0 0 0l2 1q0 0 0 0l2-1q0 0 0 0l2 1q0 0 0 0l2-1q0 0 0 0l2 1q0 0 0 0l2-1q0 0 0 0l2.3.77c.35.11.7-.14.7-.5V9a5 5 0 0 0-5-5z\"></svg>", !1, !0, !1);
function RR(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [IR(), LR()];
	} }));
}
RR.displayName = "Nut";
//#endregion
//#region src/icons/package-check.tsx
var zR = /*#__PURE__*/ m("<svg><path d=\"m15.38 20.13-1.13.62-1.28.71a2 2 0 0 1-1.94 0l-7-3.89A2 2 0 0 1 3 15.82V8.18a2 2 0 0 1 1.03-1.75l7-3.89a2 2 0 0 1 1.94 0l7 3.89A2 2 0 0 1 21 8.18V11\"></svg>", !1, !0, !1), BR = /*#__PURE__*/ m("<svg><path d=\"m17 16 1.84 1.84a.2.2 0 0 0 .3-.02L22 14\"></svg>", !1, !0, !1), VR = /*#__PURE__*/ m("<svg><path d=\"m3.5 7.5 7.56 4a2 2 0 0 0 1.88 0l7.56-4\"></svg>", !1, !0, !1), HR = /*#__PURE__*/ m("<svg><path d=\"M12 12v9\"></svg>", !1, !0, !1), UR = /*#__PURE__*/ m("<svg><path d=\"m8.5 4.5 8 5\"></svg>", !1, !0, !1);
function WR(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			zR(),
			BR(),
			VR(),
			HR(),
			UR()
		];
	} }));
}
WR.displayName = "PackageCheck";
//#endregion
//#region src/icons/package-minus.tsx
var GR = /*#__PURE__*/ m("<svg><path d=\"m3.5 7.5 8.1 4.32a1 1 0 0 0 .8 0l8.1-4.32\"></svg>", !1, !0, !1), KR = /*#__PURE__*/ m("<svg><path d=\"M12 12v9.5\"></svg>", !1, !0, !1), qR = /*#__PURE__*/ m("<svg><path d=\"M21 13V7.59a1 1 0 0 0-.51-.88l-8-4.44a1 1 0 0 0-.98 0l-8 4.44A1 1 0 0 0 3 7.6v8.82c0 .36.2.7.51.88l8 4.44a1 1 0 0 0 .98 0l2.01-1.12\"></svg>", !1, !0, !1), JR = /*#__PURE__*/ m("<svg><path d=\"M16 17h6\"></svg>", !1, !0, !1), YR = /*#__PURE__*/ m("<svg><path d=\"m8 5 8.5 4.5\"></svg>", !1, !0, !1);
function XR(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			GR(),
			KR(),
			qR(),
			JR(),
			YR()
		];
	} }));
}
XR.displayName = "PackageMinus";
//#endregion
//#region src/icons/package-open.tsx
var ZR = /*#__PURE__*/ m("<svg><path d=\"M12 12v8\"></svg>", !1, !0, !1), QR = /*#__PURE__*/ m("<svg><path d=\"M19.79 12.32V16a1 1 0 0 1-.5.86l-7 4.17a1 1 0 0 1-1.02 0l-7-4.17a1 1 0 0 1-.48-.86v-3.67\"></svg>", !1, !0, !1), $R = /*#__PURE__*/ m("<svg><path d=\"M2.95 3.96 5.5 2.57a4.7 4.7 0 0 1 4.55.05l11.08 6.33a1.3 1.3 0 0 1 .01 2.25l-3.2 1.86a4.3 4.3 0 0 1-4.33.02L2.92 6.97a1.72 1.72 0 0 1 .03-3.01\"></svg>", !1, !0, !1), ez = /*#__PURE__*/ m("<svg><path d=\"m2.86 11.48 2.52 1.45c1.4.8 3.13.83 4.55.06L21.16 6.9a1.3 1.3 0 0 0 .06-2.25l-3.15-1.94a4.3 4.3 0 0 0-4.34-.11L2.9 8.47a1.72 1.72 0 0 0-.04 3.01\"></svg>", !1, !0, !1);
function tz(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			ZR(),
			QR(),
			$R(),
			ez()
		];
	} }));
}
tz.displayName = "PackageOpen";
//#endregion
//#region src/icons/package-plus.tsx
var nz = /*#__PURE__*/ m("<svg><path d=\"m3.5 7.5 8.1 4.32a1 1 0 0 0 .8 0l8.1-4.32\"></svg>", !1, !0, !1), rz = /*#__PURE__*/ m("<svg><path d=\"M12 12v9.5\"></svg>", !1, !0, !1), iz = /*#__PURE__*/ m("<svg><path d=\"M21 10V7.59a1 1 0 0 0-.51-.88l-8-4.44a1 1 0 0 0-.98 0l-8 4.44A1 1 0 0 0 3 7.6v8.82c0 .36.2.7.51.88l8 4.44a1 1 0 0 0 .98 0l2.01-1.12\"></svg>", !1, !0, !1), az = /*#__PURE__*/ m("<svg><path d=\"M16 17h6\"></svg>", !1, !0, !1), oz = /*#__PURE__*/ m("<svg><path d=\"M19 14v6\"></svg>", !1, !0, !1), sz = /*#__PURE__*/ m("<svg><path d=\"m8 5 8.5 4.5\"></svg>", !1, !0, !1);
function cz(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			nz(),
			rz(),
			iz(),
			az(),
			oz(),
			sz()
		];
	} }));
}
cz.displayName = "PackagePlus";
//#endregion
//#region src/icons/package-x.tsx
var lz = /*#__PURE__*/ m("<svg><path d=\"m3.5 7.5 8.1 4.32a1 1 0 0 0 .8 0l8.1-4.32\"></svg>", !1, !0, !1), uz = /*#__PURE__*/ m("<svg><path d=\"M12 12v9.5\"></svg>", !1, !0, !1), dz = /*#__PURE__*/ m("<svg><path d=\"m13.25 21.3-.76.43a1 1 0 0 1-.98 0l-8-4.44A1 1 0 0 1 3 16.4V7.6c0-.36.2-.7.51-.88l8-4.44a1 1 0 0 1 .98 0l8 4.44a1 1 0 0 1 .51.88V10\"></svg>", !1, !0, !1), fz = /*#__PURE__*/ m("<svg><path d=\"m16.5 14.5 5 5\"></svg>", !1, !0, !1), pz = /*#__PURE__*/ m("<svg><path d=\"m21.5 14.5-5 5\"></svg>", !1, !0, !1), mz = /*#__PURE__*/ m("<svg><path d=\"m8 5 8.5 4.5\"></svg>", !1, !0, !1);
function hz(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			lz(),
			uz(),
			dz(),
			fz(),
			pz(),
			mz()
		];
	} }));
}
hz.displayName = "PackageX";
//#endregion
//#region src/icons/package.tsx
var gz = /*#__PURE__*/ m("<svg><path d=\"m3.5 7.5 8.1 4.32a1 1 0 0 0 .8 0l8.1-4.32\"></svg>", !1, !0, !1), _z = /*#__PURE__*/ m("<svg><path d=\"M12 12v9.5\"></svg>", !1, !0, !1), vz = /*#__PURE__*/ m("<svg><path d=\"m12.49 2.27 8 4.44a1 1 0 0 1 .51.88v8.82a1 1 0 0 1-.51.88l-8 4.44a1 1 0 0 1-.98 0l-8-4.44A1 1 0 0 1 3 16.4V7.6c0-.36.2-.7.51-.88l8-4.44a1 1 0 0 1 .98 0Z\"></svg>", !1, !0, !1), yz = /*#__PURE__*/ m("<svg><path d=\"m8 5 8.5 4.5\"></svg>", !1, !0, !1);
function bz(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			gz(),
			_z(),
			vz(),
			yz()
		];
	} }));
}
bz.displayName = "Package";
//#endregion
//#region src/icons/paint-bucket.tsx
var xz = /*#__PURE__*/ m("<svg><path d=\"m10 5 2.3-2.3a1 1 0 0 1 1.4 0l6.95 6.95c.2.2.2.5 0 .7l-8.03 8.03a3 3 0 0 1-4.24 0l-3.76-3.76a3 3 0 0 1 0-4.24L7 8\"></svg>", !1, !0, !1), Sz = /*#__PURE__*/ m("<svg><path d=\"m8 3.5 3 3\"></svg>", !1, !0, !1), Cz = /*#__PURE__*/ m("<svg><path d=\"M4 12.5h14.5\"></svg>", !1, !0, !1), wz = /*#__PURE__*/ m("<svg><path d=\"M19.98 15.06q.01-.03.04 0l1.35 4.04a1.44 1.44 0 1 1-2.74 0z\"></svg>", !1, !0, !1);
function Tz(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			xz(),
			Sz(),
			Cz(),
			wz()
		];
	} }));
}
Tz.displayName = "PaintBucket";
//#endregion
//#region src/icons/paperclip.tsx
var Ez = /*#__PURE__*/ m("<svg><path d=\"M10 6.21v9.58a2 2 0 0 0 4 0V6a4 4 0 0 0-8 0v10a6 6 0 0 0 12 0V6.21\"></svg>", !1, !0, !1);
function Dz(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return Ez();
	} }));
}
Dz.displayName = "Paperclip";
//#endregion
//#region src/icons/party-popper.tsx
var Oz = /*#__PURE__*/ m("<svg><g clip-path=url(#a)><ellipse cx=1.89 cy=4.71 rx=1.89 ry=4.71 transform=\"rotate(-45.41 16.77 -.87)skewX(.16)\"></ellipse><path d=\"m2.41 21.59.93.37zm5.46-10.87a1 1 0 0 0-1.86-.74l.93.36zm6.2 7.14a1 1 0 1 0-.78-1.84l.39.92zm-11.6 3.8.4.91zm-.06-.07.93.37 4.53-11.24-.93-.38-.93-.37-4.53 11.25zm11.27-4.65-.4-.92-11.2 4.71.4.92.39.92 11.2-4.7zM2.4 21.6l-.93-.37c-.35.86.53 1.72 1.39 1.35l-.4-.92-.38-.92a.95.95 0 0 1 1.25 1.23z\"></path><path d=\"M14.5 9.5c-.13-.83.68-2 2.82-2 .9 0 2.18-.5 2.18-2.5 0-.83.9-2.6 2.5-3\"></path><path d=\"M10 6c0-.56-.2-1.73 1-2s1-1.44 1-2\"></path><path d=\"M18.02 16.06c.56 0 1.74.2 2-1 .27-1.2 1.45-1 2-1\"></path><path d=\"M21 20h.01\"></path><path d=\"M16 2h.01\"></path><path d=\"M22 10h.01\"></path><path d=\"M4 2h.01\"></svg>", !1, !0, !1), kz = /*#__PURE__*/ m("<svg><defs><clipPath id=a><rect width=24 height=24></svg>", !1, !0, !1);
function Az(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [Oz(), kz()];
	} }));
}
Az.displayName = "PartyPopper";
//#endregion
//#region src/icons/pause-circle.tsx
var jz = /*#__PURE__*/ m("<svg><path d=\"M10 9v6\"></svg>", !1, !0, !1), Mz = /*#__PURE__*/ m("<svg><path d=\"M14 9v6\"></svg>", !1, !0, !1), Nz = /*#__PURE__*/ m("<svg><circle cx=12 cy=12 r=10></svg>", !1, !0, !1);
function Pz(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			jz(),
			Mz(),
			Nz()
		];
	} }));
}
Pz.displayName = "PauseCircle";
//#endregion
//#region src/icons/pause-square.tsx
var Fz = /*#__PURE__*/ m("<svg><rect width=18 height=18 x=3 y=3 rx=2></svg>", !1, !0, !1), Iz = /*#__PURE__*/ m("<svg><path d=\"M10 9v6\"></svg>", !1, !0, !1), Lz = /*#__PURE__*/ m("<svg><path d=\"M14 9v6\"></svg>", !1, !0, !1);
function Rz(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			Fz(),
			Iz(),
			Lz()
		];
	} }));
}
Rz.displayName = "PauseSquare";
//#endregion
//#region src/icons/pause.tsx
var zz = /*#__PURE__*/ m("<svg><rect width=5 height=18 x=5 y=3 rx=0.5></svg>", !1, !0, !1), Bz = /*#__PURE__*/ m("<svg><rect width=5 height=18 x=14 y=3 rx=0.5></svg>", !1, !0, !1);
function Vz(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [zz(), Bz()];
	} }));
}
Vz.displayName = "Pause";
//#endregion
//#region src/icons/pc-case.tsx
var Hz = /*#__PURE__*/ m("<svg><rect width=14 height=20 x=5 y=2 rx=2></svg>", !1, !0, !1), Uz = /*#__PURE__*/ m("<svg><path d=\"M9 6h6\"></svg>", !1, !0, !1), Wz = /*#__PURE__*/ m("<svg><path d=\"M9 10h6\"></svg>", !1, !0, !1), Gz = /*#__PURE__*/ m("<svg><path d=\"M15.01 14.02 15 14\"></svg>", !1, !0, !1);
function Kz(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			Hz(),
			Uz(),
			Wz(),
			Gz()
		];
	} }));
}
Kz.displayName = "PcCase";
//#endregion
//#region src/icons/pen-line.tsx
var qz = /*#__PURE__*/ m("<svg><g clip-path=url(#a)><path d=\"m8.21 20.06 12.9-13.65a2.74 2.74 0 1 0-3.97-3.76L4.19 16.35a1 1 0 0 0-.19.28l-2.27 5.03a.5.5 0 0 0 .63.67l5.47-2.01a1 1 0 0 0 .38-.26\"></path><path d=\"M12 21h9\"></svg>", !1, !0, !1), Jz = /*#__PURE__*/ m("<svg><defs><clipPath id=a><rect width=24 height=24></svg>", !1, !0, !1);
function Yz(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [qz(), Jz()];
	} }));
}
Yz.displayName = "PenLine";
//#endregion
//#region src/icons/pen-tool.tsx
var Xz = /*#__PURE__*/ m("<svg><path d=\"M10.73 16.34 6.1 14.33a1 1 0 0 1-.57-.68L2.8 2.85l.02-.02 10.82 2.69a1 1 0 0 1 .67.56l2.07 4.6\"></svg>", !1, !0, !1), Zz = /*#__PURE__*/ m("<svg><rect width=10 height=4 x=10.66 y=17.68 rx=1 transform=\"rotate(-45.78 10.66 17.68)\"></svg>", !1, !0, !1), Qz = /*#__PURE__*/ m("<svg><path d=\"m3.53 3.53 4.5 4.5\"></svg>", !1, !0, !1), $z = /*#__PURE__*/ m("<svg><circle cx=8.53 cy=8.53 r=0.5></svg>", !1, !0, !1);
function eB(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			Xz(),
			Zz(),
			Qz(),
			$z()
		];
	} }));
}
eB.displayName = "PenTool";
//#endregion
//#region src/icons/pencil.tsx
var tB = /*#__PURE__*/ m("<svg><path d=\"m8.21 20.06 12.9-13.65a2.74 2.74 0 1 0-3.97-3.76L4.19 16.35a1 1 0 0 0-.19.28l-2.27 5.03a.5.5 0 0 0 .63.67l5.47-2.01a1 1 0 0 0 .38-.26\"></svg>", !1, !0, !1), nB = /*#__PURE__*/ m("<svg><path d=\"M15.5 4.5 19 8\"></svg>", !1, !0, !1);
function rB(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [tB(), nB()];
	} }));
}
rB.displayName = "Pencil";
//#endregion
//#region src/icons/percent.tsx
var iB = /*#__PURE__*/ m("<svg><path d=\"M5 19 19 5\"></svg>", !1, !0, !1), aB = /*#__PURE__*/ m("<svg><circle cx=7 cy=7 r=2></svg>", !1, !0, !1), oB = /*#__PURE__*/ m("<svg><circle cx=17 cy=17 r=2></svg>", !1, !0, !1);
function sB(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			iB(),
			aB(),
			oB()
		];
	} }));
}
sB.displayName = "Percent";
//#endregion
//#region src/icons/phone-call.tsx
var cB = /*#__PURE__*/ m("<svg><path d=\"M7.5 2.5H3.3a.95.95 0 0 0-.95.8C1.3 10.14 4.98 20.1 20.91 21.9a1 1 0 0 0 1.09-1v-5a1 1 0 0 0-.91-1l-4.26-.38a1 1 0 0 0-.61.14l-2.13 1.28a.2.2 0 0 1-.18 0 18.5 18.5 0 0 1-6.53-5.45l-.29-.38a.2.2 0 0 1 0-.24l1.21-1.6a1 1 0 0 0 .2-.6V3.5a1 1 0 0 0-1-1\"></svg>", !1, !0, !1), lB = /*#__PURE__*/ m("<svg><path d=\"M13 6c2.59-.52 5 1.46 5 4.1v.9\"></svg>", !1, !0, !1), uB = /*#__PURE__*/ m("<svg><path d=\"M14 2h1a7 7 0 0 1 7 7v2\"></svg>", !1, !0, !1);
function dB(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			cB(),
			lB(),
			uB()
		];
	} }));
}
dB.displayName = "PhoneCall";
//#endregion
//#region src/icons/phone-forward.tsx
var fB = /*#__PURE__*/ m("<svg><path d=\"M7.36 2H3.13a1 1 0 0 0-.96.82C1.1 9.89 4.82 20.15 20.9 21.99a1 1 0 0 0 1.1-1v-5.16c0-.53-.4-.98-.92-1.03l-4.3-.4a1 1 0 0 0-.61.15L14 15.86a.2.2 0 0 1-.18.01 19 19 0 0 1-6.6-5.62l-.28-.39a.2.2 0 0 1 0-.25l1.22-1.66q.2-.28.2-.62v-4.3c0-.57-.45-1.03-1-1.03\"></svg>", !1, !0, !1), pB = /*#__PURE__*/ m("<svg><path d=\"M13 6h7\"></svg>", !1, !0, !1), mB = /*#__PURE__*/ m("<svg><path d=\"m18 2 3.82 3.6c.24.22.24.58 0 .8L18 10\"></svg>", !1, !0, !1);
function hB(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			fB(),
			pB(),
			mB()
		];
	} }));
}
hB.displayName = "PhoneForward";
//#endregion
//#region src/icons/phone-incoming.tsx
var gB = /*#__PURE__*/ m("<svg><path d=\"M7.36 2H3.13a1 1 0 0 0-.96.82C1.1 9.89 4.82 20.15 20.9 21.99a1 1 0 0 0 1.1-1v-5.16c0-.53-.4-.98-.92-1.03l-4.3-.4a1 1 0 0 0-.61.15L14 15.86a.2.2 0 0 1-.18.01 19 19 0 0 1-6.6-5.62l-.28-.39a.2.2 0 0 1 0-.25l1.22-1.66q.2-.28.2-.62v-4.3c0-.57-.45-1.03-1-1.03\"></svg>", !1, !0, !1), _B = /*#__PURE__*/ m("<svg><path d=\"M16 2v5a1 1 0 0 0 1 1h5\"></svg>", !1, !0, !1), vB = /*#__PURE__*/ m("<svg><path d=\"m17 7 5-5\"></svg>", !1, !0, !1);
function yB(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			gB(),
			_B(),
			vB()
		];
	} }));
}
yB.displayName = "PhoneIncoming";
//#endregion
//#region src/icons/phone-off.tsx
var bB = /*#__PURE__*/ m("<svg><path d=\"M10 13.33a19 19 0 0 0 3.9 2.62q.1.04.19 0l2.13-1.28a1 1 0 0 1 .6-.14l4.27.39a1 1 0 0 1 .91 1v5a1 1 0 0 1-1.1.97C14.3 21.15 9.8 19 6.88 16.25\"></svg>", !1, !0, !1), xB = /*#__PURE__*/ m("<svg><path d=\"m7.76 11-.38-.5-.29-.38a.2.2 0 0 1 0-.24L8.3 8.27a1 1 0 0 0 .2-.6V3.5a1 1 0 0 0-1-1H3.3a.95.95 0 0 0-.95.8c-.47 3.08.02 6.8 2.15 10.12\"></svg>", !1, !0, !1), SB = /*#__PURE__*/ m("<svg><path d=\"M2 22 22 2\"></svg>", !1, !0, !1);
function CB(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			bB(),
			xB(),
			SB()
		];
	} }));
}
CB.displayName = "PhoneOff";
//#endregion
//#region src/icons/phone-outgoing.tsx
var wB = /*#__PURE__*/ m("<svg><path d=\"M7.36 2H3.13a1 1 0 0 0-.96.82C1.1 9.89 4.82 20.15 20.9 21.99a1 1 0 0 0 1.1-1v-5.16c0-.53-.4-.98-.92-1.03l-4.3-.4a1 1 0 0 0-.61.15L14 15.86a.2.2 0 0 1-.18.01 19 19 0 0 1-6.6-5.62l-.28-.39a.2.2 0 0 1 0-.25l1.22-1.66q.2-.28.2-.62v-4.3c0-.57-.45-1.03-1-1.03\"></svg>", !1, !0, !1), TB = /*#__PURE__*/ m("<svg><path d=\"M22 8V3a1 1 0 0 0-1-1h-5\"></svg>", !1, !0, !1), EB = /*#__PURE__*/ m("<svg><path d=\"m21 3-5 5\"></svg>", !1, !0, !1);
function DB(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			wB(),
			TB(),
			EB()
		];
	} }));
}
DB.displayName = "PhoneOutgoing";
//#endregion
//#region src/icons/phone-x.tsx
var OB = /*#__PURE__*/ m("<svg><path d=\"M7.5 2.5H3.3a.95.95 0 0 0-.95.8C1.3 10.14 4.98 20.1 20.91 21.9a1 1 0 0 0 1.09-1v-5a1 1 0 0 0-.91-1l-4.26-.38a1 1 0 0 0-.61.14l-2.13 1.28a.2.2 0 0 1-.18 0 18.5 18.5 0 0 1-6.53-5.45l-.29-.38a.2.2 0 0 1 0-.24l1.21-1.6a1 1 0 0 0 .2-.6V3.5a1 1 0 0 0-1-1\"></svg>", !1, !0, !1), kB = /*#__PURE__*/ m("<svg><path d=\"m15 3 6 6\"></svg>", !1, !0, !1), AB = /*#__PURE__*/ m("<svg><path d=\"m21 3-6 6\"></svg>", !1, !0, !1);
function jB(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			OB(),
			kB(),
			AB()
		];
	} }));
}
jB.displayName = "PhoneX";
//#endregion
//#region src/icons/phone.tsx
var MB = /*#__PURE__*/ m("<svg><path d=\"M7.5 2.5H3.3a.95.95 0 0 0-.95.8C1.3 10.14 4.98 20.1 20.91 21.9a1 1 0 0 0 1.09-1v-5a1 1 0 0 0-.91-1l-4.26-.38a1 1 0 0 0-.61.14l-2.13 1.28a.2.2 0 0 1-.18 0 18.5 18.5 0 0 1-6.53-5.45l-.29-.38a.2.2 0 0 1 0-.24l1.21-1.6a1 1 0 0 0 .2-.6V3.5a1 1 0 0 0-1-1\"></svg>", !1, !0, !1);
function NB(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return MB();
	} }));
}
NB.displayName = "Phone";
//#endregion
//#region src/icons/pie-chart.tsx
var PB = /*#__PURE__*/ m("<svg><path d=\"M22 13.1A10.8 10.8 0 0 0 10.9 2a.94.94 0 0 0-.9.96V13a1 1 0 0 0 1 1h10.04c.5 0 .94-.38.96-.9\"></svg>", !1, !0, !1), FB = /*#__PURE__*/ m("<svg><path d=\"M20 17.63A9.82 9.82 0 1 1 6.37 4\"></svg>", !1, !0, !1);
function IB(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [PB(), FB()];
	} }));
}
IB.displayName = "PieChart";
//#endregion
//#region src/icons/pin.tsx
var LB = /*#__PURE__*/ m("<svg><path d=\"M6 4c0-1.1.9-2 2-2h8a2 2 0 1 1 0 4 1 1 0 0 0-1 1v2.33a2 2 0 0 0 .4 1.2l2.2 2.94a2 2 0 0 1 .4 1.2V16a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1v-1.17a2 2 0 0 1 .59-1.42L8.4 11.6a2 2 0 0 0 .6-1.43V7a1 1 0 0 0-1-1 2 2 0 0 1-2-2\"></svg>", !1, !0, !1), RB = /*#__PURE__*/ m("<svg><path d=\"M12 17v5\"></svg>", !1, !0, !1);
function zB(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [LB(), RB()];
	} }));
}
zB.displayName = "Pin";
//#endregion
//#region src/icons/pipette.tsx
var BB = /*#__PURE__*/ m("<svg><path d=\"M13.64 7.26 7.1 14.03l-.15.23L6 18m0 0c-2 2-.35.13 0 0m0 0 4.18-.7a1 1 0 0 0 .32-.2l6.36-6.6\"></svg>", !1, !0, !1), VB = /*#__PURE__*/ m("<svg><path d=\"m15.31 5.41 2.7-2.7a2.36 2.36 0 0 1 3.27-.1c.92.87.96 2.3.09 3.2l-2.83 2.83\"></svg>", !1, !0, !1), HB = /*#__PURE__*/ m("<svg><path d=\"M19.07 7.76a2 2 0 0 1-2.83 2.83l-2.83-2.83a2 2 0 0 1 2.83-2.83\"></svg>", !1, !0, !1);
function UB(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			BB(),
			VB(),
			HB()
		];
	} }));
}
UB.displayName = "Pipette";
//#endregion
//#region src/icons/play-square.tsx
var WB = /*#__PURE__*/ m("<svg><path d=\"M9 15.12V8.88c0-.29.3-.47.55-.34l5.25 2.78c.25.13.27.5.03.65l-5.25 3.47a.37.37 0 0 1-.58-.32\"></svg>", !1, !0, !1), GB = /*#__PURE__*/ m("<svg><path d=\"M3 20V4a1 1 0 0 1 1-1h16a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1\"></svg>", !1, !0, !1);
function KB(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [WB(), GB()];
	} }));
}
KB.displayName = "PlaySquare";
//#endregion
//#region src/icons/play.tsx
var qB = /*#__PURE__*/ m("<svg><path d=\"M5 20.15V3.65a1 1 0 0 1 1.46-.88L20.5 10.1a1 1 0 0 1 .08 1.72L6.55 21A1 1 0 0 1 5 20.15\"></svg>", !1, !0, !1);
function JB(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return qB();
	} }));
}
JB.displayName = "Play";
//#endregion
//#region src/icons/plug-zap.tsx
var YB = /*#__PURE__*/ m("<svg><g clip-path=url(#a)><path d=\"M5.13 18.77 2.86 21.1m7.65-10.7L7.8 13.19m5.58 0L10.65 16m-6 2.32.96.93a3.3 3.3 0 0 0 4.66 0l1.36-1.4a.66.66 0 0 0-.03-.93l-4.77-4.65a.66.66 0 0 0-.93 0l-1.36 1.4a3.3 3.3 0 0 0 .12 4.65Z\"></path><path d=\"m19.75 3-3.67 3.92q-.03.06.04.08h4.76q.08.02.04.08L17.25 11\"></svg>", !1, !0, !1), XB = /*#__PURE__*/ m("<svg><defs><clipPath id=a><rect width=24 height=24></svg>", !1, !0, !1);
function ZB(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [YB(), XB()];
	} }));
}
ZB.displayName = "PlugZap";
//#endregion
//#region src/icons/plug.tsx
var QB = /*#__PURE__*/ m("<svg><path d=\"M11 17h2a5 5 0 0 0 5-5V9a1 1 0 0 0-1-1H7a1 1 0 0 0-1 1v3a5 5 0 0 0 5 5\"></svg>", !1, !0, !1), $B = /*#__PURE__*/ m("<svg><path d=\"M12 17v5\"></svg>", !1, !0, !1), eV = /*#__PURE__*/ m("<svg><path d=\"M9 2v6\"></svg>", !1, !0, !1), tV = /*#__PURE__*/ m("<svg><path d=\"M15 2v6\"></svg>", !1, !0, !1);
function nV(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			QB(),
			$B(),
			eV(),
			tV()
		];
	} }));
}
nV.displayName = "Plug";
//#endregion
//#region src/icons/plus.tsx
var rV = /*#__PURE__*/ m("<svg><path d=\"M12 5v14\"></svg>", !1, !0, !1), iV = /*#__PURE__*/ m("<svg><path d=\"M5 12h14\"></svg>", !1, !0, !1);
function aV(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [rV(), iV()];
	} }));
}
aV.displayName = "Plus";
//#endregion
//#region src/icons/pound-sterling.tsx
var oV = /*#__PURE__*/ m("<svg><path d=\"M18 9V7a4 4 0 0 0-8 0v14\"></svg>", !1, !0, !1), sV = /*#__PURE__*/ m("<svg><path d=\"M6 21h12\"></svg>", !1, !0, !1), cV = /*#__PURE__*/ m("<svg><path d=\"M6 14h10\"></svg>", !1, !0, !1);
function lV(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			oV(),
			sV(),
			cV()
		];
	} }));
}
lV.displayName = "PoundSterling";
//#endregion
//#region src/icons/power-off.tsx
var uV = /*#__PURE__*/ m("<svg><path d=\"M20.78 15a9 9 0 0 0-2.07-8\"></svg>", !1, !0, !1), dV = /*#__PURE__*/ m("<svg><path d=\"M5.3 7a9 9 0 1 0 13.42 12\"></svg>", !1, !0, !1), fV = /*#__PURE__*/ m("<svg><path d=\"M12 2v4\"></svg>", !1, !0, !1), pV = /*#__PURE__*/ m("<svg><path d=\"m2 2 20 20\"></svg>", !1, !0, !1);
function mV(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			uV(),
			dV(),
			fV(),
			pV()
		];
	} }));
}
mV.displayName = "PowerOff";
//#endregion
//#region src/icons/power.tsx
var hV = /*#__PURE__*/ m("<svg><path d=\"M5.3 7a9 9 0 1 0 13.42 0\"></svg>", !1, !0, !1), gV = /*#__PURE__*/ m("<svg><path d=\"M12 2v10\"></svg>", !1, !0, !1);
function _V(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [hV(), gV()];
	} }));
}
_V.displayName = "Power";
//#endregion
//#region src/icons/qr-code.tsx
var vV = /*#__PURE__*/ m("<svg><rect width=5 height=5 x=3 y=3 rx=1></svg>", !1, !0, !1), yV = /*#__PURE__*/ m("<svg><rect width=5 height=5 x=3 y=16 rx=1></svg>", !1, !0, !1), bV = /*#__PURE__*/ m("<svg><rect width=5 height=5 x=16 y=3 rx=1></svg>", !1, !0, !1), xV = /*#__PURE__*/ m("<svg><path d=\"M21 16h-3a2 2 0 0 0-2 2v3\"></svg>", !1, !0, !1), SV = /*#__PURE__*/ m("<svg><path d=\"M12 20v1\"></svg>", !1, !0, !1), CV = /*#__PURE__*/ m("<svg><path d=\"M12.01 16z\"></svg>", !1, !0, !1), wV = /*#__PURE__*/ m("<svg><path d=\"M3.01 12z\"></svg>", !1, !0, !1), TV = /*#__PURE__*/ m("<svg><path d=\"M12.01 3z\"></svg>", !1, !0, !1), EV = /*#__PURE__*/ m("<svg><path d=\"M21.01 12H21\"></svg>", !1, !0, !1), DV = /*#__PURE__*/ m("<svg><path d=\"M16 12h1\"></svg>", !1, !0, !1), OV = /*#__PURE__*/ m("<svg><path d=\"M7 12h3a2 2 0 0 0 2-2V7\"></svg>", !1, !0, !1);
function kV(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			vV(),
			yV(),
			bV(),
			xV(),
			SV(),
			CV(),
			wV(),
			TV(),
			EV(),
			DV(),
			OV()
		];
	} }));
}
kV.displayName = "QrCode";
//#endregion
//#region src/icons/radio.tsx
var AV = /*#__PURE__*/ m("<svg><path d=\"M18 20a9.98 9.98 0 0 0 0-16\"></svg>", !1, !0, !1), jV = /*#__PURE__*/ m("<svg><path d=\"M6 20A9.98 9.98 0 0 1 6 4\"></svg>", !1, !0, !1), MV = /*#__PURE__*/ m("<svg><path d=\"M8.26 16.69a6 6 0 0 1 0-9.38\"></svg>", !1, !0, !1), NV = /*#__PURE__*/ m("<svg><path d=\"M15.74 7.3a6 6 0 0 1 0 9.4\"></svg>", !1, !0, !1), PV = /*#__PURE__*/ m("<svg><path d=\"M12 14a2 2 0 1 0 0-4 2 2 0 0 0 0 4\"></svg>", !1, !0, !1);
function FV(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			AV(),
			jV(),
			MV(),
			NV(),
			PV()
		];
	} }));
}
FV.displayName = "Radio";
//#endregion
//#region src/icons/receipt-text.tsx
var IV = /*#__PURE__*/ m("<svg><path d=\"M4 2.72a.5.5 0 0 1 .68-.47l1.77.67q.22.07.42-.03l1.33-.75a.5.5 0 0 1 .49 0l1.29.72a.5.5 0 0 0 .49 0l1.28-.72a.5.5 0 0 1 .5 0l1.28.72a.5.5 0 0 0 .5 0l1.28-.72a.5.5 0 0 1 .5 0l1.32.75a.5.5 0 0 0 .42.03l1.77-.67a.5.5 0 0 1 .68.47V21a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1z\"></svg>", !1, !0, !1), LV = /*#__PURE__*/ m("<svg><path d=\"M8 9h5\"></svg>", !1, !0, !1), RV = /*#__PURE__*/ m("<svg><path d=\"M8 17h5\"></svg>", !1, !0, !1), zV = /*#__PURE__*/ m("<svg><path d=\"M8 13h8\"></svg>", !1, !0, !1);
function BV(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			IV(),
			LV(),
			RV(),
			zV()
		];
	} }));
}
BV.displayName = "ReceiptText";
//#endregion
//#region src/icons/receipt.tsx
var VV = /*#__PURE__*/ m("<svg><path d=\"M12 8v10\"></svg>", !1, !0, !1), HV = /*#__PURE__*/ m("<svg><path d=\"M14 9h-3.33C9.75 9 9 9.9 9 11s.75 2 1.67 2h2.42\"></svg>", !1, !0, !1), UV = /*#__PURE__*/ m("<svg><path d=\"M11.36 13h1.97c.92 0 1.67.9 1.67 2s-.75 2-1.67 2H10\"></svg>", !1, !0, !1), WV = /*#__PURE__*/ m("<svg><path d=\"M4 2.72a.5.5 0 0 1 .68-.47l1.77.67q.22.08.42-.03l1.33-.75a.5.5 0 0 1 .49 0l1.29.72a.5.5 0 0 0 .49 0l1.28-.72a.5.5 0 0 1 .5 0l1.28.72a.5.5 0 0 0 .5 0l1.28-.72a.5.5 0 0 1 .5 0l1.32.75a.5.5 0 0 0 .42.03l1.77-.67a.5.5 0 0 1 .68.47V21a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1z\"></svg>", !1, !0, !1);
function GV(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			VV(),
			HV(),
			UV(),
			WV()
		];
	} }));
}
GV.displayName = "Receipt";
//#endregion
//#region src/icons/redo-2.tsx
var KV = /*#__PURE__*/ m("<svg><path d=\"M20 9H9.5a5.5 5.5 0 1 0 0 11H12\"></svg>", !1, !0, !1), qV = /*#__PURE__*/ m("<svg><path d=\"m15 4 4.86 4.86a.2.2 0 0 1 0 .28L15 14\"></svg>", !1, !0, !1);
function JV(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [KV(), qV()];
	} }));
}
JV.displayName = "Redo2";
//#endregion
//#region src/icons/refresh-cw.tsx
var YV = /*#__PURE__*/ m("<svg><path d=\"M19.48 6.77a10.5 10.5 0 0 0-5.94-3.63 9 9 0 0 0-10.48 7.23\"></svg>", !1, !0, !1), XV = /*#__PURE__*/ m("<svg><path d=\"M20.9 11.61q.05 1-.14 2a9 9 0 0 1-10.48 7.23C7.22 20.28 5.15 17.66 4 15\"></svg>", !1, !0, !1), ZV = /*#__PURE__*/ m("<svg><path d=\"M8 14H3.5a.5.5 0 0 0-.5.5V19\"></svg>", !1, !0, !1), QV = /*#__PURE__*/ m("<svg><path d=\"M20 3v4.5a.5.5 0 0 1-.5.5H15\"></svg>", !1, !0, !1);
function $V(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			YV(),
			XV(),
			ZV(),
			QV()
		];
	} }));
}
$V.displayName = "RefreshCw";
//#endregion
//#region src/icons/repeat-1.tsx
var eH = /*#__PURE__*/ m("<svg><path d=\"M3 11V9a3 3 0 0 1 3-3h15\"></svg>", !1, !0, !1), tH = /*#__PURE__*/ m("<svg><path d=\"M21 13v2.04A2.96 2.96 0 0 1 18.04 18H3\"></svg>", !1, !0, !1), nH = /*#__PURE__*/ m("<svg><path d=\"m18 2 2.64 3.01c.5.57.5 1.41 0 1.98L18 10\"></svg>", !1, !0, !1), rH = /*#__PURE__*/ m("<svg><path d=\"m6 22-2.64-3.01a1.5 1.5 0 0 1 0-1.98L6 14\"></svg>", !1, !0, !1), iH = /*#__PURE__*/ m("<svg><path d=\"M10.5 10h1.3q.18.02.2.2V14\"></svg>", !1, !0, !1);
function aH(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			eH(),
			tH(),
			nH(),
			rH(),
			iH()
		];
	} }));
}
aH.displayName = "Repeat1";
//#endregion
//#region src/icons/repeat.tsx
var oH = /*#__PURE__*/ m("<svg><path d=\"M3 11V9a3 3 0 0 1 3-3h15\"></svg>", !1, !0, !1), sH = /*#__PURE__*/ m("<svg><path d=\"M21 13v2.04A2.96 2.96 0 0 1 18.04 18H3\"></svg>", !1, !0, !1), cH = /*#__PURE__*/ m("<svg><path d=\"m18 2 2.64 3.01c.5.57.5 1.41 0 1.98L18 10\"></svg>", !1, !0, !1), lH = /*#__PURE__*/ m("<svg><path d=\"m6 22-2.64-3.01a1.5 1.5 0 0 1 0-1.98L6 14\"></svg>", !1, !0, !1);
function uH(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			oH(),
			sH(),
			cH(),
			lH()
		];
	} }));
}
uH.displayName = "Repeat";
//#endregion
//#region src/icons/rewind.tsx
var dH = /*#__PURE__*/ m("<svg><path d=\"M12.73 13.41a1.8 1.8 0 0 1 0-2.78l6.85-5.6a1.5 1.5 0 0 1 2.45 1.15v11.67a1.5 1.5 0 0 1-2.45 1.16z\"></svg>", !1, !0, !1), fH = /*#__PURE__*/ m("<svg><path d=\"M2.45 13.21a1.5 1.5 0 0 1 0-2.32l7.13-5.83a1.5 1.5 0 0 1 2.45 1.16v11.67a1.5 1.5 0 0 1-2.45 1.16z\"></svg>", !1, !0, !1);
function pH(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [dH(), fH()];
	} }));
}
pH.displayName = "Rewind";
//#endregion
//#region src/icons/rotate-cw-square.tsx
var mH = /*#__PURE__*/ m("<svg><path d=\"M15.5 5H17a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-3.25M11 5H7a2 2 0 0 0-2 2v3.25\"></svg>", !1, !0, !1), hH = /*#__PURE__*/ m("<svg><path d=\"m9 2 2.3 2.3a1 1 0 0 1 0 1.4L9 8\"></svg>", !1, !0, !1);
function gH(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [mH(), hH()];
	} }));
}
gH.displayName = "RotateCwSquare";
//#endregion
//#region src/icons/rows-2.tsx
var _H = /*#__PURE__*/ m("<svg><rect width=18 height=18 x=3 y=3 rx=2></svg>", !1, !0, !1), vH = /*#__PURE__*/ m("<svg><path d=\"M3 12h18\"></svg>", !1, !0, !1);
function yH(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [_H(), vH()];
	} }));
}
yH.displayName = "Rows2";
//#endregion
//#region src/icons/rows-3.tsx
var bH = /*#__PURE__*/ m("<svg><rect width=18 height=18 x=3 y=3 rx=2></svg>", !1, !0, !1), xH = /*#__PURE__*/ m("<svg><path d=\"M3 9h18\"></svg>", !1, !0, !1), SH = /*#__PURE__*/ m("<svg><path d=\"M3 15h18\"></svg>", !1, !0, !1);
function CH(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			bH(),
			xH(),
			SH()
		];
	} }));
}
CH.displayName = "Rows3";
//#endregion
//#region src/icons/save.tsx
var wH = /*#__PURE__*/ m("<svg><path d=\"M3 5c0-1.1.9-2 2-2h9.17a2 2 0 0 1 1.42.59L20.4 8.4a2 2 0 0 1 .6 1.43V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z\"></svg>", !1, !0, !1), TH = /*#__PURE__*/ m("<svg><path d=\"M17 21v-7a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v7\"></svg>", !1, !0, !1), EH = /*#__PURE__*/ m("<svg><path d=\"M7 3v4a1 1 0 0 0 1 1h6\"></svg>", !1, !0, !1);
function DH(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			wH(),
			TH(),
			EH()
		];
	} }));
}
DH.displayName = "Save";
//#endregion
//#region src/icons/scan-barcode.tsx
var OH = /*#__PURE__*/ m("<svg><path d=\"M3 7V5c0-1.1.9-2 2-2h2M3 17v2c0 1.1.9 2 2 2h2M21 7V5a2 2 0 0 0-2-2h-2m4 14v2a2 2 0 0 1-2 2h-2\"></svg>", !1, !0, !1), kH = /*#__PURE__*/ m("<svg><path d=\"M8 7v10\"></svg>", !1, !0, !1), AH = /*#__PURE__*/ m("<svg><path d=\"M12 7v10\"></svg>", !1, !0, !1), jH = /*#__PURE__*/ m("<svg><path d=\"M17 7v10\"></svg>", !1, !0, !1);
function MH(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			OH(),
			kH(),
			AH(),
			jH()
		];
	} }));
}
MH.displayName = "ScanBarcode";
//#endregion
//#region src/icons/scan-face.tsx
var NH = /*#__PURE__*/ m("<svg><path d=\"M3 7V5c0-1.1.9-2 2-2h2M3 17v2c0 1.1.9 2 2 2h2M21 7V5a2 2 0 0 0-2-2h-2m4 14v2a2 2 0 0 1-2 2h-2\"></svg>", !1, !0, !1), PH = /*#__PURE__*/ m("<svg><path d=\"M9.01 9z\"></svg>", !1, !0, !1), FH = /*#__PURE__*/ m("<svg><path d=\"M15.01 9z\"></svg>", !1, !0, !1), IH = /*#__PURE__*/ m("<svg><path d=\"M8 14c1.17 1.5 4.4 3.62 8 0\"></svg>", !1, !0, !1);
function LH(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			NH(),
			PH(),
			FH(),
			IH()
		];
	} }));
}
LH.displayName = "ScanFace";
//#endregion
//#region src/icons/scan-line.tsx
var RH = /*#__PURE__*/ m("<svg><path d=\"M3 7V5c0-1.1.9-2 2-2h2M3 17v2c0 1.1.9 2 2 2h2M21 7V5a2 2 0 0 0-2-2h-2m4 14v2a2 2 0 0 1-2 2h-2\"></svg>", !1, !0, !1), zH = /*#__PURE__*/ m("<svg><path d=\"M7 12h10\"></svg>", !1, !0, !1);
function BH(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [RH(), zH()];
	} }));
}
BH.displayName = "ScanLine";
//#endregion
//#region src/icons/scan-qr.tsx
var VH = /*#__PURE__*/ m("<svg><path d=\"M21 8V5a2 2 0 0 0-2-2h-3\"></svg>", !1, !0, !1), HH = /*#__PURE__*/ m("<svg><path d=\"M21 16v3a2 2 0 0 1-2 2h-3\"></svg>", !1, !0, !1), UH = /*#__PURE__*/ m("<svg><path d=\"M3 16v3c0 1.1.9 2 2 2h3\"></svg>", !1, !0, !1), WH = /*#__PURE__*/ m("<svg><path d=\"M3 8V5c0-1.1.9-2 2-2h3\"></svg>", !1, !0, !1), GH = /*#__PURE__*/ m("<svg><path d=\"M17 7v1m-5 9h3a2 2 0 0 0 2-2v-3\"></svg>", !1, !0, !1), KH = /*#__PURE__*/ m("<svg><rect width=6 height=6 x=7 y=7 rx=1></svg>", !1, !0, !1), qH = /*#__PURE__*/ m("<svg><circle cx=7 cy=17 r=0.5></svg>", !1, !0, !1);
function JH(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			VH(),
			HH(),
			UH(),
			WH(),
			GH(),
			KH(),
			qH()
		];
	} }));
}
JH.displayName = "ScanQr";
//#endregion
//#region src/icons/scan.tsx
var YH = /*#__PURE__*/ m("<svg><path d=\"M3 7V5c0-1.1.9-2 2-2h2M3 17v2c0 1.1.9 2 2 2h2M21 7V5a2 2 0 0 0-2-2h-2m4 14v2a2 2 0 0 1-2 2h-2\"></svg>", !1, !0, !1);
function XH(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return YH();
	} }));
}
XH.displayName = "Scan";
//#endregion
//#region src/icons/scissors.tsx
var ZH = /*#__PURE__*/ m("<svg><circle cx=6 cy=6 r=3></svg>", !1, !0, !1), QH = /*#__PURE__*/ m("<svg><ellipse cx=2.97 cy=3 rx=2.97 ry=3 transform=\"rotate(269.5 11.92 9)skewY(-.02)\"></svg>", !1, !0, !1), $H = /*#__PURE__*/ m("<svg><path d=\"m8.5 8.5 3 3\"></svg>", !1, !0, !1), eU = /*#__PURE__*/ m("<svg><path d=\"m15 15 5 5\"></svg>", !1, !0, !1), tU = /*#__PURE__*/ m("<svg><path d=\"M8.5 15.5 20 4\"></svg>", !1, !0, !1);
function nU(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			ZH(),
			QH(),
			$H(),
			eU(),
			tU()
		];
	} }));
}
nU.displayName = "Scissors";
//#endregion
//#region src/icons/search-minus.tsx
var rU = /*#__PURE__*/ m("<svg><path d=\"M11 19a8 8 0 1 0 0-16 8 8 0 0 0 0 16\"></svg>", !1, !0, !1), iU = /*#__PURE__*/ m("<svg><path d=\"M16.95 17.05 21 21\"></svg>", !1, !0, !1), aU = /*#__PURE__*/ m("<svg><path d=\"M8 11h6\"></svg>", !1, !0, !1);
function oU(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			rU(),
			iU(),
			aU()
		];
	} }));
}
oU.displayName = "SearchMinus";
//#endregion
//#region src/icons/search-plus.tsx
var sU = /*#__PURE__*/ m("<svg><path d=\"M11 19a8 8 0 1 0 0-16 8 8 0 0 0 0 16\"></svg>", !1, !0, !1), cU = /*#__PURE__*/ m("<svg><path d=\"M16.95 17.05 21 21\"></svg>", !1, !0, !1), lU = /*#__PURE__*/ m("<svg><path d=\"M11 8v6\"></svg>", !1, !0, !1), uU = /*#__PURE__*/ m("<svg><path d=\"M8 11h6\"></svg>", !1, !0, !1);
function dU(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			sU(),
			cU(),
			lU(),
			uU()
		];
	} }));
}
dU.displayName = "SearchPlus";
//#endregion
//#region src/icons/search.tsx
var fU = /*#__PURE__*/ m("<svg><circle cx=11 cy=11 r=8></svg>", !1, !0, !1), pU = /*#__PURE__*/ m("<svg><path d=\"M16.95 17.05 21 21\"></svg>", !1, !0, !1);
function mU(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [fU(), pU()];
	} }));
}
mU.displayName = "Search";
//#endregion
//#region src/icons/send.tsx
var hU = /*#__PURE__*/ m("<svg><path d=\"M21.7 12.48 2.77 21a.5.5 0 0 1-.7-.57l2.05-8.29v-.24L2.09 3.62a.5.5 0 0 1 .69-.58l18.91 8.53c.4.17.4.73 0 .9Z\"></svg>", !1, !0, !1), gU = /*#__PURE__*/ m("<svg><path d=\"M4.16 12.02h17.39\"></svg>", !1, !0, !1);
function _U(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [hU(), gU()];
	} }));
}
_U.displayName = "Send";
//#endregion
//#region src/icons/server-crash.tsx
var vU = /*#__PURE__*/ m("<svg><path d=\"M7 10H4a2 2 0 0 1-2-2V4c0-1.1.9-2 2-2h16a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2h-3\"></svg>", !1, !0, !1), yU = /*#__PURE__*/ m("<svg><path d=\"M7 14H4a2 2 0 0 0-2 2v4c0 1.1.9 2 2 2h16a2 2 0 0 0 2-2v-4a2 2 0 0 0-2-2h-3\"></svg>", !1, !0, !1), bU = /*#__PURE__*/ m("<svg><path d=\"M6.01 6z\"></svg>", !1, !0, !1), xU = /*#__PURE__*/ m("<svg><path d=\"M6.01 18z\"></svg>", !1, !0, !1), SU = /*#__PURE__*/ m("<svg><path d=\"m12.5 8-2.45 3.71q-.03.07.04.08h3.81q.07.02.04.08L11 16\"></svg>", !1, !0, !1);
function CU(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			vU(),
			yU(),
			bU(),
			xU(),
			SU()
		];
	} }));
}
CU.displayName = "ServerCrash";
//#endregion
//#region src/icons/server-off.tsx
var wU = /*#__PURE__*/ m("<svg><path d=\"M8 2h12a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2h-4\"></svg>", !1, !0, !1), TU = /*#__PURE__*/ m("<svg><path d=\"M10 10H4a2 2 0 0 1-2-2V2\"></svg>", !1, !0, !1), EU = /*#__PURE__*/ m("<svg><path d=\"M22 22H4a2 2 0 0 1-2-2v-4c0-1.1.9-2 2-2h10m5.5 0h.5a2 2 0 0 1 2 2\"></svg>", !1, !0, !1), DU = /*#__PURE__*/ m("<svg><path d=\"M6.01 6z\"></svg>", !1, !0, !1), OU = /*#__PURE__*/ m("<svg><path d=\"M6.01 18z\"></svg>", !1, !0, !1), kU = /*#__PURE__*/ m("<svg><path d=\"m2 2 20 20\"></svg>", !1, !0, !1);
function AU(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			wU(),
			TU(),
			EU(),
			DU(),
			OU(),
			kU()
		];
	} }));
}
AU.displayName = "ServerOff";
//#endregion
//#region src/icons/server.tsx
var jU = /*#__PURE__*/ m("<svg><rect width=20 height=8 x=2 y=2 rx=2></svg>", !1, !0, !1), MU = /*#__PURE__*/ m("<svg><rect width=20 height=8 x=2 y=14 rx=2></svg>", !1, !0, !1), NU = /*#__PURE__*/ m("<svg><path d=\"M6.01 6z\"></svg>", !1, !0, !1), PU = /*#__PURE__*/ m("<svg><path d=\"M6.01 18z\"></svg>", !1, !0, !1);
function FU(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			jU(),
			MU(),
			NU(),
			PU()
		];
	} }));
}
FU.displayName = "Server";
//#endregion
//#region src/icons/settings-control.tsx
var IU = /*#__PURE__*/ m("<svg><path d=\"M10 7a3 3 0 1 1-6 0 3 3 0 0 1 6 0m0 0h9\"></svg>", !1, !0, !1), LU = /*#__PURE__*/ m("<svg><path d=\"M14 17a3 3 0 1 0 6 0 3 3 0 0 0-6 0m0 0H5\"></svg>", !1, !0, !1);
function RU(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [IU(), LU()];
	} }));
}
RU.displayName = "SettingsControl";
//#endregion
//#region src/icons/settings.tsx
var zU = /*#__PURE__*/ m("<svg><path d=\"M12.8 22h-1.6a1 1 0 0 1-1-1v-1.82a2 2 0 0 0-3.09-1.68l-1.33.87a1 1 0 0 1-1.46-.43l-.94-2.1a1 1 0 0 1 .42-1.29l1.45-.8a2 2 0 0 0 0-3.5l-1.45-.8a1 1 0 0 1-.42-1.29l.94-2.1a1 1 0 0 1 1.46-.43l1.33.87a2 2 0 0 0 3.09-1.68V3a1 1 0 0 1 1-1h1.6a1 1 0 0 1 1 1v1.82a2 2 0 0 0 3.09 1.68l1.33-.87a1 1 0 0 1 1.46.43l.94 2.1a1 1 0 0 1-.42 1.29l-1.45.8a2 2 0 0 0 0 3.5l1.45.8a1 1 0 0 1 .42 1.29l-.94 2.1a1 1 0 0 1-1.46.43l-1.33-.87a2 2 0 0 0-3.09 1.68V21a1 1 0 0 1-1 1\"></svg>", !1, !0, !1), BU = /*#__PURE__*/ m("<svg><circle cx=12 cy=12 r=3></svg>", !1, !0, !1);
function VU(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [zU(), BU()];
	} }));
}
VU.displayName = "Settings";
//#endregion
//#region src/icons/shield-alert.tsx
var HU = /*#__PURE__*/ m("<svg><path d=\"M4 5.26q.02-.21.23-.23c2.45-.02 4.83-.82 6.79-2.3l.8-.6c.1-.08.25-.08.35 0l.81.6a11.5 11.5 0 0 0 6.8 2.3q.2.02.22.23v6.71a10.3 10.3 0 0 1-8.02 10.02A10.3 10.3 0 0 1 4 11.97z\"></svg>", !1, !0, !1), UU = /*#__PURE__*/ m("<svg><path d=\"M12 8v5\"></svg>", !1, !0, !1), WU = /*#__PURE__*/ m("<svg><circle cx=12 cy=16 r=0.5></svg>", !1, !0, !1);
function GU(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			HU(),
			UU(),
			WU()
		];
	} }));
}
GU.displayName = "ShieldAlert";
//#endregion
//#region src/icons/shield-check.tsx
var KU = /*#__PURE__*/ m("<svg><path d=\"M4 5.26q.02-.21.23-.23c2.45-.02 4.83-.82 6.79-2.3l.8-.6c.1-.08.25-.08.35 0l.81.6a11.5 11.5 0 0 0 6.8 2.3q.2.02.22.23v6.71a10.3 10.3 0 0 1-8.02 10.02A10.3 10.3 0 0 1 4 11.97z\"></svg>", !1, !0, !1), qU = /*#__PURE__*/ m("<svg><path d=\"m9 12 1.74 1.63c.22.2.56.17.74-.06L15 9\"></svg>", !1, !0, !1);
function JU(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [KU(), qU()];
	} }));
}
JU.displayName = "ShieldCheck";
//#endregion
//#region src/icons/shield-ellipsis.tsx
var YU = /*#__PURE__*/ m("<svg><path d=\"M4 5.26q.02-.21.23-.23c2.45-.02 4.83-.82 6.79-2.3l.8-.6c.1-.08.25-.08.35 0l.81.6a11.5 11.5 0 0 0 6.8 2.3q.2.02.22.23v6.71a10.3 10.3 0 0 1-8.02 10.02A10.3 10.3 0 0 1 4 11.97z\"></svg>", !1, !0, !1), XU = /*#__PURE__*/ m("<svg><circle cx=8 cy=12 r=0.5></svg>", !1, !0, !1), ZU = /*#__PURE__*/ m("<svg><circle cx=12 cy=12 r=0.5></svg>", !1, !0, !1), QU = /*#__PURE__*/ m("<svg><circle cx=16 cy=12 r=0.5></svg>", !1, !0, !1);
function $U(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			YU(),
			XU(),
			ZU(),
			QU()
		];
	} }));
}
$U.displayName = "ShieldEllipsis";
//#endregion
//#region src/icons/shield-lock.tsx
var eW = /*#__PURE__*/ m("<svg><path d=\"M4 5.26q.02-.21.23-.23c2.45-.02 4.83-.82 6.79-2.3l.8-.6c.1-.08.25-.08.35 0l.81.6a11.5 11.5 0 0 0 6.8 2.3q.2.02.22.23v6.71a10.3 10.3 0 0 1-8.02 10.02A10.3 10.3 0 0 1 4 11.97z\"></svg>", !1, !0, !1), tW = /*#__PURE__*/ m("<svg><rect width=6 height=5 x=9 y=11 rx=0.5></svg>", !1, !0, !1), nW = /*#__PURE__*/ m("<svg><path d=\"M14 11v-1a2 2 0 1 0-4 0v1\"></svg>", !1, !0, !1);
function rW(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			eW(),
			tW(),
			nW()
		];
	} }));
}
rW.displayName = "ShieldLock";
//#endregion
//#region src/icons/shield-off.tsx
var iW = /*#__PURE__*/ m("<svg><path d=\"M19.68 14.5q.32-1.22.32-2.53V5.26q-.02-.21-.23-.23a11.5 11.5 0 0 1-6.79-2.3l-.8-.6a.3.3 0 0 0-.35 0l-.81.6q-1 .75-2.13 1.27\"></svg>", !1, !0, !1), aW = /*#__PURE__*/ m("<svg><path d=\"M17.98 18.1a10.3 10.3 0 0 1-6 3.9A10.3 10.3 0 0 1 4 11.96v-6.7q.02-.21.23-.23.38 0 .77-.03\"></svg>", !1, !0, !1), oW = /*#__PURE__*/ m("<svg><path d=\"m2 2 20 20\"></svg>", !1, !0, !1);
function sW(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			iW(),
			aW(),
			oW()
		];
	} }));
}
sW.displayName = "ShieldOff";
//#endregion
//#region src/icons/shield-question.tsx
var cW = /*#__PURE__*/ m("<svg><path d=\"M4 5.18q.02-.2.23-.23a11.4 11.4 0 0 0 6.79-2.29l.8-.6c.1-.08.25-.08.35 0l.81.6a11.5 11.5 0 0 0 6.8 2.3q.2.02.22.22v6.72a10.3 10.3 0 0 1-8.02 10.02A10.3 10.3 0 0 1 4 11.9z\"></svg>", !1, !0, !1), lW = /*#__PURE__*/ m("<svg><path d=\"M9.17 9A3 3 0 0 1 15 10c0 1.66-1.34 3.5-3 3.5\"></svg>", !1, !0, !1), uW = /*#__PURE__*/ m("<svg><circle cx=12 cy=17 r=0.5></svg>", !1, !0, !1);
function dW(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			cW(),
			lW(),
			uW()
		];
	} }));
}
dW.displayName = "ShieldQuestion";
//#endregion
//#region src/icons/shield-user.tsx
var fW = /*#__PURE__*/ m("<svg><path d=\"M4 5.2q.02-.21.23-.23c2.45-.02 4.83-.83 6.79-2.3l.8-.61c.1-.08.25-.08.35 0l.81.6a11.4 11.4 0 0 0 6.8 2.3q.2.01.22.24v6.73A10.3 10.3 0 0 1 11.98 22 10.3 10.3 0 0 1 4 11.93z\"></svg>", !1, !0, !1), pW = /*#__PURE__*/ m("<svg><path d=\"M12 14a3 3 0 1 0 0-6 3 3 0 0 0 0 6\"></svg>", !1, !0, !1), mW = /*#__PURE__*/ m("<svg><path d=\"M17.5 18.5c0-2.2-2.74-4.5-5.5-4.5s-5.5 2.3-5.5 4.5\"></svg>", !1, !0, !1);
function hW(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			fW(),
			pW(),
			mW()
		];
	} }));
}
hW.displayName = "ShieldUser";
//#endregion
//#region src/icons/shield-x.tsx
var gW = /*#__PURE__*/ m("<svg><path d=\"M4 5.26q.02-.21.23-.23c2.45-.02 4.83-.82 6.79-2.3l.8-.6c.1-.08.25-.08.35 0l.81.6a11.5 11.5 0 0 0 6.8 2.3q.2.02.22.23v6.71a10.3 10.3 0 0 1-8.02 10.02A10.3 10.3 0 0 1 4 11.97z\"></svg>", !1, !0, !1), _W = /*#__PURE__*/ m("<svg><path d=\"m10 10 4 4\"></svg>", !1, !0, !1), vW = /*#__PURE__*/ m("<svg><path d=\"m10 14 4-4\"></svg>", !1, !0, !1);
function yW(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			gW(),
			_W(),
			vW()
		];
	} }));
}
yW.displayName = "ShieldX";
//#endregion
//#region src/icons/shield.tsx
var bW = /*#__PURE__*/ m("<svg><path d=\"M4 5.26q.02-.21.23-.23c2.45-.02 4.83-.82 6.79-2.3l.8-.6c.1-.08.25-.08.35 0l.81.6a11.5 11.5 0 0 0 6.8 2.3q.2.02.22.23v6.71a10.3 10.3 0 0 1-8.02 10.02A10.3 10.3 0 0 1 4 11.97z\"></svg>", !1, !0, !1);
function xW(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return bW();
	} }));
}
xW.displayName = "Shield";
//#endregion
//#region src/icons/shopping-bag-check.tsx
var SW = /*#__PURE__*/ m("<svg><path d=\"M13 22H4a1 1 0 0 1-1-1V6l2.7-3.6a1 1 0 0 1 .8-.4h11a1 1 0 0 1 .8.4L21 6v7m0-7H3\"></svg>", !1, !0, !1), CW = /*#__PURE__*/ m("<svg><path d=\"M16 10a4 4 0 0 1-8 0\"></svg>", !1, !0, !1), wW = /*#__PURE__*/ m("<svg><path d=\"m16 19.12 1.98 1.98q.14.12.28 0L22 17\"></svg>", !1, !0, !1);
function TW(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			SW(),
			CW(),
			wW()
		];
	} }));
}
TW.displayName = "ShoppingBagCheck";
//#endregion
//#region src/icons/shopping-bag-plus.tsx
var EW = /*#__PURE__*/ m("<svg><path d=\"M21 13V6l-2.7-3.6a1 1 0 0 0-.8-.4h-11a1 1 0 0 0-.8.4L3 6v15a1 1 0 0 0 1 1h9m8-16H3\"></svg>", !1, !0, !1), DW = /*#__PURE__*/ m("<svg><path d=\"M19 17v4\"></svg>", !1, !0, !1), OW = /*#__PURE__*/ m("<svg><path d=\"M17 19h4\"></svg>", !1, !0, !1), kW = /*#__PURE__*/ m("<svg><path d=\"M16 10a4 4 0 0 1-8 0\"></svg>", !1, !0, !1);
function AW(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			EW(),
			DW(),
			OW(),
			kW()
		];
	} }));
}
AW.displayName = "ShoppingBagPlus";
//#endregion
//#region src/icons/shopping-bag.tsx
var jW = /*#__PURE__*/ m("<svg><path d=\"m21 6-2.7-3.6a1 1 0 0 0-.8-.4h-11a1 1 0 0 0-.8.4L3 6v15a1 1 0 0 0 1 1h16a1 1 0 0 0 1-1zM3 6h18\"></svg>", !1, !0, !1), MW = /*#__PURE__*/ m("<svg><path d=\"M16 10a4 4 0 0 1-8 0\"></svg>", !1, !0, !1);
function NW(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [jW(), MW()];
	} }));
}
NW.displayName = "ShoppingBag";
//#endregion
//#region src/icons/shopping-cart-plus.tsx
var PW = /*#__PURE__*/ m("<svg><path d=\"m4 2 1 5 1.65 7.43A2 2 0 0 0 8.6 16h9.8a2 2 0 0 0 1.95-1.57l1.1-5M5 7h7.25\"></svg>", !1, !0, !1), FW = /*#__PURE__*/ m("<svg><path d=\"M2 2h2\"></svg>", !1, !0, !1), IW = /*#__PURE__*/ m("<svg><path d=\"M9 22a1 1 0 1 0 0-2 1 1 0 0 0 0 2\"></svg>", !1, !0, !1), LW = /*#__PURE__*/ m("<svg><path d=\"M18 22a1 1 0 1 0 0-2 1 1 0 0 0 0 2\"></svg>", !1, !0, !1), RW = /*#__PURE__*/ m("<svg><path d=\"M18 4v4\"></svg>", !1, !0, !1), zW = /*#__PURE__*/ m("<svg><path d=\"M16 6h4\"></svg>", !1, !0, !1);
function BW(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			PW(),
			FW(),
			IW(),
			LW(),
			RW(),
			zW()
		];
	} }));
}
BW.displayName = "ShoppingCartPlus";
//#endregion
//#region src/icons/shopping-cart.tsx
var VW = /*#__PURE__*/ m("<svg><path d=\"M5 7h14.5a2 2 0 0 1 1.96 2.43l-1.11 5A2 2 0 0 1 18.4 16H8.6a2 2 0 0 1-1.95-1.57zm0 0L4 2\"></svg>", !1, !0, !1), HW = /*#__PURE__*/ m("<svg><path d=\"M2 2h2\"></svg>", !1, !0, !1), UW = /*#__PURE__*/ m("<svg><circle cx=9 cy=21 r=1></svg>", !1, !0, !1), WW = /*#__PURE__*/ m("<svg><circle cx=18 cy=21 r=1></svg>", !1, !0, !1);
function GW(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			VW(),
			HW(),
			UW(),
			WW()
		];
	} }));
}
GW.displayName = "ShoppingCart";
//#endregion
//#region src/icons/shuffle.tsx
var KW = /*#__PURE__*/ m("<svg><path d=\"M2 18h4.93a2 2 0 0 0 1.66-.9l6.82-10.2a2 2 0 0 1 1.66-.9H22\"></svg>", !1, !0, !1), qW = /*#__PURE__*/ m("<svg><path d=\"M10.1 9.14 8.6 6.89A2 2 0 0 0 6.92 6H2\"></svg>", !1, !0, !1), JW = /*#__PURE__*/ m("<svg><path d=\"M22 18h-4.93a2 2 0 0 1-1.66-.9L14 15\"></svg>", !1, !0, !1), YW = /*#__PURE__*/ m("<svg><path d=\"m19 2 2.92 3.34a1 1 0 0 1 0 1.32L19 10\"></svg>", !1, !0, !1), XW = /*#__PURE__*/ m("<svg><path d=\"m19 22 2.92-3.34a1 1 0 0 0 0-1.32L19 14\"></svg>", !1, !0, !1);
function ZW(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			KW(),
			qW(),
			JW(),
			YW(),
			XW()
		];
	} }));
}
ZW.displayName = "Shuffle";
//#endregion
//#region src/icons/sigma.tsx
var QW = /*#__PURE__*/ m("<svg><path d=\"M18 6V5a1 1 0 0 0-1-1H6.9a.5.5 0 0 0-.42.76l4.19 6.71a1 1 0 0 1 0 1.06l-4.2 6.7a.5.5 0 0 0 .43.77H17a1 1 0 0 0 1-1v-1\"></svg>", !1, !0, !1);
function $W(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return QW();
	} }));
}
$W.displayName = "Sigma";
//#endregion
//#region src/icons/sim-card.tsx
var eG = /*#__PURE__*/ m("<svg><path d=\"M3 4c0-1.1.9-2 2-2h9.35a2 2 0 0 1 1.62.83l4.65 6.42a2 2 0 0 1 .38 1.18V20a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z\"></svg>", !1, !0, !1), tG = /*#__PURE__*/ m("<svg><rect width=8 height=9 x=8 y=9 rx=0.5></svg>", !1, !0, !1), nG = /*#__PURE__*/ m("<svg><path d=\"M12 9v2.98q0 .02.02.02H16\"></svg>", !1, !0, !1), rG = /*#__PURE__*/ m("<svg><path d=\"M8.5 15h3.48q.02 0 .02.02V18\"></svg>", !1, !0, !1);
function iG(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			eG(),
			tG(),
			nG(),
			rG()
		];
	} }));
}
iG.displayName = "SimCard";
//#endregion
//#region src/icons/siren-off.tsx
var aG = /*#__PURE__*/ m("<svg><path d=\"M6 22h12a1 1 0 0 0 1-1v-1a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v1a1 1 0 0 0 1 1Z\"></svg>", !1, !0, !1), oG = /*#__PURE__*/ m("<svg><path d=\"M12 7a5 5 0 0 1 5 5\"></svg>", !1, !0, !1), sG = /*#__PURE__*/ m("<svg><path d=\"M17 17v1\"></svg>", !1, !0, !1), cG = /*#__PURE__*/ m("<svg><path d=\"M8.43 8.5A5 5 0 0 0 7 12v6\"></svg>", !1, !0, !1), lG = /*#__PURE__*/ m("<svg><path d=\"M3 12H2\"></svg>", !1, !0, !1), uG = /*#__PURE__*/ m("<svg><path d=\"M22 12h-1\"></svg>", !1, !0, !1), dG = /*#__PURE__*/ m("<svg><path d=\"M12 2v1\"></svg>", !1, !0, !1), fG = /*#__PURE__*/ m("<svg><path d=\"M12 18v-6\"></svg>", !1, !0, !1), pG = /*#__PURE__*/ m("<svg><path d=\"m18.5 5.5 1-1\"></svg>", !1, !0, !1), mG = /*#__PURE__*/ m("<svg><path d=\"m2 2 20 20\"></svg>", !1, !0, !1);
function hG(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			aG(),
			oG(),
			sG(),
			cG(),
			lG(),
			uG(),
			dG(),
			fG(),
			pG(),
			mG()
		];
	} }));
}
hG.displayName = "SirenOff";
//#endregion
//#region src/icons/siren.tsx
var gG = /*#__PURE__*/ m("<svg><path d=\"M6 22h12a1 1 0 0 0 1-1v-1a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v1a1 1 0 0 0 1 1Z\"></svg>", !1, !0, !1), _G = /*#__PURE__*/ m("<svg><path d=\"M17 18v-6a5 5 0 0 0-10 0v6\"></svg>", !1, !0, !1), vG = /*#__PURE__*/ m("<svg><path d=\"M3 12H2\"></svg>", !1, !0, !1), yG = /*#__PURE__*/ m("<svg><path d=\"M22 12h-1\"></svg>", !1, !0, !1), bG = /*#__PURE__*/ m("<svg><path d=\"M12 2v1\"></svg>", !1, !0, !1), xG = /*#__PURE__*/ m("<svg><path d=\"M12 18v-6\"></svg>", !1, !0, !1), SG = /*#__PURE__*/ m("<svg><path d=\"m4.5 4.5 1 1\"></svg>", !1, !0, !1), CG = /*#__PURE__*/ m("<svg><path d=\"m18.5 5.5 1-1\"></svg>", !1, !0, !1);
function wG(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			gG(),
			_G(),
			vG(),
			yG(),
			bG(),
			xG(),
			SG(),
			CG()
		];
	} }));
}
wG.displayName = "Siren";
//#endregion
//#region src/icons/skip-back.tsx
var TG = /*#__PURE__*/ m("<svg><path d=\"M3 4v16\"></svg>", !1, !0, !1), EG = /*#__PURE__*/ m("<svg><path d=\"M7.77 13.38a1.62 1.62 0 0 1 0-2.76L18.8 4.2c.99-.58 2.2.18 2.2 1.38v12.84c0 1.2-1.21 1.96-2.2 1.38z\"></svg>", !1, !0, !1);
function DG(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [TG(), EG()];
	} }));
}
DG.displayName = "SkipBack";
//#endregion
//#region src/icons/skip-forward.tsx
var OG = /*#__PURE__*/ m("<svg><g clip-path=url(#a)><path d=\"M21 4v16\"></path><path d=\"M16.61 10.69a1.5 1.5 0 0 1 0 2.62L5.47 19.44a1.5 1.5 0 0 1-2.22-1.32V5.88a1.5 1.5 0 0 1 2.22-1.32z\"></svg>", !1, !0, !1), kG = /*#__PURE__*/ m("<svg><defs><clipPath id=a><rect width=24 height=24></svg>", !1, !0, !1);
function AG(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [OG(), kG()];
	} }));
}
AG.displayName = "SkipForward";
//#endregion
//#region src/icons/sliders-horizontal.tsx
var jG = /*#__PURE__*/ m("<svg><path d=\"M3 5h7\"></svg>", !1, !0, !1), MG = /*#__PURE__*/ m("<svg><path d=\"M14 5V3m0 2v2m0-2h7\"></svg>", !1, !0, !1), NG = /*#__PURE__*/ m("<svg><path d=\"M8 12v-2m0 2v2m0-2H3\"></svg>", !1, !0, !1), PG = /*#__PURE__*/ m("<svg><path d=\"M12 12h9\"></svg>", !1, !0, !1), FG = /*#__PURE__*/ m("<svg><path d=\"M3 19h9\"></svg>", !1, !0, !1), IG = /*#__PURE__*/ m("<svg><path d=\"M16 19v-2m0 2v2m0-2h5\"></svg>", !1, !0, !1);
function LG(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			jG(),
			MG(),
			NG(),
			PG(),
			FG(),
			IG()
		];
	} }));
}
LG.displayName = "SlidersHorizontal";
//#endregion
//#region src/icons/sliders-vertical.tsx
var RG = /*#__PURE__*/ m("<svg><path d=\"M5 3v7\"></svg>", !1, !0, !1), zG = /*#__PURE__*/ m("<svg><path d=\"M5 14v7m0-7H3m2 0h2\"></svg>", !1, !0, !1), BG = /*#__PURE__*/ m("<svg><path d=\"M12 8h2m-2 0h-2m2 0V3\"></svg>", !1, !0, !1), VG = /*#__PURE__*/ m("<svg><path d=\"M12 12v9\"></svg>", !1, !0, !1), HG = /*#__PURE__*/ m("<svg><path d=\"M19 3v9\"></svg>", !1, !0, !1), UG = /*#__PURE__*/ m("<svg><path d=\"M19 16h2m-2 0h-2m2 0v5\"></svg>", !1, !0, !1);
function WG(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			RG(),
			zG(),
			BG(),
			VG(),
			HG(),
			UG()
		];
	} }));
}
WG.displayName = "SlidersVertical";
//#endregion
//#region src/icons/smartphone.tsx
var GG = /*#__PURE__*/ m("<svg><rect width=14 height=20 x=5 y=2 rx=2></svg>", !1, !0, !1), KG = /*#__PURE__*/ m("<svg><path d=\"M12.01 19z\"></svg>", !1, !0, !1);
function qG(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [GG(), KG()];
	} }));
}
qG.displayName = "Smartphone";
//#endregion
//#region src/icons/smile-plus.tsx
var JG = /*#__PURE__*/ m("<svg><path d=\"M21.95 11q.05.5.05 1a10 10 0 1 1-9-9.95\"></svg>", !1, !0, !1), YG = /*#__PURE__*/ m("<svg><path d=\"M7 15a6.14 6.14 0 0 0 10 0\"></svg>", !1, !0, !1), XG = /*#__PURE__*/ m("<svg><path d=\"M8 10.5a.5.5 0 1 0 0-1 .5.5 0 0 0 0 1\"></svg>", !1, !0, !1), ZG = /*#__PURE__*/ m("<svg><path d=\"M16 10.5a.5.5 0 1 0 0-1 .5.5 0 0 0 0 1\"></svg>", !1, !0, !1), QG = /*#__PURE__*/ m("<svg><path d=\"M19 2v6\"></svg>", !1, !0, !1), $G = /*#__PURE__*/ m("<svg><path d=\"M16 5h6\"></svg>", !1, !0, !1);
function eK(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			JG(),
			YG(),
			XG(),
			ZG(),
			QG(),
			$G()
		];
	} }));
}
eK.displayName = "SmilePlus";
//#endregion
//#region src/icons/smile-wink.tsx
var tK = /*#__PURE__*/ m("<svg><path d=\"M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20\"></svg>", !1, !0, !1), nK = /*#__PURE__*/ m("<svg><path d=\"M7 15a6.14 6.14 0 0 0 10 0\"></svg>", !1, !0, !1), rK = /*#__PURE__*/ m("<svg><path d=\"M8 10.5a.5.5 0 1 0 0-1 .5.5 0 0 0 0 1\"></svg>", !1, !0, !1), iK = /*#__PURE__*/ m("<svg><path d=\"M14 10c.6-.94 1.69-1.68 3 0\"></svg>", !1, !0, !1);
function aK(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			tK(),
			nK(),
			rK(),
			iK()
		];
	} }));
}
aK.displayName = "SmileWink";
//#endregion
//#region src/icons/smile.tsx
var oK = /*#__PURE__*/ m("<svg><circle cx=12 cy=12 r=10></svg>", !1, !0, !1), sK = /*#__PURE__*/ m("<svg><path d=\"M7 15a6.14 6.14 0 0 0 10 0\"></svg>", !1, !0, !1), cK = /*#__PURE__*/ m("<svg><circle cx=8 cy=10 r=0.5></svg>", !1, !0, !1), lK = /*#__PURE__*/ m("<svg><circle cx=16 cy=10 r=0.5></svg>", !1, !0, !1);
function uK(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			oK(),
			sK(),
			cK(),
			lK()
		];
	} }));
}
uK.displayName = "Smile";
//#endregion
//#region src/icons/sparkles-text.tsx
var dK = /*#__PURE__*/ m("<svg><path d=\"m15.99 6.8-1.96-.83a.05.05 0 0 1 0-.1l1.96-.83a2 2 0 0 0 1.05-1.05l.84-1.96a.05.05 0 0 1 .09 0l.84 1.96a2 2 0 0 0 1.05 1.05l1.96.84c.04.01.04.07 0 .09l-1.96.84a2 2 0 0 0-1.05 1.05l-.84 1.96a.05.05 0 0 1-.1 0l-.83-1.96a2 2 0 0 0-1.05-1.05Z\"></svg>", !1, !0, !1), fK = /*#__PURE__*/ m("<svg><path d=\"M3 5h6\"></svg>", !1, !0, !1), pK = /*#__PURE__*/ m("<svg><path d=\"M3 9h8\"></svg>", !1, !0, !1), mK = /*#__PURE__*/ m("<svg><path d=\"M3 13h15.5\"></svg>", !1, !0, !1), hK = /*#__PURE__*/ m("<svg><path d=\"M3 17h12\"></svg>", !1, !0, !1), gK = /*#__PURE__*/ m("<svg><path d=\"M3 21h17.5\"></svg>", !1, !0, !1);
function _K(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			dK(),
			fK(),
			pK(),
			mK(),
			hK(),
			gK()
		];
	} }));
}
_K.displayName = "SparklesText";
//#endregion
//#region src/icons/sparkles.tsx
var vK = /*#__PURE__*/ m("<svg><path d=\"m10.86 12.08-4.43-1.9a.2.2 0 0 1 0-.36l4.43-1.9a2 2 0 0 0 1.06-1.06l1.9-4.43a.2.2 0 0 1 .36 0l1.9 4.43a2 2 0 0 0 1.06 1.06l4.43 1.9a.2.2 0 0 1 0 .36l-4.43 1.9a2 2 0 0 0-1.06 1.06l-1.9 4.43a.2.2 0 0 1-.36 0l-1.9-4.43a2 2 0 0 0-1.06-1.06\"></svg>", !1, !0, !1), yK = /*#__PURE__*/ m("<svg><path d=\"m4.06 18.88-1.95-.83a.05.05 0 0 1 0-.1l1.95-.83a2 2 0 0 0 1.06-1.06l.83-1.95a.05.05 0 0 1 .1 0l.83 1.95a2 2 0 0 0 1.06 1.06l1.95.83q.06.05 0 .1l-1.95.83a2 2 0 0 0-1.06 1.06l-.83 1.95a.05.05 0 0 1-.1 0l-.83-1.95a2 2 0 0 0-1.06-1.06\"></svg>", !1, !0, !1), bK = /*#__PURE__*/ m("<svg><path d=\"M5 2v4\"></svg>", !1, !0, !1), xK = /*#__PURE__*/ m("<svg><path d=\"M3 4h4\"></svg>", !1, !0, !1);
function SK(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			vK(),
			yK(),
			bK(),
			xK()
		];
	} }));
}
SK.displayName = "Sparkles";
//#endregion
//#region src/icons/speaker.tsx
var CK = /*#__PURE__*/ m("<svg><rect width=16 height=20 x=4 y=2 rx=2></svg>", !1, !0, !1), wK = /*#__PURE__*/ m("<svg><path d=\"M12.01 6z\"></svg>", !1, !0, !1), TK = /*#__PURE__*/ m("<svg><path d=\"M12.01 14z\"></svg>", !1, !0, !1), EK = /*#__PURE__*/ m("<svg><circle cx=12 cy=14 r=4></svg>", !1, !0, !1);
function DK(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			CK(),
			wK(),
			TK(),
			EK()
		];
	} }));
}
DK.displayName = "Speaker";
//#endregion
//#region src/icons/split.tsx
var OK = /*#__PURE__*/ m("<svg><path d=\"m4 4 7.32 6.4a2 2 0 0 1 .68 1.5V22\"></svg>", !1, !0, !1), kK = /*#__PURE__*/ m("<svg><path d=\"M3 8V3.5c0-.28.22-.5.5-.5H8\"></svg>", !1, !0, !1), AK = /*#__PURE__*/ m("<svg><path d=\"M21 8V3.5a.5.5 0 0 0-.5-.5H16\"></svg>", !1, !0, !1), jK = /*#__PURE__*/ m("<svg><path d=\"m20 4-5 4\"></svg>", !1, !0, !1);
function MK(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			OK(),
			kK(),
			AK(),
			jK()
		];
	} }));
}
MK.displayName = "Split";
//#endregion
//#region src/icons/square-activity.tsx
var NK = /*#__PURE__*/ m("<svg><path d=\"M7 11.98h1.35q.03 0 .05-.04l1.33-4.9c.01-.05.09-.05.1 0l3.23 9.92c.02.05.09.05.1 0l2.02-4.94q.01-.03.05-.04H17\"></svg>", !1, !0, !1), PK = /*#__PURE__*/ m("<svg><rect width=18 height=18 x=3 y=3 rx=2></svg>", !1, !0, !1);
function FK(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [NK(), PK()];
	} }));
}
FK.displayName = "SquareActivity";
//#endregion
//#region src/icons/square-arrow-down-left.tsx
var IK = /*#__PURE__*/ m("<svg><rect width=18 height=18 x=3 y=3 rx=2></svg>", !1, !0, !1), LK = /*#__PURE__*/ m("<svg><path d=\"M15 15H9.3a.3.3 0 0 1-.3-.3V9\"></svg>", !1, !0, !1), RK = /*#__PURE__*/ m("<svg><path d=\"M14.5 9.5 9 15\"></svg>", !1, !0, !1);
function zK(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			IK(),
			LK(),
			RK()
		];
	} }));
}
zK.displayName = "SquareArrowDownLeft";
//#endregion
//#region src/icons/square-arrow-down-right.tsx
var BK = /*#__PURE__*/ m("<svg><path d=\"M19 3H5a2 2 0 0 0-2 2v14c0 1.1.9 2 2 2h14a2 2 0 0 0 2-2V5a2 2 0 0 0-2-2\"></svg>", !1, !0, !1), VK = /*#__PURE__*/ m("<svg><path d=\"M9 15h5.7a.3.3 0 0 0 .3-.3V9\"></svg>", !1, !0, !1), HK = /*#__PURE__*/ m("<svg><path d=\"M9.5 9.5 15 15\"></svg>", !1, !0, !1);
function UK(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			BK(),
			VK(),
			HK()
		];
	} }));
}
UK.displayName = "SquareArrowDownRight";
//#endregion
//#region src/icons/square-arrow-out-up-left.tsx
var WK = /*#__PURE__*/ m("<svg><path d=\"M3 9V3.5c0-.28.22-.5.5-.5H9\"></svg>", !1, !0, !1), GK = /*#__PURE__*/ m("<svg><path d=\"m4 4 8 8\"></svg>", !1, !0, !1), KK = /*#__PURE__*/ m("<svg><path d=\"M3 13v7.5c0 .28.22.5.5.5h17a.5.5 0 0 0 .5-.5v-17a.5.5 0 0 0-.5-.5H13\"></svg>", !1, !0, !1);
function qK(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			WK(),
			GK(),
			KK()
		];
	} }));
}
qK.displayName = "SquareArrowOutUpLeft";
//#endregion
//#region src/icons/square-arrow-out-up-right.tsx
var JK = /*#__PURE__*/ m("<svg><path d=\"M21 13v7.5a.5.5 0 0 1-.5.5h-17a.5.5 0 0 1-.5-.5v-17c0-.28.22-.5.5-.5H11\"></svg>", !1, !0, !1), YK = /*#__PURE__*/ m("<svg><path d=\"M15 3h5.5c.28 0 .5.22.5.5V9\"></svg>", !1, !0, !1), XK = /*#__PURE__*/ m("<svg><path d=\"m12 12 8-8\"></svg>", !1, !0, !1);
function ZK(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			JK(),
			YK(),
			XK()
		];
	} }));
}
ZK.displayName = "SquareArrowOutUpRight";
//#endregion
//#region src/icons/square-arrow-up-left.tsx
var QK = /*#__PURE__*/ m("<svg><path d=\"m10 10 5 5\"></svg>", !1, !0, !1), $K = /*#__PURE__*/ m("<svg><path d=\"M20.5 21h-17a.5.5 0 0 1-.5-.5v-17c0-.28.22-.5.5-.5h17c.28 0 .5.22.5.5v17a.5.5 0 0 1-.5.5\"></svg>", !1, !0, !1), eq = /*#__PURE__*/ m("<svg><path d=\"M9 15V9.5c0-.28.22-.5.5-.5H15\"></svg>", !1, !0, !1);
function tq(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			QK(),
			$K(),
			eq()
		];
	} }));
}
tq.displayName = "SquareArrowUpLeft";
//#endregion
//#region src/icons/square-arrow-up-right.tsx
var nq = /*#__PURE__*/ m("<svg><path d=\"M9 9h5.7c.17 0 .3.13.3.3V15\"></svg>", !1, !0, !1), rq = /*#__PURE__*/ m("<svg><path d=\"m9 15 5-5\"></svg>", !1, !0, !1), iq = /*#__PURE__*/ m("<svg><path d=\"M20.5 21h-17a.5.5 0 0 1-.5-.5v-17c0-.28.22-.5.5-.5h17c.28 0 .5.22.5.5v17a.5.5 0 0 1-.5.5\"></svg>", !1, !0, !1);
function aq(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			nq(),
			rq(),
			iq()
		];
	} }));
}
aq.displayName = "SquareArrowUpRight";
//#endregion
//#region src/icons/square-chart-gantt.tsx
var oq = /*#__PURE__*/ m("<svg><path d=\"M5 21h14a2 2 0 0 0 2-2V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14c0 1.1.9 2 2 2Z\"></svg>", !1, !0, !1), sq = /*#__PURE__*/ m("<svg><path d=\"M9 8h7\"></svg>", !1, !0, !1), cq = /*#__PURE__*/ m("<svg><path d=\"M8 12h6\"></svg>", !1, !0, !1), lq = /*#__PURE__*/ m("<svg><path d=\"M11 16h5\"></svg>", !1, !0, !1);
function uq(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			oq(),
			sq(),
			cq(),
			lq()
		];
	} }));
}
uq.displayName = "SquareChartGantt";
//#endregion
//#region src/icons/square-chevron-down.tsx
var dq = /*#__PURE__*/ m("<svg><path d=\"m8 10 3.76 3.9c.13.13.35.13.48 0L16 10\"></svg>", !1, !0, !1), fq = /*#__PURE__*/ m("<svg><rect width=18 height=18 x=3 y=3 rx=1.5></svg>", !1, !0, !1);
function pq(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [dq(), fq()];
	} }));
}
pq.displayName = "SquareChevronDown";
//#endregion
//#region src/icons/square-chevron-left.tsx
var mq = /*#__PURE__*/ m("<svg><path d=\"m14 16-3.65-3.65a.5.5 0 0 1 0-.7L14 8\"></svg>", !1, !0, !1), hq = /*#__PURE__*/ m("<svg><path d=\"M3 20V4a1 1 0 0 1 1-1h16a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1\"></svg>", !1, !0, !1);
function gq(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [mq(), hq()];
	} }));
}
gq.displayName = "SquareChevronLeft";
//#endregion
//#region src/icons/square-chevron-right.tsx
var _q = /*#__PURE__*/ m("<svg><path d=\"m10 16 3.85-3.65c.2-.2.2-.5 0-.7L10 8\"></svg>", !1, !0, !1), vq = /*#__PURE__*/ m("<svg><path d=\"M21 20V4a1 1 0 0 0-1-1H4a1 1 0 0 0-1 1v16a1 1 0 0 0 1 1h16a1 1 0 0 0 1-1\"></svg>", !1, !0, !1);
function yq(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [_q(), vq()];
	} }));
}
yq.displayName = "SquareChevronRight";
//#endregion
//#region src/icons/square-chevron-up.tsx
var bq = /*#__PURE__*/ m("<svg><path d=\"m8 14 3.65-3.65c.2-.2.5-.2.7 0L16 14\"></svg>", !1, !0, !1), xq = /*#__PURE__*/ m("<svg><rect width=18 height=18 x=3 y=3 rx=1></svg>", !1, !0, !1);
function Sq(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [bq(), xq()];
	} }));
}
Sq.displayName = "SquareChevronUp";
//#endregion
//#region src/icons/square-code.tsx
var Cq = /*#__PURE__*/ m("<svg><path d=\"m14 9 2.97 2.93a.1.1 0 0 1 0 .14L14 15\"></svg>", !1, !0, !1), wq = /*#__PURE__*/ m("<svg><path d=\"m10 9-2.97 2.93a.1.1 0 0 0 0 .14L10 15\"></svg>", !1, !0, !1), Tq = /*#__PURE__*/ m("<svg><rect width=18 height=18 x=3 y=3 rx=2></svg>", !1, !0, !1);
function Eq(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			Cq(),
			wq(),
			Tq()
		];
	} }));
}
Eq.displayName = "SquareCode";
//#endregion
//#region src/icons/square-sigma.tsx
var Dq = /*#__PURE__*/ m("<svg><rect width=18 height=18 x=3 y=3 rx=2></svg>", !1, !0, !1), Oq = /*#__PURE__*/ m("<svg><path d=\"M16 8.5V8a1 1 0 0 0-1-1H8.1a.05.05 0 0 0-.04.08l3.24 4.63a.5.5 0 0 1 0 .58l-3.24 4.63q-.03.06.04.08H15a1 1 0 0 0 1-1v-.5\"></svg>", !1, !0, !1);
function kq(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [Dq(), Oq()];
	} }));
}
kq.displayName = "SquareSigma";
//#endregion
//#region src/icons/square-terminal.tsx
var Aq = /*#__PURE__*/ m("<svg><path d=\"m7 7 1.98 1.95q.04.05 0 .1L7 11\"></svg>", !1, !0, !1), jq = /*#__PURE__*/ m("<svg><path d=\"M11 13h4\"></svg>", !1, !0, !1), Mq = /*#__PURE__*/ m("<svg><rect width=18 height=18 x=3 y=3 rx=2></svg>", !1, !0, !1);
function Nq(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			Aq(),
			jq(),
			Mq()
		];
	} }));
}
Nq.displayName = "SquareTerminal";
//#endregion
//#region src/icons/square-user.tsx
var Pq = /*#__PURE__*/ m("<svg><path d=\"M12 15a4 4 0 1 0 0-8 4 4 0 0 0 0 8\"></svg>", !1, !0, !1), Fq = /*#__PURE__*/ m("<svg><path d=\"M18 20c0-2.76-2.69-5-6-5s-6 2.24-6 5\"></svg>", !1, !0, !1), Iq = /*#__PURE__*/ m("<svg><rect width=18 height=18 x=3 y=3 rx=2></svg>", !1, !0, !1);
function Lq(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			Pq(),
			Fq(),
			Iq()
		];
	} }));
}
Lq.displayName = "SquareUser";
//#endregion
//#region src/icons/square-x.tsx
var Rq = /*#__PURE__*/ m("<svg><rect width=18 height=18 x=3 y=3 rx=2></svg>", !1, !0, !1), zq = /*#__PURE__*/ m("<svg><path d=\"m9 9 6 6\"></svg>", !1, !0, !1), Bq = /*#__PURE__*/ m("<svg><path d=\"m15 9-6 6\"></svg>", !1, !0, !1);
function Vq(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			Rq(),
			zq(),
			Bq()
		];
	} }));
}
Vq.displayName = "SquareX";
//#endregion
//#region src/icons/square.tsx
var Hq = /*#__PURE__*/ m("<svg><path d=\"M20 3H4a1 1 0 0 0-1 1v16a1 1 0 0 0 1 1h16a1 1 0 0 0 1-1V4a1 1 0 0 0-1-1\"></svg>", !1, !0, !1);
function Uq(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return Hq();
	} }));
}
Uq.displayName = "Square";
//#endregion
//#region src/icons/star.tsx
var Wq = /*#__PURE__*/ m("<svg><path d=\"M11.95 2.15a.05.05 0 0 1 .1 0l2.4 7.42q.02.03.06.03h7.8c.05 0 .07.06.03.1l-6.31 4.58-.02.05 2.4 7.42a.05.05 0 0 1-.07.06l-6.31-4.59h-.06l-6.31 4.59a.05.05 0 0 1-.08-.06L8 14.33q0-.03-.02-.05l-6.3-4.59a.05.05 0 0 1 .02-.09h7.8q.04 0 .05-.03z\"></svg>", !1, !0, !1);
function Gq(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return Wq();
	} }));
}
Gq.displayName = "Star";
//#endregion
//#region src/icons/stop-circle.tsx
var Kq = /*#__PURE__*/ m("<svg><circle cx=12 cy=12 r=10></svg>", !1, !0, !1), qq = /*#__PURE__*/ m("<svg><rect width=6 height=6 x=9 y=9 rx=1></svg>", !1, !0, !1);
function Jq(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [Kq(), qq()];
	} }));
}
Jq.displayName = "StopCircle";
//#endregion
//#region src/icons/sun-dim.tsx
var Yq = /*#__PURE__*/ m("<svg><path d=\"M12 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8\"></svg>", !1, !0, !1), Xq = /*#__PURE__*/ m("<svg><circle cx=4 cy=12 r=0.5></svg>", !1, !0, !1), Zq = /*#__PURE__*/ m("<svg><circle cx=12 cy=4 r=0.5></svg>", !1, !0, !1), Qq = /*#__PURE__*/ m("<svg><circle cx=20 cy=12 r=0.5></svg>", !1, !0, !1), $q = /*#__PURE__*/ m("<svg><circle cx=12 cy=20 r=0.5></svg>", !1, !0, !1), eJ = /*#__PURE__*/ m("<svg><circle cx=6 cy=18 r=0.5></svg>", !1, !0, !1), tJ = /*#__PURE__*/ m("<svg><circle cx=6 cy=6 r=0.5></svg>", !1, !0, !1), nJ = /*#__PURE__*/ m("<svg><circle cx=18 cy=6 r=0.5></svg>", !1, !0, !1), rJ = /*#__PURE__*/ m("<svg><circle cx=18 cy=18 r=0.5></svg>", !1, !0, !1);
function iJ(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			Yq(),
			Xq(),
			Zq(),
			Qq(),
			$q(),
			eJ(),
			tJ(),
			nJ(),
			rJ()
		];
	} }));
}
iJ.displayName = "SunDim";
//#endregion
//#region src/icons/sun-moon.tsx
var aJ = /*#__PURE__*/ m("<svg><path d=\"M9.05 21c3.08 0 5.33-2.26 5.94-5.22.08-.41-.28-.77-.7-.75-5.73.23-5.68-3.17-5.36-5.3.06-.4-.26-.78-.67-.72A6 6 0 0 0 3 14.98 6.04 6.04 0 0 0 9.05 21\"></svg>", !1, !0, !1), oJ = /*#__PURE__*/ m("<svg><path d=\"M15.97 12C15.8 10 15 8.07 12 8\"></svg>", !1, !0, !1), sJ = /*#__PURE__*/ m("<svg><path d=\"M12 4V2\"></svg>", !1, !0, !1), cJ = /*#__PURE__*/ m("<svg><path d=\"M20 12h2\"></svg>", !1, !0, !1), lJ = /*#__PURE__*/ m("<svg><path d=\"M18 6.5 19.5 5\"></svg>", !1, !0, !1);
function uJ(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			aJ(),
			oJ(),
			sJ(),
			cJ(),
			lJ()
		];
	} }));
}
uJ.displayName = "SunMoon";
//#endregion
//#region src/icons/sun.tsx
var dJ = /*#__PURE__*/ m("<svg><circle cx=12 cy=12 r=4></svg>", !1, !0, !1), fJ = /*#__PURE__*/ m("<svg><path d=\"M12 4V2\"></svg>", !1, !0, !1), pJ = /*#__PURE__*/ m("<svg><path d=\"M12 20v2\"></svg>", !1, !0, !1), mJ = /*#__PURE__*/ m("<svg><path d=\"M4 12H2\"></svg>", !1, !0, !1), hJ = /*#__PURE__*/ m("<svg><path d=\"M20 12h2\"></svg>", !1, !0, !1), gJ = /*#__PURE__*/ m("<svg><path d=\"M6.5 5.5 5 4\"></svg>", !1, !0, !1), _J = /*#__PURE__*/ m("<svg><path d=\"M17.5 5.5 19 4\"></svg>", !1, !0, !1), vJ = /*#__PURE__*/ m("<svg><path d=\"M18.5 18.5 20 20\"></svg>", !1, !0, !1), yJ = /*#__PURE__*/ m("<svg><path d=\"m4 20 1.5-1.5\"></svg>", !1, !0, !1);
function bJ(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			dJ(),
			fJ(),
			pJ(),
			mJ(),
			hJ(),
			gJ(),
			_J(),
			vJ(),
			yJ()
		];
	} }));
}
bJ.displayName = "Sun";
//#endregion
//#region src/icons/swap-horizontal.tsx
var xJ = /*#__PURE__*/ m("<svg><path d=\"M8 3 4.13 6.8c-.17.11-.17.29 0 .4L8 11\"></svg>", !1, !0, !1), SJ = /*#__PURE__*/ m("<svg><path d=\"M6 7h14\"></svg>", !1, !0, !1), CJ = /*#__PURE__*/ m("<svg><path d=\"m16 13 3.65 3.65c.2.2.2.5 0 .7L16 21\"></svg>", !1, !0, !1), wJ = /*#__PURE__*/ m("<svg><path d=\"M4 17h14\"></svg>", !1, !0, !1);
function TJ(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			xJ(),
			SJ(),
			CJ(),
			wJ()
		];
	} }));
}
TJ.displayName = "SwapHorizontal";
//#endregion
//#region src/icons/swap-vertical.tsx
var EJ = /*#__PURE__*/ m("<svg><path d=\"M7 4v14\"></svg>", !1, !0, !1), DJ = /*#__PURE__*/ m("<svg><path d=\"m3 16 3.65 3.65c.2.2.5.2.7 0L11 16\"></svg>", !1, !0, !1), OJ = /*#__PURE__*/ m("<svg><path d=\"m13 8 3.65-3.65c.2-.2.5-.2.7 0L21 8\"></svg>", !1, !0, !1), kJ = /*#__PURE__*/ m("<svg><path d=\"M17 6v14\"></svg>", !1, !0, !1);
function AJ(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			EJ(),
			DJ(),
			OJ(),
			kJ()
		];
	} }));
}
AJ.displayName = "SwapVertical";
//#endregion
//#region src/icons/table-properties.tsx
var jJ = /*#__PURE__*/ m("<svg><rect width=18 height=18 x=3 y=3 rx=2></svg>", !1, !0, !1), MJ = /*#__PURE__*/ m("<svg><path d=\"M3 9h18\"></svg>", !1, !0, !1), NJ = /*#__PURE__*/ m("<svg><path d=\"M3 15h18\"></svg>", !1, !0, !1), PJ = /*#__PURE__*/ m("<svg><path d=\"M15 3v18\"></svg>", !1, !0, !1);
function FJ(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			jJ(),
			MJ(),
			NJ(),
			PJ()
		];
	} }));
}
FJ.displayName = "TableProperties";
//#endregion
//#region src/icons/tablet.tsx
var IJ = /*#__PURE__*/ m("<svg><rect width=16 height=20 x=4 y=2 rx=2></svg>", !1, !0, !1), LJ = /*#__PURE__*/ m("<svg><path d=\"M12.01 19z\"></svg>", !1, !0, !1);
function RJ(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [IJ(), LJ()];
	} }));
}
RJ.displayName = "Tablet";
//#endregion
//#region src/icons/tag-check.tsx
var zJ = /*#__PURE__*/ m("<svg><path d=\"m16 6-4.24-3.72a1 1 0 0 0-.69-.28H3a1 1 0 0 0-1 1v8.57a1 1 0 0 0 .31.73l9.49 9.01a1 1 0 0 0 1.41-.04L17.27 17\"></svg>", !1, !0, !1), BJ = /*#__PURE__*/ m("<svg><path d=\"M6.5 7a.5.5 0 1 0 0-1 .5.5 0 0 0 0 1\"></svg>", !1, !0, !1), VJ = /*#__PURE__*/ m("<svg><path d=\"m14 10.12 1.98 1.98q.14.12.28 0L20 8\"></svg>", !1, !0, !1);
function HJ(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			zJ(),
			BJ(),
			VJ()
		];
	} }));
}
HJ.displayName = "TagCheck";
//#endregion
//#region src/icons/tag-minus.tsx
var UJ = /*#__PURE__*/ m("<svg><path d=\"m16 6-4.24-3.72a1 1 0 0 0-.69-.28H3a1 1 0 0 0-1 1v8.57a1 1 0 0 0 .31.73l9.49 9.01a1 1 0 0 0 1.41-.04L17.27 17\"></svg>", !1, !0, !1), WJ = /*#__PURE__*/ m("<svg><path d=\"M6.5 7a.5.5 0 1 0 0-1 .5.5 0 0 0 0 1\"></svg>", !1, !0, !1), GJ = /*#__PURE__*/ m("<svg><path d=\"M16 11h6\"></svg>", !1, !0, !1);
function KJ(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			UJ(),
			WJ(),
			GJ()
		];
	} }));
}
KJ.displayName = "TagMinus";
//#endregion
//#region src/icons/tag-plus.tsx
var qJ = /*#__PURE__*/ m("<svg><path d=\"m16 6-4.24-3.72a1 1 0 0 0-.69-.28H3a1 1 0 0 0-1 1v8.57a1 1 0 0 0 .31.73l9.49 9.01a1 1 0 0 0 1.41-.04L17.27 17\"></svg>", !1, !0, !1), JJ = /*#__PURE__*/ m("<svg><path d=\"M6.5 7a.5.5 0 1 0 0-1 .5.5 0 0 0 0 1\"></svg>", !1, !0, !1), YJ = /*#__PURE__*/ m("<svg><path d=\"M19 8v6\"></svg>", !1, !0, !1), XJ = /*#__PURE__*/ m("<svg><path d=\"M16 11h6\"></svg>", !1, !0, !1);
function ZJ(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			qJ(),
			JJ(),
			YJ(),
			XJ()
		];
	} }));
}
ZJ.displayName = "TagPlus";
//#endregion
//#region src/icons/tag-x.tsx
var QJ = /*#__PURE__*/ m("<svg><path d=\"m16 6-4.24-3.72a1 1 0 0 0-.69-.28H3a1 1 0 0 0-1 1v8.57a1 1 0 0 0 .31.73l9.49 9.01a1 1 0 0 0 1.41-.04L17.27 17\"></svg>", !1, !0, !1), $J = /*#__PURE__*/ m("<svg><path d=\"M6.5 7a.5.5 0 1 0 0-1 .5.5 0 0 0 0 1\"></svg>", !1, !0, !1), eY = /*#__PURE__*/ m("<svg><path d=\"m17 13 4-4\"></svg>", !1, !0, !1), tY = /*#__PURE__*/ m("<svg><path d=\"m17 9 4 4\"></svg>", !1, !0, !1);
function nY(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			QJ(),
			$J(),
			eY(),
			tY()
		];
	} }));
}
nY.displayName = "TagX";
//#endregion
//#region src/icons/tags.tsx
var rY = /*#__PURE__*/ m("<svg><path d=\"M7 9.33V2.77c0-.43.34-.77.77-.77h6.18q.3 0 .53.21l7.28 6.92c.3.3.32.78.03 1.08l-6.2 6.55c-.3.3-.78.32-1.08.03l-7.27-6.9A.8.8 0 0 1 7 9.33\"></svg>", !1, !0, !1), iY = /*#__PURE__*/ m("<svg><path d=\"M10.5 6a.5.5 0 1 0 0-1 .5.5 0 0 0 0 1\"></svg>", !1, !0, !1), aY = /*#__PURE__*/ m("<svg><path d=\"M3 8v3.17a2 2 0 0 0 .59 1.42l7.4 7.4a2 2 0 0 0 2.3.37L14 20\"></svg>", !1, !0, !1);
function oY(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			rY(),
			iY(),
			aY()
		];
	} }));
}
oY.displayName = "Tags";
//#endregion
//#region src/icons/target.tsx
var sY = /*#__PURE__*/ m("<svg><circle cx=12 cy=12 r=10></svg>", !1, !0, !1), cY = /*#__PURE__*/ m("<svg><circle cx=12 cy=12 r=6></svg>", !1, !0, !1), lY = /*#__PURE__*/ m("<svg><circle cx=12 cy=12 r=2></svg>", !1, !0, !1);
function uY(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			sY(),
			cY(),
			lY()
		];
	} }));
}
uY.displayName = "Target";
//#endregion
//#region src/icons/terminal.tsx
var dY = /*#__PURE__*/ m("<svg><path d=\"m4 5 5.86 5.86a.2.2 0 0 1 0 .28L4 17\"></svg>", !1, !0, !1), fY = /*#__PURE__*/ m("<svg><path d=\"M12 19h8\"></svg>", !1, !0, !1);
function pY(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [dY(), fY()];
	} }));
}
pY.displayName = "Terminal";
//#endregion
//#region src/icons/test-tube-diagonal.tsx
var mY = /*#__PURE__*/ m("<svg><path d=\"M20.14 7.4 7.4 20.15c-1.07 1.07-2.72 1.14-3.7.17-.98-.98-.9-2.63.16-3.7L16.6 3.87\"></svg>", !1, !0, !1), hY = /*#__PURE__*/ m("<svg><path d=\"m16.53 2.39 4.95 4.95\"></svg>", !1, !0, !1), gY = /*#__PURE__*/ m("<svg><path d=\"M6 15h6\"></svg>", !1, !0, !1);
function _Y(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			mY(),
			hY(),
			gY()
		];
	} }));
}
_Y.displayName = "TestTubeDiagonal";
//#endregion
//#region src/icons/test-tube.tsx
var vY = /*#__PURE__*/ m("<svg><path d=\"M14.5 3v16.5a2.5 2.5 0 0 1-5 0V3\"></svg>", !1, !0, !1), yY = /*#__PURE__*/ m("<svg><path d=\"M8.5 2h7\"></svg>", !1, !0, !1), bY = /*#__PURE__*/ m("<svg><path d=\"M10 14h4\"></svg>", !1, !0, !1);
function xY(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			vY(),
			yY(),
			bY()
		];
	} }));
}
xY.displayName = "TestTube";
//#endregion
//#region src/icons/thumbs-down.tsx
var SY = /*#__PURE__*/ m("<svg><path d=\"M17 14h4a1 1 0 0 0 1-1V3a1 1 0 0 0-1-1h-4m0 12h-.26a1 1 0 0 0-.96.7l-2.16 6.93a.4.4 0 0 1-.48.24 4.1 4.1 0 0 1-2.66-3.4l-.4-3.66a.9.9 0 0 0-.9-.81h-6a1 1 0 0 1-.99-1.16l1.67-10A1 1 0 0 1 4.85 2H17m0 12V2\"></svg>", !1, !0, !1);
function CY(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return SY();
	} }));
}
CY.displayName = "ThumbsDown";
//#endregion
//#region src/icons/thumbs-up.tsx
var wY = /*#__PURE__*/ m("<svg><path d=\"M7 10H3a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h4m0-12h.26a1 1 0 0 0 .96-.7l2.16-6.93c.07-.2.29-.31.48-.24a4.1 4.1 0 0 1 2.66 3.4l.4 3.66a.9.9 0 0 0 .9.81h6a1 1 0 0 1 .99 1.16l-1.67 10a1 1 0 0 1-.99.84H7m0-12v12\"></svg>", !1, !0, !1);
function TY(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return wY();
	} }));
}
TY.displayName = "ThumbsUp";
//#endregion
//#region src/icons/ticket.tsx
var EY = /*#__PURE__*/ m("<svg><path d=\"M2 9V7c0-1.1.9-2 2-2h16a2 2 0 0 1 2 2v2M2 15v2c0 1.1.9 2 2 2h16a2 2 0 0 0 2-2v-2\"></svg>", !1, !0, !1), DY = /*#__PURE__*/ m("<svg><path d=\"M2 15a3 3 0 1 0 0-6\"></svg>", !1, !0, !1), OY = /*#__PURE__*/ m("<svg><path d=\"M22 15a3 3 0 1 1 0-6\"></svg>", !1, !0, !1), kY = /*#__PURE__*/ m("<svg><path d=\"M13 5v3m0 11v-2m0-5v1\"></svg>", !1, !0, !1);
function AY(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			EY(),
			DY(),
			OY(),
			kY()
		];
	} }));
}
AY.displayName = "Ticket";
//#endregion
//#region src/icons/timer-off.tsx
var jY = /*#__PURE__*/ m("<svg><path d=\"M12 6a8 8 0 0 1 8 8\"></svg>", !1, !0, !1), MY = /*#__PURE__*/ m("<svg><path d=\"M7 7.75A7.99 7.99 0 0 0 12 22a8 8 0 0 0 6.25-3\"></svg>", !1, !0, !1), NY = /*#__PURE__*/ m("<svg><path d=\"M10 2h4\"></svg>", !1, !0, !1), PY = /*#__PURE__*/ m("<svg><path d=\"m12 14 1-1\"></svg>", !1, !0, !1), FY = /*#__PURE__*/ m("<svg><path d=\"m2 2 20 20\"></svg>", !1, !0, !1);
function IY(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			jY(),
			MY(),
			NY(),
			PY(),
			FY()
		];
	} }));
}
IY.displayName = "TimerOff";
//#endregion
//#region src/icons/timer-reset.tsx
var LY = /*#__PURE__*/ m("<svg><path d=\"M4.5 17.5C5.72 20.35 8.7 22 12 22a8 8 0 1 0-7.94-9\"></svg>", !1, !0, !1), RY = /*#__PURE__*/ m("<svg><path d=\"M9 17H4.5a.5.5 0 0 0-.5.5V22\"></svg>", !1, !0, !1), zY = /*#__PURE__*/ m("<svg><path d=\"M10 2h4\"></svg>", !1, !0, !1), BY = /*#__PURE__*/ m("<svg><path d=\"M12 14v-4\"></svg>", !1, !0, !1);
function VY(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			LY(),
			RY(),
			zY(),
			BY()
		];
	} }));
}
VY.displayName = "TimerReset";
//#endregion
//#region src/icons/timer.tsx
var HY = /*#__PURE__*/ m("<svg><circle cx=12 cy=14 r=8></svg>", !1, !0, !1), UY = /*#__PURE__*/ m("<svg><path d=\"M10 2h4\"></svg>", !1, !0, !1), WY = /*#__PURE__*/ m("<svg><path d=\"m12 14 3-3\"></svg>", !1, !0, !1);
function GY(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			HY(),
			UY(),
			WY()
		];
	} }));
}
GY.displayName = "Timer";
//#endregion
//#region src/icons/trash-2.tsx
var KY = /*#__PURE__*/ m("<svg><path d=\"M3 6h2m0 0h3M5 6v14c0 1.1.9 2 2 2h10a2 2 0 0 0 2-2V6m2 0h-2m0 0h-3M8 6V4c0-1.1.9-2 2-2h4a2 2 0 0 1 2 2v2M8 6h8\"></svg>", !1, !0, !1), qY = /*#__PURE__*/ m("<svg><path d=\"M10 11v6\"></svg>", !1, !0, !1), JY = /*#__PURE__*/ m("<svg><path d=\"M14 11v6\"></svg>", !1, !0, !1);
function YY(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			KY(),
			qY(),
			JY()
		];
	} }));
}
YY.displayName = "Trash2";
//#endregion
//#region src/icons/trash.tsx
var XY = /*#__PURE__*/ m("<svg><path d=\"M3 6h2m16 0h-2M8 6V4c0-1.1.9-2 2-2h4a2 2 0 0 1 2 2v2M8 6h8M8 6H5m11 0h3M5 6v14c0 1.1.9 2 2 2h10a2 2 0 0 0 2-2V6\"></svg>", !1, !0, !1);
function ZY(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return XY();
	} }));
}
ZY.displayName = "Trash";
//#endregion
//#region src/icons/trophy.tsx
var QY = /*#__PURE__*/ m("<svg><path d=\"M12 15a6 6 0 0 1-6-6V3a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v6a6 6 0 0 1-6 6Z\"></svg>", !1, !0, !1), $Y = /*#__PURE__*/ m("<svg><path d=\"M18 4h1.5a2.5 2.5 0 0 1 0 5H18\"></svg>", !1, !0, !1), eX = /*#__PURE__*/ m("<svg><path d=\"M6 4H4.5a2.5 2.5 0 0 0 0 5H6\"></svg>", !1, !0, !1), tX = /*#__PURE__*/ m("<svg><path d=\"M4 22h16\"></svg>", !1, !0, !1), nX = /*#__PURE__*/ m("<svg><path d=\"M7 22v-2.5c0-.83.67-1.5 1.5-1.5s1.5-.67 1.5-1.5V15\"></svg>", !1, !0, !1), rX = /*#__PURE__*/ m("<svg><path d=\"M17 22v-2.5c0-.83-.67-1.5-1.5-1.5a1.5 1.5 0 0 1-1.5-1.5V15\"></svg>", !1, !0, !1);
function iX(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			QY(),
			$Y(),
			eX(),
			tX(),
			nX(),
			rX()
		];
	} }));
}
iX.displayName = "Trophy";
//#endregion
//#region src/icons/truck-electric.tsx
var aX = /*#__PURE__*/ m("<svg><path d=\"M7 20a2 2 0 1 0 0-4 2 2 0 0 0 0 4\"></svg>", !1, !0, !1), oX = /*#__PURE__*/ m("<svg><path d=\"M17 20a2 2 0 1 0 0-4 2 2 0 0 0 0 4\"></svg>", !1, !0, !1), sX = /*#__PURE__*/ m("<svg><path d=\"M5 18H4a2 2 0 0 1-2-2v-5m12 7V6a2 2 0 0 0-2-2H8\"></svg>", !1, !0, !1), cX = /*#__PURE__*/ m("<svg><path d=\"M4 2 2.13 5.74c-.05.1.04.2.14.17l2.51-.84c.1-.03.18.06.16.15L4 8.5\"></svg>", !1, !0, !1), lX = /*#__PURE__*/ m("<svg><path d=\"M9 18h6\"></svg>", !1, !0, !1), uX = /*#__PURE__*/ m("<svg><path d=\"M19 18h1a2 2 0 0 0 2-2v-3.54a2 2 0 0 0-.65-1.47l-3.78-3.46A2 2 0 0 0 16.22 7H14\"></svg>", !1, !0, !1);
function dX(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			aX(),
			oX(),
			sX(),
			cX(),
			lX(),
			uX()
		];
	} }));
}
dX.displayName = "TruckElectric";
//#endregion
//#region src/icons/truck.tsx
var fX = /*#__PURE__*/ m("<svg><circle cx=7 cy=18 r=2></svg>", !1, !0, !1), pX = /*#__PURE__*/ m("<svg><circle cx=17 cy=18 r=2></svg>", !1, !0, !1), mX = /*#__PURE__*/ m("<svg><path d=\"M5 18H4a2 2 0 0 1-2-2V6c0-1.1.9-2 2-2h8a2 2 0 0 1 2 2v12\"></svg>", !1, !0, !1), hX = /*#__PURE__*/ m("<svg><path d=\"M9 18h6\"></svg>", !1, !0, !1), gX = /*#__PURE__*/ m("<svg><path d=\"M19 18h1a2 2 0 0 0 2-2v-3.54a2 2 0 0 0-.65-1.47l-3.78-3.46A2 2 0 0 0 16.22 7H14\"></svg>", !1, !0, !1);
function _X(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			fX(),
			pX(),
			mX(),
			hX(),
			gX()
		];
	} }));
}
_X.displayName = "Truck";
//#endregion
//#region src/icons/tv.tsx
var vX = /*#__PURE__*/ m("<svg><rect width=20 height=15 x=2 y=7 rx=3></svg>", !1, !0, !1), yX = /*#__PURE__*/ m("<svg><path d=\"m8 2 4 5\"></svg>", !1, !0, !1), bX = /*#__PURE__*/ m("<svg><path d=\"m16 2-4 5\"></svg>", !1, !0, !1);
function xX(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			vX(),
			yX(),
			bX()
		];
	} }));
}
xX.displayName = "Tv";
//#endregion
//#region src/icons/undo-2.tsx
var SX = /*#__PURE__*/ m("<svg><path d=\"M4 9h10.5a5.5 5.5 0 1 1 0 11H12\"></svg>", !1, !0, !1), CX = /*#__PURE__*/ m("<svg><path d=\"M9 4 4.14 8.86a.2.2 0 0 0 0 .28L9 14\"></svg>", !1, !0, !1);
function wX(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [SX(), CX()];
	} }));
}
wX.displayName = "Undo2";
//#endregion
//#region src/icons/unlink.tsx
var TX = /*#__PURE__*/ m("<svg><path d=\"m16.46 20.21.68 2.13\"></svg>", !1, !0, !1), EX = /*#__PURE__*/ m("<svg><path d=\"m3.93 7.3-2.11-.75\"></svg>", !1, !0, !1), DX = /*#__PURE__*/ m("<svg><path d=\"m19.68 17.09 2.1.74\"></svg>", !1, !0, !1), OX = /*#__PURE__*/ m("<svg><path d=\"m7.15 4.17-.68-2.13\"></svg>", !1, !0, !1), kX = /*#__PURE__*/ m("<svg><path d=\"M12.95 4.46a5 5 0 1 1 7.07 7.08l-2.83 2.82a5 5 0 0 1-7.07 0\"></svg>", !1, !0, !1), AX = /*#__PURE__*/ m("<svg><path d=\"M11.54 20.02a5 5 0 1 1-7.08-7.07l2.83-2.83a5 5 0 0 1 7.07 0\"></svg>", !1, !0, !1);
function jX(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			TX(),
			EX(),
			DX(),
			OX(),
			kX(),
			AX()
		];
	} }));
}
jX.displayName = "Unlink";
//#endregion
//#region src/icons/upload.tsx
var MX = /*#__PURE__*/ m("<svg><path d=\"M3 14v5c0 1.1.9 2 2 2h14a2 2 0 0 0 2-2v-5\"></svg>", !1, !0, !1), NX = /*#__PURE__*/ m("<svg><path d=\"m7 8 4.65-4.65c.2-.2.5-.2.7 0L17 8\"></svg>", !1, !0, !1), PX = /*#__PURE__*/ m("<svg><path d=\"M12 4v11\"></svg>", !1, !0, !1);
function FX(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			MX(),
			NX(),
			PX()
		];
	} }));
}
FX.displayName = "Upload";
//#endregion
//#region src/icons/user-check.tsx
var IX = /*#__PURE__*/ m("<svg><circle cx=10 cy=8 r=5></svg>", !1, !0, !1), LX = /*#__PURE__*/ m("<svg><path d=\"M15 14.75A8 8 0 0 0 2 21\"></svg>", !1, !0, !1), RX = /*#__PURE__*/ m("<svg><path d=\"m16 19.33 1.6 1.34a.5.5 0 0 0 .72-.07L22 16\"></svg>", !1, !0, !1);
function zX(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			IX(),
			LX(),
			RX()
		];
	} }));
}
zX.displayName = "UserCheck";
//#endregion
//#region src/icons/user-cog.tsx
var BX = /*#__PURE__*/ m("<svg><path d=\"M12 13a5 5 0 1 0 0-10 5 5 0 0 0 0 10\"></svg>", !1, !0, !1), VX = /*#__PURE__*/ m("<svg><path d=\"M15.15 13.64A8 8 0 0 0 4 21\"></svg>", !1, !0, !1), HX = /*#__PURE__*/ m("<svg><circle cx=19 cy=19 r=2></svg>", !1, !0, !1), UX = /*#__PURE__*/ m("<svg><path d=\"M19 16v1\"></svg>", !1, !0, !1), WX = /*#__PURE__*/ m("<svg><path d=\"M19 21v1\"></svg>", !1, !0, !1), GX = /*#__PURE__*/ m("<svg><path d=\"M16 19h1\"></svg>", !1, !0, !1), KX = /*#__PURE__*/ m("<svg><path d=\"M21 19h1\"></svg>", !1, !0, !1), qX = /*#__PURE__*/ m("<svg><path d=\"m17 17 .5.5\"></svg>", !1, !0, !1), JX = /*#__PURE__*/ m("<svg><path d=\"m20.5 20.5.5.5\"></svg>", !1, !0, !1), YX = /*#__PURE__*/ m("<svg><path d=\"m17 21 .5-.5\"></svg>", !1, !0, !1), XX = /*#__PURE__*/ m("<svg><path d=\"m20.5 17.5.5-.5\"></svg>", !1, !0, !1);
function ZX(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			BX(),
			VX(),
			HX(),
			UX(),
			WX(),
			GX(),
			KX(),
			qX(),
			JX(),
			YX(),
			XX()
		];
	} }));
}
ZX.displayName = "UserCog";
//#endregion
//#region src/icons/user-lock.tsx
var QX = /*#__PURE__*/ m("<svg><path d=\"M11 12a5 5 0 1 0 0-10 5 5 0 0 0 0 10\"></svg>", !1, !0, !1), $X = /*#__PURE__*/ m("<svg><path d=\"M14.15 12.64A8 8 0 0 0 3 20\"></svg>", !1, !0, !1), eZ = /*#__PURE__*/ m("<svg><path d=\"M21.61 18H15.4c-.22 0-.39.16-.39.36v3.28c0 .2.17.36.39.36h6.22c.22 0 .39-.16.39-.36v-3.28c0-.2-.17-.36-.39-.36Z\"></svg>", !1, !0, !1), tZ = /*#__PURE__*/ m("<svg><path d=\"M17 18v-1.33c0-.92.67-1.67 1.5-1.67s1.5.75 1.5 1.67V18\"></svg>", !1, !0, !1);
function nZ(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			QX(),
			$X(),
			eZ(),
			tZ()
		];
	} }));
}
nZ.displayName = "UserLock";
//#endregion
//#region src/icons/user-minus.tsx
var rZ = /*#__PURE__*/ m("<svg><path d=\"M12 13a5 5 0 1 0 0-10 5 5 0 0 0 0 10\"></svg>", !1, !0, !1), iZ = /*#__PURE__*/ m("<svg><path d=\"M15.15 13.64A8 8 0 0 0 4 21\"></svg>", !1, !0, !1), aZ = /*#__PURE__*/ m("<svg><path d=\"M16 19h6\"></svg>", !1, !0, !1);
function oZ(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			rZ(),
			iZ(),
			aZ()
		];
	} }));
}
oZ.displayName = "UserMinus";
//#endregion
//#region src/icons/user-plus.tsx
var sZ = /*#__PURE__*/ m("<svg><path d=\"M12 13a5 5 0 1 0 0-10 5 5 0 0 0 0 10\"></svg>", !1, !0, !1), cZ = /*#__PURE__*/ m("<svg><path d=\"M15.15 13.64A8 8 0 0 0 4 21\"></svg>", !1, !0, !1), lZ = /*#__PURE__*/ m("<svg><path d=\"M16 19h6\"></svg>", !1, !0, !1), uZ = /*#__PURE__*/ m("<svg><path d=\"M19 16v6\"></svg>", !1, !0, !1);
function dZ(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			sZ(),
			cZ(),
			lZ(),
			uZ()
		];
	} }));
}
dZ.displayName = "UserPlus";
//#endregion
//#region src/icons/user-search.tsx
var fZ = /*#__PURE__*/ m("<svg><path d=\"M12 13a5 5 0 1 0 0-10 5 5 0 0 0 0 10\"></svg>", !1, !0, !1), pZ = /*#__PURE__*/ m("<svg><path d=\"M15.15 13.64A8 8 0 0 0 4 21\"></svg>", !1, !0, !1), mZ = /*#__PURE__*/ m("<svg><circle cx=19 cy=19 r=2></svg>", !1, !0, !1), hZ = /*#__PURE__*/ m("<svg><path d=\"M20.5 20.5 22 22\"></svg>", !1, !0, !1);
function gZ(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			fZ(),
			pZ(),
			mZ(),
			hZ()
		];
	} }));
}
gZ.displayName = "UserSearch";
//#endregion
//#region src/icons/user-x.tsx
var _Z = /*#__PURE__*/ m("<svg><path d=\"M12 13a5 5 0 1 0 0-10 5 5 0 0 0 0 10\"></svg>", !1, !0, !1), vZ = /*#__PURE__*/ m("<svg><path d=\"M15.15 13.64A8 8 0 0 0 4 21\"></svg>", !1, !0, !1), yZ = /*#__PURE__*/ m("<svg><path d=\"m17 17 5 5\"></svg>", !1, !0, !1), bZ = /*#__PURE__*/ m("<svg><path d=\"m17 22 5-5\"></svg>", !1, !0, !1);
function xZ(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			_Z(),
			vZ(),
			yZ(),
			bZ()
		];
	} }));
}
xZ.displayName = "UserX";
//#endregion
//#region src/icons/user.tsx
var SZ = /*#__PURE__*/ m("<svg><circle cx=12 cy=8 r=5></svg>", !1, !0, !1), CZ = /*#__PURE__*/ m("<svg><path d=\"M20 21a8 8 0 1 0-16 0\"></svg>", !1, !0, !1);
function wZ(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [SZ(), CZ()];
	} }));
}
wZ.displayName = "User";
//#endregion
//#region src/icons/users-shield.tsx
var TZ = /*#__PURE__*/ m("<svg><path d=\"M11 12a5 5 0 1 0 0-10 5 5 0 0 0 0 10\"></svg>", !1, !0, !1), EZ = /*#__PURE__*/ m("<svg><path d=\"M14.15 12.64A8 8 0 0 0 3 20\"></svg>", !1, !0, !1), DZ = /*#__PURE__*/ m("<svg><path d=\"M16 16.12q0-.08.09-.08c.91 0 1.8-.29 2.54-.8l.3-.22q.07-.04.14 0l.3.21c.73.52 1.63.8 2.54.8q.08 0 .09.09v2.36A3.7 3.7 0 0 1 19 22a3.7 3.7 0 0 1-3-3.52z\"></svg>", !1, !0, !1);
function OZ(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			TZ(),
			EZ(),
			DZ()
		];
	} }));
}
OZ.displayName = "UsersShield";
//#endregion
//#region src/icons/users.tsx
var kZ = /*#__PURE__*/ m("<svg><circle cx=10 cy=8 r=5></svg>", !1, !0, !1), AZ = /*#__PURE__*/ m("<svg><path d=\"M18 21a8 8 0 1 0-16 0\"></svg>", !1, !0, !1), jZ = /*#__PURE__*/ m("<svg><path d=\"M18 4c.83 1.33 2 4.9 0 8.5\"></svg>", !1, !0, !1), MZ = /*#__PURE__*/ m("<svg><path d=\"M18 12.5c1.5 1.33 4.4 4.9 4 8.5\"></svg>", !1, !0, !1);
function NZ(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			kZ(),
			AZ(),
			jZ(),
			MZ()
		];
	} }));
}
NZ.displayName = "Users";
//#endregion
//#region src/icons/van.tsx
var PZ = /*#__PURE__*/ m("<svg><path d=\"M7 20a2 2 0 1 0 0-4 2 2 0 0 0 0 4\"></svg>", !1, !0, !1), FZ = /*#__PURE__*/ m("<svg><path d=\"M17 20a2 2 0 1 0 0-4 2 2 0 0 0 0 4\"></svg>", !1, !0, !1), IZ = /*#__PURE__*/ m("<svg><path d=\"M5 18H4c-1.1 0-2-.77-2-1.71V7.7C2 6.77 2.9 6 4 6h11.56a2 2 0 0 1 1.9 1.37L19 12\"></svg>", !1, !0, !1), LZ = /*#__PURE__*/ m("<svg><path d=\"M9 18h6\"></svg>", !1, !0, !1), RZ = /*#__PURE__*/ m("<svg><path d=\"M19.55 18H20a2 2 0 0 0 2-2v-.7a3 3 0 0 0-.83-2.08l-.28-.3a3 3 0 0 0-2.17-.92H14a1 1 0 0 1-1-1V6\"></svg>", !1, !0, !1);
function zZ(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			PZ(),
			FZ(),
			IZ(),
			LZ(),
			RZ()
		];
	} }));
}
zZ.displayName = "Van";
//#endregion
//#region src/icons/video-camera.tsx
var BZ = /*#__PURE__*/ m("<svg><path d=\"M14.21 7H4.8a.77.77 0 0 0-.79.75v7.5c0 .41.35.75.79.75h9.42c.44 0 .79-.34.79-.75v-7.5a.77.77 0 0 0-.79-.75Z\"></svg>", !1, !0, !1), VZ = /*#__PURE__*/ m("<svg><path d=\"m15 12.1 3.7 1.8c.56.27 1.3-.02 1.3-.5V9.6c0-.48-.74-.77-1.3-.5L15 10.9\"></svg>", !1, !0, !1), HZ = /*#__PURE__*/ m("<svg><path d=\"m7 21 2.14-3.57a1 1 0 0 1 1.72 0L13 21\"></svg>", !1, !0, !1), UZ = /*#__PURE__*/ m("<svg><circle cx=6.5 cy=3.5 r=1.5></svg>", !1, !0, !1), WZ = /*#__PURE__*/ m("<svg><circle cx=11.5 cy=3.5 r=1.5></svg>", !1, !0, !1);
function GZ(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			BZ(),
			VZ(),
			HZ(),
			UZ(),
			WZ()
		];
	} }));
}
GZ.displayName = "VideoCamera";
//#endregion
//#region src/icons/video.tsx
var KZ = /*#__PURE__*/ m("<svg><rect width=14 height=12 x=2 y=6 rx=1></svg>", !1, !0, !1), qZ = /*#__PURE__*/ m("<svg><path d=\"m16 13 4.45 2.96a1 1 0 0 0 1.55-.83V8.87a1 1 0 0 0-1.55-.83L16 11\"></svg>", !1, !0, !1);
function JZ(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [KZ(), qZ()];
	} }));
}
JZ.displayName = "Video";
//#endregion
//#region src/icons/volume-1.tsx
var YZ = /*#__PURE__*/ m("<svg><path d=\"M2 15.57V8.43a1 1 0 0 1 1-1h4.21a1 1 0 0 0 .62-.21l3.36-2.6a.5.5 0 0 1 .81.4V19.1a.5.5 0 0 1-.76.43l-4.55-2.81a1 1 0 0 0-.53-.15H3a1 1 0 0 1-1-1\"></svg>", !1, !0, !1), XZ = /*#__PURE__*/ m("<svg><path d=\"M17 7c1.17 1.33 2.8 5.2 0 10\"></svg>", !1, !0, !1);
function ZZ(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [YZ(), XZ()];
	} }));
}
ZZ.displayName = "Volume1";
//#endregion
//#region src/icons/volume-2.tsx
var QZ = /*#__PURE__*/ m("<svg><path d=\"M2 15V9a1 1 0 0 1 1-1h3.67a1 1 0 0 0 .6-.2l2.93-2.2a.5.5 0 0 1 .8.4v12.12a.5.5 0 0 1-.76.43l-4-2.4a1 1 0 0 0-.52-.15H3a1 1 0 0 1-1-1\"></svg>", !1, !0, !1), $Z = /*#__PURE__*/ m("<svg><path d=\"M16 9c.83 1 2 3.6 0 6\"></svg>", !1, !0, !1), eQ = /*#__PURE__*/ m("<svg><path d=\"M19 5c2.33 2.33 5.6 8.4 0 14\"></svg>", !1, !0, !1);
function tQ(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			QZ(),
			$Z(),
			eQ()
		];
	} }));
}
tQ.displayName = "Volume2";
//#endregion
//#region src/icons/volume-off.tsx
var nQ = /*#__PURE__*/ m("<svg><path d=\"M7 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.72a1 1 0 0 1 .52.14l4 2.4a.5.5 0 0 0 .76-.42V12\"></svg>", !1, !0, !1), rQ = /*#__PURE__*/ m("<svg><path d=\"m10 5.75.2-.15a.5.5 0 0 1 .8.4v1\"></svg>", !1, !0, !1), iQ = /*#__PURE__*/ m("<svg><path d=\"M16 9a5 5 0 0 1 1.08 3.5\"></svg>", !1, !0, !1), aQ = /*#__PURE__*/ m("<svg><path d=\"M19 5c1.92 1.92 4.47 6.37 2.2 11\"></svg>", !1, !0, !1), oQ = /*#__PURE__*/ m("<svg><path d=\"m2 2 20 20\"></svg>", !1, !0, !1);
function sQ(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			nQ(),
			rQ(),
			iQ(),
			aQ(),
			oQ()
		];
	} }));
}
sQ.displayName = "VolumeOff";
//#endregion
//#region src/icons/volume-x.tsx
var cQ = /*#__PURE__*/ m("<svg><path d=\"M2 15.57V8.43a1 1 0 0 1 1-1h4.21a1 1 0 0 0 .62-.21l3.36-2.6a.5.5 0 0 1 .81.4V19.1a.5.5 0 0 1-.76.43l-4.55-2.81a1 1 0 0 0-.53-.15H3a1 1 0 0 1-1-1\"></svg>", !1, !0, !1), lQ = /*#__PURE__*/ m("<svg><path d=\"m16 9 6 6\"></svg>", !1, !0, !1), uQ = /*#__PURE__*/ m("<svg><path d=\"m22 9-6 6\"></svg>", !1, !0, !1);
function dQ(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			cQ(),
			lQ(),
			uQ()
		];
	} }));
}
dQ.displayName = "VolumeX";
//#endregion
//#region src/icons/volume.tsx
var fQ = /*#__PURE__*/ m("<svg><path d=\"M2 15.57V8.43a1 1 0 0 1 1-1h4.21a1 1 0 0 0 .62-.21l3.36-2.6a.5.5 0 0 1 .81.4V19.1a.5.5 0 0 1-.76.43l-4.55-2.81a1 1 0 0 0-.53-.15H3a1 1 0 0 1-1-1\"></svg>", !1, !0, !1);
function pQ(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return fQ();
	} }));
}
pQ.displayName = "Volume";
//#endregion
//#region src/icons/wallet-cards.tsx
var mQ = /*#__PURE__*/ m("<svg><path d=\"M21 9H5a2 2 0 1 1 0-4h4\"></svg>", !1, !0, !1), hQ = /*#__PURE__*/ m("<svg><path d=\"M21 13V9\"></svg>", !1, !0, !1), gQ = /*#__PURE__*/ m("<svg><path d=\"M21 16.63V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7\"></svg>", !1, !0, !1), _Q = /*#__PURE__*/ m("<svg><path d=\"M17 15c0-1.1.9-2 2-2h2.93q.06 0 .07.07v3.86q0 .06-.07.07H19a2 2 0 0 1-2-2\"></svg>", !1, !0, !1), vQ = /*#__PURE__*/ m("<svg><path d=\"m18.5 9.04.26-.26a2 2 0 0 0 0-2.83l-3.53-3.54a2 2 0 0 0-2.83 0L5.8 9\"></svg>", !1, !0, !1), yQ = /*#__PURE__*/ m("<svg><path d=\"m10.59 9.17 5.65-5.66\"></svg>", !1, !0, !1);
function bQ(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			mQ(),
			hQ(),
			gQ(),
			_Q(),
			vQ(),
			yQ()
		];
	} }));
}
bQ.displayName = "WalletCards";
//#endregion
//#region src/icons/wallet.tsx
var xQ = /*#__PURE__*/ m("<svg><path d=\"M21 7h-3m0 0H5a2 2 0 1 1 0-4h11a2 2 0 0 1 2 2z\"></svg>", !1, !0, !1), SQ = /*#__PURE__*/ m("<svg><path d=\"M21 12V7\"></svg>", !1, !0, !1), CQ = /*#__PURE__*/ m("<svg><path d=\"M21 16v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5\"></svg>", !1, !0, !1), wQ = /*#__PURE__*/ m("<svg><path d=\"M17 14c0-1.1.9-2 2-2h2.93q.06 0 .07.07v3.86q0 .06-.07.07H19a2 2 0 0 1-2-2\"></svg>", !1, !0, !1);
function TQ(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			xQ(),
			SQ(),
			CQ(),
			wQ()
		];
	} }));
}
TQ.displayName = "Wallet";
//#endregion
//#region src/icons/wand-sparkles.tsx
var EQ = /*#__PURE__*/ m("<svg><rect width=4 height=25.5 x=19.53 y=1.5 rx=1 transform=\"rotate(45 19.53 1.5)\"></svg>", !1, !0, !1), DQ = /*#__PURE__*/ m("<svg><path d=\"m13 9 2 2\"></svg>", !1, !0, !1), OQ = /*#__PURE__*/ m("<svg><path d=\"M19 14v4\"></svg>", !1, !0, !1), kQ = /*#__PURE__*/ m("<svg><path d=\"M5 6v4\"></svg>", !1, !0, !1), AQ = /*#__PURE__*/ m("<svg><path d=\"M17 16h4\"></svg>", !1, !0, !1), jQ = /*#__PURE__*/ m("<svg><path d=\"M3 8h4\"></svg>", !1, !0, !1), MQ = /*#__PURE__*/ m("<svg><path d=\"M11 2v2\"></svg>", !1, !0, !1), NQ = /*#__PURE__*/ m("<svg><path d=\"M10 3h2\"></svg>", !1, !0, !1);
function PQ(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			EQ(),
			DQ(),
			OQ(),
			kQ(),
			AQ(),
			jQ(),
			MQ(),
			NQ()
		];
	} }));
}
PQ.displayName = "WandSparkles";
//#endregion
//#region src/icons/wand.tsx
var FQ = /*#__PURE__*/ m("<svg><path d=\"m12 12-9 9\"></svg>", !1, !0, !1), IQ = /*#__PURE__*/ m("<svg><path d=\"M10 9H8\"></svg>", !1, !0, !1), LQ = /*#__PURE__*/ m("<svg><path d=\"m12 6-1-1\"></svg>", !1, !0, !1), RQ = /*#__PURE__*/ m("<svg><path d=\"M15 4V2\"></svg>", !1, !0, !1), zQ = /*#__PURE__*/ m("<svg><path d=\"M20 9h2\"></svg>", !1, !0, !1), BQ = /*#__PURE__*/ m("<svg><path d=\"M15 14v2\"></svg>", !1, !0, !1), VQ = /*#__PURE__*/ m("<svg><path d=\"m18 12 1 1\"></svg>", !1, !0, !1), HQ = /*#__PURE__*/ m("<svg><path d=\"m18 6 1-1\"></svg>", !1, !0, !1), UQ = /*#__PURE__*/ m("<svg><circle cx=15 cy=9 r=0.5></svg>", !1, !0, !1);
function WQ(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			FQ(),
			IQ(),
			LQ(),
			RQ(),
			zQ(),
			BQ(),
			VQ(),
			HQ(),
			UQ()
		];
	} }));
}
WQ.displayName = "Wand";
//#endregion
//#region src/icons/wifi-off.tsx
var GQ = /*#__PURE__*/ m("<svg><path d=\"M12.01 20z\"></svg>", !1, !0, !1), KQ = /*#__PURE__*/ m("<svg><path d=\"M5 13a9.7 9.7 0 0 1 5-2.8\"></svg>", !1, !0, !1), qQ = /*#__PURE__*/ m("<svg><path d=\"M17 11.53q1 .6 2 1.47\"></svg>", !1, !0, !1), JQ = /*#__PURE__*/ m("<svg><path d=\"M9 16a5 5 0 0 1 6 0\"></svg>", !1, !0, !1), YQ = /*#__PURE__*/ m("<svg><path d=\"M2 9c.9-.92 2.27-1.95 4-2.73\"></svg>", !1, !0, !1), XQ = /*#__PURE__*/ m("<svg><path d=\"M11 5.02c3.25-.18 7.05.78 11 3.98\"></svg>", !1, !0, !1), ZQ = /*#__PURE__*/ m("<svg><path d=\"m2 2 20 20\"></svg>", !1, !0, !1);
function QQ(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			GQ(),
			KQ(),
			qQ(),
			JQ(),
			YQ(),
			XQ(),
			ZQ()
		];
	} }));
}
QQ.displayName = "WifiOff";
//#endregion
//#region src/icons/wifi.tsx
var $Q = /*#__PURE__*/ m("<svg><path d=\"M12.01 20z\"></svg>", !1, !0, !1), e$ = /*#__PURE__*/ m("<svg><path d=\"M5 13c2.06-2.26 7.74-5.43 14 0\"></svg>", !1, !0, !1), t$ = /*#__PURE__*/ m("<svg><path d=\"M9 16a5 5 0 0 1 6 0\"></svg>", !1, !0, !1), n$ = /*#__PURE__*/ m("<svg><path d=\"M2 9c2.94-3.02 11.06-7.24 20 0\"></svg>", !1, !0, !1);
function r$(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			$Q(),
			e$(),
			t$(),
			n$()
		];
	} }));
}
r$.displayName = "Wifi";
//#endregion
//#region src/icons/window-restore.tsx
var i$ = /*#__PURE__*/ m("<svg><rect width=14 height=14 x=2 y=8 rx=1></svg>", !1, !0, !1), a$ = /*#__PURE__*/ m("<svg><path d=\"M8 4V3a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1h-1\"></svg>", !1, !0, !1);
function o$(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [i$(), a$()];
	} }));
}
o$.displayName = "WindowRestore";
//#endregion
//#region src/icons/wrench.tsx
var s$ = /*#__PURE__*/ m("<svg><path d=\"m10.5 10.5-5.72 5.72a1.98 1.98 0 0 0 2.75 2.85l5.97-5.57\"></svg>", !1, !0, !1), c$ = /*#__PURE__*/ m("<svg><path d=\"m18 2.5-2.86 3.22a1.82 1.82 0 0 0 2.65 2.5L21 5\"></svg>", !1, !0, !1), l$ = /*#__PURE__*/ m("<svg><path d=\"M18 2.5a4 4 0 0 0-2-.5 6 6 0 0 0-5.5 8.4\"></svg>", !1, !0, !1), u$ = /*#__PURE__*/ m("<svg><path d=\"M21 5c.56.91 1 1.85 1 3a6 6 0 0 1-8.4 5.5\"></svg>", !1, !0, !1);
function d$(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			s$(),
			c$(),
			l$(),
			u$()
		];
	} }));
}
d$.displayName = "Wrench";
//#endregion
//#region src/icons/x.tsx
var f$ = /*#__PURE__*/ m("<svg><path d=\"m6 6 12 12\"></svg>", !1, !0, !1), p$ = /*#__PURE__*/ m("<svg><path d=\"M18 6 6 18\"></svg>", !1, !0, !1);
function m$(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [f$(), p$()];
	} }));
}
m$.displayName = "X";
//#endregion
//#region src/icons/zap-off.tsx
var h$ = /*#__PURE__*/ m("<svg><path d=\"m18.48 12 1.8-2.1a.5.5 0 0 0-.37-.83h-4.66a.5.5 0 0 1-.5-.52l.2-6.2a.5.5 0 0 0-.86-.36L11.3 5\"></svg>", !1, !0, !1), g$ = /*#__PURE__*/ m("<svg><path d=\"m8 8.55-4.23 4.63a.5.5 0 0 0 .37.84h5.1a.5.5 0 0 1 .5.54l-.6 6.9a.5.5 0 0 0 .87.37l5.45-6.33\"></svg>", !1, !0, !1), _$ = /*#__PURE__*/ m("<svg><path d=\"m2 2 20 20\"></svg>", !1, !0, !1);
function v$(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			h$(),
			g$(),
			_$()
		];
	} }));
}
v$.displayName = "ZapOff";
//#endregion
//#region src/icons/zap.tsx
var y$ = /*#__PURE__*/ m("<svg><path d=\"M14.09 1.99a.5.5 0 0 1 .86.36l-.2 6.2a.5.5 0 0 0 .5.52h4.66c.43 0 .66.5.38.83L10 21.83a.5.5 0 0 1-.88-.37l.6-6.9a.5.5 0 0 0-.5-.54H4.14a.5.5 0 0 1-.37-.84z\"></svg>", !1, !0, !1);
function b$(t) {
	return e(T, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return y$();
	} }));
}
b$.displayName = "Zap";
//#endregion
export { E as Activity, D as Alert, O as Anchor, k as Angry, A as Annoyed, j as Anvil, M as AreaChart, L as ArrowDown, N as ArrowDownFromLine, P as ArrowDownLeft, F as ArrowDownRight, I as ArrowDownToLine, B as ArrowLeft, R as ArrowLeftFromLine, z as ArrowLeftToLine, U as ArrowRight, V as ArrowRightFromLine, H as ArrowRightToLine, W as ArrowUpFromLine, G as ArrowUpLeft, K as ArrowUpRight, q as ArrowUpToLine, J as Atom, Y as Axe, X as Backpack, Z as Badge, Q as Banana, $ as BarChart, Xt as Barcode, Wt as BarcodeRead, en as Baseline, Sn as Battery, an as BatteryCharging, ln as BatteryLow, mn as BatteryMedium, yn as BatteryWarning, En as Beaker, Fn as Bean, Mn as BeanOff, Vn as Beer, er as Bell, Kn as BellOff, Zn as BellRing, sr as Binoculars, mr as Bird, yr as Bitcoin, Sr as Blend, Tr as Blocks, Br as Bluetooth, kr as BluetoothConnected, Pr as BluetoothOff, Rr as BluetoothSearching, Ur as Bolt, Kr as Bomb, vi as Book, Yr as BookBookmark, Qr as BookCopy, fi as BookOpen, ni as BookOpenCheck, li as BookOpenText, gi as BookUp, Pi as Bookmark, xi as BookmarkCheck, wi as BookmarkMinus, Oi as BookmarkPlus, Mi as BookmarkX, Hi as BoomBox, da as Bot, Yi as BotOff, ia as BotSmile, ha as Box, Ta as Boxes, Oa as Braces, Ua as BrainCircuit, ao as BrainCog, ho as BrickWall, No as Briefcase, Co as BriefcaseConveyorBelt, Ao as BriefcaseMedical, Bo as Brush, hs as Bug, Zo as BugOff, os as BugPlay, Ds as Building, Fs as Cable, Bs as CakeSlice, oc as Calculator, Ys as Calculator2, Il as Calendar, fc as CalendarCheck, yc as CalendarClock, Ac as CalendarDays, Ic as CalendarHeart, Jc as CalendarMinus, Hc as CalendarMinus2, cl as CalendarPlus, tl as CalendarPlus2, _l as CalendarRange, wl as CalendarSearch, jl as CalendarX, Hl as Candy, Gl as Cannabis, ru as Captions, Zl as CaptionsOff, fu as CarFront, Su as CarTaxiFront, Du as Caravan, Mu as Carrot, Ru as CassetteTape, Wu as Castle, Yu as Cat, ld as Cctv, rd as CctvOff, _d as ChartCandlestick, Sd as ChartGantt, Td as ChartLine, Nd as ChartNetwork, Vd as ChartQuadrant, Jd as ChartScatter, Zd as ChartSpline, sf as Chat, nf as ChatBubbleLeftRight, ff as Check, uf as CheckCheck, _f as ChefHat, Cf as Cherry, Tf as ChevronDown, Df as ChevronLeft, kf as ChevronRight, jf as ChevronUp, Lf as ChevronsDown, Pf as ChevronsDownUp, Uf as ChevronsLeft, Bf as ChevronsLeftRight, Kf as ChevronsRight, Qf as ChevronsUp, Yf as ChevronsUpDown, dp as Cigarette, ap as CigaretteOff, Vh as Circle, hp as CircleArrowDown, yp as CircleArrowLeft, Cp as CircleArrowOutUpLeft, Dp as CircleArrowOutUpRight, jp as CircleArrowRight, Fp as CircleArrowUp, Vp as CircleCheck, Rp as CircleCheckBig, Wp as CircleChevronDown, qp as CircleChevronLeft, Xp as CircleChevronRight, $p as CircleChevronUp, rm as CircleDollarSign, lm as CircleDot, om as CircleDotDashed, pm as CircleEqual, xm as CircleFadingArrowUp, km as CircleFadingPlus, Nm as CircleGauge, Im as CircleLetterC, Gm as CircleLetterP, Hm as CircleLetterPOff, Jm as CircleMinus, Qm as CirclePause, rh as CirclePercent, uh as CirclePile, ph as CirclePlay, _h as CirclePlus, xh as CirclePower, Th as CircleQuestionMark, jh as CircleSlash, Oh as CircleSlash2, Fh as CircleUser, zh as CircleX, Kh as Citrus, $h as Clapperboard, r_ as Clipboard, rg as ClipboardCheck, lg as ClipboardCopy, vg as ClipboardList, wg as ClipboardPaste, Fg as ClipboardPen, Ag as ClipboardPenLine, Bg as ClipboardPlus, Kg as ClipboardType, Zg as ClipboardX, c_ as ClockArrowLeft, zv as Cloud, y_ as CloudCog, C_ as CloudDownload, j_ as CloudDrizzle, F_ as CloudFog, U_ as CloudHail, K_ as CloudLightning, ev as CloudMoon, Z_ as CloudMoonRain, iv as CloudOff, mv as CloudRain, lv as CloudRainWind, _v as CloudSnow, Nv as CloudSun, Ev as CloudSunRain, Lv as CloudUpload, Uv as Clover, Kv as Club, $v as Code, Xv as CodeXml, ny as CoffeeBean, by as Cog, Cy as Coin, My as ColumnChart, Dy as ColumnChartPlainIncreasing, Fy as Columns2, zy as Columns3, Ky as Combine, Jy as Command, Zy as Compass, nb as Component, cb as Computer, pb as ConciergeBell, gb as Cone, Tb as Construction, Lb as Contact, jb as ContactRound, qb as Cookie, Qb as CookingPot, Cx as Copy, nx as CopyCheck, ox as CopyMinus, dx as CopyPlus, hx as CopySlash, bx as CopyX, Ex as CornerDownLeft, kx as CornerDownRight, Mx as CornerLeftDown, Fx as CornerLeftUp, Rx as CornerRightDown, Vx as CornerRightUp, Wx as CornerUpLeft, qx as CornerUpRight, US as Cpu, dS as Cpu2, OS as CpuAi, qS as CreativeCommons, rC as CreditCard, ZS as CreditCardDisabled, tC as CreditCardPlus, lC as Croissant, hC as Crosshair, CC as Crown, bC as Crown3, DC as Cuboid, NC as Currency, IC as Cylinder, WC as Dam, mw as Database, ZC as DatabaseBackup, iw as DatabaseSearch, uw as DatabaseZap, vw as Delete, Sw as Dessert, Ow as Diameter, Hw as Diamond, jw as DiamondMinus, Iw as DiamondPercent, Bw as DiamondPlus, Kw as Diff, Yw as Disc, $w as Divide, nT as Dna, oT as DollarSign, uT as Download, pT as DraftBook, yT as DraftingCompass, AT as Ear, ET as EarOff, NT as Equal, BT as Equalizer, UT as Eraser, qT as Euro, ZT as ExternalLink, sE as Eye, rE as EyeClosed, uE as FastForward, uO as File, vE as FileCheck, mE as FileCheck2, CE as FileClock, NE as FileCode, OE as FileCodeCorner, RE as FileDiff, UE as FileInput, $E as FileJson, JE as FileJson2, iD as FileLock, fD as FileMinus, cD as FileMinus2, _D as FileOutput, DD as FilePlus, SD as FilePlus2, jD as FileQuestionMark, ID as FileSearch2, BD as FileSymlink, KD as FileText, ZD as FileVolume, sO as FileX, nO as FileX2, vO as Film, DO as FingerPrint, kO as Flame, BO as FlaskConical, IO as FlaskConicalOff, jk as Folder, UO as FolderCheck, qO as FolderDown, XO as FolderHeart, ek as FolderLock, rk as FolderMinus, ak as FolderOpen, lk as FolderPlus, pk as FolderRoot, xk as FolderSearch, _k as FolderSearch2, Tk as FolderUp, kk as FolderX, Ik as Frown, Bk as GalleryHorizontal, Wk as GalleryVertical, Yk as Gem, $k as GenericLayout, aA as Gift, CA as GitBranch, dA as GitBranchMinus, vA as GitBranchPlus, DA as GitCommitHorizontal, jA as GitCommitVertical, UA as GitCompare, RA as GitCompareArrows, YA as GitFork, ej as GitMerge, aj as GitPullRequest, Pj as Globe, uj as GlobeCheck, gj as GlobeLock, wj as GlobeOff, Aj as GlobeX, Lj as GraduationCap, $j as Grid2x2, Uj as Grid2x2Plus, Yj as Grid2x2X, pM as Grid3x3, sM as Grid3x3Plus, gM as Hammer, yM as Handbag, wM as Hashtag, AM as HatGlasses, MM as Headphones, HM as Heart, FM as HeartCrack, zM as HeartOff, GM as Home, tN as Hotel, CN as Image, oN as ImageMinus, pN as ImageOff, yN as ImagePlus, ON as Images, AN as Infinity, PN as Info, VN as Key, LN as KeyRound, WN as Laptop, eP as Laugh, YN as LaughWink, iP as Layers, lP as LayoutDashboard, mP as LayoutGrid, yP as LayoutKanban, EP as LayoutList, AP as LayoutPanelLeft, PP as LayoutPanelRight, RP as LayoutPanelTop, HP as LayoutTemplate, GP as Leaf, oF as Link, $P as Link2, XP as Link2Off, rF as LinkOff, VF as List, fF as ListChevronsDownUp, vF as ListChevronsUpDown, SF as ListFilter, OF as ListOrdered, PF as ListTodo, lI as Lock, GF as LockCheck, YF as LockKeyhole, nI as LockOpen, $F as LockOpenKeyhole, oI as LockSquare, pI as LogIn, _I as LogOut, VI as Mail, xI as MailCheck, TI as MailMinus, OI as MailOpen, NI as MailPlus, RI as MailX, uL as Map, qI as MapPin, WI as MapPinCheck, rL as MapPinned, yL as Meh, mL as MehBlank, jL as Menu, CL as MenuHorizontal, DL as MenuVertical, qL as MessageSquare, IL as MessageSquareMore, BL as MessageSquarePlus, GL as MessageSquareText, aR as Mic, $L as MicOff, nR as MicVintage, sR as Minus, yR as Monitor, hR as MonitorPc, wR as Moon, SR as MoonStar, DR as MousePointer, MR as Navigation, kR as Navigation2, FR as Notification, RR as Nut, bz as Package, WR as PackageCheck, XR as PackageMinus, tz as PackageOpen, cz as PackagePlus, hz as PackageX, Tz as PaintBucket, Dz as Paperclip, Az as PartyPopper, Vz as Pause, Pz as PauseCircle, Rz as PauseSquare, Kz as PcCase, Yz as PenLine, eB as PenTool, rB as Pencil, sB as Percent, NB as Phone, dB as PhoneCall, hB as PhoneForward, yB as PhoneIncoming, CB as PhoneOff, DB as PhoneOutgoing, jB as PhoneX, IB as PieChart, zB as Pin, UB as Pipette, JB as Play, KB as PlaySquare, nV as Plug, ZB as PlugZap, aV as Plus, lV as PoundSterling, _V as Power, mV as PowerOff, kV as QrCode, FV as Radio, GV as Receipt, BV as ReceiptText, JV as Redo2, $V as RefreshCw, uH as Repeat, aH as Repeat1, pH as Rewind, gH as RotateCwSquare, yH as Rows2, CH as Rows3, DH as Save, XH as Scan, MH as ScanBarcode, LH as ScanFace, BH as ScanLine, JH as ScanQr, nU as Scissors, mU as Search, oU as SearchMinus, dU as SearchPlus, _U as Send, FU as Server, CU as ServerCrash, AU as ServerOff, VU as Settings, RU as SettingsControl, xW as Shield, GU as ShieldAlert, JU as ShieldCheck, $U as ShieldEllipsis, rW as ShieldLock, sW as ShieldOff, dW as ShieldQuestion, hW as ShieldUser, yW as ShieldX, NW as ShoppingBag, TW as ShoppingBagCheck, AW as ShoppingBagPlus, GW as ShoppingCart, BW as ShoppingCartPlus, ZW as Shuffle, $W as Sigma, iG as SimCard, wG as Siren, hG as SirenOff, DG as SkipBack, AG as SkipForward, LG as SlidersHorizontal, WG as SlidersVertical, qG as Smartphone, uK as Smile, eK as SmilePlus, aK as SmileWink, SK as Sparkles, _K as SparklesText, DK as Speaker, MK as Split, Uq as Square, FK as SquareActivity, zK as SquareArrowDownLeft, UK as SquareArrowDownRight, qK as SquareArrowOutUpLeft, ZK as SquareArrowOutUpRight, tq as SquareArrowUpLeft, aq as SquareArrowUpRight, uq as SquareChartGantt, pq as SquareChevronDown, gq as SquareChevronLeft, yq as SquareChevronRight, Sq as SquareChevronUp, Eq as SquareCode, kq as SquareSigma, Nq as SquareTerminal, Lq as SquareUser, Vq as SquareX, Gq as Star, Jq as StopCircle, bJ as Sun, iJ as SunDim, uJ as SunMoon, TJ as SwapHorizontal, AJ as SwapVertical, FJ as TableProperties, RJ as Tablet, HJ as TagCheck, KJ as TagMinus, ZJ as TagPlus, nY as TagX, oY as Tags, uY as Target, pY as Terminal, xY as TestTube, _Y as TestTubeDiagonal, CY as ThumbsDown, TY as ThumbsUp, AY as Ticket, GY as Timer, IY as TimerOff, VY as TimerReset, ZY as Trash, YY as Trash2, iX as Trophy, _X as Truck, dX as TruckElectric, xX as Tv, wX as Undo2, jX as Unlink, FX as Upload, wZ as User, zX as UserCheck, ZX as UserCog, nZ as UserLock, oZ as UserMinus, dZ as UserPlus, gZ as UserSearch, xZ as UserX, NZ as Users, OZ as UsersShield, zZ as Van, JZ as Video, GZ as VideoCamera, pQ as Volume, ZZ as Volume1, tQ as Volume2, sQ as VolumeOff, dQ as VolumeX, TQ as Wallet, bQ as WalletCards, WQ as Wand, PQ as WandSparkles, r$ as Wifi, QQ as WifiOff, o$ as WindowRestore, d$ as Wrench, m$ as X, b$ as Zap, v$ as ZapOff };

//# sourceMappingURL=index.js.map