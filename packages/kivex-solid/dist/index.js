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
		n.has(i) || (n.add(i), t.addEventListener(i, pe));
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
		!r || r === "undefined" || t[r] || (de(e, r, !1), delete n[r]);
	}
	for (a = 0, o = r.length; a < o; a++) {
		let i = r[a], o = !!t[i];
		!i || i === "undefined" || n[i] === o || !o || (de(e, i, !0), n[i] = o);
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
	return i || t(() => a.children = y(e, n.children, a.children)), t(() => typeof n.ref == "function" && _(n.ref, e)), t(() => le(e, n, r, !0, a, !0)), a;
}
function _(e, t, n) {
	return a(() => e(t, n));
}
function ce(e, n, r, i) {
	if (r !== void 0 && !i && (i = []), typeof n != "function") return y(e, n, i, r);
	t((t) => y(e, n(), t, r), i);
}
function le(e, t, n, r, i = {}, a = !1) {
	t ||= {};
	for (let r in i) if (!(r in t)) {
		if (r === "children") continue;
		i[r] = fe(e, r, null, i[r], n, a, t);
	}
	for (let o in t) {
		if (o === "children") {
			r || y(e, t.children);
			continue;
		}
		let s = t[o];
		i[o] = fe(e, o, s, i[o], n, a, t);
	}
}
function v(e) {
	return !!r.context && !r.done && (!e || e.isConnected);
}
function ue(e) {
	return e.toLowerCase().replace(/-([a-z])/g, (e, t) => t.toUpperCase());
}
function de(e, t, n) {
	let r = t.trim().split(/\s+/);
	for (let t = 0, i = r.length; t < i; t++) e.classList.toggle(r[t], n);
}
function fe(e, t, n, r, i, a, l) {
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
function pe(e) {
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
function y(e, n, r, i, a) {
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
			t && t.nodeType === 3 ? t.data !== n && (t.data = n) : t = document.createTextNode(n), r = x(e, r, i, t);
		} else r = r !== "" && typeof r == "string" ? e.firstChild.data = n : e.textContent = n;
	} else if (n == null || s === "boolean") {
		if (o) return r;
		r = x(e, r, i);
	} else if (s === "function") return t(() => {
		let t = n();
		for (; typeof t == "function";) t = t();
		r = y(e, t, r, i);
	}), () => r;
	else if (Array.isArray(n)) {
		let s = [], l = r && Array.isArray(r);
		if (b(s, n, r, a)) return t(() => r = y(e, s, r, i, !0)), () => r;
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
			if (r = x(e, r, i), c) return r;
		} else l ? r.length === 0 ? me(e, s, i) : f(e, r, s) : (r && x(e), me(e, s));
		r = s;
	} else if (n.nodeType) {
		if (o && n.parentNode) return r = c ? [n] : n;
		if (Array.isArray(r)) {
			if (c) return r = x(e, r, i, n);
			x(e, r, null, n);
		} else r == null || r === "" || !e.firstChild ? e.appendChild(n) : e.replaceChild(n, e.firstChild);
		r = n;
	}
	return r;
}
function b(e, t, n, r) {
	let i = !1;
	for (let a = 0, o = t.length; a < o; a++) {
		let o = t[a], s = n && n[e.length], c;
		if (!(o == null || o === !0 || o === !1)) if ((c = typeof o) == "object" && o.nodeType) e.push(o);
		else if (Array.isArray(o)) i = b(e, o, s) || i;
		else if (c === "function") if (r) {
			for (; typeof o == "function";) o = o();
			i = b(e, Array.isArray(o) ? o : [o], Array.isArray(s) ? s : [s]) || i;
		} else e.push(o), i = !0;
		else {
			let t = String(o);
			s && s.nodeType === 3 && s.data === t ? e.push(s) : e.push(document.createTextNode(t));
		}
	}
	return i;
}
function me(e, t, n = null) {
	for (let r = 0, i = t.length; r < i; r++) e.insertBefore(t[r], n);
}
function x(e, t, n, r) {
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
var he = /*#__PURE__*/ m("<svg xmlns=http://www.w3.org/2000/svg viewBox=\"0 0 24 24\"fill=none stroke-linecap=round stroke-linejoin=round>");
function S(e) {
	let [t, r] = i(e, [
		"size",
		"color",
		"strokeWidth",
		"children",
		"ref"
	]);
	return (() => {
		var e = he(), i = t.ref;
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
S.displayName = "IconBase";
//#endregion
//#region src/icons/activity.tsx
var ge = /*#__PURE__*/ m("<svg><path d=\"M3 12h2.42a.1.1 0 0 0 .1-.08l2.4-9.57c.02-.1.16-.1.18 0l5.81 19.37c.03.09.16.1.2 0l3.62-9.66a.1.1 0 0 1 .09-.06H21\"></svg>", !1, !0, !1);
function C(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return ge();
	} }));
}
C.displayName = "Activity";
//#endregion
//#region src/icons/alert.tsx
var _e = /*#__PURE__*/ m("<svg><circle cx=12 cy=12 r=10></svg>", !1, !0, !1), ve = /*#__PURE__*/ m("<svg><path d=\"M12 8v4\"></svg>", !1, !0, !1), ye = /*#__PURE__*/ m("<svg><circle cx=12 cy=16 r=0.5></svg>", !1, !0, !1);
function w(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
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
			ye()
		];
	} }));
}
w.displayName = "Alert";
//#endregion
//#region src/icons/anchor.tsx
var be = /*#__PURE__*/ m("<svg><circle cx=12 cy=4 r=2></svg>", !1, !0, !1), xe = /*#__PURE__*/ m("<svg><path d=\"M12 6v16\"></svg>", !1, !0, !1), Se = /*#__PURE__*/ m("<svg><path d=\"m5 13-1.93-.96a.05.05 0 0 0-.07.04 9 9 0 0 0 18 0 .05.05 0 0 0-.07-.04L19 13\"></svg>", !1, !0, !1), Ce = /*#__PURE__*/ m("<svg><path d=\"M9 11h5.5\"></svg>", !1, !0, !1);
function T(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			be(),
			xe(),
			Se(),
			Ce()
		];
	} }));
}
T.displayName = "Anchor";
//#endregion
//#region src/icons/angry.tsx
var we = /*#__PURE__*/ m("<svg><path d=\"M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20\"></svg>", !1, !0, !1), Te = /*#__PURE__*/ m("<svg><path d=\"M8 16c1.77-2.67 6.23-2.67 8 0\"></svg>", !1, !0, !1), Ee = /*#__PURE__*/ m("<svg><path d=\"m7 7 2 1\"></svg>", !1, !0, !1), De = /*#__PURE__*/ m("<svg><path d=\"m15 8 2-1\"></svg>", !1, !0, !1), Oe = /*#__PURE__*/ m("<svg><circle cx=8 cy=11 r=0.5></svg>", !1, !0, !1), ke = /*#__PURE__*/ m("<svg><circle cx=16 cy=11 r=0.5></svg>", !1, !0, !1);
function E(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			we(),
			Te(),
			Ee(),
			De(),
			Oe(),
			ke()
		];
	} }));
}
E.displayName = "Angry";
//#endregion
//#region src/icons/annoyed.tsx
var Ae = /*#__PURE__*/ m("<svg><path d=\"M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20\"></svg>", !1, !0, !1), je = /*#__PURE__*/ m("<svg><path d=\"M8 15h8\"></svg>", !1, !0, !1), Me = /*#__PURE__*/ m("<svg><path d=\"M8 9h2\"></svg>", !1, !0, !1), Ne = /*#__PURE__*/ m("<svg><path d=\"M14 9h2\"></svg>", !1, !0, !1);
function D(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			Ae(),
			je(),
			Me(),
			Ne()
		];
	} }));
}
D.displayName = "Annoyed";
//#endregion
//#region src/icons/anvil.tsx
var Pe = /*#__PURE__*/ m("<svg><path d=\"M5.36 21h13.28c.2 0 .36-.16.36-.36A3.64 3.64 0 0 0 15.36 17H8.64A3.64 3.64 0 0 0 5 20.64c0 .2.16.36.36.36\"></svg>", !1, !0, !1), Fe = /*#__PURE__*/ m("<svg><path d=\"M7.71 12h6.67C18.58 12 22 8.59 22 4.38a.4.4 0 0 0-.38-.38H8a1 1 0 0 0-1 1v6.29c0 .39.32.71.71.71\"></svg>", !1, !0, !1), Ie = /*#__PURE__*/ m("<svg><path d=\"M6.17 10A4.17 4.17 0 0 1 2 5.83c0-.46.37-.83.83-.83H6a1 1 0 0 1 1 1v3.17c0 .46-.37.83-.83.83\"></svg>", !1, !0, !1), Le = /*#__PURE__*/ m("<svg><path d=\"M9 12v5\"></svg>", !1, !0, !1), Re = /*#__PURE__*/ m("<svg><path d=\"M15 12v5\"></svg>", !1, !0, !1);
function O(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			Pe(),
			Fe(),
			Ie(),
			Le(),
			Re()
		];
	} }));
}
O.displayName = "Anvil";
//#endregion
//#region src/icons/area-chart.tsx
var ze = /*#__PURE__*/ m("<svg><path d=\"M3 3v16c0 1.1.9 2 2 2h16\"></svg>", !1, !0, !1), Be = /*#__PURE__*/ m("<svg><path d=\"m7.3 11.7 2.56-2.56a.2.2 0 0 1 .28 0l3.23 3.23a.2.2 0 0 0 .27.02l5.03-4.12a.2.2 0 0 1 .33.15V16a1 1 0 0 1-1 1H8a1 1 0 0 1-1-1v-3.59a1 1 0 0 1 .3-.7Z\"></svg>", !1, !0, !1);
function k(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [ze(), Be()];
	} }));
}
k.displayName = "AreaChart";
//#endregion
//#region src/icons/arrow-down-from-line.tsx
var Ve = /*#__PURE__*/ m("<svg><path d=\"m6 15 5.8 5.87c.1.17.29.17.4 0L18 15\"></svg>", !1, !0, !1), He = /*#__PURE__*/ m("<svg><path d=\"M12 19V7\"></svg>", !1, !0, !1), Ue = /*#__PURE__*/ m("<svg><path d=\"M5 3h14\"></svg>", !1, !0, !1);
function A(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			Ve(),
			He(),
			Ue()
		];
	} }));
}
A.displayName = "ArrowDownFromLine";
//#endregion
//#region src/icons/arrow-down-left.tsx
var We = /*#__PURE__*/ m("<svg><path d=\"M17 17H7.5a.5.5 0 0 1-.5-.5V7\"></svg>", !1, !0, !1), Ge = /*#__PURE__*/ m("<svg><path d=\"m16 8-9 9\"></svg>", !1, !0, !1);
function j(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [We(), Ge()];
	} }));
}
j.displayName = "ArrowDownLeft";
//#endregion
//#region src/icons/arrow-down-right.tsx
var Ke = /*#__PURE__*/ m("<svg><path d=\"M7 17h9.5a.5.5 0 0 0 .5-.5V7\"></svg>", !1, !0, !1), qe = /*#__PURE__*/ m("<svg><path d=\"m8 8 9 9\"></svg>", !1, !0, !1);
function M(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [Ke(), qe()];
	} }));
}
M.displayName = "ArrowDownRight";
//#endregion
//#region src/icons/arrow-down-to-line.tsx
var Je = /*#__PURE__*/ m("<svg><path d=\"m6 11 5.8 5.87c.1.17.29.17.4 0L18 11\"></svg>", !1, !0, !1), Ye = /*#__PURE__*/ m("<svg><path d=\"M12 15V3\"></svg>", !1, !0, !1), Xe = /*#__PURE__*/ m("<svg><path d=\"M5 21h14\"></svg>", !1, !0, !1);
function N(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			Je(),
			Ye(),
			Xe()
		];
	} }));
}
N.displayName = "ArrowDownToLine";
//#endregion
//#region src/icons/arrow-down.tsx
var Ze = /*#__PURE__*/ m("<svg><path d=\"m6 13 5.8 5.87c.1.17.29.17.4 0L18 13\"></svg>", !1, !0, !1), Qe = /*#__PURE__*/ m("<svg><path d=\"M12 17V5\"></svg>", !1, !0, !1);
function P(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [Ze(), Qe()];
	} }));
}
P.displayName = "ArrowDown";
//#endregion
//#region src/icons/arrow-left-from-line.tsx
var $e = /*#__PURE__*/ m("<svg><path d=\"m9 7-5.87 5.8c-.17.1-.17.29 0 .4L9 19\"></svg>", !1, !0, !1), et = /*#__PURE__*/ m("<svg><path d=\"M5 13h12\"></svg>", !1, !0, !1), tt = /*#__PURE__*/ m("<svg><path d=\"M21 6v14\"></svg>", !1, !0, !1);
function F(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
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
F.displayName = "ArrowLeftFromLine";
//#endregion
//#region src/icons/arrow-left-to-line.tsx
var nt = /*#__PURE__*/ m("<svg><path d=\"m13 6-5.87 5.8c-.17.1-.17.29 0 .4L13 18\"></svg>", !1, !0, !1), rt = /*#__PURE__*/ m("<svg><path d=\"M9 12h12\"></svg>", !1, !0, !1), it = /*#__PURE__*/ m("<svg><path d=\"M3 5v14\"></svg>", !1, !0, !1);
function I(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			nt(),
			rt(),
			it()
		];
	} }));
}
I.displayName = "ArrowLeftToLine";
//#endregion
//#region src/icons/arrow-left.tsx
var at = /*#__PURE__*/ m("<svg><path d=\"m12 5-6.65 6.65a.5.5 0 0 0 0 .7L12 19\"></svg>", !1, !0, !1), ot = /*#__PURE__*/ m("<svg><path d=\"M6 12h13\"></svg>", !1, !0, !1);
function L(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [at(), ot()];
	} }));
}
L.displayName = "ArrowLeft";
//#endregion
//#region src/icons/arrow-right-from-line.tsx
var st = /*#__PURE__*/ m("<svg><path d=\"M7 12h12\"></svg>", !1, !0, !1), ct = /*#__PURE__*/ m("<svg><path d=\"M3 5v14\"></svg>", !1, !0, !1), lt = /*#__PURE__*/ m("<svg><path d=\"m15 6 5.85 5.65c.2.2.2.5 0 .7L15 18\"></svg>", !1, !0, !1);
function R(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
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
R.displayName = "ArrowRightFromLine";
//#endregion
//#region src/icons/arrow-right-to-line.tsx
var ut = /*#__PURE__*/ m("<svg><path d=\"M3 12.05h12\"></svg>", !1, !0, !1), dt = /*#__PURE__*/ m("<svg><path d=\"M21 5v14\"></svg>", !1, !0, !1), ft = /*#__PURE__*/ m("<svg><path d=\"m11 6 5.65 5.65c.2.2.2.5 0 .7L11 18\"></svg>", !1, !0, !1);
function z(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			ut(),
			dt(),
			ft()
		];
	} }));
}
z.displayName = "ArrowRightToLine";
//#endregion
//#region src/icons/arrow-right.tsx
var pt = /*#__PURE__*/ m("<svg><path d=\"m12 5 6.85 6.65c.2.2.2.5 0 .7L12 19\"></svg>", !1, !0, !1), mt = /*#__PURE__*/ m("<svg><path d=\"M18 12H5\"></svg>", !1, !0, !1);
function B(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [pt(), mt()];
	} }));
}
B.displayName = "ArrowRight";
//#endregion
//#region src/icons/arrow-up-from-line.tsx
var ht = /*#__PURE__*/ m("<svg><path d=\"m6 9 5.65-5.85c.2-.2.5-.2.7 0L18 9\"></svg>", !1, !0, !1), gt = /*#__PURE__*/ m("<svg><path d=\"M12 3.8V17\"></svg>", !1, !0, !1), _t = /*#__PURE__*/ m("<svg><path d=\"M5 21h14\"></svg>", !1, !0, !1);
function V(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			ht(),
			gt(),
			_t()
		];
	} }));
}
V.displayName = "ArrowUpFromLine";
//#endregion
//#region src/icons/arrow-up-left.tsx
var vt = /*#__PURE__*/ m("<svg><path d=\"m8 8 9 9\"></svg>", !1, !0, !1), yt = /*#__PURE__*/ m("<svg><path d=\"M7 17V7.5c0-.28.22-.5.5-.5H17\"></svg>", !1, !0, !1);
function H(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [vt(), yt()];
	} }));
}
H.displayName = "ArrowUpLeft";
//#endregion
//#region src/icons/arrow-up-right.tsx
var bt = /*#__PURE__*/ m("<svg><path d=\"M7 7h9.5c.28 0 .5.22.5.5V17\"></svg>", !1, !0, !1), xt = /*#__PURE__*/ m("<svg><path d=\"m7 17 9-9\"></svg>", !1, !0, !1);
function U(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [bt(), xt()];
	} }));
}
U.displayName = "ArrowUpRight";
//#endregion
//#region src/icons/arrow-up-to-line.tsx
var St = /*#__PURE__*/ m("<svg><path d=\"m5 13 5.65-5.85c.2-.2.5-.2.7 0L17 13\"></svg>", !1, !0, !1), Ct = /*#__PURE__*/ m("<svg><path d=\"M11 8v13.2\"></svg>", !1, !0, !1), wt = /*#__PURE__*/ m("<svg><path d=\"M5 3h14\"></svg>", !1, !0, !1);
function W(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			St(),
			Ct(),
			wt()
		];
	} }));
}
W.displayName = "ArrowUpToLine";
//#endregion
//#region src/icons/atom.tsx
var Tt = /*#__PURE__*/ m("<svg><g clip-path=url(#a)><ellipse cx=12.18 cy=12.18 rx=5.98 ry=11.25 transform=\"rotate(-45 12.18 12.18)\"></ellipse><ellipse cx=5.98 cy=11.25 rx=5.98 ry=11.25 transform=\"rotate(45 1.98 33.64)scale(-1 1)\"></ellipse><circle cx=12 cy=12 r=1></svg>", !1, !0, !1), Et = /*#__PURE__*/ m("<svg><defs><clipPath id=a><rect width=24 height=24></svg>", !1, !0, !1);
function G(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [Tt(), Et()];
	} }));
}
G.displayName = "Atom";
//#endregion
//#region src/icons/axe.tsx
var Dt = /*#__PURE__*/ m("<svg><path d=\"M21.96 6.7a15 15 0 0 1-5.34 7.24l-.77-2a4 4 0 0 0-1.38-1.8L9.27 6.3a.87.87 0 0 1-.15-1.23l2.13-2.9c.3-.4.84-.5 1.22-.23l5.2 3.82q.95.7 2.14.78l2.14.14q.02 0 .01.02\"></svg>", !1, !0, !1), Ot = /*#__PURE__*/ m("<svg><path d=\"M14.55 10.37 7.61 19.8c-.77 1.05-2.1 1.36-3 .7-.89-.65-.99-2.02-.22-3.07L11.33 8\"></svg>", !1, !0, !1);
function K(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [Dt(), Ot()];
	} }));
}
K.displayName = "Axe";
//#endregion
//#region src/icons/backpack.tsx
var kt = /*#__PURE__*/ m("<svg><path d=\"M6 22h12a2 2 0 0 0 2-2v-9a5 5 0 0 0-5-5H9a5 5 0 0 0-5 5v9c0 1.1.9 2 2 2\"></svg>", !1, !0, !1), At = /*#__PURE__*/ m("<svg><path d=\"M16 22v-6a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v6\"></svg>", !1, !0, !1), jt = /*#__PURE__*/ m("<svg><path d=\"M9 10h6\"></svg>", !1, !0, !1), Mt = /*#__PURE__*/ m("<svg><path d=\"M8 18h8\"></svg>", !1, !0, !1), Nt = /*#__PURE__*/ m("<svg><path d=\"M15 6V4a2 2 0 0 0-2-2h-2a2 2 0 0 0-2 2v2\"></svg>", !1, !0, !1);
function q(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			kt(),
			At(),
			jt(),
			Mt(),
			Nt()
		];
	} }));
}
q.displayName = "Backpack";
//#endregion
//#region src/icons/badge.tsx
var Pt = /*#__PURE__*/ m("<svg><path d=\"m8.54 4.13-.97.02a3.5 3.5 0 0 0-3.42 3.42l-.02.97a.5.5 0 0 1-.14.34l-.67.7a3.5 3.5 0 0 0 0 4.84l.67.7a.5.5 0 0 1 .14.34l.02.97a3.5 3.5 0 0 0 3.42 3.42l.97.02a.5.5 0 0 1 .34.14l.7.67a3.5 3.5 0 0 0 4.84 0l.7-.67a.5.5 0 0 1 .34-.14l.97-.02a3.5 3.5 0 0 0 3.42-3.42l.02-.97a.5.5 0 0 1 .14-.34l.67-.7a3.5 3.5 0 0 0 0-4.84l-.67-.7a.5.5 0 0 1-.14-.34l-.02-.97a3.5 3.5 0 0 0-3.42-3.42l-.97-.02a.5.5 0 0 1-.34-.14l-.7-.67a3.5 3.5 0 0 0-4.84 0l-.7.67a.5.5 0 0 1-.34.14\"></svg>", !1, !0, !1);
function J(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return Pt();
	} }));
}
J.displayName = "Badge";
//#endregion
//#region src/icons/banana.tsx
var Ft = /*#__PURE__*/ m("<svg><path d=\"M11.74 21.58c-1.38.26-4.27-.21-6.17-.7-.92-.24-1.4-1.16-1.2-2.08.17-.81.81-1.44 1.62-1.59C13.84 15.76 14.5 14.17 15.5 5V2.5c0-.28.22-.5.5-.5h2.5c.28 0 .5.22.5.5v2.33c.4.76 1.5 1.74 1.7 2.87.66 3.65-.23 7.6-2.58 10.47-1.44 1.75-3.3 2.83-6.38 3.41\"></svg>", !1, !0, !1);
function Y(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return Ft();
	} }));
}
Y.displayName = "Banana";
//#endregion
//#region src/icons/bar-chart.tsx
var It = /*#__PURE__*/ m("<svg><path d=\"M3 3v17a1 1 0 0 0 1 1h17\"></svg>", !1, !0, !1), Lt = /*#__PURE__*/ m("<svg><path d=\"M7 6h4\"></svg>", !1, !0, !1), Rt = /*#__PURE__*/ m("<svg><path d=\"M7 11h12\"></svg>", !1, !0, !1), zt = /*#__PURE__*/ m("<svg><path d=\"M7 16h8\"></svg>", !1, !0, !1);
function X(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			It(),
			Lt(),
			Rt(),
			zt()
		];
	} }));
}
X.displayName = "BarChart";
//#endregion
//#region src/icons/barcode-read.tsx
var Bt = /*#__PURE__*/ m("<svg><path d=\"M8.4 4H5a2 2 0 0 0-2 2v3.33M15.6 4H19a2 2 0 0 1 2 2v3.33M8.4 20H5a2 2 0 0 1-2-2v-3.33M15.6 20H19a2 2 0 0 0 2-2v-3.33\"></svg>", !1, !0, !1), Vt = /*#__PURE__*/ m("<svg><path d=\"M7 7v2m0 8v-5\"></svg>", !1, !0, !1), Ht = /*#__PURE__*/ m("<svg><path d=\"M8 7v2m0 8v-5\"></svg>", !1, !0, !1), Ut = /*#__PURE__*/ m("<svg><path d=\"M12 7v2m0 8v-5\"></svg>", !1, !0, !1), Wt = /*#__PURE__*/ m("<svg><path d=\"M16 7v2m0 8v-5\"></svg>", !1, !0, !1), Gt = /*#__PURE__*/ m("<svg><path d=\"M17 7v2m0 8v-5\"></svg>", !1, !0, !1), Kt = /*#__PURE__*/ m("<svg><path d=\"M5 12h14\"></svg>", !1, !0, !1);
function Z(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			Bt(),
			Vt(),
			Ht(),
			Ut(),
			Wt(),
			Gt(),
			Kt()
		];
	} }));
}
Z.displayName = "BarcodeRead";
//#endregion
//#region src/icons/barcode.tsx
var qt = /*#__PURE__*/ m("<svg><path d=\"M3 5v14\"></svg>", !1, !0, !1), Jt = /*#__PURE__*/ m("<svg><path d=\"M8 5v14\"></svg>", !1, !0, !1), Yt = /*#__PURE__*/ m("<svg><path d=\"M12 5v14\"></svg>", !1, !0, !1), Xt = /*#__PURE__*/ m("<svg><path d=\"M17 5v14\"></svg>", !1, !0, !1), Zt = /*#__PURE__*/ m("<svg><path d=\"M21 5v14\"></svg>", !1, !0, !1);
function Q(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			qt(),
			Jt(),
			Yt(),
			Xt(),
			Zt()
		];
	} }));
}
Q.displayName = "Barcode";
//#endregion
//#region src/icons/baseline.tsx
var Qt = /*#__PURE__*/ m("<svg><path d=\"M4 20h16\"></svg>", !1, !0, !1), $t = /*#__PURE__*/ m("<svg><path d=\"M18 16 12.02 4.04a.02.02 0 0 0-.04 0L6 16\"></svg>", !1, !0, !1), en = /*#__PURE__*/ m("<svg><path d=\"M8 12h8\"></svg>", !1, !0, !1);
function tn(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			Qt(),
			$t(),
			en()
		];
	} }));
}
tn.displayName = "Baseline";
//#endregion
//#region src/icons/battery-charging.tsx
var nn = /*#__PURE__*/ m("<svg><path d=\"M6 6H4a2 2 0 0 0-2 2v8c0 1.1.9 2 2 2h2m8-12h2a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-2\"></svg>", !1, !0, !1), rn = /*#__PURE__*/ m("<svg><path d=\"M22 10v4\"></svg>", !1, !0, !1), an = /*#__PURE__*/ m("<svg><path d=\"m11 8-2.94 3.92q-.03.06.04.08h3.8q.07.02.04.08L9 16\"></svg>", !1, !0, !1);
function on(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			nn(),
			rn(),
			an()
		];
	} }));
}
on.displayName = "BatteryCharging";
//#endregion
//#region src/icons/battery-low.tsx
var sn = /*#__PURE__*/ m("<svg><rect width=16 height=12 x=2 y=6 rx=2></svg>", !1, !0, !1), cn = /*#__PURE__*/ m("<svg><path d=\"M22 10v4\"></svg>", !1, !0, !1), ln = /*#__PURE__*/ m("<svg><path d=\"M6 10v4\"></svg>", !1, !0, !1);
function un(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			sn(),
			cn(),
			ln()
		];
	} }));
}
un.displayName = "BatteryLow";
//#endregion
//#region src/icons/battery-medium.tsx
var dn = /*#__PURE__*/ m("<svg><rect width=16 height=12 x=2 y=6 rx=2></svg>", !1, !0, !1), fn = /*#__PURE__*/ m("<svg><path d=\"M22 10v4\"></svg>", !1, !0, !1), pn = /*#__PURE__*/ m("<svg><path d=\"M6 10v4\"></svg>", !1, !0, !1), mn = /*#__PURE__*/ m("<svg><path d=\"M10 10v4\"></svg>", !1, !0, !1);
function hn(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			dn(),
			fn(),
			pn(),
			mn()
		];
	} }));
}
hn.displayName = "BatteryMedium";
//#endregion
//#region src/icons/battery-warning.tsx
var gn = /*#__PURE__*/ m("<svg><path d=\"M6 6H4a2 2 0 0 0-2 2v8c0 1.1.9 2 2 2h2m8-12h2a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-2\"></svg>", !1, !0, !1), _n = /*#__PURE__*/ m("<svg><path d=\"M22 10v4\"></svg>", !1, !0, !1), vn = /*#__PURE__*/ m("<svg><path d=\"M10 7v6\"></svg>", !1, !0, !1);
function yn(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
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
	return e(S, n({
		get size() {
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
	return e(S, n({
		get size() {
			return t.size ?? 24;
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
	return e(S, n({
		get size() {
			return t.size ?? 24;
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
var Nn = /*#__PURE__*/ m("<svg><path d=\"m19.2 9.48-2.57-.68a2 2 0 0 1-1.42-1.43l-.65-2.53a1 1 0 0 0-.25-.42 6.24 6.24 0 0 0-8.83 0l-.53.53a7 7 0 0 0 0 9.9l4.24 4.24a7 7 0 0 0 9.9 0l.53-.53a6.25 6.25 0 0 0 0-8.84 1 1 0 0 0-.42-.24\"></svg>", !1, !0, !1), Pn = /*#__PURE__*/ m("<svg><path d=\"M18.46 10A4 4 0 1 1 14 4.13\"></svg>", !1, !0, !1);
function Fn(t) {
	return e(S, n({
		get size() {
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
var In = /*#__PURE__*/ m("<svg><path d=\"M17 8v11a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V8\"></svg>", !1, !0, !1), Ln = /*#__PURE__*/ m("<svg><path d=\"m14.95 7.43.39.14A2 2 0 0 0 18 5.64V5.2c0-1.25-1.1-2.21-2.3-2.02l-1.3.2c-.57.1-1.15-.07-1.6-.45l-.51-.44a2 2 0 0 0-2.58 0l-.51.44a2 2 0 0 1-1.6.46l-1.3-.2a2 2 0 0 0-2.3 2v.46a2 2 0 0 0 2.66 1.93l.4-.14c.6-.22 1.27-.18 1.85.1 1.33.63 2.85.63 4.18 0a2.4 2.4 0 0 1 1.86-.1Z\"></svg>", !1, !0, !1), Rn = /*#__PURE__*/ m("<svg><path d=\"M17 11h1a3 3 0 1 1 0 6h-1z\"></svg>", !1, !0, !1), zn = /*#__PURE__*/ m("<svg><path d=\"M9 12v5\"></svg>", !1, !0, !1), Bn = /*#__PURE__*/ m("<svg><path d=\"M13 12v5\"></svg>", !1, !0, !1);
function Vn(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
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
	return e(S, n({
		get size() {
			return t.size ?? 24;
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
	return e(S, n({
		get size() {
			return t.size ?? 24;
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
	return e(S, n({
		get size() {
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
var tr = /*#__PURE__*/ m("<svg><path d=\"m3.6 11.91-1.2 1.55a2 2 0 0 0-.4 1.22V19c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V8a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v2.7a2 2 0 0 1-.4 1.21\"></svg>", !1, !0, !1), nr = /*#__PURE__*/ m("<svg><path d=\"M2 16h20\"></svg>", !1, !0, !1), rr = /*#__PURE__*/ m("<svg><path d=\"m20.4 11.91 1.2 1.55a2 2 0 0 1 .4 1.22V19a2 2 0 0 1-2 2h-4a2 2 0 0 1-2-2V8a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2.7a2 2 0 0 0 .4 1.21\"></svg>", !1, !0, !1), ir = /*#__PURE__*/ m("<svg><path d=\"M10 10h4\"></svg>", !1, !0, !1), ar = /*#__PURE__*/ m("<svg><path d=\"M9 7V5a2 2 0 1 0-4 0v2\"></svg>", !1, !0, !1), or = /*#__PURE__*/ m("<svg><path d=\"M19 7V5a2 2 0 1 0-4 0v2\"></svg>", !1, !0, !1);
function sr(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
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
	return e(S, n({
		get size() {
			return t.size ?? 24;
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
	return e(S, n({
		get size() {
			return t.size ?? 24;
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
	return e(S, n({
		get size() {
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
	return e(S, n({
		get size() {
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
	return e(S, n({
		get size() {
			return t.size ?? 24;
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
	return e(S, n({
		get size() {
			return t.size ?? 24;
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
var Fr = /*#__PURE__*/ m("<svg><path d=\"M12 12V2.12q.02-.08.09-.03l4.87 4.87q.03.04 0 .08zm0 0v9.88q.02.08.09.03l4.87-4.87a.05.05 0 0 0 0-.08zm0 0L7 7m5 5-5 5\"></svg>", !1, !0, !1), Ir = /*#__PURE__*/ m("<svg><path d=\"M21 9a5 5 0 0 1 0 6\"></svg>", !1, !0, !1);
function Lr(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [Fr(), Ir()];
	} }));
}
Lr.displayName = "BluetoothSearching";
//#endregion
//#region src/icons/bluetooth.tsx
var Rr = /*#__PURE__*/ m("<svg><path d=\"M12 12V2.12q.02-.08.09-.03l4.87 4.87q.03.04 0 .08zm0 0v9.88q.02.08.09.03l4.87-4.87a.05.05 0 0 0 0-.08zm0 0L7 7m5 5-5 5\"></svg>", !1, !0, !1);
function zr(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return Rr();
	} }));
}
zr.displayName = "Bluetooth";
//#endregion
//#region src/icons/bolt.tsx
var Br = /*#__PURE__*/ m("<svg><path d=\"M3 8.18a2 2 0 0 1 1.03-1.75l7-3.89a2 2 0 0 1 1.94 0l7 3.89A2 2 0 0 1 21 8.18v7.64a2 2 0 0 1-1.03 1.75l-7 3.89a2 2 0 0 1-1.94 0l-7-3.89A2 2 0 0 1 3 15.82z\"></svg>", !1, !0, !1), Vr = /*#__PURE__*/ m("<svg><circle cx=12 cy=12 r=4></svg>", !1, !0, !1);
function Hr(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [Br(), Vr()];
	} }));
}
Hr.displayName = "Bolt";
//#endregion
//#region src/icons/bomb.tsx
var Ur = /*#__PURE__*/ m("<svg><g clip-path=url(#a)><circle cx=9.21 cy=15.11 r=7></circle><path d=\"m11 9.16 2.22-3.33a1 1 0 0 1 1.38-.28l1.67 1.11a1 1 0 0 1 .28 1.39l-2.22 3.33\"></path><path d=\"m16 6 .25-.33a3.26 3.26 0 0 1 5.66 3.07l-.47 1.28\"></svg>", !1, !0, !1), Wr = /*#__PURE__*/ m("<svg><defs><clipPath id=a><rect width=24 height=24></svg>", !1, !0, !1);
function Gr(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [Ur(), Wr()];
	} }));
}
Gr.displayName = "Bomb";
//#endregion
//#region src/icons/book-bookmark.tsx
var Kr = /*#__PURE__*/ m("<svg><path d=\"M20 17H6.5A2.5 2.5 0 0 0 4 19.5M20 17v4a1 1 0 0 1-1 1H6.5A2.5 2.5 0 0 1 4 19.5M20 17V3a1 1 0 0 0-1-1H7a3 3 0 0 0-3 3v14.5\"></svg>", !1, !0, !1), qr = /*#__PURE__*/ m("<svg><path d=\"M16 2v6.92q-.01.06-.07.04l-2.9-1.45h-.05l-2.9 1.45a.05.05 0 0 1-.08-.04V2\"></svg>", !1, !0, !1);
function Jr(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [Kr(), qr()];
	} }));
}
Jr.displayName = "BookBookmark";
//#endregion
//#region src/icons/book-copy.tsx
var Yr = /*#__PURE__*/ m("<svg><path d=\"M3 20.25V10.1C3 8.94 3.92 8 5.06 8H6M3 20.25c0 .97.77 1.75 1.72 1.75h8.6a.7.7 0 0 0 .68-.7V20m-11 .25c0-.97.77-1.75 1.72-1.75H7.5\"></svg>", !1, !0, !1), Xr = /*#__PURE__*/ m("<svg><path d=\"M21 12.5h-9.28c-.95 0-1.72.78-1.72 1.75m11-1.75v2.8c0 .39-.3.7-.69.7h-8.6c-.94 0-1.71-.78-1.71-1.75m11-1.75V2.7a.7.7 0 0 0-.69-.7h-8.25C10.92 2 10 2.94 10 4.1v10.15\"></svg>", !1, !0, !1);
function Zr(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [Yr(), Xr()];
	} }));
}
Zr.displayName = "BookCopy";
//#endregion
//#region src/icons/book-open-check.tsx
var Qr = /*#__PURE__*/ m("<svg><path d=\"M22 16v1.15c0 1.12-.9 2.03-2 2.03h-2.05c-1.92 0-3.8.57-5.4 1.65a1 1 0 0 1-1.1 0 9.7 9.7 0 0 0-5.4-1.65H4c-1.1 0-2-.9-2-2.03V5.02C2 3.91 2.9 3 4 3h2.05c1.92 0 3.8.58 5.4 1.66a1 1 0 0 0 1.1 0A9.7 9.7 0 0 1 17.94 3H20c1.1 0 2 .9 2 2.02v1.04\"></svg>", !1, !0, !1), $r = /*#__PURE__*/ m("<svg><path d=\"M12 5v15\"></svg>", !1, !0, !1), ei = /*#__PURE__*/ m("<svg><path d=\"m16 12.08 2.46 1.97q.04.03.07 0L22 10.08\"></svg>", !1, !0, !1);
function ti(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			Qr(),
			$r(),
			ei()
		];
	} }));
}
ti.displayName = "BookOpenCheck";
//#endregion
//#region src/icons/book-open-text.tsx
var ni = /*#__PURE__*/ m("<svg><path d=\"M17.95 19.18H20c1.1 0 2-.9 2-2.03V5.02C22 3.91 21.1 3 20 3h-2.05c-1.92 0-3.8.58-5.4 1.66a1 1 0 0 1-1.1 0A9.7 9.7 0 0 0 6.06 3H4c-1.1 0-2 .9-2 2.02v12.13c0 1.12.9 2.03 2 2.03h2.05c1.92 0 3.8.57 5.4 1.65.34.23.76.23 1.1 0a9.7 9.7 0 0 1 5.4-1.65\"></svg>", !1, !0, !1), ri = /*#__PURE__*/ m("<svg><path d=\"M12 5v15\"></svg>", !1, !0, !1), ii = /*#__PURE__*/ m("<svg><path d=\"M6 9h2\"></svg>", !1, !0, !1), ai = /*#__PURE__*/ m("<svg><path d=\"M16 9h2\"></svg>", !1, !0, !1), oi = /*#__PURE__*/ m("<svg><path d=\"M6 13h2\"></svg>", !1, !0, !1), si = /*#__PURE__*/ m("<svg><path d=\"M16 13h2\"></svg>", !1, !0, !1);
function ci(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			ni(),
			ri(),
			ii(),
			ai(),
			oi(),
			si()
		];
	} }));
}
ci.displayName = "BookOpenText";
//#endregion
//#region src/icons/book-open.tsx
var li = /*#__PURE__*/ m("<svg><path d=\"M17.95 19.18H20c1.1 0 2-.9 2-2.03V5.02C22 3.91 21.1 3 20 3h-2.05c-1.92 0-3.8.58-5.4 1.66a1 1 0 0 1-1.1 0A9.7 9.7 0 0 0 6.06 3H4c-1.1 0-2 .9-2 2.02v12.13c0 1.12.9 2.03 2 2.03h2.05c1.92 0 3.8.57 5.4 1.65.34.23.76.23 1.1 0a9.7 9.7 0 0 1 5.4-1.65\"></svg>", !1, !0, !1), ui = /*#__PURE__*/ m("<svg><path d=\"M12 5v15\"></svg>", !1, !0, !1);
function di(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [li(), ui()];
	} }));
}
di.displayName = "BookOpen";
//#endregion
//#region src/icons/book-up.tsx
var fi = /*#__PURE__*/ m("<svg><path d=\"M20 17H6.5A2.5 2.5 0 0 0 4 19.5M20 17v4a1 1 0 0 1-1 1H6.5A2.5 2.5 0 0 1 4 19.5M20 17V3a1 1 0 0 0-1-1H7a3 3 0 0 0-3 3v14.5\"></svg>", !1, !0, !1), pi = /*#__PURE__*/ m("<svg><path d=\"M12 7v6\"></svg>", !1, !0, !1), mi = /*#__PURE__*/ m("<svg><path d=\"m9 10 2.96-2.96a.05.05 0 0 1 .08 0L15 10\"></svg>", !1, !0, !1);
function hi(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			fi(),
			pi(),
			mi()
		];
	} }));
}
hi.displayName = "BookUp";
//#endregion
//#region src/icons/book.tsx
var gi = /*#__PURE__*/ m("<svg><path d=\"M20 17H6.5A2.5 2.5 0 0 0 4 19.5M20 17v4a1 1 0 0 1-1 1H6.5A2.5 2.5 0 0 1 4 19.5M20 17V3a1 1 0 0 0-1-1H7a3 3 0 0 0-3 3v14.5\"></svg>", !1, !0, !1);
function _i(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return gi();
	} }));
}
_i.displayName = "Book";
//#endregion
//#region src/icons/bookmark-check.tsx
var vi = /*#__PURE__*/ m("<svg><path d=\"m12.52 18.09 4.96 3a1 1 0 0 0 1.52-.86V4a1 1 0 0 0-1-1H6a1 1 0 0 0-1 1v16.23a1 1 0 0 0 1.52.86l4.96-3a1 1 0 0 1 1.04 0\"></svg>", !1, !0, !1), yi = /*#__PURE__*/ m("<svg><path d=\"m9 10 1.86 1.86q.14.12.28 0L15 8\"></svg>", !1, !0, !1);
function bi(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [vi(), yi()];
	} }));
}
bi.displayName = "BookmarkCheck";
//#endregion
//#region src/icons/bookmark-minus.tsx
var xi = /*#__PURE__*/ m("<svg><path d=\"m12.52 18.09 4.96 3a1 1 0 0 0 1.52-.86V4a1 1 0 0 0-1-1H6a1 1 0 0 0-1 1v16.23a1 1 0 0 0 1.52.86l4.96-3a1 1 0 0 1 1.04 0\"></svg>", !1, !0, !1), Si = /*#__PURE__*/ m("<svg><path d=\"M9 11h6\"></svg>", !1, !0, !1);
function Ci(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [xi(), Si()];
	} }));
}
Ci.displayName = "BookmarkMinus";
//#endregion
//#region src/icons/bookmark-plus.tsx
var wi = /*#__PURE__*/ m("<svg><path d=\"m12.52 18.09 4.96 3a1 1 0 0 0 1.52-.86V4a1 1 0 0 0-1-1H6a1 1 0 0 0-1 1v16.23a1 1 0 0 0 1.52.86l4.96-3a1 1 0 0 1 1.04 0\"></svg>", !1, !0, !1), Ti = /*#__PURE__*/ m("<svg><path d=\"M9 11h6\"></svg>", !1, !0, !1), Ei = /*#__PURE__*/ m("<svg><path d=\"M12 8v6\"></svg>", !1, !0, !1);
function Di(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			wi(),
			Ti(),
			Ei()
		];
	} }));
}
Di.displayName = "BookmarkPlus";
//#endregion
//#region src/icons/bookmark-x.tsx
var Oi = /*#__PURE__*/ m("<svg><path d=\"m12.52 18.09 4.96 3a1 1 0 0 0 1.52-.86V4a1 1 0 0 0-1-1H6a1 1 0 0 0-1 1v16.23a1 1 0 0 0 1.52.86l4.96-3a1 1 0 0 1 1.04 0\"></svg>", !1, !0, !1), ki = /*#__PURE__*/ m("<svg><path d=\"m15 7-6 6\"></svg>", !1, !0, !1), Ai = /*#__PURE__*/ m("<svg><path d=\"m9 7 6 6\"></svg>", !1, !0, !1);
function ji(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			Oi(),
			ki(),
			Ai()
		];
	} }));
}
ji.displayName = "BookmarkX";
//#endregion
//#region src/icons/bookmark.tsx
var Mi = /*#__PURE__*/ m("<svg><path d=\"M5 4a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v16.23a1 1 0 0 1-1.52.86l-4.96-3a1 1 0 0 0-1.04 0l-4.96 3A1 1 0 0 1 5 20.23z\"></svg>", !1, !0, !1);
function Ni(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return Mi();
	} }));
}
Ni.displayName = "Bookmark";
//#endregion
//#region src/icons/boom-box.tsx
var Pi = /*#__PURE__*/ m("<svg><rect width=20 height=12 x=2 y=9 rx=2></svg>", !1, !0, !1), Fi = /*#__PURE__*/ m("<svg><path d=\"M20 9V5a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v4\"></svg>", !1, !0, !1), Ii = /*#__PURE__*/ m("<svg><path d=\"M8 8v1\"></svg>", !1, !0, !1), Li = /*#__PURE__*/ m("<svg><path d=\"M12 8v1\"></svg>", !1, !0, !1), Ri = /*#__PURE__*/ m("<svg><path d=\"M16 8v1\"></svg>", !1, !0, !1), zi = /*#__PURE__*/ m("<svg><circle cx=8 cy=15 r=2></svg>", !1, !0, !1), Bi = /*#__PURE__*/ m("<svg><circle cx=16 cy=15 r=2></svg>", !1, !0, !1);
function Vi(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			Pi(),
			Fi(),
			Ii(),
			Li(),
			Ri(),
			zi(),
			Bi()
		];
	} }));
}
Vi.displayName = "BoomBox";
//#endregion
//#region src/icons/bot-off.tsx
var Hi = /*#__PURE__*/ m("<svg><path d=\"M20 20H6a2 2 0 0 1-2-2v-8c0-1.1.9-2 2-2h2m5.5 0H18a2 2 0 0 1 2 2v4.5\"></svg>", !1, !0, !1), Ui = /*#__PURE__*/ m("<svg><path d=\"M12 6V4.05L11.95 4H10\"></svg>", !1, !0, !1), Wi = /*#__PURE__*/ m("<svg><path d=\"M9 13v2\"></svg>", !1, !0, !1), Gi = /*#__PURE__*/ m("<svg><path d=\"M2 14h2\"></svg>", !1, !0, !1), Ki = /*#__PURE__*/ m("<svg><path d=\"M22 14h-2\"></svg>", !1, !0, !1), qi = /*#__PURE__*/ m("<svg><path d=\"m2 2 20 20\"></svg>", !1, !0, !1);
function Ji(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			Hi(),
			Ui(),
			Wi(),
			Gi(),
			Ki(),
			qi()
		];
	} }));
}
Ji.displayName = "BotOff";
//#endregion
//#region src/icons/bot-smile.tsx
var Yi = /*#__PURE__*/ m("<svg><path d=\"M5 9c0-1.1.9-2 2-2h10a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-2.04a2 2 0 0 0-1.56.75l-1.01 1.26a.5.5 0 0 1-.78 0l-1-1.26A2 2 0 0 0 9.03 19H7a2 2 0 0 1-2-2z\"></svg>", !1, !0, !1), Xi = /*#__PURE__*/ m("<svg><path d=\"M5 16H4a2 2 0 0 1-2-2v-2c0-1.1.9-2 2-2h1\"></svg>", !1, !0, !1), Zi = /*#__PURE__*/ m("<svg><path d=\"M19 16h1a2 2 0 0 0 2-2v-2a2 2 0 0 0-2-2h-1\"></svg>", !1, !0, !1), Qi = /*#__PURE__*/ m("<svg><path d=\"M12 3v4\"></svg>", !1, !0, !1), $i = /*#__PURE__*/ m("<svg><path d=\"M9 3h6\"></svg>", !1, !0, !1), ea = /*#__PURE__*/ m("<svg><path d=\"M14.5 14.5c-.52.6-1.4 1-2.5 1q-1.79.01-2.5-1\"></svg>", !1, !0, !1), ta = /*#__PURE__*/ m("<svg><circle cx=9 cy=11 r=0.5></svg>", !1, !0, !1), na = /*#__PURE__*/ m("<svg><circle cx=15 cy=11 r=0.5></svg>", !1, !0, !1);
function ra(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			Yi(),
			Xi(),
			Zi(),
			Qi(),
			$i(),
			ea(),
			ta(),
			na()
		];
	} }));
}
ra.displayName = "BotSmile";
//#endregion
//#region src/icons/bot.tsx
var ia = /*#__PURE__*/ m("<svg><rect width=16 height=12 x=4 y=8 rx=2></svg>", !1, !0, !1), aa = /*#__PURE__*/ m("<svg><path d=\"M12 8V4.05L11.95 4H8\"></svg>", !1, !0, !1), oa = /*#__PURE__*/ m("<svg><path d=\"M9 13v2\"></svg>", !1, !0, !1), sa = /*#__PURE__*/ m("<svg><path d=\"M15 13v2\"></svg>", !1, !0, !1), ca = /*#__PURE__*/ m("<svg><path d=\"M2 14h2\"></svg>", !1, !0, !1), la = /*#__PURE__*/ m("<svg><path d=\"M22 14h-2\"></svg>", !1, !0, !1);
function ua(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			ia(),
			aa(),
			oa(),
			sa(),
			ca(),
			la()
		];
	} }));
}
ua.displayName = "Bot";
//#endregion
//#region src/icons/box.tsx
var da = /*#__PURE__*/ m("<svg><path d=\"m3.5 7.5 8.1 4.32a1 1 0 0 0 .8 0l8.1-4.32\"></svg>", !1, !0, !1), fa = /*#__PURE__*/ m("<svg><path d=\"M12 12v9.5\"></svg>", !1, !0, !1), pa = /*#__PURE__*/ m("<svg><path d=\"m12.49 2.27 8 4.44a1 1 0 0 1 .51.88v8.82a1 1 0 0 1-.51.88l-8 4.44a1 1 0 0 1-.98 0l-8-4.44A1 1 0 0 1 3 16.4V7.6c0-.36.2-.7.51-.88l8-4.44a1 1 0 0 1 .98 0Z\"></svg>", !1, !0, !1);
function ma(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			da(),
			fa(),
			pa()
		];
	} }));
}
ma.displayName = "Box";
//#endregion
//#region src/icons/boxes.tsx
var ha = /*#__PURE__*/ m("<svg><path d=\"m7.5 5 4.26 1.96q.24.07.48 0L16.5 5\"></svg>", !1, !0, !1), ga = /*#__PURE__*/ m("<svg><path d=\"m12.5 14 4.26 1.96q.24.07.48 0L21.5 14\"></svg>", !1, !0, !1), _a = /*#__PURE__*/ m("<svg><path d=\"m2.5 14 4.26 1.96q.24.07.48 0L11.5 14\"></svg>", !1, !0, !1), va = /*#__PURE__*/ m("<svg><path d=\"M12 7v11.5\"></svg>", !1, !0, !1), ya = /*#__PURE__*/ m("<svg><path d=\"M7 16v5\"></svg>", !1, !0, !1), ba = /*#__PURE__*/ m("<svg><path d=\"M17 16v5\"></svg>", !1, !0, !1), xa = /*#__PURE__*/ m("<svg><path d=\"m12.48 2.27 4 2.2a1 1 0 0 1 .52.87v4.32a1 1 0 0 1-.52.87l-4 2.2a1 1 0 0 1-.96 0l-4-2.2A1 1 0 0 1 7 9.66V5.34c0-.36.2-.7.52-.87l4-2.2a1 1 0 0 1 .96 0\"></svg>", !1, !0, !1), Sa = /*#__PURE__*/ m("<svg><path d=\"m7.48 11.27 4 2.2a1 1 0 0 1 .52.87v4.32a1 1 0 0 1-.52.87l-4 2.2a1 1 0 0 1-.96 0l-4-2.2a1 1 0 0 1-.52-.87v-4.32c0-.36.2-.7.52-.87l4-2.2a1 1 0 0 1 .96 0\"></svg>", !1, !0, !1), Ca = /*#__PURE__*/ m("<svg><path d=\"m17.48 11.27 4 2.2a1 1 0 0 1 .52.87v4.32a1 1 0 0 1-.52.87l-4 2.2a1 1 0 0 1-.96 0l-4-2.2a1 1 0 0 1-.52-.87v-4.32c0-.36.2-.7.52-.87l4-2.2a1 1 0 0 1 .96 0\"></svg>", !1, !0, !1);
function wa(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			ha(),
			ga(),
			_a(),
			va(),
			ya(),
			ba(),
			xa(),
			Sa(),
			Ca()
		];
	} }));
}
wa.displayName = "Boxes";
//#endregion
//#region src/icons/braces.tsx
var Ta = /*#__PURE__*/ m("<svg><path d=\"M16 3h1a2 2 0 0 1 2 2v4.76a2 2 0 0 0 1.1 1.8l.54.26a.2.2 0 0 1 0 .36l-.53.27A2 2 0 0 0 19 14.24V19a2 2 0 0 1-2 2h-1\"></svg>", !1, !0, !1), Ea = /*#__PURE__*/ m("<svg><path d=\"M8 21H7a2 2 0 0 1-2-2v-4.76a2 2 0 0 0-1.1-1.8l-.54-.26a.2.2 0 0 1 0-.36l.53-.27A2 2 0 0 0 5 9.76V5c0-1.1.9-2 2-2h1\"></svg>", !1, !0, !1);
function Da(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [Ta(), Ea()];
	} }));
}
Da.displayName = "Braces";
//#endregion
//#region src/icons/brain-circuit.tsx
var Oa = /*#__PURE__*/ m("<svg><path d=\"M7 4c.27-1.17 1.3-2 2.5-2h1.59c.5 0 .91.4.91.91V21.1c0 .5-.4.91-.91.91H9.5c-1.2 0-2.24-.83-2.51-2\"></svg>", !1, !0, !1), ka = /*#__PURE__*/ m("<svg><path d=\"M17 4c-.27-1.17-1.3-2-2.5-2h-1.6a.9.9 0 0 0-.91.91V21.1c0 .5.4.91.91.91h1.58c1.2 0 2.24-.83 2.51-2\"></svg>", !1, !0, !1), Aa = /*#__PURE__*/ m("<svg><path d=\"M5 15a3 3 0 1 1 0-6\"></svg>", !1, !0, !1), ja = /*#__PURE__*/ m("<svg><path d=\"M19 15a3 3 0 1 0 0-6\"></svg>", !1, !0, !1), Ma = /*#__PURE__*/ m("<svg><path d=\"M12 12v5a4 4 0 0 0 4-4v-1\"></svg>", !1, !0, !1), Na = /*#__PURE__*/ m("<svg><path d=\"M16 12a1 1 0 1 0 0-2 1 1 0 0 0 0 2\"></svg>", !1, !0, !1), Pa = /*#__PURE__*/ m("<svg><path d=\"M8 13a1 1 0 1 0 0-2 1 1 0 0 0 0 2\"></svg>", !1, !0, !1), Fa = /*#__PURE__*/ m("<svg><path d=\"M9 12h3\"></svg>", !1, !0, !1), Ia = /*#__PURE__*/ m("<svg><path d=\"M9 17c0 1.1.9 2 2 2h1v-2\"></svg>", !1, !0, !1), La = /*#__PURE__*/ m("<svg><path d=\"M15 7a1 1 0 0 0-1-1h-2v1\"></svg>", !1, !0, !1), Ra = /*#__PURE__*/ m("<svg><path d=\"M19 15c.67 1.33 1.2 4.2-2 5\"></svg>", !1, !0, !1), za = /*#__PURE__*/ m("<svg><path d=\"M17 4c1.33.33 3.6 1.8 2 5\"></svg>", !1, !0, !1), Ba = /*#__PURE__*/ m("<svg><path d=\"M7 4c-1.33.33-3.6 1.8-2 5\"></svg>", !1, !0, !1), Va = /*#__PURE__*/ m("<svg><path d=\"M5 15c-.67 1.33-1.2 4.2 2 5\"></svg>", !1, !0, !1);
function Ha(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			Oa(),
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
			Va()
		];
	} }));
}
Ha.displayName = "BrainCircuit";
//#endregion
//#region src/icons/brain-cog.tsx
var Ua = /*#__PURE__*/ m("<svg><path d=\"M20 18.5c0 1.8-1.64 3.5-3.67 3.5h-.1a4 4 0 0 1-3.39-1.7l-.42-.7c-.15-.25-.58-.25-.73 0l-.43.7A4 4 0 0 1 7.88 22h-.1c-2.04 0-4.29-1.5-3.68-4\"></svg>", !1, !0, !1), Wa = /*#__PURE__*/ m("<svg><path d=\"m10.24 8.14.3.64\"></svg>", !1, !0, !1), Ga = /*#__PURE__*/ m("<svg><path d=\"m13.76 15.86-.3-.64\"></svg>", !1, !0, !1), Ka = /*#__PURE__*/ m("<svg><path d=\"m8.78 13.46-.64.3\"></svg>", !1, !0, !1), qa = /*#__PURE__*/ m("<svg><path d=\"m15.86 10.24-.64.3\"></svg>", !1, !0, !1), Ja = /*#__PURE__*/ m("<svg><path d=\"M18 5.5C18 3.7 16.77 2 15.25 2h-.08c-1.08 0-2.06.66-2.54 1.7l-.32.7a.3.3 0 0 1-.55 0l-.31-.7A2.8 2.8 0 0 0 8.9 2h-.08C7.3 2 5.62 3.5 6.08 6\"></svg>", !1, !0, !1), Ya = /*#__PURE__*/ m("<svg><path d=\"M3.91 10C1.71 11.24.64 16.86 5 18\"></svg>", !1, !0, !1), Xa = /*#__PURE__*/ m("<svg><path d=\"M20.09 10c2.19 1.24 3.27 6.86-1.09 8\"></svg>", !1, !0, !1), Za = /*#__PURE__*/ m("<svg><path d=\"M3.7 10.6a3.5 3.5 0 0 1 3.26-5.57\"></svg>", !1, !0, !1), Qa = /*#__PURE__*/ m("<svg><path d=\"M20.26 10.6A3.5 3.5 0 0 0 17 5.03\"></svg>", !1, !0, !1), $a = /*#__PURE__*/ m("<svg><circle cx=12 cy=12 r=3></svg>", !1, !0, !1), eo = /*#__PURE__*/ m("<svg><path d=\"m13.4 8.25-.34.94\"></svg>", !1, !0, !1), to = /*#__PURE__*/ m("<svg><path d=\"m14.8 13.06.95.34\"></svg>", !1, !0, !1), no = /*#__PURE__*/ m("<svg><path d=\"m9.2 10.94-.95-.34\"></svg>", !1, !0, !1), ro = /*#__PURE__*/ m("<svg><path d=\"m10.94 14.8-.34.95\"></svg>", !1, !0, !1);
function io(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			Ua(),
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
			ro()
		];
	} }));
}
io.displayName = "BrainCog";
//#endregion
//#region src/icons/brick-wall.tsx
var ao = /*#__PURE__*/ m("<svg><rect width=18 height=18 x=3 y=3 rx=2></svg>", !1, !0, !1), oo = /*#__PURE__*/ m("<svg><path d=\"M3 9h18\"></svg>", !1, !0, !1), so = /*#__PURE__*/ m("<svg><path d=\"M3 15h18\"></svg>", !1, !0, !1), co = /*#__PURE__*/ m("<svg><path d=\"M8 3v6\"></svg>", !1, !0, !1), lo = /*#__PURE__*/ m("<svg><path d=\"M8 15v6\"></svg>", !1, !0, !1), uo = /*#__PURE__*/ m("<svg><path d=\"M16 3v6\"></svg>", !1, !0, !1), fo = /*#__PURE__*/ m("<svg><path d=\"M12 9v6\"></svg>", !1, !0, !1), po = /*#__PURE__*/ m("<svg><path d=\"M16 15v6\"></svg>", !1, !0, !1);
function mo(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			ao(),
			oo(),
			so(),
			co(),
			lo(),
			uo(),
			fo(),
			po()
		];
	} }));
}
mo.displayName = "BrickWall";
//#endregion
//#region src/icons/briefcase-conveyor-belt.tsx
var ho = /*#__PURE__*/ m("<svg><path d=\"M18.4 6H5.6C4.72 6 4 6.58 4 7.29v6.42c0 .71.72 1.29 1.6 1.29h12.8c.88 0 1.6-.58 1.6-1.29V7.3c0-.72-.72-1.3-1.6-1.3\"></svg>", !1, !0, !1), go = /*#__PURE__*/ m("<svg><path d=\"M8 15V3.44C8 2.64 8.9 2 10 2h4c1.1 0 2 .65 2 1.44V15\"></svg>", !1, !0, !1), _o = /*#__PURE__*/ m("<svg><path d=\"M4 19h16\"></svg>", !1, !0, !1), vo = /*#__PURE__*/ m("<svg><path d=\"M6 19v2\"></svg>", !1, !0, !1), yo = /*#__PURE__*/ m("<svg><path d=\"M10 19v2\"></svg>", !1, !0, !1), bo = /*#__PURE__*/ m("<svg><path d=\"M14 19v2\"></svg>", !1, !0, !1), xo = /*#__PURE__*/ m("<svg><path d=\"M18 19v2\"></svg>", !1, !0, !1);
function So(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			ho(),
			go(),
			_o(),
			vo(),
			yo(),
			bo(),
			xo()
		];
	} }));
}
So.displayName = "BriefcaseConveyorBelt";
//#endregion
//#region src/icons/briefcase-medical.tsx
var Co = /*#__PURE__*/ m("<svg><rect width=20 height=14 x=2 y=6 rx=2></svg>", !1, !0, !1), wo = /*#__PURE__*/ m("<svg><path d=\"M8 6V4c0-1.1.9-2 2-2h4a2 2 0 0 1 2 2v2\"></svg>", !1, !0, !1), To = /*#__PURE__*/ m("<svg><path d=\"M6 6v14\"></svg>", !1, !0, !1), Eo = /*#__PURE__*/ m("<svg><path d=\"M18 6v14\"></svg>", !1, !0, !1), Do = /*#__PURE__*/ m("<svg><path d=\"M12 11v4\"></svg>", !1, !0, !1), Oo = /*#__PURE__*/ m("<svg><path d=\"M10 13h4\"></svg>", !1, !0, !1);
function ko(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			Co(),
			wo(),
			To(),
			Eo(),
			Do(),
			Oo()
		];
	} }));
}
ko.displayName = "BriefcaseMedical";
//#endregion
//#region src/icons/briefcase.tsx
var Ao = /*#__PURE__*/ m("<svg><rect width=20 height=14 x=2 y=6 rx=2></svg>", !1, !0, !1), jo = /*#__PURE__*/ m("<svg><path d=\"M8 20V4c0-1.1.9-2 2-2h4a2 2 0 0 1 2 2v16\"></svg>", !1, !0, !1);
function Mo(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [Ao(), jo()];
	} }));
}
Mo.displayName = "Briefcase";
//#endregion
//#region src/icons/brush.tsx
var No = /*#__PURE__*/ m("<svg><path d=\"m2.25 21.32 2.5-6.67A1 1 0 0 1 5.7 14h12.62a1 1 0 0 1 .93.65l2.5 6.67a.5.5 0 0 1-.46.68H2.72a.5.5 0 0 1-.47-.68\"></svg>", !1, !0, !1), Po = /*#__PURE__*/ m("<svg><path d=\"M6 14a2 2 0 1 1 0-4h4\"></svg>", !1, !0, !1), Fo = /*#__PURE__*/ m("<svg><path d=\"M14 10h4a2 2 0 1 1 0 4\"></svg>", !1, !0, !1), Io = /*#__PURE__*/ m("<svg><path d=\"M10 10V4a2 2 0 1 1 4 0v6\"></svg>", !1, !0, !1), Lo = /*#__PURE__*/ m("<svg><path d=\"m8 22 1-4\"></svg>", !1, !0, !1), Ro = /*#__PURE__*/ m("<svg><path d=\"m16 22-1-4\"></svg>", !1, !0, !1);
function zo(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			No(),
			Po(),
			Fo(),
			Io(),
			Lo(),
			Ro()
		];
	} }));
}
zo.displayName = "Brush";
//#endregion
//#region src/icons/bug-off.tsx
var Bo = /*#__PURE__*/ m("<svg><path d=\"M18 12.5V10a3 3 0 0 0-3-3h-2\"></svg>", !1, !0, !1), Vo = /*#__PURE__*/ m("<svg><path d=\"M17 17.32A6 6 0 0 1 6 14v-4a3 3 0 0 1 1.34-2.5\"></svg>", !1, !0, !1), Ho = /*#__PURE__*/ m("<svg><path d=\"M3 5v1a3 3 0 0 0 3 3m15-4v1a3 3 0 0 1-3 3\"></svg>", !1, !0, !1), Uo = /*#__PURE__*/ m("<svg><path d=\"M3 21v-1a3 3 0 0 1 3-3\"></svg>", !1, !0, !1), Wo = /*#__PURE__*/ m("<svg><path d=\"m8 2 1.5 1.5\"></svg>", !1, !0, !1), Go = /*#__PURE__*/ m("<svg><path d=\"M14.5 3.5 16 2\"></svg>", !1, !0, !1), Ko = /*#__PURE__*/ m("<svg><path d=\"M3 13h3m12.5 0H21\"></svg>", !1, !0, !1), qo = /*#__PURE__*/ m("<svg><path d=\"M12 12v8\"></svg>", !1, !0, !1), Jo = /*#__PURE__*/ m("<svg><path d=\"M15 7V6a3 3 0 0 0-5.24-2\"></svg>", !1, !0, !1), Yo = /*#__PURE__*/ m("<svg><path d=\"m2 2 20 20\"></svg>", !1, !0, !1);
function Xo(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			Bo(),
			Vo(),
			Ho(),
			Uo(),
			Wo(),
			Go(),
			Ko(),
			qo(),
			Jo(),
			Yo()
		];
	} }));
}
Xo.displayName = "BugOff";
//#endregion
//#region src/icons/bug-play.tsx
var Zo = /*#__PURE__*/ m("<svg><path d=\"M18 10a3 3 0 0 0-3-3H9a3 3 0 0 0-3 3v4a6 6 0 0 0 4 5.66\"></svg>", !1, !0, !1), Qo = /*#__PURE__*/ m("<svg><path d=\"M3 5v1a3 3 0 0 0 3 3m15-4v1a3 3 0 0 1-3 3\"></svg>", !1, !0, !1), $o = /*#__PURE__*/ m("<svg><path d=\"M3 21v-1a3 3 0 0 1 3-3\"></svg>", !1, !0, !1), es = /*#__PURE__*/ m("<svg><path d=\"m8 2 1.5 1.5\"></svg>", !1, !0, !1), ts = /*#__PURE__*/ m("<svg><path d=\"M14.5 3.5 16 2\"></svg>", !1, !0, !1), ns = /*#__PURE__*/ m("<svg><path d=\"M3 13h3\"></svg>", !1, !0, !1), rs = /*#__PURE__*/ m("<svg><path d=\"M15 7V6a3 3 0 1 0-6 0v1\"></svg>", !1, !0, !1), is = /*#__PURE__*/ m("<svg><path d=\"M20.87 16.31 15 13.48a.7.7 0 0 0-1 .63v6.6a.7.7 0 0 0 1.08.6l5.87-3.78a.7.7 0 0 0-.08-1.22\"></svg>", !1, !0, !1);
function as(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			Zo(),
			Qo(),
			$o(),
			es(),
			ts(),
			ns(),
			rs(),
			is()
		];
	} }));
}
as.displayName = "BugPlay";
//#endregion
//#region src/icons/bug.tsx
var os = /*#__PURE__*/ m("<svg><path d=\"M12 20a6 6 0 0 1-6-6v-4a3 3 0 0 1 3-3h6a3 3 0 0 1 3 3v4a6 6 0 0 1-6 6\"></svg>", !1, !0, !1), ss = /*#__PURE__*/ m("<svg><path d=\"M3 5v1a3 3 0 0 0 3 3m15-4v1a3 3 0 0 1-3 3\"></svg>", !1, !0, !1), cs = /*#__PURE__*/ m("<svg><path d=\"M3 21v-1a3 3 0 0 1 3-3m15 4v-1a3 3 0 0 0-3-3\"></svg>", !1, !0, !1), ls = /*#__PURE__*/ m("<svg><path d=\"m8 2 1.5 1.5\"></svg>", !1, !0, !1), us = /*#__PURE__*/ m("<svg><path d=\"M14.5 3.5 16 2\"></svg>", !1, !0, !1), ds = /*#__PURE__*/ m("<svg><path d=\"M3 13h3m12 0h3\"></svg>", !1, !0, !1), fs = /*#__PURE__*/ m("<svg><path d=\"M12 11v9\"></svg>", !1, !0, !1), ps = /*#__PURE__*/ m("<svg><path d=\"M15 7V6a3 3 0 1 0-6 0v1\"></svg>", !1, !0, !1);
function ms(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			os(),
			ss(),
			cs(),
			ls(),
			us(),
			ds(),
			fs(),
			ps()
		];
	} }));
}
ms.displayName = "Bug";
//#endregion
//#region src/icons/building.tsx
var hs = /*#__PURE__*/ m("<svg><rect width=16 height=20 x=4 y=2 rx=2></svg>", !1, !0, !1), gs = /*#__PURE__*/ m("<svg><path d=\"M16.01 6H16\"></svg>", !1, !0, !1), _s = /*#__PURE__*/ m("<svg><path d=\"M16.01 10H16\"></svg>", !1, !0, !1), vs = /*#__PURE__*/ m("<svg><path d=\"M16.01 14H16\"></svg>", !1, !0, !1), ys = /*#__PURE__*/ m("<svg><path d=\"M15 22v-3a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v3\"></svg>", !1, !0, !1);
function bs(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			hs(),
			gs(),
			_s(),
			vs(),
			ys()
		];
	} }));
}
bs.displayName = "Building";
//#endregion
//#region src/icons/cable.tsx
var xs = /*#__PURE__*/ m("<svg><path d=\"M4 10h2a2 2 0 0 0 2-2V6a1 1 0 0 0-1-1H3a1 1 0 0 0-1 1v2c0 1.1.9 2 2 2\"></svg>", !1, !0, !1), Ss = /*#__PURE__*/ m("<svg><path d=\"M18 14h2a2 2 0 0 1 2 2v2a1 1 0 0 1-1 1h-4a1 1 0 0 1-1-1v-2c0-1.1.9-2 2-2\"></svg>", !1, !0, !1), Cs = /*#__PURE__*/ m("<svg><path d=\"M3 3v2\"></svg>", !1, !0, !1), ws = /*#__PURE__*/ m("<svg><path d=\"M17 21v-2\"></svg>", !1, !0, !1), Ts = /*#__PURE__*/ m("<svg><path d=\"M7 3v2\"></svg>", !1, !0, !1), Es = /*#__PURE__*/ m("<svg><path d=\"M21 21v-2\"></svg>", !1, !0, !1), Ds = /*#__PURE__*/ m("<svg><path d=\"M5 10v7.5a3.5 3.5 0 1 0 7 0v-11a3.5 3.5 0 1 1 7 0V14\"></svg>", !1, !0, !1);
function Os(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			xs(),
			Ss(),
			Cs(),
			ws(),
			Ts(),
			Es(),
			Ds()
		];
	} }));
}
Os.displayName = "Cable";
//#endregion
//#region src/icons/cake-slice.tsx
var ks = /*#__PURE__*/ m("<svg><path d=\"m10.5 5.55 3.04-2.22c.29-.2.66-.25.97-.09 3.2 1.6 5.87 5.19 6.45 7.57q.04.2.04.39V20a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1v-7.98a2 2 0 0 1 .82-1.62L7 8.1\"></svg>", !1, !0, !1), As = /*#__PURE__*/ m("<svg><path d=\"M3 13h13\"></svg>", !1, !0, !1), js = /*#__PURE__*/ m("<svg><path d=\"M3 17h13\"></svg>", !1, !0, !1), Ms = /*#__PURE__*/ m("<svg><circle cx=9 cy=7 r=2></svg>", !1, !0, !1);
function Ns(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			ks(),
			As(),
			js(),
			Ms()
		];
	} }));
}
Ns.displayName = "CakeSlice";
//#endregion
//#region src/icons/calculator-2.tsx
var Ps = /*#__PURE__*/ m("<svg><path d=\"M6 2h12a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V4c0-1.1.9-2 2-2\"></svg>", !1, !0, !1), Fs = /*#__PURE__*/ m("<svg><path d=\"M9 6h6a1 1 0 0 1 1 1v2a1 1 0 0 1-1 1H9a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1\"></svg>", !1, !0, !1), Is = /*#__PURE__*/ m("<svg><path d=\"M16.01 14H16\"></svg>", !1, !0, !1), Ls = /*#__PURE__*/ m("<svg><path d=\"M16.01 18H16\"></svg>", !1, !0, !1);
function Rs(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			Ps(),
			Fs(),
			Is(),
			Ls()
		];
	} }));
}
Rs.displayName = "Calculator2";
//#endregion
//#region src/icons/calculator.tsx
var zs = /*#__PURE__*/ m("<svg><rect width=16 height=20 x=4 y=2 rx=2></svg>", !1, !0, !1), Bs = /*#__PURE__*/ m("<svg><path d=\"M8 6h8\"></svg>", !1, !0, !1), Vs = /*#__PURE__*/ m("<svg><path d=\"M16 14v4\"></svg>", !1, !0, !1), Hs = /*#__PURE__*/ m("<svg><path d=\"M16.01 10H16\"></svg>", !1, !0, !1);
function Us(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			zs(),
			Bs(),
			Vs(),
			Hs()
		];
	} }));
}
Us.displayName = "Calculator";
//#endregion
//#region src/icons/calendar-check.tsx
var Ws = /*#__PURE__*/ m("<svg><path d=\"M19 4H5a2 2 0 0 0-2 2v14c0 1.1.9 2 2 2h14a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2\"></svg>", !1, !0, !1), Gs = /*#__PURE__*/ m("<svg><path d=\"M8 2v4\"></svg>", !1, !0, !1), Ks = /*#__PURE__*/ m("<svg><path d=\"M16 2v4\"></svg>", !1, !0, !1), qs = /*#__PURE__*/ m("<svg><path d=\"M3 10h18\"></svg>", !1, !0, !1), Js = /*#__PURE__*/ m("<svg><path d=\"m9 16.4 1.93 1.54q.07.05.13 0L15 14\"></svg>", !1, !0, !1);
function Ys(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			Ws(),
			Gs(),
			Ks(),
			qs(),
			Js()
		];
	} }));
}
Ys.displayName = "CalendarCheck";
//#endregion
//#region src/icons/calendar-clock.tsx
var Xs = /*#__PURE__*/ m("<svg><path d=\"M21 8V6a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14c0 1.1.9 2 2 2h4\"></svg>", !1, !0, !1), Zs = /*#__PURE__*/ m("<svg><path d=\"M8 2v4\"></svg>", !1, !0, !1), Qs = /*#__PURE__*/ m("<svg><path d=\"M16 2v4\"></svg>", !1, !0, !1), $s = /*#__PURE__*/ m("<svg><path d=\"M3 10h8\"></svg>", !1, !0, !1), ec = /*#__PURE__*/ m("<svg><circle cx=17 cy=17 r=5></svg>", !1, !0, !1), tc = /*#__PURE__*/ m("<svg><path d=\"M17 15v2.51l1.5.99\"></svg>", !1, !0, !1);
function nc(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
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
			tc()
		];
	} }));
}
nc.displayName = "CalendarClock";
//#endregion
//#region src/icons/calendar-days.tsx
var rc = /*#__PURE__*/ m("<svg><path d=\"M19 4H5a2 2 0 0 0-2 2v14c0 1.1.9 2 2 2h14a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2\"></svg>", !1, !0, !1), ic = /*#__PURE__*/ m("<svg><path d=\"M8 2v4\"></svg>", !1, !0, !1), ac = /*#__PURE__*/ m("<svg><path d=\"M16 2v4\"></svg>", !1, !0, !1), oc = /*#__PURE__*/ m("<svg><path d=\"M3 10h18\"></svg>", !1, !0, !1), sc = /*#__PURE__*/ m("<svg><circle cx=8 cy=14 r=0.5></svg>", !1, !0, !1), cc = /*#__PURE__*/ m("<svg><circle cx=8 cy=18 r=0.5></svg>", !1, !0, !1), lc = /*#__PURE__*/ m("<svg><circle cx=12 cy=18 r=0.5></svg>", !1, !0, !1), uc = /*#__PURE__*/ m("<svg><circle cx=16 cy=18 r=0.5></svg>", !1, !0, !1), dc = /*#__PURE__*/ m("<svg><circle cx=12 cy=14 r=0.5></svg>", !1, !0, !1), fc = /*#__PURE__*/ m("<svg><circle cx=16 cy=14 r=0.5></svg>", !1, !0, !1);
function pc(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			rc(),
			ic(),
			ac(),
			oc(),
			sc(),
			cc(),
			lc(),
			uc(),
			dc(),
			fc()
		];
	} }));
}
pc.displayName = "CalendarDays";
//#endregion
//#region src/icons/calendar-heart.tsx
var mc = /*#__PURE__*/ m("<svg><path d=\"M21 12V6a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14c0 1.1.9 2 2 2h8\"></svg>", !1, !0, !1), hc = /*#__PURE__*/ m("<svg><path d=\"M8 2v4\"></svg>", !1, !0, !1), gc = /*#__PURE__*/ m("<svg><path d=\"M16 2v4\"></svg>", !1, !0, !1), _c = /*#__PURE__*/ m("<svg><path d=\"M3 10h18\"></svg>", !1, !0, !1), vc = /*#__PURE__*/ m("<svg><path d=\"m18.07 16.6.42.48h.02l.42-.48c1.1-1.25 3.07-.42 3.07 1.3 0 .53-.22 1.05-.6 1.4l-2.83 2.67a.1.1 0 0 1-.14 0l-2.83-2.66c-.38-.36-.6-.88-.6-1.42 0-1.71 1.97-2.54 3.07-1.29\"></svg>", !1, !0, !1);
function yc(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			mc(),
			hc(),
			gc(),
			_c(),
			vc()
		];
	} }));
}
yc.displayName = "CalendarHeart";
//#endregion
//#region src/icons/calendar-minus-2.tsx
var bc = /*#__PURE__*/ m("<svg><path d=\"M5 4h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6c0-1.1.9-2 2-2\"></svg>", !1, !0, !1), xc = /*#__PURE__*/ m("<svg><path d=\"M8 2v4\"></svg>", !1, !0, !1), Sc = /*#__PURE__*/ m("<svg><path d=\"M16 2v4\"></svg>", !1, !0, !1), Cc = /*#__PURE__*/ m("<svg><path d=\"M3 10h18\"></svg>", !1, !0, !1), wc = /*#__PURE__*/ m("<svg><path d=\"M10 16h4\"></svg>", !1, !0, !1);
function Tc(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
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
			wc()
		];
	} }));
}
Tc.displayName = "CalendarMinus2";
//#endregion
//#region src/icons/calendar-minus.tsx
var Ec = /*#__PURE__*/ m("<svg><path d=\"M21 15V6a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14c0 1.1.9 2 2 2h8\"></svg>", !1, !0, !1), Dc = /*#__PURE__*/ m("<svg><path d=\"M8 2v4\"></svg>", !1, !0, !1), Oc = /*#__PURE__*/ m("<svg><path d=\"M16 2v4\"></svg>", !1, !0, !1), kc = /*#__PURE__*/ m("<svg><path d=\"M3 10h18\"></svg>", !1, !0, !1), Ac = /*#__PURE__*/ m("<svg><path d=\"M16 19h6\"></svg>", !1, !0, !1);
function jc(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			Ec(),
			Dc(),
			Oc(),
			kc(),
			Ac()
		];
	} }));
}
jc.displayName = "CalendarMinus";
//#endregion
//#region src/icons/calendar-plus-2.tsx
var Mc = /*#__PURE__*/ m("<svg><path d=\"M5 4h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6c0-1.1.9-2 2-2\"></svg>", !1, !0, !1), Nc = /*#__PURE__*/ m("<svg><path d=\"M8 2v4\"></svg>", !1, !0, !1), Pc = /*#__PURE__*/ m("<svg><path d=\"M16 2v4\"></svg>", !1, !0, !1), Fc = /*#__PURE__*/ m("<svg><path d=\"M3 10h18\"></svg>", !1, !0, !1), Ic = /*#__PURE__*/ m("<svg><path d=\"M10 16h4\"></svg>", !1, !0, !1), Lc = /*#__PURE__*/ m("<svg><path d=\"M12 14v4\"></svg>", !1, !0, !1);
function Rc(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			Mc(),
			Nc(),
			Pc(),
			Fc(),
			Ic(),
			Lc()
		];
	} }));
}
Rc.displayName = "CalendarPlus2";
//#endregion
//#region src/icons/calendar-plus.tsx
var zc = /*#__PURE__*/ m("<svg><path d=\"M21 12V6a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14c0 1.1.9 2 2 2h8\"></svg>", !1, !0, !1), Bc = /*#__PURE__*/ m("<svg><path d=\"M8 2v4\"></svg>", !1, !0, !1), Vc = /*#__PURE__*/ m("<svg><path d=\"M16 2v4\"></svg>", !1, !0, !1), Hc = /*#__PURE__*/ m("<svg><path d=\"M3 10h18\"></svg>", !1, !0, !1), Uc = /*#__PURE__*/ m("<svg><path d=\"M16 19h6\"></svg>", !1, !0, !1), Wc = /*#__PURE__*/ m("<svg><path d=\"M19 16v6\"></svg>", !1, !0, !1);
function Gc(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			zc(),
			Bc(),
			Vc(),
			Hc(),
			Uc(),
			Wc()
		];
	} }));
}
Gc.displayName = "CalendarPlus";
//#endregion
//#region src/icons/calendar-range.tsx
var Kc = /*#__PURE__*/ m("<svg><rect width=18 height=18 x=3 y=3 rx=2></svg>", !1, !0, !1), qc = /*#__PURE__*/ m("<svg><path d=\"M8 2v3\"></svg>", !1, !0, !1), Jc = /*#__PURE__*/ m("<svg><path d=\"M16 2v3\"></svg>", !1, !0, !1), Yc = /*#__PURE__*/ m("<svg><path d=\"M3 9h18\"></svg>", !1, !0, !1), Xc = /*#__PURE__*/ m("<svg><path d=\"M17.01 17H17\"></svg>", !1, !0, !1), Zc = /*#__PURE__*/ m("<svg><path d=\"M11 13h6\"></svg>", !1, !0, !1), Qc = /*#__PURE__*/ m("<svg><path d=\"M7 17h6\"></svg>", !1, !0, !1);
function $c(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			Kc(),
			qc(),
			Jc(),
			Yc(),
			Xc(),
			Zc(),
			Qc()
		];
	} }));
}
$c.displayName = "CalendarRange";
//#endregion
//#region src/icons/calendar-search.tsx
var el = /*#__PURE__*/ m("<svg><path d=\"M21 11V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14c0 1.1.9 2 2 2h7\"></svg>", !1, !0, !1), tl = /*#__PURE__*/ m("<svg><path d=\"M8 2v3\"></svg>", !1, !0, !1), nl = /*#__PURE__*/ m("<svg><path d=\"M16 2v3\"></svg>", !1, !0, !1), rl = /*#__PURE__*/ m("<svg><path d=\"M3 9h18\"></svg>", !1, !0, !1), il = /*#__PURE__*/ m("<svg><circle cx=18 cy=17 r=3></svg>", !1, !0, !1), al = /*#__PURE__*/ m("<svg><path d=\"M20.5 19.5 22 21\"></svg>", !1, !0, !1);
function ol(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			el(),
			tl(),
			nl(),
			rl(),
			il(),
			al()
		];
	} }));
}
ol.displayName = "CalendarSearch";
//#endregion
//#region src/icons/calendar-x.tsx
var sl = /*#__PURE__*/ m("<svg><path d=\"M19 4H5a2 2 0 0 0-2 2v14c0 1.1.9 2 2 2h14a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2\"></svg>", !1, !0, !1), cl = /*#__PURE__*/ m("<svg><path d=\"M8 2v4\"></svg>", !1, !0, !1), ll = /*#__PURE__*/ m("<svg><path d=\"M16 2v4\"></svg>", !1, !0, !1), ul = /*#__PURE__*/ m("<svg><path d=\"M3 10h18\"></svg>", !1, !0, !1), dl = /*#__PURE__*/ m("<svg><path d=\"m10 14 4 4\"></svg>", !1, !0, !1), fl = /*#__PURE__*/ m("<svg><path d=\"m10 18 4-4\"></svg>", !1, !0, !1);
function pl(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			sl(),
			cl(),
			ll(),
			ul(),
			dl(),
			fl()
		];
	} }));
}
pl.displayName = "CalendarX";
//#endregion
//#region src/icons/calendar.tsx
var ml = /*#__PURE__*/ m("<svg><rect width=18 height=18 x=3 y=4 rx=2></svg>", !1, !0, !1), hl = /*#__PURE__*/ m("<svg><path d=\"M8 2v4\"></svg>", !1, !0, !1), gl = /*#__PURE__*/ m("<svg><path d=\"M16 2v4\"></svg>", !1, !0, !1), _l = /*#__PURE__*/ m("<svg><path d=\"M3 10h18\"></svg>", !1, !0, !1);
function vl(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			ml(),
			hl(),
			gl(),
			_l()
		];
	} }));
}
vl.displayName = "Calendar";
//#endregion
//#region src/icons/candy.tsx
var yl = /*#__PURE__*/ m("<svg><path d=\"M6.86 21.85a4.2 4.2 0 0 0-2.32-1.18l-1-.16-.04-.05-.1-.86a4 4 0 0 0-1.13-2.33c-.25-.26-.06-.68.3-.68l4.1.03a1 1 0 0 1 1 1l-.1 3.96c0 .36-.45.53-.71.27\"></svg>", !1, !0, !1), bl = /*#__PURE__*/ m("<svg><path d=\"M10 8.5v9\"></svg>", !1, !0, !1), xl = /*#__PURE__*/ m("<svg><rect width=8.42 height=12.61 rx=4.21 transform=\"matrix(.7071 .7071 -.72774 .68586 13.61 4.7)\"></svg>", !1, !0, !1), Sl = /*#__PURE__*/ m("<svg><path d=\"M21.73 6.73A4 4 0 0 1 20.6 4.4l-.1-.86-.04-.05-1-.16a4.2 4.2 0 0 1-2.32-1.18.42.42 0 0 0-.72.27l-.1 3.95a1 1 0 0 0 1.01 1.01l4.1.03c.36 0 .55-.42.3-.68\"></svg>", !1, !0, !1), Cl = /*#__PURE__*/ m("<svg><path d=\"M14 6.5v9\"></svg>", !1, !0, !1);
function wl(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			yl(),
			bl(),
			xl(),
			Sl(),
			Cl()
		];
	} }));
}
wl.displayName = "Candy";
//#endregion
//#region src/icons/cannabis.tsx
var Tl = /*#__PURE__*/ m("<svg><path d=\"M12.01 2.01C10.1 3.98 9.82 7.36 9.97 8.9q0 0 0 0L10 9C8.97 7.85 5.79 6 3.05 6L3 6.05c.11 2.65 2.68 4.87 3.92 5.9q.02.04-.02.05A6.1 6.1 0 0 0 2 14.95q0 .05.03.07c1 .5 2.97.97 5.9.98q.03.01.02.05C6.5 18.48 6.97 18.03 6 20.93q0 .06.05.07c.71-.04 4.44-.58 5.9-2.96a.03.03 0 0 1 .06 0c1.46 2.38 5.32 3.03 6.03 3.07q.06-.01.05-.07c-.96-2.9-.63-2.56-2.08-5q-.01-.03.02-.04c2.93 0 4.9-.49 5.9-.98l.02-.07A6.1 6.1 0 0 0 17.08 12q-.05-.02-.02-.05c1.25-.9 3.74-3.15 3.98-5.87l-.05-.05c-2.66-.14-5.77 1.79-6.93 2.91a.03.03 0 0 1-.05-.02c.12-1.6-.06-5-1.93-6.9z\"></svg>", !1, !0, !1), El = /*#__PURE__*/ m("<svg><path d=\"M12 18.5V22\"></svg>", !1, !0, !1);
function Dl(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [Tl(), El()];
	} }));
}
Dl.displayName = "Cannabis";
//#endregion
//#region src/icons/captions-off.tsx
var Ol = /*#__PURE__*/ m("<svg><path d=\"M21 15.5V7a2 2 0 0 0-2-2h-8.5M19 19H5a2 2 0 0 1-2-2V7c0-1.1.9-2 2-2\"></svg>", !1, !0, !1), kl = /*#__PURE__*/ m("<svg><path d=\"M7 11h2\"></svg>", !1, !0, !1), Al = /*#__PURE__*/ m("<svg><path d=\"M16.5 11h.5\"></svg>", !1, !0, !1), jl = /*#__PURE__*/ m("<svg><path d=\"M7 15h4\"></svg>", !1, !0, !1), Ml = /*#__PURE__*/ m("<svg><path d=\"m2 2 20 20\"></svg>", !1, !0, !1);
function Nl(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			Ol(),
			kl(),
			Al(),
			jl(),
			Ml()
		];
	} }));
}
Nl.displayName = "CaptionsOff";
//#endregion
//#region src/icons/captions.tsx
var Pl = /*#__PURE__*/ m("<svg><path d=\"M5 19h14a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v10c0 1.1.9 2 2 2\"></svg>", !1, !0, !1), Fl = /*#__PURE__*/ m("<svg><path d=\"M7 11h2\"></svg>", !1, !0, !1), Il = /*#__PURE__*/ m("<svg><path d=\"M15 15h2\"></svg>", !1, !0, !1), Ll = /*#__PURE__*/ m("<svg><path d=\"M13 11h4\"></svg>", !1, !0, !1), Rl = /*#__PURE__*/ m("<svg><path d=\"M7 15h4\"></svg>", !1, !0, !1);
function zl(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			Pl(),
			Fl(),
			Il(),
			Ll(),
			Rl()
		];
	} }));
}
zl.displayName = "Captions";
//#endregion
//#region src/icons/car-front.tsx
var Bl = /*#__PURE__*/ m("<svg><rect width=18 height=8 x=3 y=10 rx=2></svg>", !1, !0, !1), Vl = /*#__PURE__*/ m("<svg><path d=\"m19 10-1.5-3.74A2 2 0 0 0 15.65 5h-7.3A2 2 0 0 0 6.5 6.26L5 10\"></svg>", !1, !0, !1), Hl = /*#__PURE__*/ m("<svg><path d=\"M5 10 3 7\"></svg>", !1, !0, !1), Ul = /*#__PURE__*/ m("<svg><path d=\"m19 10 2-3\"></svg>", !1, !0, !1), Wl = /*#__PURE__*/ m("<svg><path d=\"M5 18v2\"></svg>", !1, !0, !1), Gl = /*#__PURE__*/ m("<svg><path d=\"M19 18v2\"></svg>", !1, !0, !1), Kl = /*#__PURE__*/ m("<svg><path d=\"M17.01 14H17\"></svg>", !1, !0, !1);
function ql(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			Bl(),
			Vl(),
			Hl(),
			Ul(),
			Wl(),
			Gl(),
			Kl()
		];
	} }));
}
ql.displayName = "CarFront";
//#endregion
//#region src/icons/car-taxi-front.tsx
var Jl = /*#__PURE__*/ m("<svg><rect width=18 height=8 x=3 y=10 rx=2></svg>", !1, !0, !1), Yl = /*#__PURE__*/ m("<svg><path d=\"m19 10-1.5-3.74A2 2 0 0 0 15.65 5h-7.3A2 2 0 0 0 6.5 6.26L5 10\"></svg>", !1, !0, !1), Xl = /*#__PURE__*/ m("<svg><path d=\"M5 10 3 7\"></svg>", !1, !0, !1), Zl = /*#__PURE__*/ m("<svg><path d=\"m19 10 2-3\"></svg>", !1, !0, !1), Ql = /*#__PURE__*/ m("<svg><path d=\"M5 18v2\"></svg>", !1, !0, !1), $l = /*#__PURE__*/ m("<svg><path d=\"M19 18v2\"></svg>", !1, !0, !1), eu = /*#__PURE__*/ m("<svg><path d=\"M17.01 14H17\"></svg>", !1, !0, !1), tu = /*#__PURE__*/ m("<svg><path d=\"M10 2h4\"></svg>", !1, !0, !1);
function nu(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			Jl(),
			Yl(),
			Xl(),
			Zl(),
			Ql(),
			$l(),
			eu(),
			tu()
		];
	} }));
}
nu.displayName = "CarTaxiFront";
//#endregion
//#region src/icons/caravan.tsx
var ru = /*#__PURE__*/ m("<svg><path d=\"M18 19V9a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v8c0 1.1.9 2 2 2h2m12 0h-8m8 0h3a1 1 0 0 0 1-1v-1\"></svg>", !1, !0, !1), iu = /*#__PURE__*/ m("<svg><circle cx=8 cy=19 r=2></svg>", !1, !0, !1), au = /*#__PURE__*/ m("<svg><path d=\"M14 19v-9a1 1 0 0 0-1-1h-2a1 1 0 0 0-1 1v9\"></svg>", !1, !0, !1), ou = /*#__PURE__*/ m("<svg><path d=\"M2 9h3a1 1 0 0 1 1 1v2a1 1 0 0 1-1 1H2\"></svg>", !1, !0, !1);
function su(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			ru(),
			iu(),
			au(),
			ou()
		];
	} }));
}
su.displayName = "Caravan";
//#endregion
//#region src/icons/carrot.tsx
var cu = /*#__PURE__*/ m("<svg><path d=\"m3.75 21.68 10.2-5.07a5.1 5.1 0 0 0 1.3-8.14 4.94 4.94 0 0 0-8 1.42L2.4 20.32c-.4.87.5 1.78 1.35 1.36\"></svg>", !1, !0, !1), lu = /*#__PURE__*/ m("<svg><path d=\"m15.38 8.6 4.36-.9a2.06 2.06 0 0 1 2.45 2.24c-.16 1.6-2 2.4-3.27 1.42zm0 0L12.8 5.3a2.08 2.08 0 0 1 1.48-3.38 2.1 2.1 0 0 1 2.12 2.6z\"></svg>", !1, !0, !1), uu = /*#__PURE__*/ m("<svg><path d=\"m6 14 1.5 1.5\"></svg>", !1, !0, !1), du = /*#__PURE__*/ m("<svg><path d=\"m14 16-2-2.5\"></svg>", !1, !0, !1);
function fu(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			cu(),
			lu(),
			uu(),
			du()
		];
	} }));
}
fu.displayName = "Carrot";
//#endregion
//#region src/icons/cassette-tape.tsx
var pu = /*#__PURE__*/ m("<svg><path d=\"M4 20h16a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v12c0 1.1.9 2 2 2\"></svg>", !1, !0, !1), mu = /*#__PURE__*/ m("<svg><path d=\"M10 10a2 2 0 1 1-4 0 2 2 0 0 1 4 0\"></svg>", !1, !0, !1), hu = /*#__PURE__*/ m("<svg><path d=\"M18 10a2 2 0 1 1-4 0 2 2 0 0 1 4 0\"></svg>", !1, !0, !1), gu = /*#__PURE__*/ m("<svg><path d=\"M8 12h8\"></svg>", !1, !0, !1), _u = /*#__PURE__*/ m("<svg><path d=\"m6 20 .81-3.24a1 1 0 0 1 .97-.76h8.44a1 1 0 0 1 .97.76L18 20\"></svg>", !1, !0, !1);
function vu(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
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
			_u()
		];
	} }));
}
vu.displayName = "CassetteTape";
//#endregion
//#region src/icons/castle.tsx
var yu = /*#__PURE__*/ m("<svg><path d=\"M2 11h20M2 11v8c0 1.1.9 2 2 2h16a2 2 0 0 0 2-2v-8M2 11V9m20 2V9\"></svg>", !1, !0, !1), bu = /*#__PURE__*/ m("<svg><path d=\"M6 5h12M6 5v6h12V5M6 5V3m12 2V3\"></svg>", !1, !0, !1), xu = /*#__PURE__*/ m("<svg><path d=\"M10 5V3\"></svg>", !1, !0, !1), Su = /*#__PURE__*/ m("<svg><path d=\"M14 5V3\"></svg>", !1, !0, !1), Cu = /*#__PURE__*/ m("<svg><path d=\"M15 21v-3a3 3 0 1 0-6 0v3\"></svg>", !1, !0, !1);
function wu(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			yu(),
			bu(),
			xu(),
			Su(),
			Cu()
		];
	} }));
}
wu.displayName = "Castle";
//#endregion
//#region src/icons/cat.tsx
var Tu = /*#__PURE__*/ m("<svg><path d=\"m3.97 10.25-.85-6.02c-.07-.5.24-.97.74-1.01 1.45-.12 3.85.2 6.11 2.12q.03.03.06 0c.53-.32 2-.75 3.94.01h.05c1.08-1.08 3.7-2.84 6.25-2.22.44.1.69.55.62 1l-.86 6.16q-.02.22.03.42c3.68 14.2-20.73 13.24-16.15.04q.1-.25.05-.5Z\"></svg>", !1, !0, !1), Eu = /*#__PURE__*/ m("<svg><path d=\"M16.01 13H16\"></svg>", !1, !0, !1), Du = /*#__PURE__*/ m("<svg><path d=\"M11 17h2\"></svg>", !1, !0, !1);
function Ou(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			Tu(),
			Eu(),
			Du()
		];
	} }));
}
Ou.displayName = "Cat";
//#endregion
//#region src/icons/cctv-off.tsx
var ku = /*#__PURE__*/ m("<svg><path d=\"M3.85 4.55 2.1 9.14c-.51 1.16-.04 2.45 1.06 2.92l10.16 4.2c.58.24 1.3-.06 1.57-.68\"></svg>", !1, !0, !1), Au = /*#__PURE__*/ m("<svg><path d=\"m10.5 4.7 6.75 2.9c.55.24.78.88.52 1.46L16.7 11.5\"></svg>", !1, !0, !1), ju = /*#__PURE__*/ m("<svg><path d=\"m20.34 14.5 1.6-3.62-.01-.02-5.1.34\"></svg>", !1, !0, !1), Mu = /*#__PURE__*/ m("<svg><path d=\"M2 21v-4\"></svg>", !1, !0, !1), Nu = /*#__PURE__*/ m("<svg><path d=\"M2 19h3.35a1 1 0 0 0 .91-.6L8 14.5\"></svg>", !1, !0, !1), Pu = /*#__PURE__*/ m("<svg><path d=\"m2 2 20 20\"></svg>", !1, !0, !1);
function Fu(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			ku(),
			Au(),
			ju(),
			Mu(),
			Nu(),
			Pu()
		];
	} }));
}
Fu.displayName = "CctvOff";
//#endregion
//#region src/icons/cctv.tsx
var Iu = /*#__PURE__*/ m("<svg><path d=\"m3.17 12.06 10.16 4.2c.58.24 1.3-.06 1.57-.68l2.87-6.52c.26-.58.03-1.22-.52-1.46L6.99 3.2c-1.17-.5-2.6.11-3.14 1.35L2.1 9.14c-.51 1.16-.04 2.45 1.06 2.92Z\"></svg>", !1, !0, !1), Lu = /*#__PURE__*/ m("<svg><path d=\"m15.9 13.33 3.22 3.88h.02l2.8-6.33-.01-.02-5.1.34\"></svg>", !1, !0, !1), Ru = /*#__PURE__*/ m("<svg><path d=\"M2 21v-4\"></svg>", !1, !0, !1), zu = /*#__PURE__*/ m("<svg><path d=\"M2 19h3.35a1 1 0 0 0 .91-.6L7 16.76l1-2.25\"></svg>", !1, !0, !1);
function Bu(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			Iu(),
			Lu(),
			Ru(),
			zu()
		];
	} }));
}
Bu.displayName = "Cctv";
//#endregion
//#region src/icons/chart-candlestick.tsx
var Vu = /*#__PURE__*/ m("<svg><path d=\"M3 3v16c0 1.1.9 2 2 2h16\"></svg>", !1, !0, !1), Hu = /*#__PURE__*/ m("<svg><rect width=4 height=6 x=7 y=9 rx=1></svg>", !1, !0, !1), Uu = /*#__PURE__*/ m("<svg><rect width=4 height=8 x=15 y=5 rx=1></svg>", !1, !0, !1), Wu = /*#__PURE__*/ m("<svg><path d=\"M17 5V3\"></svg>", !1, !0, !1), Gu = /*#__PURE__*/ m("<svg><path d=\"M17 13v3\"></svg>", !1, !0, !1), Ku = /*#__PURE__*/ m("<svg><path d=\"M9 15v2\"></svg>", !1, !0, !1), qu = /*#__PURE__*/ m("<svg><path d=\"M9 9V5\"></svg>", !1, !0, !1);
function Ju(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			Vu(),
			Hu(),
			Uu(),
			Wu(),
			Gu(),
			Ku(),
			qu()
		];
	} }));
}
Ju.displayName = "ChartCandlestick";
//#endregion
//#region src/icons/chart-gantt.tsx
var Yu = /*#__PURE__*/ m("<svg><path d=\"M3 3v16c0 1.1.9 2 2 2h16\"></svg>", !1, !0, !1), Xu = /*#__PURE__*/ m("<svg><path d=\"M10 6h8\"></svg>", !1, !0, !1), Zu = /*#__PURE__*/ m("<svg><path d=\"M8 11h7\"></svg>", !1, !0, !1), Qu = /*#__PURE__*/ m("<svg><path d=\"M12 16h6\"></svg>", !1, !0, !1);
function $u(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			Yu(),
			Xu(),
			Zu(),
			Qu()
		];
	} }));
}
$u.displayName = "ChartGantt";
//#endregion
//#region src/icons/chart-line.tsx
var ed = /*#__PURE__*/ m("<svg><path d=\"M3 3v16c0 1.1.9 2 2 2h16\"></svg>", !1, !0, !1), td = /*#__PURE__*/ m("<svg><path d=\"m7 13 3.53-3.98h.03l4.7 4.96h.03L20 8\"></svg>", !1, !0, !1);
function nd(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [ed(), td()];
	} }));
}
nd.displayName = "ChartLine";
//#endregion
//#region src/icons/chart-network.tsx
var rd = /*#__PURE__*/ m("<svg><path d=\"M3 3v16c0 1.1.9 2 2 2h16\"></svg>", !1, !0, !1), id = /*#__PURE__*/ m("<svg><circle cx=12 cy=6 r=2></svg>", !1, !0, !1), ad = /*#__PURE__*/ m("<svg><circle cx=16 cy=12 r=2></svg>", !1, !0, !1), od = /*#__PURE__*/ m("<svg><circle cx=9 cy=15 r=2></svg>", !1, !0, !1), sd = /*#__PURE__*/ m("<svg><path d=\"m20 4-6 1.5\"></svg>", !1, !0, !1), cd = /*#__PURE__*/ m("<svg><path d=\"m13 8 1.5 2.5\"></svg>", !1, !0, !1), ld = /*#__PURE__*/ m("<svg><path d=\"m14 13-3 1\"></svg>", !1, !0, !1);
function ud(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			rd(),
			id(),
			ad(),
			od(),
			sd(),
			cd(),
			ld()
		];
	} }));
}
ud.displayName = "ChartNetwork";
//#endregion
//#region src/icons/chart-quadrant.tsx
var dd = /*#__PURE__*/ m("<svg><path d=\"M3 3v16c0 1.1.9 2 2 2h16\"></svg>", !1, !0, !1), fd = /*#__PURE__*/ m("<svg><path d=\"M13 3v18\"></svg>", !1, !0, !1), pd = /*#__PURE__*/ m("<svg><path d=\"M3 12h18\"></svg>", !1, !0, !1), md = /*#__PURE__*/ m("<svg><circle cx=7.5 cy=7.5 r=0.5></svg>", !1, !0, !1), hd = /*#__PURE__*/ m("<svg><circle cx=17.5 cy=5.5 r=0.5></svg>", !1, !0, !1), gd = /*#__PURE__*/ m("<svg><circle cx=7.5 cy=16.5 r=0.5></svg>", !1, !0, !1), _d = /*#__PURE__*/ m("<svg><circle cx=19.5 cy=16.5 r=0.5></svg>", !1, !0, !1);
function vd(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			dd(),
			fd(),
			pd(),
			md(),
			hd(),
			gd(),
			_d()
		];
	} }));
}
vd.displayName = "ChartQuadrant";
//#endregion
//#region src/icons/chart-scatter.tsx
var yd = /*#__PURE__*/ m("<svg><path d=\"M3 3v16c0 1.1.9 2 2 2h16\"></svg>", !1, !0, !1), bd = /*#__PURE__*/ m("<svg><circle cx=18.5 cy=5.5 r=0.5></svg>", !1, !0, !1), xd = /*#__PURE__*/ m("<svg><circle cx=7.5 cy=16.5 r=0.5></svg>", !1, !0, !1), Sd = /*#__PURE__*/ m("<svg><circle cx=12.5 cy=11.5 r=0.5></svg>", !1, !0, !1), Cd = /*#__PURE__*/ m("<svg><circle cx=17.5 cy=15.5 r=0.5></svg>", !1, !0, !1), wd = /*#__PURE__*/ m("<svg><circle cx=7.5 cy=7.5 r=0.5></svg>", !1, !0, !1);
function Td(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			yd(),
			bd(),
			xd(),
			Sd(),
			Cd(),
			wd()
		];
	} }));
}
Td.displayName = "ChartScatter";
//#endregion
//#region src/icons/chart-spline.tsx
var Ed = /*#__PURE__*/ m("<svg><path d=\"M3 3v16c0 1.1.9 2 2 2h16\"></svg>", !1, !0, !1), Dd = /*#__PURE__*/ m("<svg><path d=\"M7 16c0-2.5 1.5-10.5 6-5 2.92 3.57 5.33-3.17 5-6\"></svg>", !1, !0, !1);
function Od(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [Ed(), Dd()];
	} }));
}
Od.displayName = "ChartSpline";
//#endregion
//#region src/icons/chat-bubble-left-right.tsx
var kd = /*#__PURE__*/ m("<svg><path d=\"M18 7.9V5.57A1.6 1.6 0 0 0 16.4 4H3.6C2.72 4 2 4.7 2 5.57v11.04c0 .32.37.5.64.31l2.94-2.14q.42-.3.95-.3H8\"></svg>", !1, !0, !1), Ad = /*#__PURE__*/ m("<svg><path d=\"M15 17.67H9.4c-.77 0-1.4-.65-1.4-1.45V9.45C8 8.65 8.63 8 9.4 8h11.2c.77 0 1.4.65 1.4 1.45v10.19c0 .3-.33.47-.56.29l-2.57-1.98a1.4 1.4 0 0 0-.83-.28z\"></svg>", !1, !0, !1), jd = /*#__PURE__*/ m("<svg><path d=\"M12 11h6\"></svg>", !1, !0, !1), Md = /*#__PURE__*/ m("<svg><path d=\"M12 14h4\"></svg>", !1, !0, !1);
function Nd(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			kd(),
			Ad(),
			jd(),
			Md()
		];
	} }));
}
Nd.displayName = "ChatBubbleLeftRight";
//#endregion
//#region src/icons/chat.tsx
var Pd = /*#__PURE__*/ m("<svg><path d=\"M2 6c0-1.1.9-2 2-2h16a2 2 0 0 1 2 2v9.3a2 2 0 0 1-2 2H7.66a2 2 0 0 0-1.19.4L2.8 20.4A.5.5 0 0 1 2 20z\"></svg>", !1, !0, !1), Fd = /*#__PURE__*/ m("<svg><path d=\"M6 8h11\"></svg>", !1, !0, !1), Id = /*#__PURE__*/ m("<svg><path d=\"M6 13h9\"></svg>", !1, !0, !1);
function Ld(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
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
			Id()
		];
	} }));
}
Ld.displayName = "Chat";
//#endregion
//#region src/icons/check-check.tsx
var Rd = /*#__PURE__*/ m("<svg><path d=\"m2 11.61 5.28 5.24c.2.2.55.2.75 0L19 5.5\"></svg>", !1, !0, !1), zd = /*#__PURE__*/ m("<svg><path d=\"m22 9-7.65 8.12a.5.5 0 0 1-.71.02L13 16.5\"></svg>", !1, !0, !1);
function Bd(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [Rd(), zd()];
	} }));
}
Bd.displayName = "CheckCheck";
//#endregion
//#region src/icons/check.tsx
var Vd = /*#__PURE__*/ m("<svg><path d=\"m4 11.61 5.28 5.24c.2.2.55.2.75 0L20 6\"></svg>", !1, !0, !1);
function Hd(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return Vd();
	} }));
}
Hd.displayName = "Check";
//#endregion
//#region src/icons/chef-hat.tsx
var Ud = /*#__PURE__*/ m("<svg><path d=\"M5.63 11.88A4.2 4.2 0 0 1 3 8a4 4 0 0 1 4-4h1.21q.28-.02.44-.24a4.06 4.06 0 0 1 6.7 0q.16.23.44.24H17a4 4 0 0 1 4 4c0 1.73-1.1 3.3-2.63 3.88a.6.6 0 0 0-.37.5V19a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2v-6.61a.6.6 0 0 0-.37-.5Z\"></svg>", !1, !0, !1), Wd = /*#__PURE__*/ m("<svg><path d=\"M6 16h12\"></svg>", !1, !0, !1), Gd = /*#__PURE__*/ m("<svg><path d=\"M10 11v5\"></svg>", !1, !0, !1), Kd = /*#__PURE__*/ m("<svg><path d=\"M14 11v5\"></svg>", !1, !0, !1);
function qd(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			Ud(),
			Wd(),
			Gd(),
			Kd()
		];
	} }));
}
qd.displayName = "ChefHat";
//#endregion
//#region src/icons/cherry.tsx
var Jd = /*#__PURE__*/ m("<svg><path d=\"M6.99 13.59c-6.72-3.36-6.55 8.83-.1 8.4h.21c6.46.43 6.63-11.76-.09-8.4z\"></svg>", !1, !0, !1), Yd = /*#__PURE__*/ m("<svg><path d=\"M7 13.5C8.67 12 12 7.6 12 2\"></svg>", !1, !0, !1), Xd = /*#__PURE__*/ m("<svg><path d=\"M17 13.5C16.33 10.33 14 5 12 2\"></svg>", !1, !0, !1), Zd = /*#__PURE__*/ m("<svg><path d=\"M21.98 7C17.5 8 13.02 4.53 12 2.03l.01-.03c4.48-.98 8.96 2.5 9.97 4.99z\"></svg>", !1, !0, !1), Qd = /*#__PURE__*/ m("<svg><path d=\"M16.99 13.59c-6.72-3.36-6.55 8.83-.1 8.4h.21c6.46.43 6.63-11.76-.09-8.4z\"></svg>", !1, !0, !1);
function $d(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			Jd(),
			Yd(),
			Xd(),
			Zd(),
			Qd()
		];
	} }));
}
$d.displayName = "Cherry";
//#endregion
//#region src/icons/chevron-down.tsx
var ef = /*#__PURE__*/ m("<svg><path d=\"m6 9 5.65 5.65c.2.2.5.2.7 0L18 9\"></svg>", !1, !0, !1);
function tf(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return ef();
	} }));
}
tf.displayName = "ChevronDown";
//#endregion
//#region src/icons/chevron-left.tsx
var nf = /*#__PURE__*/ m("<svg><path d=\"m15 6-5.85 5.65c-.2.2-.2.5 0 .7L15 18\"></svg>", !1, !0, !1);
function rf(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return nf();
	} }));
}
rf.displayName = "ChevronLeft";
//#endregion
//#region src/icons/chevron-right.tsx
var af = /*#__PURE__*/ m("<svg><path d=\"m9 6 5.85 5.65c.2.2.2.5 0 .7L9 18\"></svg>", !1, !0, !1);
function of(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return af();
	} }));
}
of.displayName = "ChevronRight";
//#endregion
//#region src/icons/chevron-up.tsx
var sf = /*#__PURE__*/ m("<svg><path d=\"m6 15 5.65-5.65c.2-.2.5-.2.7 0L18 15\"></svg>", !1, !0, !1);
function cf(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return sf();
	} }));
}
cf.displayName = "ChevronUp";
//#endregion
//#region src/icons/chevrons-down-up.tsx
var lf = /*#__PURE__*/ m("<svg><path d=\"m7 4 4.7 4.87a.4.4 0 0 0 .6 0L17 4\"></svg>", !1, !0, !1), uf = /*#__PURE__*/ m("<svg><path d=\"m7 20 4.65-4.65c.2-.2.5-.2.7 0L17 20\"></svg>", !1, !0, !1);
function df(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [lf(), uf()];
	} }));
}
df.displayName = "ChevronsDownUp";
//#endregion
//#region src/icons/chevrons-down.tsx
var ff = /*#__PURE__*/ m("<svg><path d=\"m7 6 4.7 4.87a.4.4 0 0 0 .6 0L17 6\"></svg>", !1, !0, !1), pf = /*#__PURE__*/ m("<svg><path d=\"m7 13 4.7 4.87a.4.4 0 0 0 .6 0L17 13\"></svg>", !1, !0, !1);
function mf(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [ff(), pf()];
	} }));
}
mf.displayName = "ChevronsDown";
//#endregion
//#region src/icons/chevrons-left-right.tsx
var hf = /*#__PURE__*/ m("<svg><path d=\"m15 7 4.87 4.7a.4.4 0 0 1 0 .6L15 17\"></svg>", !1, !0, !1), gf = /*#__PURE__*/ m("<svg><path d=\"m9 7-4.87 4.7a.4.4 0 0 0 0 .6L9 17\"></svg>", !1, !0, !1);
function _f(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [hf(), gf()];
	} }));
}
_f.displayName = "ChevronsLeftRight";
//#endregion
//#region src/icons/chevrons-left.tsx
var vf = /*#__PURE__*/ m("<svg><path d=\"m18 7-4.87 4.7a.4.4 0 0 0 0 .6L18 17\"></svg>", !1, !0, !1), yf = /*#__PURE__*/ m("<svg><path d=\"m11 7-4.87 4.7a.4.4 0 0 0 0 .6L11 17\"></svg>", !1, !0, !1);
function bf(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [vf(), yf()];
	} }));
}
bf.displayName = "ChevronsLeft";
//#endregion
//#region src/icons/chevrons-right.tsx
var xf = /*#__PURE__*/ m("<svg><path d=\"m6 7 4.87 4.7a.4.4 0 0 1 0 .6L6 17\"></svg>", !1, !0, !1), Sf = /*#__PURE__*/ m("<svg><path d=\"m13 7 4.87 4.7a.4.4 0 0 1 0 .6L13 17\"></svg>", !1, !0, !1);
function Cf(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [xf(), Sf()];
	} }));
}
Cf.displayName = "ChevronsRight";
//#endregion
//#region src/icons/chevrons-up-down.tsx
var wf = /*#__PURE__*/ m("<svg><path d=\"m7 9 4.65-4.65c.2-.2.5-.2.7 0L17 9\"></svg>", !1, !0, !1), Tf = /*#__PURE__*/ m("<svg><path d=\"m7 15 4.65 4.65c.2.2.5.2.7 0L17 15\"></svg>", !1, !0, !1);
function Ef(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [wf(), Tf()];
	} }));
}
Ef.displayName = "ChevronsUpDown";
//#endregion
//#region src/icons/chevrons-up.tsx
var Df = /*#__PURE__*/ m("<svg><path d=\"m7 11 4.65-4.65c.2-.2.5-.2.7 0L17 11\"></svg>", !1, !0, !1), Of = /*#__PURE__*/ m("<svg><path d=\"m7 18 4.65-4.65c.2-.2.5-.2.7 0L17 18\"></svg>", !1, !0, !1);
function kf(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [Df(), Of()];
	} }));
}
kf.displayName = "ChevronsUp";
//#endregion
//#region src/icons/cigarette-off.tsx
var Af = /*#__PURE__*/ m("<svg><path d=\"M21.5 16a.5.5 0 0 0 .5-.5V13a1 1 0 0 0-1-1\"></svg>", !1, !0, !1), jf = /*#__PURE__*/ m("<svg><path d=\"M12 12H3a1 1 0 0 0-1 1v2a1 1 0 0 0 1 1h13\"></svg>", !1, !0, !1), Mf = /*#__PURE__*/ m("<svg><path d=\"M15 3c0 3 2.5 3.5 3 6\"></svg>", !1, !0, !1), Nf = /*#__PURE__*/ m("<svg><path d=\"M19 3c0 3 2.5 3.5 3 6\"></svg>", !1, !0, !1), Pf = /*#__PURE__*/ m("<svg><path d=\"M7 12v4\"></svg>", !1, !0, !1), Ff = /*#__PURE__*/ m("<svg><path d=\"m2 2 20 20\"></svg>", !1, !0, !1);
function If(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			Af(),
			jf(),
			Mf(),
			Nf(),
			Pf(),
			Ff()
		];
	} }));
}
If.displayName = "CigaretteOff";
//#endregion
//#region src/icons/cigarette.tsx
var Lf = /*#__PURE__*/ m("<svg><path d=\"M21 12a1 1 0 0 1 1 1v2a1 1 0 0 1-1 1\"></svg>", !1, !0, !1), Rf = /*#__PURE__*/ m("<svg><path d=\"M17 12H3a1 1 0 0 0-1 1v2a1 1 0 0 0 1 1h14\"></svg>", !1, !0, !1), zf = /*#__PURE__*/ m("<svg><path d=\"M15 3c0 3 2.5 3.5 3 6\"></svg>", !1, !0, !1), Bf = /*#__PURE__*/ m("<svg><path d=\"M19 3c0 3 2.5 3.5 3 6\"></svg>", !1, !0, !1), Vf = /*#__PURE__*/ m("<svg><path d=\"M7 12v4\"></svg>", !1, !0, !1);
function Hf(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			Lf(),
			Rf(),
			zf(),
			Bf(),
			Vf()
		];
	} }));
}
Hf.displayName = "Cigarette";
//#endregion
//#region src/icons/circle-arrow-down.tsx
var Uf = /*#__PURE__*/ m("<svg><path d=\"m8 12 3.87 3.91c.07.12.19.12.26 0L16 12\"></svg>", !1, !0, !1), Wf = /*#__PURE__*/ m("<svg><path d=\"M12 15V8\"></svg>", !1, !0, !1), Gf = /*#__PURE__*/ m("<svg><circle cx=12 cy=12 r=10></svg>", !1, !0, !1);
function Kf(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			Uf(),
			Wf(),
			Gf()
		];
	} }));
}
Kf.displayName = "CircleArrowDown";
//#endregion
//#region src/icons/circle-arrow-left.tsx
var qf = /*#__PURE__*/ m("<svg><path d=\"m12 8-3.91 3.87c-.12.07-.12.19 0 .26L12 16\"></svg>", !1, !0, !1), Jf = /*#__PURE__*/ m("<svg><path d=\"M9 12h7\"></svg>", !1, !0, !1), Yf = /*#__PURE__*/ m("<svg><path d=\"M12 22a10 10 0 1 1 0-20 10 10 0 0 1 0 20\"></svg>", !1, !0, !1);
function Xf(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			qf(),
			Jf(),
			Yf()
		];
	} }));
}
Xf.displayName = "CircleArrowLeft";
//#endregion
//#region src/icons/circle-arrow-out-up-left.tsx
var Zf = /*#__PURE__*/ m("<svg><path d=\"m3 3 8 8\"></svg>", !1, !0, !1), Qf = /*#__PURE__*/ m("<svg><path d=\"M2 8V2.5c0-.28.22-.5.5-.5H8\"></svg>", !1, !0, !1), $f = /*#__PURE__*/ m("<svg><path d=\"M2 12A10 10 0 1 0 12 2\"></svg>", !1, !0, !1);
function ep(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			Zf(),
			Qf(),
			$f()
		];
	} }));
}
ep.displayName = "CircleArrowOutUpLeft";
//#endregion
//#region src/icons/circle-arrow-out-up-right.tsx
var tp = /*#__PURE__*/ m("<svg><path d=\"M16 2h5.5c.28 0 .5.22.5.5V8\"></svg>", !1, !0, !1), np = /*#__PURE__*/ m("<svg><path d=\"m13 11 8-8\"></svg>", !1, !0, !1), rp = /*#__PURE__*/ m("<svg><path d=\"M22 12A10 10 0 1 1 12 2\"></svg>", !1, !0, !1);
function ip(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			tp(),
			np(),
			rp()
		];
	} }));
}
ip.displayName = "CircleArrowOutUpRight";
//#endregion
//#region src/icons/circle-arrow-right.tsx
var ap = /*#__PURE__*/ m("<svg><path d=\"m12 8 3.91 3.87c.12.07.12.19 0 .26L12 16\"></svg>", !1, !0, !1), op = /*#__PURE__*/ m("<svg><path d=\"M15 12H8\"></svg>", !1, !0, !1), sp = /*#__PURE__*/ m("<svg><path d=\"M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20\"></svg>", !1, !0, !1);
function cp(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			ap(),
			op(),
			sp()
		];
	} }));
}
cp.displayName = "CircleArrowRight";
//#endregion
//#region src/icons/circle-arrow-up.tsx
var lp = /*#__PURE__*/ m("<svg><path d=\"m8 12 3.87-3.91c.07-.12.19-.12.26 0L16 12\"></svg>", !1, !0, !1), up = /*#__PURE__*/ m("<svg><path d=\"M12 9v7\"></svg>", !1, !0, !1), dp = /*#__PURE__*/ m("<svg><path d=\"M22 12a10 10 0 1 0-20 0 10 10 0 0 0 20 0\"></svg>", !1, !0, !1);
function fp(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			lp(),
			up(),
			dp()
		];
	} }));
}
fp.displayName = "CircleArrowUp";
//#endregion
//#region src/icons/circle-check-big.tsx
var pp = /*#__PURE__*/ m("<svg><path d=\"M21.54 9A10 10 0 1 1 15 2.46\"></svg>", !1, !0, !1), mp = /*#__PURE__*/ m("<svg><path d=\"m9.5 10.5 2.23 1.85a1 1 0 0 0 1.44-.23L21 3\"></svg>", !1, !0, !1);
function hp(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [pp(), mp()];
	} }));
}
hp.displayName = "CircleCheckBig";
//#endregion
//#region src/icons/circle-check.tsx
var gp = /*#__PURE__*/ m("<svg><circle cx=12 cy=12 r=10></svg>", !1, !0, !1), _p = /*#__PURE__*/ m("<svg><path d=\"m9 13 1.73 1.35a1 1 0 0 0 1.44-.23L15 10\"></svg>", !1, !0, !1);
function vp(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [gp(), _p()];
	} }));
}
vp.displayName = "CircleCheck";
//#endregion
//#region src/icons/circle-chevron-down.tsx
var yp = /*#__PURE__*/ m("<svg><path d=\"m8 10 3.76 3.9c.13.13.35.13.48 0L16 10\"></svg>", !1, !0, !1), bp = /*#__PURE__*/ m("<svg><circle cx=12 cy=12 r=10></svg>", !1, !0, !1);
function xp(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [yp(), bp()];
	} }));
}
xp.displayName = "CircleChevronDown";
//#endregion
//#region src/icons/circle-chevron-left.tsx
var Sp = /*#__PURE__*/ m("<svg><path d=\"m14 16-3.65-3.65a.5.5 0 0 1 0-.7L14 8\"></svg>", !1, !0, !1), Cp = /*#__PURE__*/ m("<svg><path d=\"M12 2a10 10 0 1 1 0 20 10 10 0 0 1 0-20\"></svg>", !1, !0, !1);
function wp(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [Sp(), Cp()];
	} }));
}
wp.displayName = "CircleChevronLeft";
//#endregion
//#region src/icons/circle-chevron-right.tsx
var Tp = /*#__PURE__*/ m("<svg><path d=\"m10 16 3.65-3.65a.5.5 0 0 0 0-.7L10 8\"></svg>", !1, !0, !1), Ep = /*#__PURE__*/ m("<svg><path d=\"M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20\"></svg>", !1, !0, !1);
function Dp(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [Tp(), Ep()];
	} }));
}
Dp.displayName = "CircleChevronRight";
//#endregion
//#region src/icons/circle-chevron-up.tsx
var Op = /*#__PURE__*/ m("<svg><path d=\"m8 14 3.65-3.65c.2-.2.5-.2.7 0L16 14\"></svg>", !1, !0, !1), kp = /*#__PURE__*/ m("<svg><path d=\"M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20\"></svg>", !1, !0, !1);
function Ap(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [Op(), kp()];
	} }));
}
Ap.displayName = "CircleChevronUp";
//#endregion
//#region src/icons/circle-dollar-sign.tsx
var jp = /*#__PURE__*/ m("<svg><circle cx=12 cy=12 r=10></svg>", !1, !0, !1), Mp = /*#__PURE__*/ m("<svg><path d=\"M12 6v12\"></svg>", !1, !0, !1), Np = /*#__PURE__*/ m("<svg><path d=\"M16 8h-6a2 2 0 1 0 0 4h4a2 2 0 1 1 0 4H8\"></svg>", !1, !0, !1);
function Pp(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			jp(),
			Mp(),
			Np()
		];
	} }));
}
Pp.displayName = "CircleDollarSign";
//#endregion
//#region src/icons/circle-dot-dashed.tsx
var Fp = /*#__PURE__*/ m("<svg><path d=\"M21.81 10.05a10 10 0 0 1 0 3.9m-1.5-7.5a10 10 0 0 0-2.75-2.77m-3.6-1.49a10 10 0 0 0-3.91 0m-3.6 1.5q-1.66 1.1-2.77 2.75m-1.49 3.6a10 10 0 0 0 0 3.91m1.5 3.6a10 10 0 0 0 2.75 2.77m3.6 1.49a10 10 0 0 0 3.91 0m3.6-1.5a10 10 0 0 0 2.77-2.75\"></svg>", !1, !0, !1), Ip = /*#__PURE__*/ m("<svg><circle cx=12 cy=12 r=1></svg>", !1, !0, !1);
function Lp(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [Fp(), Ip()];
	} }));
}
Lp.displayName = "CircleDotDashed";
//#endregion
//#region src/icons/circle-dot.tsx
var Rp = /*#__PURE__*/ m("<svg><circle cx=12 cy=12 r=10></svg>", !1, !0, !1), zp = /*#__PURE__*/ m("<svg><circle cx=12 cy=12 r=1></svg>", !1, !0, !1);
function Bp(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [Rp(), zp()];
	} }));
}
Bp.displayName = "CircleDot";
//#endregion
//#region src/icons/circle-equal.tsx
var Vp = /*#__PURE__*/ m("<svg><circle cx=12 cy=12 r=10></svg>", !1, !0, !1), Hp = /*#__PURE__*/ m("<svg><path d=\"M7 10h10\"></svg>", !1, !0, !1), Up = /*#__PURE__*/ m("<svg><path d=\"M7 14h10\"></svg>", !1, !0, !1);
function Wp(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			Vp(),
			Hp(),
			Up()
		];
	} }));
}
Wp.displayName = "CircleEqual";
//#endregion
//#region src/icons/circle-fading-arrow-up.tsx
var Gp = /*#__PURE__*/ m("<svg><path d=\"M20 18a10 10 0 0 0-8-16\"></svg>", !1, !0, !1), Kp = /*#__PURE__*/ m("<svg><path d=\"M17 20.66a10 10 0 0 1-7 1.14\"></svg>", !1, !0, !1), qp = /*#__PURE__*/ m("<svg><path d=\"M6 20a10 10 0 0 1-2.66-3\"></svg>", !1, !0, !1), Jp = /*#__PURE__*/ m("<svg><path d=\"M2.05 13a10 10 0 0 1 .15-3\"></svg>", !1, !0, !1), Yp = /*#__PURE__*/ m("<svg><path d=\"M4 6q.46-.6 1-1.14\"></svg>", !1, !0, !1), Xp = /*#__PURE__*/ m("<svg><path d=\"M12 8v8\"></svg>", !1, !0, !1), Zp = /*#__PURE__*/ m("<svg><path d=\"m8 12 3.96-3.96a.05.05 0 0 1 .08 0L16 12\"></svg>", !1, !0, !1);
function Qp(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			Gp(),
			Kp(),
			qp(),
			Jp(),
			Yp(),
			Xp(),
			Zp()
		];
	} }));
}
Qp.displayName = "CircleFadingArrowUp";
//#endregion
//#region src/icons/circle-fading-plus.tsx
var $p = /*#__PURE__*/ m("<svg><path d=\"M20 18a10 10 0 0 0-8-16\"></svg>", !1, !0, !1), em = /*#__PURE__*/ m("<svg><path d=\"M17 20.66a10 10 0 0 1-7 1.14\"></svg>", !1, !0, !1), tm = /*#__PURE__*/ m("<svg><path d=\"M6 20a10 10 0 0 1-2.66-3\"></svg>", !1, !0, !1), nm = /*#__PURE__*/ m("<svg><path d=\"M2.05 13a10 10 0 0 1 .15-3\"></svg>", !1, !0, !1), rm = /*#__PURE__*/ m("<svg><path d=\"M4 6q.46-.6 1-1.14\"></svg>", !1, !0, !1), im = /*#__PURE__*/ m("<svg><path d=\"M12 8v8\"></svg>", !1, !0, !1), am = /*#__PURE__*/ m("<svg><path d=\"M8 12h8\"></svg>", !1, !0, !1);
function om(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			$p(),
			em(),
			tm(),
			nm(),
			rm(),
			im(),
			am()
		];
	} }));
}
om.displayName = "CircleFadingPlus";
//#endregion
//#region src/icons/circle-gauge.tsx
var sm = /*#__PURE__*/ m("<svg><path d=\"M15 2.46A10 10 0 1 0 21.54 9\"></svg>", !1, !0, !1), cm = /*#__PURE__*/ m("<svg><circle cx=12 cy=12 r=2></svg>", !1, !0, !1), lm = /*#__PURE__*/ m("<svg><path d=\"m13.5 10.5 5-5\"></svg>", !1, !0, !1);
function um(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			sm(),
			cm(),
			lm()
		];
	} }));
}
um.displayName = "CircleGauge";
//#endregion
//#region src/icons/circle-letter-c.tsx
var dm = /*#__PURE__*/ m("<svg><circle cx=12 cy=12 r=10></svg>", !1, !0, !1), fm = /*#__PURE__*/ m("<svg><path d=\"M14.65 15a4 4 0 1 1 0-6\"></svg>", !1, !0, !1);
function pm(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [dm(), fm()];
	} }));
}
pm.displayName = "CircleLetterC";
//#endregion
//#region src/icons/circle-letter-p-off.tsx
var mm = /*#__PURE__*/ m("<svg><path d=\"M5 4.86a10 10 0 0 1 14.18 14.1\"></svg>", !1, !0, !1), hm = /*#__PURE__*/ m("<svg><path d=\"M15.13 21.5A10 10 0 0 1 2 12a10 10 0 0 1 .46-3\"></svg>", !1, !0, !1), gm = /*#__PURE__*/ m("<svg><path d=\"M9 8.5c0-.28.22-.5.5-.5H13a2 2 0 1 1 0 4h-1\"></svg>", !1, !0, !1), _m = /*#__PURE__*/ m("<svg><path d=\"M9 15v1\"></svg>", !1, !0, !1), vm = /*#__PURE__*/ m("<svg><path d=\"m2 2 20 20\"></svg>", !1, !0, !1);
function ym(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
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
			vm()
		];
	} }));
}
ym.displayName = "CircleLetterPOff";
//#endregion
//#region src/icons/circle-letter-p.tsx
var bm = /*#__PURE__*/ m("<svg><circle cx=12 cy=12 r=10></svg>", !1, !0, !1), xm = /*#__PURE__*/ m("<svg><path d=\"M9 12V8.5c0-.28.22-.5.5-.5H13a2 2 0 1 1 0 4zm0 0v4\"></svg>", !1, !0, !1);
function Sm(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [bm(), xm()];
	} }));
}
Sm.displayName = "CircleLetterP";
//#endregion
//#region src/icons/circle-minus.tsx
var Cm = /*#__PURE__*/ m("<svg><circle cx=12 cy=12 r=10></svg>", !1, !0, !1), wm = /*#__PURE__*/ m("<svg><path d=\"M8 12h8\"></svg>", !1, !0, !1);
function Tm(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [Cm(), wm()];
	} }));
}
Tm.displayName = "CircleMinus";
//#endregion
//#region src/icons/circle-pause.tsx
var Em = /*#__PURE__*/ m("<svg><circle cx=12 cy=12 r=10></svg>", !1, !0, !1), Dm = /*#__PURE__*/ m("<svg><path d=\"M10 15V9\"></svg>", !1, !0, !1), Om = /*#__PURE__*/ m("<svg><path d=\"M14 15V9\"></svg>", !1, !0, !1);
function km(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			Em(),
			Dm(),
			Om()
		];
	} }));
}
km.displayName = "CirclePause";
//#endregion
//#region src/icons/circle-percent.tsx
var Am = /*#__PURE__*/ m("<svg><circle cx=12 cy=12 r=10></svg>", !1, !0, !1), jm = /*#__PURE__*/ m("<svg><path d=\"m15 9-6 6\"></svg>", !1, !0, !1);
function Mm(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [Am(), jm()];
	} }));
}
Mm.displayName = "CirclePercent";
//#endregion
//#region src/icons/circle-pile.tsx
var Nm = /*#__PURE__*/ m("<svg><circle cx=12 cy=5 r=2></svg>", !1, !0, !1), Pm = /*#__PURE__*/ m("<svg><circle cx=12 cy=19 r=2></svg>", !1, !0, !1), Fm = /*#__PURE__*/ m("<svg><circle cx=8 cy=12 r=2></svg>", !1, !0, !1), Im = /*#__PURE__*/ m("<svg><circle cx=4 cy=19 r=2></svg>", !1, !0, !1), Lm = /*#__PURE__*/ m("<svg><circle cx=16 cy=12 r=2></svg>", !1, !0, !1), Rm = /*#__PURE__*/ m("<svg><circle cx=20 cy=19 r=2></svg>", !1, !0, !1);
function zm(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			Nm(),
			Pm(),
			Fm(),
			Im(),
			Lm(),
			Rm()
		];
	} }));
}
zm.displayName = "CirclePile";
//#endregion
//#region src/icons/circle-play.tsx
var Bm = /*#__PURE__*/ m("<svg><circle cx=12 cy=12 r=10></svg>", !1, !0, !1), Vm = /*#__PURE__*/ m("<svg><path d=\"M9 8.8v6.4a1 1 0 0 0 1.53.84l5.11-3.2a1 1 0 0 0 0-1.69l-5.11-3.2A1 1 0 0 0 9 8.8\"></svg>", !1, !0, !1);
function Hm(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [Bm(), Vm()];
	} }));
}
Hm.displayName = "CirclePlay";
//#endregion
//#region src/icons/circle-plus.tsx
var Um = /*#__PURE__*/ m("<svg><path d=\"M12 8v8\"></svg>", !1, !0, !1), Wm = /*#__PURE__*/ m("<svg><path d=\"M8 12h8\"></svg>", !1, !0, !1), Gm = /*#__PURE__*/ m("<svg><circle cx=12 cy=12 r=10></svg>", !1, !0, !1);
function Km(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			Um(),
			Wm(),
			Gm()
		];
	} }));
}
Km.displayName = "CirclePlus";
//#endregion
//#region src/icons/circle-power.tsx
var qm = /*#__PURE__*/ m("<svg><circle cx=12 cy=12 r=10></svg>", !1, !0, !1), Jm = /*#__PURE__*/ m("<svg><path d=\"M8 9a5 5 0 1 0 8 0\"></svg>", !1, !0, !1), Ym = /*#__PURE__*/ m("<svg><path d=\"M12 11V7\"></svg>", !1, !0, !1);
function Xm(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			qm(),
			Jm(),
			Ym()
		];
	} }));
}
Xm.displayName = "CirclePower";
//#endregion
//#region src/icons/circle-question-mark.tsx
var Zm = /*#__PURE__*/ m("<svg><circle cx=12 cy=12 r=10></svg>", !1, !0, !1), Qm = /*#__PURE__*/ m("<svg><path d=\"M9 9c.89-3.1 5.85-2.16 5.45 1.11-.11.92-1.06 1.4-1.76 1.99q-.4.32-.69.9\"></svg>", !1, !0, !1);
function $m(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [Zm(), Qm()];
	} }));
}
$m.displayName = "CircleQuestionMark";
//#endregion
//#region src/icons/circle-slash-2.tsx
var eh = /*#__PURE__*/ m("<svg><circle cx=12 cy=12 r=10></svg>", !1, !0, !1), th = /*#__PURE__*/ m("<svg><path d=\"M2 22 22 2\"></svg>", !1, !0, !1);
function nh(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [eh(), th()];
	} }));
}
nh.displayName = "CircleSlash2";
//#endregion
//#region src/icons/circle-slash.tsx
var rh = /*#__PURE__*/ m("<svg><circle cx=12 cy=12 r=10></svg>", !1, !0, !1), ih = /*#__PURE__*/ m("<svg><path d=\"m15 9-6 6\"></svg>", !1, !0, !1);
function ah(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [rh(), ih()];
	} }));
}
ah.displayName = "CircleSlash";
//#endregion
//#region src/icons/circle-stop.tsx
var oh = /*#__PURE__*/ m("<svg><circle cx=12 cy=12 r=10></svg>", !1, !0, !1), sh = /*#__PURE__*/ m("<svg><rect width=6 height=6 x=9 y=9 rx=1></svg>", !1, !0, !1);
function ch(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [oh(), sh()];
	} }));
}
ch.displayName = "CircleStop";
//#endregion
//#region src/icons/circle-user.tsx
var lh = /*#__PURE__*/ m("<svg><path d=\"M12 15a4 4 0 1 0 0-8 4 4 0 0 0 0 8\"></svg>", !1, !0, !1), uh = /*#__PURE__*/ m("<svg><path d=\"M18 20c0-2.76-2.69-5-6-5s-6 2.24-6 5\"></svg>", !1, !0, !1), dh = /*#__PURE__*/ m("<svg><circle cx=12 cy=12 r=10></svg>", !1, !0, !1);
function fh(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			lh(),
			uh(),
			dh()
		];
	} }));
}
fh.displayName = "CircleUser";
//#endregion
//#region src/icons/circle-x.tsx
var ph = /*#__PURE__*/ m("<svg><circle cx=12 cy=12 r=10></svg>", !1, !0, !1), mh = /*#__PURE__*/ m("<svg><path d=\"m9 9 6 6\"></svg>", !1, !0, !1), hh = /*#__PURE__*/ m("<svg><path d=\"m15 9-6 6\"></svg>", !1, !0, !1);
function gh(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			ph(),
			mh(),
			hh()
		];
	} }));
}
gh.displayName = "CircleX";
//#endregion
//#region src/icons/circle.tsx
var _h = /*#__PURE__*/ m("<svg><circle cx=12 cy=12 r=10></svg>", !1, !0, !1);
function vh(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return _h();
	} }));
}
vh.displayName = "Circle";
//#endregion
//#region src/icons/citrus.tsx
var yh = /*#__PURE__*/ m("<svg><path d=\"M7.45 5A8.3 8.3 0 0 0 19 16.54\"></svg>", !1, !0, !1), bh = /*#__PURE__*/ m("<svg><path d=\"M14.2 22c2.77 0 5.32-1.09 7.37-2.66a.5.5 0 0 0 .04-.73L5.38 2.38a.5.5 0 0 0-.72.04A12 12 0 0 0 2 9.88C2 16.58 7.46 22 14.2 22\"></svg>", !1, !0, !1), xh = /*#__PURE__*/ m("<svg><path d=\"M6.5 10H12a2 2 0 0 1 2 2v5.5\"></svg>", !1, !0, !1), Sh = /*#__PURE__*/ m("<svg><path d=\"M13.5 10.5 9 15\"></svg>", !1, !0, !1);
function Ch(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			yh(),
			bh(),
			xh(),
			Sh()
		];
	} }));
}
Ch.displayName = "Citrus";
//#endregion
//#region src/icons/clapperboard.tsx
var wh = /*#__PURE__*/ m("<svg><path d=\"M3 11v8c0 1.1.9 2 2 2h14a2 2 0 0 0 2-2v-8\"></svg>", !1, !0, !1), Th = /*#__PURE__*/ m("<svg><path d=\"M3 11h18\"></svg>", !1, !0, !1), Eh = /*#__PURE__*/ m("<svg><path d=\"m3 11 17-5\"></svg>", !1, !0, !1), Dh = /*#__PURE__*/ m("<svg><path d=\"m7 6 3 3\"></svg>", !1, !0, !1), Oh = /*#__PURE__*/ m("<svg><path d=\"M12.5 4.5 15 7\"></svg>", !1, !0, !1), kh = /*#__PURE__*/ m("<svg><path d=\"m3 11-.53-2.14a2 2 0 0 1 1.37-2.4L17 2.59a2 2 0 0 1 2.5 1.43L20 6\"></svg>", !1, !0, !1);
function Ah(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			wh(),
			Th(),
			Eh(),
			Dh(),
			Oh(),
			kh()
		];
	} }));
}
Ah.displayName = "Clapperboard";
//#endregion
//#region src/icons/clipboard-check.tsx
var jh = /*#__PURE__*/ m("<svg><path d=\"M8 4H6a2 2 0 0 0-2 2v14c0 1.1.9 2 2 2h12a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2h-2\"></svg>", !1, !0, !1), Mh = /*#__PURE__*/ m("<svg><rect width=8 height=4 x=8 y=2 rx=2></svg>", !1, !0, !1), Nh = /*#__PURE__*/ m("<svg><path d=\"m9 14.12 1.98 1.98q.14.12.28 0L15 12\"></svg>", !1, !0, !1);
function Ph(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			jh(),
			Mh(),
			Nh()
		];
	} }));
}
Ph.displayName = "ClipboardCheck";
//#endregion
//#region src/icons/clipboard-copy.tsx
var Fh = /*#__PURE__*/ m("<svg><path d=\"M20 10V6a2 2 0 0 0-2-2h-2\"></svg>", !1, !0, !1), Ih = /*#__PURE__*/ m("<svg><path d=\"M20 14h-8\"></svg>", !1, !0, !1), Lh = /*#__PURE__*/ m("<svg><path d=\"m15 18-3.99-3.96a.05.05 0 0 1 0-.08L15 10\"></svg>", !1, !0, !1), Rh = /*#__PURE__*/ m("<svg><path d=\"M8 4H6a2 2 0 0 0-2 2v14c0 1.1.9 2 2 2h12a2 2 0 0 0 2-2v-2\"></svg>", !1, !0, !1), zh = /*#__PURE__*/ m("<svg><path d=\"M9 6h6a1 1 0 0 0 1-1V3a1 1 0 0 0-1-1H9a1 1 0 0 0-1 1v2a1 1 0 0 0 1 1\"></svg>", !1, !0, !1);
function Bh(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			Fh(),
			Ih(),
			Lh(),
			Rh(),
			zh()
		];
	} }));
}
Bh.displayName = "ClipboardCopy";
//#endregion
//#region src/icons/clipboard-list.tsx
var Vh = /*#__PURE__*/ m("<svg><path d=\"M8 4H6a2 2 0 0 0-2 2v14c0 1.1.9 2 2 2h12a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2h-2\"></svg>", !1, !0, !1), Hh = /*#__PURE__*/ m("<svg><rect width=8 height=4 x=8 y=2 rx=2></svg>", !1, !0, !1), Uh = /*#__PURE__*/ m("<svg><path d=\"M12 18h4\"></svg>", !1, !0, !1), Wh = /*#__PURE__*/ m("<svg><path d=\"M12 14h4\"></svg>", !1, !0, !1), Gh = /*#__PURE__*/ m("<svg><path d=\"M12 10h4\"></svg>", !1, !0, !1), Kh = /*#__PURE__*/ m("<svg><circle cx=8 cy=18 r=0.5></svg>", !1, !0, !1), qh = /*#__PURE__*/ m("<svg><circle cx=8 cy=14 r=0.5></svg>", !1, !0, !1), Jh = /*#__PURE__*/ m("<svg><circle cx=8 cy=10 r=0.5></svg>", !1, !0, !1);
function Yh(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			Vh(),
			Hh(),
			Uh(),
			Wh(),
			Gh(),
			Kh(),
			qh(),
			Jh()
		];
	} }));
}
Yh.displayName = "ClipboardList";
//#endregion
//#region src/icons/clipboard-paste.tsx
var Xh = /*#__PURE__*/ m("<svg><path d=\"M20 8V6a2 2 0 0 0-2-2h-2\"></svg>", !1, !0, !1), Zh = /*#__PURE__*/ m("<svg><path d=\"M11 14h8\"></svg>", !1, !0, !1), Qh = /*#__PURE__*/ m("<svg><path d=\"m16 18 3.99-3.96a.05.05 0 0 0 0-.08L16 10\"></svg>", !1, !0, !1), $h = /*#__PURE__*/ m("<svg><path d=\"M8 4H6a2 2 0 0 0-2 2v14c0 1.1.9 2 2 2h12a2 2 0 0 0 2-2\"></svg>", !1, !0, !1), eg = /*#__PURE__*/ m("<svg><path d=\"M9 6h6a1 1 0 0 0 1-1V3a1 1 0 0 0-1-1H9a1 1 0 0 0-1 1v2a1 1 0 0 0 1 1\"></svg>", !1, !0, !1);
function tg(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			Xh(),
			Zh(),
			Qh(),
			$h(),
			eg()
		];
	} }));
}
tg.displayName = "ClipboardPaste";
//#endregion
//#region src/icons/clipboard-pen-line.tsx
var ng = /*#__PURE__*/ m("<svg><path d=\"M19.73 5A2 2 0 0 0 18 4h-2\"></svg>", !1, !0, !1), rg = /*#__PURE__*/ m("<svg><path d=\"M8 4H6a2 2 0 0 0-2 2v14c0 1.1.9 2 2 2h12a2 2 0 0 0 2-2\"></svg>", !1, !0, !1), ig = /*#__PURE__*/ m("<svg><path d=\"M8 18h1\"></svg>", !1, !0, !1), ag = /*#__PURE__*/ m("<svg><path d=\"m13 17.98.82-3.3a1 1 0 0 1 .24-.4l4.72-4.73a1.89 1.89 0 1 1 2.67 2.67l-4.72 4.72a1 1 0 0 1-.42.24l-3.29.82q-.02 0-.02-.02\"></svg>", !1, !0, !1), og = /*#__PURE__*/ m("<svg><path d=\"M9 6h6a1 1 0 0 0 1-1V3a1 1 0 0 0-1-1H9a1 1 0 0 0-1 1v2a1 1 0 0 0 1 1\"></svg>", !1, !0, !1);
function sg(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			ng(),
			rg(),
			ig(),
			ag(),
			og()
		];
	} }));
}
sg.displayName = "ClipboardPenLine";
//#endregion
//#region src/icons/clipboard-pen.tsx
var cg = /*#__PURE__*/ m("<svg><path d=\"M20 8V6a2 2 0 0 0-2-2h-2\"></svg>", !1, !0, !1), lg = /*#__PURE__*/ m("<svg><path d=\"M8 4H6a2 2 0 0 0-2 2v14c0 1.1.9 2 2 2h1.5\"></svg>", !1, !0, !1), ug = /*#__PURE__*/ m("<svg><path d=\"m11.5 21.97.93-3.7a1 1 0 0 1 .27-.47l5.3-5.3a2.12 2.12 0 0 1 3 3l-5.3 5.3a1 1 0 0 1-.47.27l-3.7.92z\"></svg>", !1, !0, !1), dg = /*#__PURE__*/ m("<svg><path d=\"M9 6h6a1 1 0 0 0 1-1V3a1 1 0 0 0-1-1H9a1 1 0 0 0-1 1v2a1 1 0 0 0 1 1\"></svg>", !1, !0, !1);
function fg(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			cg(),
			lg(),
			ug(),
			dg()
		];
	} }));
}
fg.displayName = "ClipboardPen";
//#endregion
//#region src/icons/clipboard-plus.tsx
var pg = /*#__PURE__*/ m("<svg><path d=\"M8 4H6a2 2 0 0 0-2 2v14c0 1.1.9 2 2 2h12a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2h-2\"></svg>", !1, !0, !1), mg = /*#__PURE__*/ m("<svg><path d=\"M14 2h-4a2 2 0 1 0 0 4h4a2 2 0 1 0 0-4\"></svg>", !1, !0, !1), hg = /*#__PURE__*/ m("<svg><path d=\"M12 11v6\"></svg>", !1, !0, !1), gg = /*#__PURE__*/ m("<svg><path d=\"M9 14h6\"></svg>", !1, !0, !1);
function _g(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			pg(),
			mg(),
			hg(),
			gg()
		];
	} }));
}
_g.displayName = "ClipboardPlus";
//#endregion
//#region src/icons/clipboard-type.tsx
var vg = /*#__PURE__*/ m("<svg><path d=\"M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6c0-1.1.9-2 2-2h2\"></svg>", !1, !0, !1), yg = /*#__PURE__*/ m("<svg><path d=\"M9 12.5v-1.45q0-.05.05-.05h5.9q.05 0 .05.05v1.45\"></svg>", !1, !0, !1), bg = /*#__PURE__*/ m("<svg><path d=\"M9 6h6a1 1 0 0 0 1-1V3a1 1 0 0 0-1-1H9a1 1 0 0 0-1 1v2a1 1 0 0 0 1 1\"></svg>", !1, !0, !1), xg = /*#__PURE__*/ m("<svg><path d=\"M12 11v6\"></svg>", !1, !0, !1), Sg = /*#__PURE__*/ m("<svg><path d=\"M11 17h2\"></svg>", !1, !0, !1);
function Cg(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			vg(),
			yg(),
			bg(),
			xg(),
			Sg()
		];
	} }));
}
Cg.displayName = "ClipboardType";
//#endregion
//#region src/icons/clipboard-x.tsx
var wg = /*#__PURE__*/ m("<svg><path d=\"M8 4H6a2 2 0 0 0-2 2v14c0 1.1.9 2 2 2h12a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2h-2\"></svg>", !1, !0, !1), Tg = /*#__PURE__*/ m("<svg><path d=\"M14 2h-4a2 2 0 1 0 0 4h4a2 2 0 1 0 0-4\"></svg>", !1, !0, !1), Eg = /*#__PURE__*/ m("<svg><path d=\"m9 11 6 6\"></svg>", !1, !0, !1), Dg = /*#__PURE__*/ m("<svg><path d=\"m9 17 6-6\"></svg>", !1, !0, !1);
function Og(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			wg(),
			Tg(),
			Eg(),
			Dg()
		];
	} }));
}
Og.displayName = "ClipboardX";
//#endregion
//#region src/icons/clipboard.tsx
var kg = /*#__PURE__*/ m("<svg><path d=\"M8 4H6a2 2 0 0 0-2 2v14c0 1.1.9 2 2 2h12a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2h-2\"></svg>", !1, !0, !1), Ag = /*#__PURE__*/ m("<svg><rect width=8 height=4 x=8 y=2 rx=2></svg>", !1, !0, !1), jg = /*#__PURE__*/ m("<svg><path d=\"M8 10h4\"></svg>", !1, !0, !1), Mg = /*#__PURE__*/ m("<svg><path d=\"M8 14h8\"></svg>", !1, !0, !1), Ng = /*#__PURE__*/ m("<svg><path d=\"M8 18h5\"></svg>", !1, !0, !1);
function Pg(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			kg(),
			Ag(),
			jg(),
			Mg(),
			Ng()
		];
	} }));
}
Pg.displayName = "Clipboard";
//#endregion
//#region src/icons/clock-arrow-left.tsx
var Fg = /*#__PURE__*/ m("<svg><path d=\"M22 12a10 10 0 1 0-10 10\"></svg>", !1, !0, !1), Ig = /*#__PURE__*/ m("<svg><path d=\"m18 13-3.91 3.9c-.12.05-.12.15 0 .2L18 21\"></svg>", !1, !0, !1), Lg = /*#__PURE__*/ m("<svg><path d=\"M15 17h7\"></svg>", !1, !0, !1), Rg = /*#__PURE__*/ m("<svg><path d=\"M12 6v5l1 1\"></svg>", !1, !0, !1);
function zg(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			Fg(),
			Ig(),
			Lg(),
			Rg()
		];
	} }));
}
zg.displayName = "ClockArrowLeft";
//#endregion
//#region src/icons/cloud-cog.tsx
var Bg = /*#__PURE__*/ m("<svg><path d=\"M6 15c-1.67-.1-3-1.53-3-3.27a3.23 3.23 0 0 1 3.18-3.29c0-3 2.37-5.44 5.3-5.44a5.3 5.3 0 0 1 4.86 3.3l.42-.03A4.3 4.3 0 0 1 21 10.64\"></svg>", !1, !0, !1), Vg = /*#__PURE__*/ m("<svg><circle cx=14 cy=15 r=3></svg>", !1, !0, !1), Hg = /*#__PURE__*/ m("<svg><path d=\"M11 15h-1\"></svg>", !1, !0, !1), Ug = /*#__PURE__*/ m("<svg><path d=\"M17 15h1\"></svg>", !1, !0, !1), Wg = /*#__PURE__*/ m("<svg><path d=\"M14 11v1\"></svg>", !1, !0, !1), Gg = /*#__PURE__*/ m("<svg><path d=\"M14 18v1\"></svg>", !1, !0, !1), Kg = /*#__PURE__*/ m("<svg><path d=\"m17 12-.5.5\"></svg>", !1, !0, !1), qg = /*#__PURE__*/ m("<svg><path d=\"m11.5 17.5-.5.5\"></svg>", !1, !0, !1), Jg = /*#__PURE__*/ m("<svg><path d=\"M11.5 12.5 11 12\"></svg>", !1, !0, !1), Yg = /*#__PURE__*/ m("<svg><path d=\"m16.5 17.5.5.5\"></svg>", !1, !0, !1);
function Xg(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			Bg(),
			Vg(),
			Hg(),
			Ug(),
			Wg(),
			Gg(),
			Kg(),
			qg(),
			Jg(),
			Yg()
		];
	} }));
}
Xg.displayName = "CloudCog";
//#endregion
//#region src/icons/cloud-download.tsx
var Zg = /*#__PURE__*/ m("<svg><path d=\"M20 14.45c.62-.76 1-1.74 1-2.81a4.3 4.3 0 0 0-4.67-4.35A5.3 5.3 0 0 0 11.47 4a5.4 5.4 0 0 0-5.3 5.45A3.23 3.23 0 0 0 3 12.73c0 .94.38 1.78 1 2.38\"></svg>", !1, !0, !1), Qg = /*#__PURE__*/ m("<svg><path d=\"M12 20v-7\"></svg>", !1, !0, !1), $g = /*#__PURE__*/ m("<svg><path d=\"m9 17 2.96 2.96q.04.03.08 0L15 17\"></svg>", !1, !0, !1);
function e_(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			Zg(),
			Qg(),
			$g()
		];
	} }));
}
e_.displayName = "CloudDownload";
//#endregion
//#region src/icons/cloud-drizzle.tsx
var t_ = /*#__PURE__*/ m("<svg><path d=\"M20.79 14q.21-.65.21-1.36a4.3 4.3 0 0 0-4.67-4.35A5.3 5.3 0 0 0 11.47 5a5.4 5.4 0 0 0-5.3 5.45A3.23 3.23 0 0 0 3 13.73c0 1.38.83 2.56 2 3.04\"></svg>", !1, !0, !1), n_ = /*#__PURE__*/ m("<svg><path d=\"M9 15v-1\"></svg>", !1, !0, !1), r_ = /*#__PURE__*/ m("<svg><path d=\"M9 20v-1\"></svg>", !1, !0, !1), i_ = /*#__PURE__*/ m("<svg><path d=\"M13 22v-1\"></svg>", !1, !0, !1), a_ = /*#__PURE__*/ m("<svg><path d=\"M17 19v1\"></svg>", !1, !0, !1), o_ = /*#__PURE__*/ m("<svg><path d=\"M13.01 17 13 16\"></svg>", !1, !0, !1), s_ = /*#__PURE__*/ m("<svg><path d=\"M17 14v1\"></svg>", !1, !0, !1);
function c_(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			t_(),
			n_(),
			r_(),
			i_(),
			a_(),
			o_(),
			s_()
		];
	} }));
}
c_.displayName = "CloudDrizzle";
//#endregion
//#region src/icons/cloud-fog.tsx
var l_ = /*#__PURE__*/ m("<svg><path d=\"M20.79 14q.21-.65.21-1.36a4.3 4.3 0 0 0-4.67-4.35A5.3 5.3 0 0 0 11.47 5a5.4 5.4 0 0 0-5.3 5.45A3.23 3.23 0 0 0 3 13.73c0 1.38.83 2.56 2 3.04\"></svg>", !1, !0, !1), u_ = /*#__PURE__*/ m("<svg><path d=\"M9 17h8\"></svg>", !1, !0, !1), d_ = /*#__PURE__*/ m("<svg><path d=\"M11 21h8\"></svg>", !1, !0, !1);
function f_(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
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
			d_()
		];
	} }));
}
f_.displayName = "CloudFog";
//#endregion
//#region src/icons/cloud-hail.tsx
var p_ = /*#__PURE__*/ m("<svg><path d=\"M20.79 14q.21-.65.21-1.36a4.3 4.3 0 0 0-4.67-4.35A5.3 5.3 0 0 0 11.47 5a5.4 5.4 0 0 0-5.3 5.45A3.23 3.23 0 0 0 3 13.73c0 1.38.83 2.56 2 3.04\"></svg>", !1, !0, !1), m_ = /*#__PURE__*/ m("<svg><path d=\"M9 15v2\"></svg>", !1, !0, !1), h_ = /*#__PURE__*/ m("<svg><path d=\"M13 16v2\"></svg>", !1, !0, !1), g_ = /*#__PURE__*/ m("<svg><path d=\"M17 15v2\"></svg>", !1, !0, !1), __ = /*#__PURE__*/ m("<svg><path d=\"M17.01 21H17\"></svg>", !1, !0, !1);
function v_(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			p_(),
			m_(),
			h_(),
			g_(),
			__()
		];
	} }));
}
v_.displayName = "CloudHail";
//#endregion
//#region src/icons/cloud-lightning.tsx
var y_ = /*#__PURE__*/ m("<svg><path d=\"m12.5 13-2.45 3.71q-.03.07.04.08h3.81q.07.02.04.08L11 21\"></svg>", !1, !0, !1), b_ = /*#__PURE__*/ m("<svg><path d=\"M18 16.81c1.74-.54 3-2.2 3-4.17a4.3 4.3 0 0 0-4.67-4.35A5.3 5.3 0 0 0 11.47 5a5.4 5.4 0 0 0-5.3 5.45A3.23 3.23 0 0 0 3 13.73C3 15.53 4.42 17 6.18 17\"></svg>", !1, !0, !1);
function x_(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [y_(), b_()];
	} }));
}
x_.displayName = "CloudLightning";
//#endregion
//#region src/icons/cloud-moon-rain.tsx
var S_ = /*#__PURE__*/ m("<svg><path d=\"M5 20.96a2.46 2.46 0 0 1 .47-4.88 4.12 4.12 0 0 1 7.9-1.61l.34-.02A3.28 3.28 0 0 1 16.74 19\"></svg>", !1, !0, !1), C_ = /*#__PURE__*/ m("<svg><path d=\"M9 19v2\"></svg>", !1, !0, !1), w_ = /*#__PURE__*/ m("<svg><path d=\"M13 20v2\"></svg>", !1, !0, !1), T_ = /*#__PURE__*/ m("<svg><path d=\"M18.5 12.3a5.5 5.5 0 0 0 1.77-3.12c.13-.61-.45-1.09-1.08-1.04-3.77.3-4.29-1.85-4.28-3.53 0-.61-.5-1.13-1.08-.94a5 5 0 0 0-3.4 4.31\"></svg>", !1, !0, !1);
function E_(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			S_(),
			C_(),
			w_(),
			T_()
		];
	} }));
}
E_.displayName = "CloudMoonRain";
//#endregion
//#region src/icons/cloud-moon.tsx
var D_ = /*#__PURE__*/ m("<svg><path d=\"M9.59 12a4.1 4.1 0 0 1 3.79 2.47l.33-.02a3.28 3.28 0 1 1 0 6.55H5.47A2.46 2.46 0 0 1 3 18.55a2.46 2.46 0 0 1 2.47-2.47A4.1 4.1 0 0 1 9.6 12Z\"></svg>", !1, !0, !1), O_ = /*#__PURE__*/ m("<svg><path d=\"M18.5 12.3a5.5 5.5 0 0 0 1.77-3.12c.13-.61-.45-1.09-1.08-1.04-3.77.3-4.29-1.85-4.28-3.53 0-.61-.5-1.13-1.08-.94a5 5 0 0 0-3.4 4.31\"></svg>", !1, !0, !1);
function k_(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [D_(), O_()];
	} }));
}
k_.displayName = "CloudMoon";
//#endregion
//#region src/icons/cloud-off.tsx
var A_ = /*#__PURE__*/ m("<svg><path d=\"M20.79 15q.21-.65.21-1.36a4.3 4.3 0 0 0-4.67-4.35A5.3 5.3 0 0 0 11.47 6\"></svg>", !1, !0, !1), j_ = /*#__PURE__*/ m("<svg><path d=\"M7.37 8a5.5 5.5 0 0 0-1.2 3.45A3.23 3.23 0 0 0 3 14.73C3 16.53 4.42 18 6.18 18H18\"></svg>", !1, !0, !1), M_ = /*#__PURE__*/ m("<svg><path d=\"m2 2 20 20\"></svg>", !1, !0, !1);
function N_(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			A_(),
			j_(),
			M_()
		];
	} }));
}
N_.displayName = "CloudOff";
//#endregion
//#region src/icons/cloud-rain-wind.tsx
var P_ = /*#__PURE__*/ m("<svg><path d=\"M20.79 14q.21-.65.21-1.36a4.3 4.3 0 0 0-4.67-4.35A5.3 5.3 0 0 0 11.47 5a5.4 5.4 0 0 0-5.3 5.45A3.23 3.23 0 0 0 3 13.73c0 1.38.83 2.56 2 3.04\"></svg>", !1, !0, !1), F_ = /*#__PURE__*/ m("<svg><path d=\"M9.76 15 8 19.68\"></svg>", !1, !0, !1), I_ = /*#__PURE__*/ m("<svg><path d=\"m13.53 16.24-1.76 4.68\"></svg>", !1, !0, !1), L_ = /*#__PURE__*/ m("<svg><path d=\"M17.76 15 16 19.68\"></svg>", !1, !0, !1);
function R_(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			P_(),
			F_(),
			I_(),
			L_()
		];
	} }));
}
R_.displayName = "CloudRainWind";
//#endregion
//#region src/icons/cloud-rain.tsx
var z_ = /*#__PURE__*/ m("<svg><path d=\"M20.79 14q.21-.65.21-1.36a4.3 4.3 0 0 0-4.67-4.35A5.3 5.3 0 0 0 11.47 5a5.4 5.4 0 0 0-5.3 5.45A3.23 3.23 0 0 0 3 13.73c0 1.38.83 2.56 2 3.04\"></svg>", !1, !0, !1), B_ = /*#__PURE__*/ m("<svg><path d=\"M9 15v5\"></svg>", !1, !0, !1), V_ = /*#__PURE__*/ m("<svg><path d=\"M13 17v5\"></svg>", !1, !0, !1), H_ = /*#__PURE__*/ m("<svg><path d=\"M17 15v5\"></svg>", !1, !0, !1);
function U_(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			z_(),
			B_(),
			V_(),
			H_()
		];
	} }));
}
U_.displayName = "CloudRain";
//#endregion
//#region src/icons/cloud-snow.tsx
var W_ = /*#__PURE__*/ m("<svg><g clip-path=url(#a)><path d=\"M20.79 14q.21-.65.21-1.36a4.3 4.3 0 0 0-4.67-4.35A5.3 5.3 0 0 0 11.47 5a5.4 5.4 0 0 0-5.3 5.45A3.23 3.23 0 0 0 3 13.73c0 1.38.83 2.56 2 3.04\"></path><path d=\"M17.01 20H17\"></path><path d=\"M17.01 16H17\"></svg>", !1, !0, !1), G_ = /*#__PURE__*/ m("<svg><defs><clipPath id=a><rect width=24 height=24></svg>", !1, !0, !1);
function K_(t) {
	return e(S, n({
		get size() {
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
K_.displayName = "CloudSnow";
//#endregion
//#region src/icons/cloud-sun-rain.tsx
var q_ = /*#__PURE__*/ m("<svg><path d=\"M16.74 19q.26-.6.26-1.27a3.3 3.3 0 0 0-3.63-3.27 4.12 4.12 0 0 0-7.9 1.63A2.46 2.46 0 0 0 5 20.95\"></svg>", !1, !0, !1), J_ = /*#__PURE__*/ m("<svg><path d=\"M9 19v2\"></svg>", !1, !0, !1), Y_ = /*#__PURE__*/ m("<svg><path d=\"M13 20v2\"></svg>", !1, !0, !1), X_ = /*#__PURE__*/ m("<svg><path d=\"M11 8.11A4 4 0 0 1 15.81 11\"></svg>", !1, !0, !1), Z_ = /*#__PURE__*/ m("<svg><path d=\"M13 2v2.5\"></svg>", !1, !0, !1), Q_ = /*#__PURE__*/ m("<svg><path d=\"M17.5 5.5 19 4\"></svg>", !1, !0, !1), $_ = /*#__PURE__*/ m("<svg><path d=\"M19 9.5h2.5\"></svg>", !1, !0, !1), ev = /*#__PURE__*/ m("<svg><path d=\"M8.5 5.5 6.5 4\"></svg>", !1, !0, !1);
function tv(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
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
			X_(),
			Z_(),
			Q_(),
			$_(),
			ev()
		];
	} }));
}
tv.displayName = "CloudSunRain";
//#endregion
//#region src/icons/cloud-sun.tsx
var nv = /*#__PURE__*/ m("<svg><path d=\"M9.59 12a4.1 4.1 0 0 1 3.79 2.47l.33-.02a3.28 3.28 0 1 1 0 6.55H5.47A2.46 2.46 0 0 1 3 18.55a2.46 2.46 0 0 1 2.47-2.47A4.1 4.1 0 0 1 9.6 12Z\"></svg>", !1, !0, !1), rv = /*#__PURE__*/ m("<svg><path d=\"M11 8.11A4 4 0 0 1 15.81 11\"></svg>", !1, !0, !1), iv = /*#__PURE__*/ m("<svg><path d=\"M13 2v2.5\"></svg>", !1, !0, !1), av = /*#__PURE__*/ m("<svg><path d=\"M17.5 5.5 19 4\"></svg>", !1, !0, !1), ov = /*#__PURE__*/ m("<svg><path d=\"M19 9.5h2.5\"></svg>", !1, !0, !1), sv = /*#__PURE__*/ m("<svg><path d=\"M8.5 5.5 6.5 4\"></svg>", !1, !0, !1);
function cv(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			nv(),
			rv(),
			iv(),
			av(),
			ov(),
			sv()
		];
	} }));
}
cv.displayName = "CloudSun";
//#endregion
//#region src/icons/cloud-upload.tsx
var lv = /*#__PURE__*/ m("<svg><path d=\"M20 14.45c.62-.76 1-1.74 1-2.81a4.3 4.3 0 0 0-4.67-4.35A5.3 5.3 0 0 0 11.47 4a5.4 5.4 0 0 0-5.3 5.45A3.23 3.23 0 0 0 3 12.73c0 .94.38 1.78 1 2.38\"></svg>", !1, !0, !1), uv = /*#__PURE__*/ m("<svg><path d=\"M12 14v7\"></svg>", !1, !0, !1), dv = /*#__PURE__*/ m("<svg><path d=\"m9 17 2.96-2.96a.05.05 0 0 1 .08 0L15 17\"></svg>", !1, !0, !1);
function fv(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			lv(),
			uv(),
			dv()
		];
	} }));
}
fv.displayName = "CloudUpload";
//#endregion
//#region src/icons/cloud.tsx
var pv = /*#__PURE__*/ m("<svg><path d=\"M11.47 6a5.3 5.3 0 0 1 4.87 3.3l.42-.03A4.3 4.3 0 0 1 21 13.64 4.3 4.3 0 0 1 16.76 18H6.18A3.23 3.23 0 0 1 3 14.73a3.23 3.23 0 0 1 3.18-3.29c0-3 2.37-5.44 5.3-5.44Z\"></svg>", !1, !0, !1);
function mv(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return pv();
	} }));
}
mv.displayName = "Cloud";
//#endregion
//#region src/icons/clover.tsx
var hv = /*#__PURE__*/ m("<svg><path d=\"M7.8 3.8a2.67 2.67 0 0 1 3.82 0l.37.38H12l.37-.37a2.67 2.67 0 0 1 3.83 0 2.9 2.9 0 0 1-.01 3.98 2.9 2.9 0 0 1 4 0 2.67 2.67 0 0 1 0 3.83l-.38.37V12l.37.37a2.67 2.67 0 0 1 0 3.83 2.96 2.96 0 0 1-4.03 0 2.9 2.9 0 0 1 .05 3.98 2.67 2.67 0 0 1-3.83 0l-.37-.37h0l-.37.37a2.67 2.67 0 0 1-3.83 0 2.9 2.9 0 0 1 0-3.98 2.9 2.9 0 0 1-3.98 0 2.67 2.67 0 0 1 0-3.83l.37-.37v0l-.37-.37a2.67 2.67 0 0 1 0-3.83 2.9 2.9 0 0 1 3.98 0 2.9 2.9 0 0 1 0-3.98Z\"></svg>", !1, !0, !1), gv = /*#__PURE__*/ m("<svg><path d=\"M2 22 16.5 7.5\"></svg>", !1, !0, !1), _v = /*#__PURE__*/ m("<svg><path d=\"m7.5 7.5 9 9\"></svg>", !1, !0, !1);
function vv(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			hv(),
			gv(),
			_v()
		];
	} }));
}
vv.displayName = "Clover";
//#endregion
//#region src/icons/club.tsx
var yv = /*#__PURE__*/ m("<svg><path d=\"M2 14a5.8 5.8 0 0 1 4-5.51V8a6 6 0 1 1 12 0v.49l.01.01A5.8 5.8 0 0 1 22 14a6 6 0 0 1-10.01 4.48A6 6 0 0 1 2 14\"></svg>", !1, !0, !1), bv = /*#__PURE__*/ m("<svg><path d=\"M12 18.5V22\"></svg>", !1, !0, !1);
function xv(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [yv(), bv()];
	} }));
}
xv.displayName = "Club";
//#endregion
//#region src/icons/code-xml.tsx
var Sv = /*#__PURE__*/ m("<svg><path d=\"m18 8 3.86 3.86a.2.2 0 0 1 0 .28L18 16\"></svg>", !1, !0, !1), Cv = /*#__PURE__*/ m("<svg><path d=\"m6 8-3.86 3.86a.2.2 0 0 0 0 .28L6 16\"></svg>", !1, !0, !1), wv = /*#__PURE__*/ m("<svg><path d=\"m14 4-4 16\"></svg>", !1, !0, !1);
function Tv(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			Sv(),
			Cv(),
			wv()
		];
	} }));
}
Tv.displayName = "CodeXml";
//#endregion
//#region src/icons/code.tsx
var Ev = /*#__PURE__*/ m("<svg><path d=\"m16 6 5.86 5.86a.2.2 0 0 1 0 .28L16 18\"></svg>", !1, !0, !1), Dv = /*#__PURE__*/ m("<svg><path d=\"m8 6-5.86 5.86a.2.2 0 0 0 0 .28L8 18\"></svg>", !1, !0, !1);
function Ov(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [Ev(), Dv()];
	} }));
}
Ov.displayName = "Code";
//#endregion
//#region src/icons/coffee-bean.tsx
var kv = /*#__PURE__*/ m("<svg><path d=\"M17.66 17.66c-3.9 3.9-9.6 4.54-12.73 1.41s-2.5-8.82 1.41-12.73c3.9-3.9 9.6-4.54 12.73-1.41s2.5 8.82-1.41 12.73\"></svg>", !1, !0, !1), Av = /*#__PURE__*/ m("<svg><path d=\"M19.07 4.94c-2 .6-6.57 1.99-7.08 7.07-.49 4.99-5.06 6.48-7.07 7.07\"></svg>", !1, !0, !1);
function jv(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [kv(), Av()];
	} }));
}
jv.displayName = "CoffeeBean";
//#endregion
//#region src/icons/cog.tsx
var Mv = /*#__PURE__*/ m("<svg><circle cx=12 cy=12 r=8></svg>", !1, !0, !1), Nv = /*#__PURE__*/ m("<svg><path d=\"M12 2v2\"></svg>", !1, !0, !1), Pv = /*#__PURE__*/ m("<svg><path d=\"M12 20v2\"></svg>", !1, !0, !1), Fv = /*#__PURE__*/ m("<svg><path d=\"M2 12h2\"></svg>", !1, !0, !1), Iv = /*#__PURE__*/ m("<svg><path d=\"M16 12h6\"></svg>", !1, !0, !1), Lv = /*#__PURE__*/ m("<svg><path d=\"M19.07 4.93 18 6\"></svg>", !1, !0, !1), Rv = /*#__PURE__*/ m("<svg><path d=\"m9 15-4.07 4.07\"></svg>", !1, !0, !1), zv = /*#__PURE__*/ m("<svg><path d=\"M4.93 4.93 9 9\"></svg>", !1, !0, !1), Bv = /*#__PURE__*/ m("<svg><path d=\"m18 18 1.07 1.07\"></svg>", !1, !0, !1), Vv = /*#__PURE__*/ m("<svg><circle cx=12 cy=12 r=4></svg>", !1, !0, !1), Hv = /*#__PURE__*/ m("<svg><path d=\"m15.83 2.76-.39.93M8.17 21.24l.39-.93\"></svg>", !1, !0, !1), Uv = /*#__PURE__*/ m("<svg><path d=\"m21.24 8.17-.92.39\"></svg>", !1, !0, !1), Wv = /*#__PURE__*/ m("<svg><path d=\"m3.69 15.44-.93.39\"></svg>", !1, !0, !1), Gv = /*#__PURE__*/ m("<svg><path d=\"m21.24 15.83-.93-.39\"></svg>", !1, !0, !1), Kv = /*#__PURE__*/ m("<svg><path d=\"m3.69 8.56-.93-.39\"></svg>", !1, !0, !1), qv = /*#__PURE__*/ m("<svg><path d=\"m15.83 21.24-.39-.93\"></svg>", !1, !0, !1), Jv = /*#__PURE__*/ m("<svg><path d=\"m8.56 3.69-.39-.93\"></svg>", !1, !0, !1);
function Yv(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			Mv(),
			Nv(),
			Pv(),
			Fv(),
			Iv(),
			Lv(),
			Rv(),
			zv(),
			Bv(),
			Vv(),
			Hv(),
			Uv(),
			Wv(),
			Gv(),
			Kv(),
			qv(),
			Jv()
		];
	} }));
}
Yv.displayName = "Cog";
//#endregion
//#region src/icons/coin.tsx
var Xv = /*#__PURE__*/ m("<svg><circle cx=12 cy=12 r=8></svg>", !1, !0, !1), Zv = /*#__PURE__*/ m("<svg><path d=\"M11 9h.8q.18.02.2.2V15\"></svg>", !1, !0, !1);
function Qv(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [Xv(), Zv()];
	} }));
}
Qv.displayName = "Coin";
//#endregion
//#region src/icons/column-chart-plain-increasing.tsx
var $v = /*#__PURE__*/ m("<svg><path d=\"M5 21v-6\"></svg>", !1, !0, !1), ey = /*#__PURE__*/ m("<svg><path d=\"M19 3v18\"></svg>", !1, !0, !1), ty = /*#__PURE__*/ m("<svg><path d=\"M12 21V9\"></svg>", !1, !0, !1);
function ny(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			$v(),
			ey(),
			ty()
		];
	} }));
}
ny.displayName = "ColumnChartPlainIncreasing";
//#endregion
//#region src/icons/column-chart.tsx
var ry = /*#__PURE__*/ m("<svg><path d=\"M3 3v17a1 1 0 0 0 1 1h17\"></svg>", !1, !0, !1), iy = /*#__PURE__*/ m("<svg><path d=\"M8 17v-4\"></svg>", !1, !0, !1), ay = /*#__PURE__*/ m("<svg><path d=\"M13 5v12\"></svg>", !1, !0, !1), oy = /*#__PURE__*/ m("<svg><path d=\"M18 17V9\"></svg>", !1, !0, !1);
function sy(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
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
			oy()
		];
	} }));
}
sy.displayName = "ColumnChart";
//#endregion
//#region src/icons/columns-2.tsx
var cy = /*#__PURE__*/ m("<svg><rect width=18 height=18 x=3 y=3 rx=2></svg>", !1, !0, !1), ly = /*#__PURE__*/ m("<svg><path d=\"M12 3v18\"></svg>", !1, !0, !1);
function uy(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [cy(), ly()];
	} }));
}
uy.displayName = "Columns2";
//#endregion
//#region src/icons/columns-3.tsx
var dy = /*#__PURE__*/ m("<svg><rect width=18 height=18 x=3 y=3 rx=2></svg>", !1, !0, !1), fy = /*#__PURE__*/ m("<svg><path d=\"M9 3v18\"></svg>", !1, !0, !1), py = /*#__PURE__*/ m("<svg><path d=\"M15 3v18\"></svg>", !1, !0, !1);
function my(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			dy(),
			fy(),
			py()
		];
	} }));
}
my.displayName = "Columns3";
//#endregion
//#region src/icons/combine.tsx
var hy = /*#__PURE__*/ m("<svg><rect width=7 height=7 x=3 y=3 rx=1></svg>", !1, !0, !1), gy = /*#__PURE__*/ m("<svg><rect width=7 height=7 x=14 y=14 rx=1></svg>", !1, !0, !1), _y = /*#__PURE__*/ m("<svg><path d=\"M3 14v2c0 1.1.9 2 2 2h5\"></svg>", !1, !0, !1), vy = /*#__PURE__*/ m("<svg><path d=\"m7 15 2.99 2.99V18L7 21\"></svg>", !1, !0, !1), yy = /*#__PURE__*/ m("<svg><path d=\"M14 3a1 1 0 0 1 1 1v5a1 1 0 0 1-1 1\"></svg>", !1, !0, !1), by = /*#__PURE__*/ m("<svg><path d=\"M19 3a1 1 0 0 1 1 1v5a1 1 0 0 1-1 1\"></svg>", !1, !0, !1);
function xy(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			hy(),
			gy(),
			_y(),
			vy(),
			yy(),
			by()
		];
	} }));
}
xy.displayName = "Combine";
//#endregion
//#region src/icons/command.tsx
var Sy = /*#__PURE__*/ m("<svg><path d=\"M9 9H6a3 3 0 1 1 3-3zm0 0h6M9 9v9a3 3 0 1 1-3-3h12a3 3 0 1 1-3 3V9m0 0h3a3 3 0 1 0-3-3z\"></svg>", !1, !0, !1);
function Cy(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return Sy();
	} }));
}
Cy.displayName = "Command";
//#endregion
//#region src/icons/compass.tsx
var wy = /*#__PURE__*/ m("<svg><circle cx=12 cy=12 r=10></svg>", !1, !0, !1), Ty = /*#__PURE__*/ m("<svg><path d=\"m13.05 14.32-4.67 1.55a.2.2 0 0 1-.25-.25l1.55-4.67a2 2 0 0 1 1.27-1.27l4.67-1.55c.16-.06.3.1.25.25l-1.55 4.67a2 2 0 0 1-1.27 1.27\"></svg>", !1, !0, !1);
function Ey(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [wy(), Ty()];
	} }));
}
Ey.displayName = "Compass";
//#endregion
//#region src/icons/component.tsx
var Dy = /*#__PURE__*/ m("<svg><path d=\"m12.68 2.7 2.16 2.16a1 1 0 0 1 0 1.42l-2.16 2.16a1 1 0 0 1-1.42 0L9.11 6.28a1 1 0 0 1 0-1.42l2.15-2.15a1 1 0 0 1 1.42 0Z\"></svg>", !1, !0, !1), Oy = /*#__PURE__*/ m("<svg><path d=\"m6.28 9.16 2.16 2.16a1 1 0 0 1 0 1.42l-2.16 2.15a1 1 0 0 1-1.42 0l-2.15-2.15a1 1 0 0 1 0-1.42l2.15-2.16a1 1 0 0 1 1.42 0\"></svg>", !1, !0, !1), ky = /*#__PURE__*/ m("<svg><path d=\"m19.14 9.1 2.15 2.16a1 1 0 0 1 0 1.42l-2.15 2.16a1 1 0 0 1-1.42 0l-2.16-2.16a1 1 0 0 1 0-1.42l2.16-2.15a1 1 0 0 1 1.42 0Z\"></svg>", !1, !0, !1), Ay = /*#__PURE__*/ m("<svg><path d=\"m12.74 15.56 2.15 2.16a1 1 0 0 1 0 1.42l-2.15 2.15a1 1 0 0 1-1.42 0l-2.16-2.15a1 1 0 0 1 0-1.42l2.16-2.16a1 1 0 0 1 1.42 0\"></svg>", !1, !0, !1);
function jy(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			Dy(),
			Oy(),
			ky(),
			Ay()
		];
	} }));
}
jy.displayName = "Component";
//#endregion
//#region src/icons/computer.tsx
var My = /*#__PURE__*/ m("<svg><rect width=20 height=8 x=2 y=14 rx=2></svg>", !1, !0, !1), Ny = /*#__PURE__*/ m("<svg><rect width=16 height=12 x=4 y=2 rx=2></svg>", !1, !0, !1), Py = /*#__PURE__*/ m("<svg><path d=\"M8 6h1\"></svg>", !1, !0, !1), Fy = /*#__PURE__*/ m("<svg><path d=\"M12 18h6\"></svg>", !1, !0, !1);
function Iy(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			My(),
			Ny(),
			Py(),
			Fy()
		];
	} }));
}
Iy.displayName = "Computer";
//#endregion
//#region src/icons/concierge-bell.tsx
var Ly = /*#__PURE__*/ m("<svg><path d=\"M3 20h18a1 1 0 0 0 1-1v-1a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v1a1 1 0 0 0 1 1\"></svg>", !1, !0, !1), Ry = /*#__PURE__*/ m("<svg><path d=\"M4 16a8 8 0 1 1 16 0\"></svg>", !1, !0, !1), zy = /*#__PURE__*/ m("<svg><path d=\"M12 8V4\"></svg>", !1, !0, !1), By = /*#__PURE__*/ m("<svg><path d=\"M10 4h4\"></svg>", !1, !0, !1);
function Vy(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			Ly(),
			Ry(),
			zy(),
			By()
		];
	} }));
}
Vy.displayName = "ConciergeBell";
//#endregion
//#region src/icons/cone.tsx
var Hy = /*#__PURE__*/ m("<svg><ellipse cx=12 cy=19 rx=9 ry=3></svg>", !1, !0, !1), Uy = /*#__PURE__*/ m("<svg><path d=\"m3 19 8.11-16.43a.98.98 0 0 1 1.78 0L21 19\"></svg>", !1, !0, !1);
function Wy(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [Hy(), Uy()];
	} }));
}
Wy.displayName = "Cone";
//#endregion
//#region src/icons/construction.tsx
var Gy = /*#__PURE__*/ m("<svg><rect width=20 height=8 x=2 y=6 rx=1></svg>", !1, !0, !1), Ky = /*#__PURE__*/ m("<svg><path d=\"M7 3v2\"></svg>", !1, !0, !1), qy = /*#__PURE__*/ m("<svg><path d=\"M7 14v7\"></svg>", !1, !0, !1), Jy = /*#__PURE__*/ m("<svg><path d=\"M17 3v3\"></svg>", !1, !0, !1), Yy = /*#__PURE__*/ m("<svg><path d=\"M17 14v7\"></svg>", !1, !0, !1), Xy = /*#__PURE__*/ m("<svg><path d=\"M2.5 6.5 10 14\"></svg>", !1, !0, !1), Zy = /*#__PURE__*/ m("<svg><path d=\"m8 6 8 8\"></svg>", !1, !0, !1), Qy = /*#__PURE__*/ m("<svg><path d=\"m14 6 7.5 7.5\"></svg>", !1, !0, !1);
function $y(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			Gy(),
			Ky(),
			qy(),
			Jy(),
			Yy(),
			Xy(),
			Zy(),
			Qy()
		];
	} }));
}
$y.displayName = "Construction";
//#endregion
//#region src/icons/contact-round.tsx
var eb = /*#__PURE__*/ m("<svg><rect width=18 height=18 x=3 y=3 rx=2></svg>", !1, !0, !1), tb = /*#__PURE__*/ m("<svg><circle cx=12 cy=11 r=4></svg>", !1, !0, !1), nb = /*#__PURE__*/ m("<svg><path d=\"M8 2v2\"></svg>", !1, !0, !1), rb = /*#__PURE__*/ m("<svg><path d=\"M16 2v2\"></svg>", !1, !0, !1), ib = /*#__PURE__*/ m("<svg><path d=\"M18 21a6 6 0 0 0-12 0\"></svg>", !1, !0, !1);
function ab(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			eb(),
			tb(),
			nb(),
			rb(),
			ib()
		];
	} }));
}
ab.displayName = "ContactRound";
//#endregion
//#region src/icons/contact.tsx
var ob = /*#__PURE__*/ m("<svg><rect width=18 height=18 x=3 y=3 rx=2></svg>", !1, !0, !1), sb = /*#__PURE__*/ m("<svg><circle cx=12 cy=10 r=3></svg>", !1, !0, !1), cb = /*#__PURE__*/ m("<svg><path d=\"M7 21v-2c0-1.1.9-2 2-2h6a2 2 0 0 1 2 2v2\"></svg>", !1, !0, !1), lb = /*#__PURE__*/ m("<svg><path d=\"M8 2v2\"></svg>", !1, !0, !1), ub = /*#__PURE__*/ m("<svg><path d=\"M16 2v2\"></svg>", !1, !0, !1);
function db(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			ob(),
			sb(),
			cb(),
			lb(),
			ub()
		];
	} }));
}
db.displayName = "Contact";
//#endregion
//#region src/icons/cookie.tsx
var fb = /*#__PURE__*/ m("<svg><path d=\"M21.93 13.55A10.06 10.06 0 0 1 12 22 10 10 0 0 1 2 12c0-5 3.66-9.18 8.45-9.93.3-.05.55.19.58.48A5 5 0 0 0 16 7h.02c.53 0 .98.47.98 1a5 5 0 0 0 4.45 4.97c.3.03.53.29.48.58\"></svg>", !1, !0, !1), pb = /*#__PURE__*/ m("<svg><path d=\"M22.01 8H22\"></svg>", !1, !0, !1), mb = /*#__PURE__*/ m("<svg><path d=\"M21.01 3H21\"></svg>", !1, !0, !1), hb = /*#__PURE__*/ m("<svg><path d=\"M16.01 2H16\"></svg>", !1, !0, !1), gb = /*#__PURE__*/ m("<svg><path d=\"M16.01 16H16\"></svg>", !1, !0, !1);
function _b(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			fb(),
			pb(),
			mb(),
			hb(),
			gb()
		];
	} }));
}
_b.displayName = "Cookie";
//#endregion
//#region src/icons/cooking-pot.tsx
var vb = /*#__PURE__*/ m("<svg><path d=\"M4 12v8c0 1.1.9 2 2 2h12a2 2 0 0 0 2-2v-8\"></svg>", !1, !0, !1), yb = /*#__PURE__*/ m("<svg><path d=\"M2 12h20\"></svg>", !1, !0, !1), bb = /*#__PURE__*/ m("<svg><path d=\"m4 8 16-4\"></svg>", !1, !0, !1), xb = /*#__PURE__*/ m("<svg><path d=\"m8.69 5.96-.24-.98a2 2 0 0 1 1.48-2.4l1.95-.47a2 2 0 0 1 2.4 1.47l.24.98\"></svg>", !1, !0, !1);
function Sb(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			vb(),
			yb(),
			bb(),
			xb()
		];
	} }));
}
Sb.displayName = "CookingPot";
//#endregion
//#region src/icons/copy-check.tsx
var Cb = /*#__PURE__*/ m("<svg><path d=\"M4 16a2 2 0 0 1-2-2V4c0-1.1.9-2 2-2h10a2 2 0 0 1 2 2\"></svg>", !1, !0, !1), wb = /*#__PURE__*/ m("<svg><path d=\"M20 8H10a2 2 0 0 0-2 2v10c0 1.1.9 2 2 2h10a2 2 0 0 0 2-2V10a2 2 0 0 0-2-2\"></svg>", !1, !0, !1), Tb = /*#__PURE__*/ m("<svg><path d=\"m12 15.12 1.98 1.98q.14.12.28 0L18 13\"></svg>", !1, !0, !1);
function Eb(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			Cb(),
			wb(),
			Tb()
		];
	} }));
}
Eb.displayName = "CopyCheck";
//#endregion
//#region src/icons/copy-minus.tsx
var Db = /*#__PURE__*/ m("<svg><path d=\"M4 16a2 2 0 0 1-2-2V4c0-1.1.9-2 2-2h10a2 2 0 0 1 2 2\"></svg>", !1, !0, !1), Ob = /*#__PURE__*/ m("<svg><path d=\"M10 8h10a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H10a2 2 0 0 1-2-2V10c0-1.1.9-2 2-2\"></svg>", !1, !0, !1), kb = /*#__PURE__*/ m("<svg><path d=\"M12 15h6\"></svg>", !1, !0, !1);
function Ab(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			Db(),
			Ob(),
			kb()
		];
	} }));
}
Ab.displayName = "CopyMinus";
//#endregion
//#region src/icons/copy-plus.tsx
var jb = /*#__PURE__*/ m("<svg><path d=\"M4 16a2 2 0 0 1-2-2V4c0-1.1.9-2 2-2h10a2 2 0 0 1 2 2\"></svg>", !1, !0, !1), Mb = /*#__PURE__*/ m("<svg><path d=\"M10 8h10a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H10a2 2 0 0 1-2-2V10c0-1.1.9-2 2-2\"></svg>", !1, !0, !1), Nb = /*#__PURE__*/ m("<svg><path d=\"M12 15h6\"></svg>", !1, !0, !1), Pb = /*#__PURE__*/ m("<svg><path d=\"M15 12v6\"></svg>", !1, !0, !1);
function Fb(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			jb(),
			Mb(),
			Nb(),
			Pb()
		];
	} }));
}
Fb.displayName = "CopyPlus";
//#endregion
//#region src/icons/copy-slash.tsx
var Ib = /*#__PURE__*/ m("<svg><path d=\"M4 16a2 2 0 0 1-2-2V4c0-1.1.9-2 2-2h10a2 2 0 0 1 2 2\"></svg>", !1, !0, !1), Lb = /*#__PURE__*/ m("<svg><path d=\"M10 8h10a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H10a2 2 0 0 1-2-2V10c0-1.1.9-2 2-2\"></svg>", !1, !0, !1), Rb = /*#__PURE__*/ m("<svg><path d=\"m12 18 6-6\"></svg>", !1, !0, !1);
function zb(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			Ib(),
			Lb(),
			Rb()
		];
	} }));
}
zb.displayName = "CopySlash";
//#endregion
//#region src/icons/copy-x.tsx
var Bb = /*#__PURE__*/ m("<svg><path d=\"M4 16a2 2 0 0 1-2-2V4c0-1.1.9-2 2-2h10a2 2 0 0 1 2 2\"></svg>", !1, !0, !1), Vb = /*#__PURE__*/ m("<svg><path d=\"M20 8H10a2 2 0 0 0-2 2v10c0 1.1.9 2 2 2h10a2 2 0 0 0 2-2V10a2 2 0 0 0-2-2\"></svg>", !1, !0, !1), Hb = /*#__PURE__*/ m("<svg><path d=\"m12 12 6 6\"></svg>", !1, !0, !1), Ub = /*#__PURE__*/ m("<svg><path d=\"m12 18 6-6\"></svg>", !1, !0, !1);
function Wb(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			Bb(),
			Vb(),
			Hb(),
			Ub()
		];
	} }));
}
Wb.displayName = "CopyX";
//#endregion
//#region src/icons/copy.tsx
var Gb = /*#__PURE__*/ m("<svg><path d=\"M4 16a2 2 0 0 1-2-2V4c0-1.1.9-2 2-2h10a2 2 0 0 1 2 2\"></svg>", !1, !0, !1), Kb = /*#__PURE__*/ m("<svg><rect width=14 height=14 x=8 y=8 rx=2></svg>", !1, !0, !1);
function qb(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [Gb(), Kb()];
	} }));
}
qb.displayName = "Copy";
//#endregion
//#region src/icons/corner-down-left.tsx
var Jb = /*#__PURE__*/ m("<svg><path d=\"M20 4v7a4 4 0 0 1-4 4H4\"></svg>", !1, !0, !1), Yb = /*#__PURE__*/ m("<svg><path d=\"m9 10-4.96 4.96a.05.05 0 0 0 0 .08L9 20\"></svg>", !1, !0, !1);
function Xb(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [Jb(), Yb()];
	} }));
}
Xb.displayName = "CornerDownLeft";
//#endregion
//#region src/icons/corner-down-right.tsx
var Zb = /*#__PURE__*/ m("<svg><path d=\"M4 4v7a4 4 0 0 0 4 4h12\"></svg>", !1, !0, !1), Qb = /*#__PURE__*/ m("<svg><path d=\"m15 10 4.96 4.96q.03.04 0 .08L15 20\"></svg>", !1, !0, !1);
function $b(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [Zb(), Qb()];
	} }));
}
$b.displayName = "CornerDownRight";
//#endregion
//#region src/icons/corner-left-down.tsx
var ex = /*#__PURE__*/ m("<svg><path d=\"M20 4h-7a4 4 0 0 0-4 4v12\"></svg>", !1, !0, !1), tx = /*#__PURE__*/ m("<svg><path d=\"m14 15-4.96 4.96a.05.05 0 0 1-.08 0L4 15\"></svg>", !1, !0, !1);
function nx(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [ex(), tx()];
	} }));
}
nx.displayName = "CornerLeftDown";
//#endregion
//#region src/icons/corner-left-up.tsx
var rx = /*#__PURE__*/ m("<svg><path d=\"M20 20h-7a4 4 0 0 1-4-4V4\"></svg>", !1, !0, !1), ix = /*#__PURE__*/ m("<svg><path d=\"M14 9 9.04 4.04a.05.05 0 0 0-.08 0L4 9\"></svg>", !1, !0, !1);
function ax(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [rx(), ix()];
	} }));
}
ax.displayName = "CornerLeftUp";
//#endregion
//#region src/icons/corner-right-down.tsx
var ox = /*#__PURE__*/ m("<svg><path d=\"M4 4h7a4 4 0 0 1 4 4v12\"></svg>", !1, !0, !1), sx = /*#__PURE__*/ m("<svg><path d=\"m10 15 4.96 4.96q.04.03.08 0L20 15\"></svg>", !1, !0, !1);
function cx(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [ox(), sx()];
	} }));
}
cx.displayName = "CornerRightDown";
//#endregion
//#region src/icons/corner-right-up.tsx
var lx = /*#__PURE__*/ m("<svg><path d=\"M4 20h7a4 4 0 0 0 4-4V4\"></svg>", !1, !0, !1), ux = /*#__PURE__*/ m("<svg><path d=\"m10 9 4.96-4.96a.05.05 0 0 1 .08 0L20 9\"></svg>", !1, !0, !1);
function dx(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [lx(), ux()];
	} }));
}
dx.displayName = "CornerRightUp";
//#endregion
//#region src/icons/corner-up-left.tsx
var fx = /*#__PURE__*/ m("<svg><path d=\"M20 20v-7a4 4 0 0 0-4-4H4\"></svg>", !1, !0, !1), px = /*#__PURE__*/ m("<svg><path d=\"M9 14 4.04 9.04a.05.05 0 0 1 0-.08L9 4\"></svg>", !1, !0, !1);
function mx(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [fx(), px()];
	} }));
}
mx.displayName = "CornerUpLeft";
//#endregion
//#region src/icons/corner-up-right.tsx
var hx = /*#__PURE__*/ m("<svg><path d=\"M4 20v-7a4 4 0 0 1 4-4h12\"></svg>", !1, !0, !1), gx = /*#__PURE__*/ m("<svg><path d=\"m15 14 4.96-4.96a.05.05 0 0 0 0-.08L15 4\"></svg>", !1, !0, !1);
function _x(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [hx(), gx()];
	} }));
}
_x.displayName = "CornerUpRight";
//#endregion
//#region src/icons/cpu-2.tsx
var vx = /*#__PURE__*/ m("<svg><path d=\"M6 4h12a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6c0-1.1.9-2 2-2\"></svg>", !1, !0, !1), yx = /*#__PURE__*/ m("<svg><path d=\"M14 8h1a1 1 0 0 1 1 1v1\"></svg>", !1, !0, !1), bx = /*#__PURE__*/ m("<svg><path d=\"M16 14v1a1 1 0 0 1-1 1h-1\"></svg>", !1, !0, !1), xx = /*#__PURE__*/ m("<svg><path d=\"M10 16H9a1 1 0 0 1-1-1v-1\"></svg>", !1, !0, !1), Sx = /*#__PURE__*/ m("<svg><path d=\"M10 8H9a1 1 0 0 0-1 1v1\"></svg>", !1, !0, !1), Cx = /*#__PURE__*/ m("<svg><path d=\"M7 2v2\"></svg>", !1, !0, !1), wx = /*#__PURE__*/ m("<svg><path d=\"M12 2v2\"></svg>", !1, !0, !1), Tx = /*#__PURE__*/ m("<svg><path d=\"M17 2v2\"></svg>", !1, !0, !1), Ex = /*#__PURE__*/ m("<svg><path d=\"M20 7h2\"></svg>", !1, !0, !1), Dx = /*#__PURE__*/ m("<svg><path d=\"M20 12h2\"></svg>", !1, !0, !1), Ox = /*#__PURE__*/ m("<svg><path d=\"M20 17h2\"></svg>", !1, !0, !1), kx = /*#__PURE__*/ m("<svg><path d=\"M4 7H2\"></svg>", !1, !0, !1), Ax = /*#__PURE__*/ m("<svg><path d=\"M4 12H2\"></svg>", !1, !0, !1), jx = /*#__PURE__*/ m("<svg><path d=\"M4 17H2\"></svg>", !1, !0, !1), Mx = /*#__PURE__*/ m("<svg><path d=\"M7 20v2\"></svg>", !1, !0, !1), Nx = /*#__PURE__*/ m("<svg><path d=\"M12 20v2\"></svg>", !1, !0, !1), Px = /*#__PURE__*/ m("<svg><path d=\"M17 20v2\"></svg>", !1, !0, !1);
function Fx(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			vx(),
			yx(),
			bx(),
			xx(),
			Sx(),
			Cx(),
			wx(),
			Tx(),
			Ex(),
			Dx(),
			Ox(),
			kx(),
			Ax(),
			jx(),
			Mx(),
			Nx(),
			Px()
		];
	} }));
}
Fx.displayName = "Cpu2";
//#endregion
//#region src/icons/cpu-ai.tsx
var Ix = /*#__PURE__*/ m("<svg><rect width=16 height=16 x=4 y=4 rx=2></svg>", !1, !0, !1), Lx = /*#__PURE__*/ m("<svg><path d=\"M7 2v2\"></svg>", !1, !0, !1), Rx = /*#__PURE__*/ m("<svg><path d=\"M12 2v2\"></svg>", !1, !0, !1), zx = /*#__PURE__*/ m("<svg><path d=\"M17 2v2\"></svg>", !1, !0, !1), Bx = /*#__PURE__*/ m("<svg><path d=\"M20 7h2\"></svg>", !1, !0, !1), Vx = /*#__PURE__*/ m("<svg><path d=\"M20 12h2\"></svg>", !1, !0, !1), Hx = /*#__PURE__*/ m("<svg><path d=\"M20 17h2\"></svg>", !1, !0, !1), Ux = /*#__PURE__*/ m("<svg><path d=\"M4 7H2\"></svg>", !1, !0, !1), Wx = /*#__PURE__*/ m("<svg><path d=\"M4 12H2\"></svg>", !1, !0, !1), Gx = /*#__PURE__*/ m("<svg><path d=\"M4 17H2\"></svg>", !1, !0, !1), Kx = /*#__PURE__*/ m("<svg><path d=\"M7 20v2\"></svg>", !1, !0, !1), qx = /*#__PURE__*/ m("<svg><path d=\"M12 20v2\"></svg>", !1, !0, !1), Jx = /*#__PURE__*/ m("<svg><path d=\"M17 20v2\"></svg>", !1, !0, !1), Yx = /*#__PURE__*/ m("<svg><path d=\"M12 15v-4a2 2 0 1 0-4 0v4\"></svg>", !1, !0, !1), Xx = /*#__PURE__*/ m("<svg><path d=\"M8 13h4\"></svg>", !1, !0, !1), Zx = /*#__PURE__*/ m("<svg><path d=\"M16 9v6\"></svg>", !1, !0, !1);
function Qx(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			Ix(),
			Lx(),
			Rx(),
			zx(),
			Bx(),
			Vx(),
			Hx(),
			Ux(),
			Wx(),
			Gx(),
			Kx(),
			qx(),
			Jx(),
			Yx(),
			Xx(),
			Zx()
		];
	} }));
}
Qx.displayName = "CpuAi";
//#endregion
//#region src/icons/cpu.tsx
var $x = /*#__PURE__*/ m("<svg><rect width=16 height=16 x=4 y=4 rx=2></svg>", !1, !0, !1), eS = /*#__PURE__*/ m("<svg><rect width=8 height=8 x=8 y=8 rx=1></svg>", !1, !0, !1), tS = /*#__PURE__*/ m("<svg><path d=\"M7 2v2\"></svg>", !1, !0, !1), nS = /*#__PURE__*/ m("<svg><path d=\"M12 2v2\"></svg>", !1, !0, !1), rS = /*#__PURE__*/ m("<svg><path d=\"M17 2v2\"></svg>", !1, !0, !1), iS = /*#__PURE__*/ m("<svg><path d=\"M20 7h2\"></svg>", !1, !0, !1), aS = /*#__PURE__*/ m("<svg><path d=\"M20 12h2\"></svg>", !1, !0, !1), oS = /*#__PURE__*/ m("<svg><path d=\"M20 17h2\"></svg>", !1, !0, !1), sS = /*#__PURE__*/ m("<svg><path d=\"M4 7H2\"></svg>", !1, !0, !1), cS = /*#__PURE__*/ m("<svg><path d=\"M4 12H2\"></svg>", !1, !0, !1), lS = /*#__PURE__*/ m("<svg><path d=\"M4 17H2\"></svg>", !1, !0, !1), uS = /*#__PURE__*/ m("<svg><path d=\"M7 20v2\"></svg>", !1, !0, !1), dS = /*#__PURE__*/ m("<svg><path d=\"M12 20v2\"></svg>", !1, !0, !1), fS = /*#__PURE__*/ m("<svg><path d=\"M17 20v2\"></svg>", !1, !0, !1);
function pS(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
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
			uS(),
			dS(),
			fS()
		];
	} }));
}
pS.displayName = "Cpu";
//#endregion
//#region src/icons/creative-commons.tsx
var mS = /*#__PURE__*/ m("<svg><circle cx=12 cy=12 r=10></svg>", !1, !0, !1), hS = /*#__PURE__*/ m("<svg><path d=\"M10 14.83a3 3 0 1 1 0-5.66\"></svg>", !1, !0, !1), gS = /*#__PURE__*/ m("<svg><path d=\"M17 14.83a3 3 0 1 1 0-5.66\"></svg>", !1, !0, !1);
function _S(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			mS(),
			hS(),
			gS()
		];
	} }));
}
_S.displayName = "CreativeCommons";
//#endregion
//#region src/icons/credit-card-disabled.tsx
var vS = /*#__PURE__*/ m("<svg><path d=\"M2 10v7c0 1.1.9 2 2 2h7m-9-9V7c0-1.1.9-2 2-2h16a2 2 0 0 1 2 2v3M2 10h20m0 0v1\"></svg>", !1, !0, !1), yS = /*#__PURE__*/ m("<svg><circle cx=18 cy=17 r=3></svg>", !1, !0, !1), bS = /*#__PURE__*/ m("<svg><path d=\"m16 16 4 2\"></svg>", !1, !0, !1);
function xS(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			vS(),
			yS(),
			bS()
		];
	} }));
}
xS.displayName = "CreditCardDisabled";
//#endregion
//#region src/icons/credit-card-plus.tsx
var SS = /*#__PURE__*/ m("<svg><path d=\"M2 10v7c0 1.1.9 2 2 2h7m-9-9V7c0-1.1.9-2 2-2h16a2 2 0 0 1 2 2v3M2 10h20m0 0v3\"></svg>", !1, !0, !1), CS = /*#__PURE__*/ m("<svg><path d=\"M15 18h6\"></svg>", !1, !0, !1), wS = /*#__PURE__*/ m("<svg><path d=\"M18 15v6\"></svg>", !1, !0, !1);
function TS(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			SS(),
			CS(),
			wS()
		];
	} }));
}
TS.displayName = "CreditCardPlus";
//#endregion
//#region src/icons/credit-card.tsx
var ES = /*#__PURE__*/ m("<svg><path d=\"M2 10v7c0 1.1.9 2 2 2h16a2 2 0 0 0 2-2v-7M2 10V7c0-1.1.9-2 2-2h16a2 2 0 0 1 2 2v3M2 10h20\"></svg>", !1, !0, !1);
function DS(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return ES();
	} }));
}
DS.displayName = "CreditCard";
//#endregion
//#region src/icons/croissant.tsx
var OS = /*#__PURE__*/ m("<svg><path d=\"m4.49 9.89 7.86 5.42c.67.46 1.31 1.08 2.16.36.86-.71.4-1.48.06-2.23L10.7 4.67a1.1 1.1 0 0 0-1.73-.41L4.4 8.1c-.57.47-.52 1.36.09 1.79\"></svg>", !1, !0, !1), kS = /*#__PURE__*/ m("<svg><path d=\"M12.67 16c-1.45 1.78-6.79 1.01-8.88-.96-1.64-1.56-.39-4.1.72-5.54\"></svg>", !1, !0, !1), AS = /*#__PURE__*/ m("<svg><path d=\"M15 13.92c2.24-.76 2.61-6.38 1.04-8.8-1.13-1.75-3.62-1.11-5.25-.33\"></svg>", !1, !0, !1), jS = /*#__PURE__*/ m("<svg><path d=\"M4.08 15.5c-.72 3.42 3.76 9.57 6.92 1.59\"></svg>", !1, !0, !1), MS = /*#__PURE__*/ m("<svg><path d=\"M16 5.07c3.24-.76 9.04 5.1.7 6.93\"></svg>", !1, !0, !1);
function NS(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			OS(),
			kS(),
			AS(),
			jS(),
			MS()
		];
	} }));
}
NS.displayName = "Croissant";
//#endregion
//#region src/icons/crosshair.tsx
var PS = /*#__PURE__*/ m("<svg><circle cx=12 cy=12 r=10></svg>", !1, !0, !1), FS = /*#__PURE__*/ m("<svg><path d=\"M12 2v4\"></svg>", !1, !0, !1), IS = /*#__PURE__*/ m("<svg><path d=\"M12 18v4\"></svg>", !1, !0, !1), LS = /*#__PURE__*/ m("<svg><path d=\"M18 12h4\"></svg>", !1, !0, !1), RS = /*#__PURE__*/ m("<svg><path d=\"M2 12h4\"></svg>", !1, !0, !1);
function zS(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			PS(),
			FS(),
			IS(),
			LS(),
			RS()
		];
	} }));
}
zS.displayName = "Crosshair";
//#endregion
//#region src/icons/crown-3.tsx
var BS = /*#__PURE__*/ m("<svg><path d=\"m11.86 7.08-3.01 5.28a.16.16 0 0 1-.23.06L4.25 9.5a.16.16 0 0 0-.24.18l2.17 8.7a.8.8 0 0 0 .78.62h10.08a.8.8 0 0 0 .78-.61L20 9.68a.16.16 0 0 0-.24-.18l-4.37 2.92a.16.16 0 0 1-.23-.06l-3-5.28a.16.16 0 0 0-.29 0Z\"></svg>", !1, !0, !1), VS = /*#__PURE__*/ m("<svg><circle cx=12 cy=5 r=1></svg>", !1, !0, !1), HS = /*#__PURE__*/ m("<svg><circle cx=21 cy=8 r=1></svg>", !1, !0, !1), US = /*#__PURE__*/ m("<svg><circle cx=3 cy=8 r=1></svg>", !1, !0, !1);
function WS(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			BS(),
			VS(),
			HS(),
			US()
		];
	} }));
}
WS.displayName = "Crown3";
//#endregion
//#region src/icons/crown.tsx
var GS = /*#__PURE__*/ m("<svg><path d=\"M2.13 5.5a.2.2 0 0 1 .3-.21l5.4 3.6c.09.06.22.02.28-.08l3.72-6.5a.2.2 0 0 1 .34 0l3.72 6.5c.06.1.2.14.29.07l5.39-3.6a.2.2 0 0 1 .3.22L19.2 16.24a1 1 0 0 1-.97.76H5.78a1 1 0 0 1-.97-.76z\"></svg>", !1, !0, !1), KS = /*#__PURE__*/ m("<svg><path d=\"M5 21h14\"></svg>", !1, !0, !1);
function qS(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [GS(), KS()];
	} }));
}
qS.displayName = "Crown";
//#endregion
//#region src/icons/cuboid.tsx
var JS = /*#__PURE__*/ m("<svg><path d=\"M2 10.08v5.95c0 .71.36 1.37.94 1.75l6.04 3.9c.63.41 1.42.43 2.06.04l9.97-6.02c.61-.37.99-1.05.99-1.78V7.97a2.1 2.1 0 0 0-.94-1.75l-6.04-3.9a1.9 1.9 0 0 0-2.06-.04L2.99 8.3A2.1 2.1 0 0 0 2 10.08\"></svg>", !1, !0, !1), YS = /*#__PURE__*/ m("<svg><path d=\"M10 13.5v8\"></svg>", !1, !0, !1), XS = /*#__PURE__*/ m("<svg><path d=\"m2.5 9 7 4.2a1 1 0 0 0 1 .01L21.5 7\"></svg>", !1, !0, !1);
function ZS(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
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
ZS.displayName = "Cuboid";
//#endregion
//#region src/icons/currency.tsx
var QS = /*#__PURE__*/ m("<svg><circle cx=12 cy=12 r=8></svg>", !1, !0, !1), $S = /*#__PURE__*/ m("<svg><path d=\"m3 3 3 3\"></svg>", !1, !0, !1), eC = /*#__PURE__*/ m("<svg><path d=\"m21 21-3-3\"></svg>", !1, !0, !1), tC = /*#__PURE__*/ m("<svg><path d=\"m3 21 3-3\"></svg>", !1, !0, !1), nC = /*#__PURE__*/ m("<svg><path d=\"m21 3-3 3\"></svg>", !1, !0, !1);
function rC(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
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
			eC(),
			tC(),
			nC()
		];
	} }));
}
rC.displayName = "Currency";
//#endregion
//#region src/icons/cylinder.tsx
var iC = /*#__PURE__*/ m("<svg><ellipse cx=12 cy=5 rx=9 ry=3></svg>", !1, !0, !1), aC = /*#__PURE__*/ m("<svg><path d=\"M3 5v14c0 1.66 4.03 3 9 3s9-1.34 9-3V5\"></svg>", !1, !0, !1);
function oC(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [iC(), aC()];
	} }));
}
oC.displayName = "Cylinder";
//#endregion
//#region src/icons/dam.tsx
var sC = /*#__PURE__*/ m("<svg><path d=\"M7 21h3.88a1 1 0 0 0 1-1.11l-1.78-16a1 1 0 0 0-1-.89H7a1 1 0 0 0-1 1v16a1 1 0 0 0 1 1\"></svg>", !1, !0, !1), cC = /*#__PURE__*/ m("<svg><path d=\"M6 18H2\"></svg>", !1, !0, !1), lC = /*#__PURE__*/ m("<svg><path d=\"M6 14H2\"></svg>", !1, !0, !1), uC = /*#__PURE__*/ m("<svg><path d=\"M6 10H2\"></svg>", !1, !0, !1), dC = /*#__PURE__*/ m("<svg><path d=\"M6 6H2\"></svg>", !1, !0, !1), fC = /*#__PURE__*/ m("<svg><path d=\"M11.54 13.5c1.22.8 3.32 1.64 5.46.36 1.21-.73 2.5-1.5 5 0\"></svg>", !1, !0, !1), pC = /*#__PURE__*/ m("<svg><path d=\"M12 18.77c1.25.7 3.1 1.22 5 .09 1.21-.73 2.5-1.5 5 0\"></svg>", !1, !0, !1);
function mC(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			sC(),
			cC(),
			lC(),
			uC(),
			dC(),
			fC(),
			pC()
		];
	} }));
}
mC.displayName = "Dam";
//#endregion
//#region src/icons/database-backup.tsx
var hC = /*#__PURE__*/ m("<svg><ellipse cx=12 cy=5 rx=9 ry=3></svg>", !1, !0, !1), gC = /*#__PURE__*/ m("<svg><path d=\"M8.5 14.76C5.27 14.31 3 13.24 3 12\"></svg>", !1, !0, !1), _C = /*#__PURE__*/ m("<svg><path d=\"M21 10V5\"></svg>", !1, !0, !1), vC = /*#__PURE__*/ m("<svg><path d=\"M10 21.93c-4-.3-7-1.5-7-2.93V5\"></svg>", !1, !0, !1), yC = /*#__PURE__*/ m("<svg><path d=\"M14.54 16a4 4 0 1 1 .46 4.65\"></svg>", !1, !0, !1), bC = /*#__PURE__*/ m("<svg><path d=\"m14.5 12-.45 3.57a.5.5 0 0 0 .36.55l3.09.88\"></svg>", !1, !0, !1);
function xC(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			hC(),
			gC(),
			_C(),
			vC(),
			yC(),
			bC()
		];
	} }));
}
xC.displayName = "DatabaseBackup";
//#endregion
//#region src/icons/database-search.tsx
var SC = /*#__PURE__*/ m("<svg><path d=\"M21 5c0 1.66-4.03 3-9 3S3 6.66 3 5s4.03-3 9-3 9 1.34 9 3\"></svg>", !1, !0, !1), CC = /*#__PURE__*/ m("<svg><path d=\"M11.5 15C6.76 14.9 3 13.6 3 12\"></svg>", !1, !0, !1), wC = /*#__PURE__*/ m("<svg><path d=\"M12 22c-4.97 0-9-1.34-9-3V5\"></svg>", !1, !0, !1), TC = /*#__PURE__*/ m("<svg><path d=\"M21 11.5V5\"></svg>", !1, !0, !1), EC = /*#__PURE__*/ m("<svg><circle cx=18 cy=18 r=3></svg>", !1, !0, !1), DC = /*#__PURE__*/ m("<svg><path d=\"m22 22-1.5-1.5\"></svg>", !1, !0, !1);
function OC(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			SC(),
			CC(),
			wC(),
			TC(),
			EC(),
			DC()
		];
	} }));
}
OC.displayName = "DatabaseSearch";
//#endregion
//#region src/icons/database-zap.tsx
var kC = /*#__PURE__*/ m("<svg><ellipse cx=12 cy=5 rx=9 ry=3></svg>", !1, !0, !1), AC = /*#__PURE__*/ m("<svg><path d=\"M15 14.83q-1.42.17-3 .17c-4.97 0-9-1.34-9-3\"></svg>", !1, !0, !1), jC = /*#__PURE__*/ m("<svg><path d=\"M21 9V5\"></svg>", !1, !0, !1), MC = /*#__PURE__*/ m("<svg><path d=\"M14 21.93q-.96.06-2 .07c-4.97 0-9-1.34-9-3V5\"></svg>", !1, !0, !1), NC = /*#__PURE__*/ m("<svg><path d=\"m20.5 14-2.45 3.71q-.02.07.04.08h3.81q.07.02.04.08L19 22\"></svg>", !1, !0, !1);
function PC(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			kC(),
			AC(),
			jC(),
			MC(),
			NC()
		];
	} }));
}
PC.displayName = "DatabaseZap";
//#endregion
//#region src/icons/database.tsx
var FC = /*#__PURE__*/ m("<svg><ellipse cx=12 cy=5 rx=9 ry=3></svg>", !1, !0, !1), IC = /*#__PURE__*/ m("<svg><path d=\"M21 12c0 1.66-4.03 3-9 3s-9-1.34-9-3\"></svg>", !1, !0, !1), LC = /*#__PURE__*/ m("<svg><path d=\"M3 5v14c0 1.66 4.03 3 9 3s9-1.34 9-3V5\"></svg>", !1, !0, !1);
function RC(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			FC(),
			IC(),
			LC()
		];
	} }));
}
RC.displayName = "Database";
//#endregion
//#region src/icons/delete.tsx
var zC = /*#__PURE__*/ m("<svg><path d=\"m2.33 12.74 6.4 5.73c.38.34.87.53 1.38.53h9.84c1.13 0 2.05-.9 2.05-2V7c0-1.1-.92-2-2.05-2h-9.84c-.5 0-1 .19-1.38.53l-6.4 5.73a.98.98 0 0 0 0 1.48\"></svg>", !1, !0, !1), BC = /*#__PURE__*/ m("<svg><path d=\"m12 9 6 6\"></svg>", !1, !0, !1), VC = /*#__PURE__*/ m("<svg><path d=\"m18 9-6 6\"></svg>", !1, !0, !1);
function HC(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			zC(),
			BC(),
			VC()
		];
	} }));
}
HC.displayName = "Delete";
//#endregion
//#region src/icons/dessert.tsx
var UC = /*#__PURE__*/ m("<svg><path d=\"M10 3.2c-3.77.68-6.76 3.18-7.64 6.37-.25.93-.4 1.9-.34 2.87.05.92.73 1.72 1.62 1.94a2 2 0 0 0 2.48-1.94V12a2 2 0 1 1 4 0v4a2 2 0 1 0 4 0v-4a2 2 0 1 1 4 0v.44a2 2 0 0 0 2.49 1.94 2.1 2.1 0 0 0 1.6-1.94q.04-.72-.09-1.44c-.27-3.92-3.68-7.13-8.12-7.85\"></svg>", !1, !0, !1), WC = /*#__PURE__*/ m("<svg><path d=\"M4.08 14A6 6 0 0 0 4 15c0 3.87 3.58 7 8 7s8-3.13 8-7q0-.5-.08-1\"></svg>", !1, !0, !1), GC = /*#__PURE__*/ m("<svg><circle cx=12 cy=4 r=2></svg>", !1, !0, !1);
function KC(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			UC(),
			WC(),
			GC()
		];
	} }));
}
KC.displayName = "Dessert";
//#endregion
//#region src/icons/diameter.tsx
var qC = /*#__PURE__*/ m("<svg><path d=\"M6 4a10 10 0 0 1 14 14\"></svg>", !1, !0, !1), JC = /*#__PURE__*/ m("<svg><path d=\"M18 20A10 10 0 0 1 4 6\"></svg>", !1, !0, !1), YC = /*#__PURE__*/ m("<svg><circle cx=5 cy=5 r=2></svg>", !1, !0, !1), XC = /*#__PURE__*/ m("<svg><circle cx=19 cy=19 r=2></svg>", !1, !0, !1), ZC = /*#__PURE__*/ m("<svg><path d=\"m6.5 6.5 11 11\"></svg>", !1, !0, !1);
function QC(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			qC(),
			JC(),
			YC(),
			XC(),
			ZC()
		];
	} }));
}
QC.displayName = "Diameter";
//#endregion
//#region src/icons/diamond-minus.tsx
var $C = /*#__PURE__*/ m("<svg><path d=\"m2.58 10.61 8.03-8.03a1.97 1.97 0 0 1 2.78 0l8.03 8.03c.77.77.77 2.01 0 2.78l-8.03 8.03c-.77.77-2.01.77-2.78 0L2.58 13.4a1.97 1.97 0 0 1 0-2.78Z\"></svg>", !1, !0, !1), ew = /*#__PURE__*/ m("<svg><path d=\"M8 12h8\"></svg>", !1, !0, !1);
function tw(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [$C(), ew()];
	} }));
}
tw.displayName = "DiamondMinus";
//#endregion
//#region src/icons/diamond-percent.tsx
var nw = /*#__PURE__*/ m("<svg><path d=\"m2.58 10.61 8.03-8.03a1.97 1.97 0 0 1 2.78 0l8.03 8.03c.77.77.77 2.01 0 2.78l-8.03 8.03c-.77.77-2.01.77-2.78 0L2.58 13.4a1.97 1.97 0 0 1 0-2.78Z\"></svg>", !1, !0, !1), rw = /*#__PURE__*/ m("<svg><path d=\"m9.53 14.48 4.94-4.95\"></svg>", !1, !0, !1);
function iw(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [nw(), rw()];
	} }));
}
iw.displayName = "DiamondPercent";
//#endregion
//#region src/icons/diamond-plus.tsx
var aw = /*#__PURE__*/ m("<svg><path d=\"m2.58 10.61 8.03-8.03a1.97 1.97 0 0 1 2.78 0l8.03 8.03c.77.77.77 2.01 0 2.78l-8.03 8.03c-.77.77-2.01.77-2.78 0L2.58 13.4a1.97 1.97 0 0 1 0-2.78Z\"></svg>", !1, !0, !1), ow = /*#__PURE__*/ m("<svg><path d=\"M8 12h8\"></svg>", !1, !0, !1), sw = /*#__PURE__*/ m("<svg><path d=\"M12 8v8\"></svg>", !1, !0, !1);
function cw(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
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
			sw()
		];
	} }));
}
cw.displayName = "DiamondPlus";
//#endregion
//#region src/icons/diamond.tsx
var lw = /*#__PURE__*/ m("<svg><path d=\"m2.58 10.61 8.03-8.03a1.97 1.97 0 0 1 2.78 0l8.03 8.03c.77.77.77 2.01 0 2.78l-8.03 8.03c-.77.77-2.01.77-2.78 0L2.58 13.4a1.97 1.97 0 0 1 0-2.78Z\"></svg>", !1, !0, !1);
function uw(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return lw();
	} }));
}
uw.displayName = "Diamond";
//#endregion
//#region src/icons/diff.tsx
var dw = /*#__PURE__*/ m("<svg><path d=\"M5 21h14\"></svg>", !1, !0, !1), fw = /*#__PURE__*/ m("<svg><path d=\"M5 10h14\"></svg>", !1, !0, !1), pw = /*#__PURE__*/ m("<svg><path d=\"M12 3v14\"></svg>", !1, !0, !1);
function mw(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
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
mw.displayName = "Diff";
//#endregion
//#region src/icons/disc.tsx
var hw = /*#__PURE__*/ m("<svg><circle cx=12 cy=12 r=10></svg>", !1, !0, !1), gw = /*#__PURE__*/ m("<svg><circle cx=12 cy=12 r=2></svg>", !1, !0, !1);
function _w(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [hw(), gw()];
	} }));
}
_w.displayName = "Disc";
//#endregion
//#region src/icons/divide.tsx
var vw = /*#__PURE__*/ m("<svg><path d=\"M5 12h14\"></svg>", !1, !0, !1), yw = /*#__PURE__*/ m("<svg><circle cx=12 cy=7 r=1></svg>", !1, !0, !1), bw = /*#__PURE__*/ m("<svg><circle cx=12 cy=17 r=1></svg>", !1, !0, !1);
function xw(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			vw(),
			yw(),
			bw()
		];
	} }));
}
xw.displayName = "Divide";
//#endregion
//#region src/icons/dna.tsx
var Sw = /*#__PURE__*/ m("<svg><path d=\"M2 14c2.67-2.27 4.9-4 10-2 5.74 2.24 7.73-.22 10-2\"></svg>", !1, !0, !1), Cw = /*#__PURE__*/ m("<svg><path d=\"M14 2c-1.57 1.85-2.88 3.48-2.88 6\"></svg>", !1, !0, !1), ww = /*#__PURE__*/ m("<svg><path d=\"M12.9 16c.03 2.87-1.62 4.36-2.9 6\"></svg>", !1, !0, !1), Tw = /*#__PURE__*/ m("<svg><path d=\"m6.5 11.5.75.75\"></svg>", !1, !0, !1), Ew = /*#__PURE__*/ m("<svg><path d=\"m18 12.5-.75-.75\"></svg>", !1, !0, !1), Dw = /*#__PURE__*/ m("<svg><path d=\"m10 15 2.5 2.5\"></svg>", !1, !0, !1), Ow = /*#__PURE__*/ m("<svg><path d=\"M14.5 9 12 6.5\"></svg>", !1, !0, !1), kw = /*#__PURE__*/ m("<svg><path d=\"m3 14 1.12 1.12\"></svg>", !1, !0, !1), Aw = /*#__PURE__*/ m("<svg><path d=\"m21.5 10-1.12-1.12\"></svg>", !1, !0, !1), jw = /*#__PURE__*/ m("<svg><path d=\"m7 18 3 3\"></svg>", !1, !0, !1), Mw = /*#__PURE__*/ m("<svg><path d=\"m17.5 6-3-3\"></svg>", !1, !0, !1);
function Nw(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			Sw(),
			Cw(),
			ww(),
			Tw(),
			Ew(),
			Dw(),
			Ow(),
			kw(),
			Aw(),
			jw(),
			Mw()
		];
	} }));
}
Nw.displayName = "Dna";
//#endregion
//#region src/icons/dollar-sign.tsx
var Pw = /*#__PURE__*/ m("<svg><path d=\"M11 3v18\"></svg>", !1, !0, !1), Fw = /*#__PURE__*/ m("<svg><path d=\"M15 6H9a3 3 0 0 0 0 6h4.36\"></svg>", !1, !0, !1), Iw = /*#__PURE__*/ m("<svg><path d=\"M9.45 12H13a3 3 0 1 1 0 6H7\"></svg>", !1, !0, !1);
function Lw(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			Pw(),
			Fw(),
			Iw()
		];
	} }));
}
Lw.displayName = "DollarSign";
//#endregion
//#region src/icons/download.tsx
var Rw = /*#__PURE__*/ m("<svg><path d=\"M3 15v4c0 1.1.9 2 2 2h14a2 2 0 0 0 2-2v-4\"></svg>", !1, !0, !1), zw = /*#__PURE__*/ m("<svg><path d=\"m6 10 5.3 5.3a1 1 0 0 0 1.4 0L18 10\"></svg>", !1, !0, !1), Bw = /*#__PURE__*/ m("<svg><path d=\"M12 3v11\"></svg>", !1, !0, !1);
function Vw(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			Rw(),
			zw(),
			Bw()
		];
	} }));
}
Vw.displayName = "Download";
//#endregion
//#region src/icons/draft-book.tsx
var Hw = /*#__PURE__*/ m("<svg><path d=\"M4 18v2c0 1.1.9 2 2 2h13.86M4 18h15.86M4 18V4c0-1.1.9-2 2-2h12a2 2 0 0 1 2 2v13.86q-.01.13-.14.14m.14 4h-.14m0-4-.58.54a2 2 0 0 0 0 2.92l.58.54\"></svg>", !1, !0, !1), Uw = /*#__PURE__*/ m("<svg><path d=\"M9.6 14H12m2.4 0H12m0 0V6m0 0H8.5a.5.5 0 0 0-.5.5v1.28M12 6h3.5c.28 0 .5.22.5.5v1.28\"></svg>", !1, !0, !1);
function Ww(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [Hw(), Uw()];
	} }));
}
Ww.displayName = "DraftBook";
//#endregion
//#region src/icons/drafting-compass.tsx
var Gw = /*#__PURE__*/ m("<svg><circle cx=12 cy=5 r=2></svg>", !1, !0, !1), Kw = /*#__PURE__*/ m("<svg><path d=\"M11 7 3 21\"></svg>", !1, !0, !1), qw = /*#__PURE__*/ m("<svg><path d=\"m13 7 1.71 3\"></svg>", !1, !0, !1), Jw = /*#__PURE__*/ m("<svg><path d=\"M19.1 17.68 21 21\"></svg>", !1, !0, !1), Yw = /*#__PURE__*/ m("<svg><path d=\"M19 12.14a9.97 9.97 0 0 1-14 0\"></svg>", !1, !0, !1);
function Xw(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			Gw(),
			Kw(),
			qw(),
			Jw(),
			Yw()
		];
	} }));
}
Xw.displayName = "DraftingCompass";
//#endregion
//#region src/icons/ear-off.tsx
var Zw = /*#__PURE__*/ m("<svg><path d=\"M6.32 6.5q-.15.45-.22.93L6 8\"></svg>", !1, !0, !1), Qw = /*#__PURE__*/ m("<svg><path d=\"M16.18 16.7a2 2 0 0 0-.25.64l-.2 1A4.54 4.54 0 0 1 11.28 22h-.12A4.4 4.4 0 0 1 7 19\"></svg>", !1, !0, !1), $w = /*#__PURE__*/ m("<svg><path d=\"M9 3.03A6.5 6.5 0 0 1 19 8.5v.62q0 1.64-.5 3.18\"></svg>", !1, !0, !1), eT = /*#__PURE__*/ m("<svg><path d=\"m2 2 20 20\"></svg>", !1, !0, !1), tT = /*#__PURE__*/ m("<svg><path d=\"M12 6.06q.24-.06.5-.06C13.88 6 15 7.34 15 9\"></svg>", !1, !0, !1), nT = /*#__PURE__*/ m("<svg><path d=\"M11.95 12c-.17.65-.74 1.33-1.95 2\"></svg>", !1, !0, !1);
function rT(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			Zw(),
			Qw(),
			$w(),
			eT(),
			tT(),
			nT()
		];
	} }));
}
rT.displayName = "EarOff";
//#endregion
//#region src/icons/ear.tsx
var iT = /*#__PURE__*/ m("<svg><path d=\"m6 8 .1-.57A6.5 6.5 0 0 1 19 8.5v.62c0 1.88-.51 3.73-1.48 5.35l-1.34 2.23a2 2 0 0 0-.25.64l-.2 1A4.54 4.54 0 0 1 11.28 22h-.12A4.4 4.4 0 0 1 7 19\"></svg>", !1, !0, !1), aT = /*#__PURE__*/ m("<svg><path d=\"M10 9c0-1.66 1.12-3 2.5-3S15 7.34 15 9\"></svg>", !1, !0, !1), oT = /*#__PURE__*/ m("<svg><path d=\"M10 9c1.5.83 3.62 3 0 5\"></svg>", !1, !0, !1);
function sT(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			iT(),
			aT(),
			oT()
		];
	} }));
}
sT.displayName = "Ear";
//#endregion
//#region src/icons/equal.tsx
var cT = /*#__PURE__*/ m("<svg><path d=\"M5 15h14\"></svg>", !1, !0, !1), lT = /*#__PURE__*/ m("<svg><path d=\"M5 9h14\"></svg>", !1, !0, !1);
function uT(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [cT(), lT()];
	} }));
}
uT.displayName = "Equal";
//#endregion
//#region src/icons/equalizer.tsx
var dT = /*#__PURE__*/ m("<svg><path d=\"M2 10v4\"></svg>", !1, !0, !1), fT = /*#__PURE__*/ m("<svg><path d=\"M22 10v4\"></svg>", !1, !0, !1), pT = /*#__PURE__*/ m("<svg><path d=\"M6 6v12\"></svg>", !1, !0, !1), mT = /*#__PURE__*/ m("<svg><path d=\"M18 5v13\"></svg>", !1, !0, !1), hT = /*#__PURE__*/ m("<svg><path d=\"M10 3v17.5\"></svg>", !1, !0, !1), gT = /*#__PURE__*/ m("<svg><path d=\"M14 8v8\"></svg>", !1, !0, !1);
function _T(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			dT(),
			fT(),
			pT(),
			mT(),
			hT(),
			gT()
		];
	} }));
}
_T.displayName = "Equalizer";
//#endregion
//#region src/icons/eraser.tsx
var vT = /*#__PURE__*/ m("<svg><path d=\"M22 21h-9m0 0H8.46a1 1 0 0 1-.76-.35L2.6 14.7a1 1 0 0 1 .05-1.35L13.3 2.7a1 1 0 0 1 1.42 0l7.12 7.12a1 1 0 0 1 .03 1.38z\"></svg>", !1, !0, !1), yT = /*#__PURE__*/ m("<svg><path d=\"M5.64 10.59 14 19\"></svg>", !1, !0, !1);
function bT(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [vT(), yT()];
	} }));
}
bT.displayName = "Eraser";
//#endregion
//#region src/icons/euro.tsx
var xT = /*#__PURE__*/ m("<svg><path d=\"M19 5.07a8 8 0 1 0 0 13.86\"></svg>", !1, !0, !1), ST = /*#__PURE__*/ m("<svg><path d=\"M4 9h11\"></svg>", !1, !0, !1), CT = /*#__PURE__*/ m("<svg><path d=\"M4 14h8\"></svg>", !1, !0, !1);
function wT(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			xT(),
			ST(),
			CT()
		];
	} }));
}
wT.displayName = "Euro";
//#endregion
//#region src/icons/external-link.tsx
var TT = /*#__PURE__*/ m("<svg><path d=\"M18 13v7.58c0 .23-.19.42-.42.42H3.42a.4.4 0 0 1-.42-.42V6.42c0-.23.19-.42.42-.42H11\"></svg>", !1, !0, !1), ET = /*#__PURE__*/ m("<svg><path d=\"M15 3h5.5c.28 0 .5.22.5.5V9\"></svg>", !1, !0, !1), DT = /*#__PURE__*/ m("<svg><path d=\"M10 14 20 4\"></svg>", !1, !0, !1);
function OT(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			TT(),
			ET(),
			DT()
		];
	} }));
}
OT.displayName = "ExternalLink";
//#endregion
//#region src/icons/eye-closed.tsx
var kT = /*#__PURE__*/ m("<svg><path d=\"M21 8c0 3.31-4.03 6-9 6s-9-2.69-9-6\"></svg>", !1, !0, !1), AT = /*#__PURE__*/ m("<svg><path d=\"m5 12-3 3\"></svg>", !1, !0, !1), jT = /*#__PURE__*/ m("<svg><path d=\"m19 12 3 3\"></svg>", !1, !0, !1), MT = /*#__PURE__*/ m("<svg><path d=\"m9 14-1 4\"></svg>", !1, !0, !1), NT = /*#__PURE__*/ m("<svg><path d=\"m14 14 1 4\"></svg>", !1, !0, !1);
function PT(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			kT(),
			AT(),
			jT(),
			MT(),
			NT()
		];
	} }));
}
PT.displayName = "EyeClosed";
//#endregion
//#region src/icons/eye.tsx
var FT = /*#__PURE__*/ m("<svg><circle cx=12 cy=12 r=3></svg>", !1, !0, !1), IT = /*#__PURE__*/ m("<svg><path d=\"M2 12C5 6.72 13.2-.68 22 12\"></svg>", !1, !0, !1), LT = /*#__PURE__*/ m("<svg><path d=\"M22 12.02c-3 5.29-11.2 12.68-20 0\"></svg>", !1, !0, !1);
function RT(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			FT(),
			IT(),
			LT()
		];
	} }));
}
RT.displayName = "Eye";
//#endregion
//#region src/icons/fast-forward.tsx
var zT = /*#__PURE__*/ m("<svg><path d=\"M11.3 10.6a1.8 1.8 0 0 1 0 2.8L4.45 19c-.98.8-2.45.1-2.45-1.17V6.17A1.5 1.5 0 0 1 4.45 5z\"></svg>", !1, !0, !1), BT = /*#__PURE__*/ m("<svg><path d=\"M21.58 10.84c.73.6.73 1.72 0 2.32L14.45 19c-.98.8-2.45.1-2.45-1.17V6.17A1.5 1.5 0 0 1 14.45 5z\"></svg>", !1, !0, !1);
function VT(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [zT(), BT()];
	} }));
}
VT.displayName = "FastForward";
//#endregion
//#region src/icons/file-check-2.tsx
var HT = /*#__PURE__*/ m("<svg><path d=\"M20 13V8.83a2 2 0 0 0-.59-1.42L14.6 2.6a2 2 0 0 0-1.43-.6H6a2 2 0 0 0-2 2v16c0 1.1.9 2 2 2h5\"></svg>", !1, !0, !1), UT = /*#__PURE__*/ m("<svg><path d=\"M13 2v4.29c0 .94.9 1.71 2 1.71h5\"></svg>", !1, !0, !1), WT = /*#__PURE__*/ m("<svg><path d=\"m14 19.08 2.46 1.97q.04.03.07 0L20 17.08\"></svg>", !1, !0, !1);
function GT(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			HT(),
			UT(),
			WT()
		];
	} }));
}
GT.displayName = "FileCheck2";
//#endregion
//#region src/icons/file-check.tsx
var KT = /*#__PURE__*/ m("<svg><path d=\"M4 4c0-1.1.9-2 2-2h7.17a2 2 0 0 1 1.42.59L19.4 7.4a2 2 0 0 1 .6 1.43V20a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z\"></svg>", !1, !0, !1), qT = /*#__PURE__*/ m("<svg><path d=\"M13 2v4.29c0 .94.9 1.71 2 1.71h5\"></svg>", !1, !0, !1), JT = /*#__PURE__*/ m("<svg><path d=\"m9 15 2.46 1.97q.04.02.07 0L15 13\"></svg>", !1, !0, !1);
function YT(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			KT(),
			qT(),
			JT()
		];
	} }));
}
YT.displayName = "FileCheck";
//#endregion
//#region src/icons/file-clock.tsx
var XT = /*#__PURE__*/ m("<svg><path d=\"M16 22h2a2 2 0 0 0 2-2V8.83a2 2 0 0 0-.59-1.42L14.6 2.6a2 2 0 0 0-1.43-.6H6a2 2 0 0 0-2 2v3\"></svg>", !1, !0, !1), ZT = /*#__PURE__*/ m("<svg><path d=\"M13 2v4.29c0 .94.9 1.71 2 1.71h5\"></svg>", !1, !0, !1), QT = /*#__PURE__*/ m("<svg><path d=\"M8 14v1.97q0 .04.02.04L9.5 17\"></svg>", !1, !0, !1), $T = /*#__PURE__*/ m("<svg><circle cx=8 cy=16 r=6></svg>", !1, !0, !1);
function eE(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			XT(),
			ZT(),
			QT(),
			$T()
		];
	} }));
}
eE.displayName = "FileClock";
//#endregion
//#region src/icons/file-code-corner.tsx
var tE = /*#__PURE__*/ m("<svg><path d=\"M14 22h4a2 2 0 0 0 2-2V8.83a2 2 0 0 0-.59-1.42L14.6 2.6a2 2 0 0 0-1.43-.6H6a2 2 0 0 0-2 2v9\"></svg>", !1, !0, !1), nE = /*#__PURE__*/ m("<svg><path d=\"M13 2v5c0 1.1.9 2 2 2h5\"></svg>", !1, !0, !1), rE = /*#__PURE__*/ m("<svg><path d=\"m8 17 2.24 2.5q0 0 0 0L8 22\"></svg>", !1, !0, !1), iE = /*#__PURE__*/ m("<svg><path d=\"m4.25 17-2.24 2.5q0 0 0 0L4.25 22\"></svg>", !1, !0, !1);
function aE(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			tE(),
			nE(),
			rE(),
			iE()
		];
	} }));
}
aE.displayName = "FileCodeCorner";
//#endregion
//#region src/icons/file-code.tsx
var oE = /*#__PURE__*/ m("<svg><path d=\"M4 4c0-1.1.9-2 2-2h7.17a2 2 0 0 1 1.42.59L19.4 7.4a2 2 0 0 1 .6 1.43V20a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z\"></svg>", !1, !0, !1), sE = /*#__PURE__*/ m("<svg><path d=\"M13 2v5c0 1.1.9 2 2 2h5\"></svg>", !1, !0, !1), cE = /*#__PURE__*/ m("<svg><path d=\"m14 13 2.24 2.5q0 0 0 0L14 18\"></svg>", !1, !0, !1), lE = /*#__PURE__*/ m("<svg><path d=\"m10.25 13-2.24 2.5q0 0 0 0l2.24 2.5\"></svg>", !1, !0, !1);
function uE(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			oE(),
			sE(),
			cE(),
			lE()
		];
	} }));
}
uE.displayName = "FileCode";
//#endregion
//#region src/icons/file-diff.tsx
var dE = /*#__PURE__*/ m("<svg><path d=\"M4 4c0-1.1.9-2 2-2h8.17a2 2 0 0 1 1.42.59L19.4 6.4a2 2 0 0 1 .6 1.43V20a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z\"></svg>", !1, !0, !1), fE = /*#__PURE__*/ m("<svg><path d=\"M12 7v6\"></svg>", !1, !0, !1), pE = /*#__PURE__*/ m("<svg><path d=\"M9 10h6\"></svg>", !1, !0, !1), mE = /*#__PURE__*/ m("<svg><path d=\"M9 17h6\"></svg>", !1, !0, !1);
function hE(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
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
			pE(),
			mE()
		];
	} }));
}
hE.displayName = "FileDiff";
//#endregion
//#region src/icons/file-input.tsx
var gE = /*#__PURE__*/ m("<svg><path d=\"M13 2v4.29c0 .94.9 1.71 2 1.71h5\"></svg>", !1, !0, !1), _E = /*#__PURE__*/ m("<svg><path d=\"M2 14h10\"></svg>", !1, !0, !1), vE = /*#__PURE__*/ m("<svg><path d=\"m9 11 2.96 2.96q.03.04 0 .08L9 17\"></svg>", !1, !0, !1), yE = /*#__PURE__*/ m("<svg><path d=\"M4 10V4c0-1.1.9-2 2-2h7.17a2 2 0 0 1 1.42.59L19.4 7.4a2 2 0 0 1 .6 1.43V20a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-2\"></svg>", !1, !0, !1);
function bE(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			gE(),
			_E(),
			vE(),
			yE()
		];
	} }));
}
bE.displayName = "FileInput";
//#endregion
//#region src/icons/file-json-2.tsx
var xE = /*#__PURE__*/ m("<svg><path d=\"M13 22h5a2 2 0 0 0 2-2V8.83a2 2 0 0 0-.59-1.42L14.6 2.6a2 2 0 0 0-1.43-.6H6a2 2 0 0 0-2 2v7\"></svg>", !1, !0, !1), SE = /*#__PURE__*/ m("<svg><path d=\"M13 2v4.29c0 .94.9 1.71 2 1.71h5\"></svg>", !1, !0, !1), CE = /*#__PURE__*/ m("<svg><path d=\"M8 15a1 1 0 0 1 1 1v1.28a1 1 0 0 0 .43.82l.51.36q.04.04 0 .08l-.51.36a1 1 0 0 0-.43.82V21a1 1 0 0 1-1 1\"></svg>", !1, !0, !1), wE = /*#__PURE__*/ m("<svg><path d=\"M4 15a1 1 0 0 0-1 1v1.28a1 1 0 0 1-.43.82l-.51.36a.05.05 0 0 0 0 .08l.51.36a1 1 0 0 1 .43.82V21a1 1 0 0 0 1 1\"></svg>", !1, !0, !1);
function TE(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			xE(),
			SE(),
			CE(),
			wE()
		];
	} }));
}
TE.displayName = "FileJson2";
//#endregion
//#region src/icons/file-json.tsx
var EE = /*#__PURE__*/ m("<svg><path d=\"M4 4c0-1.1.9-2 2-2h7.17a2 2 0 0 1 1.42.59L19.4 7.4a2 2 0 0 1 .6 1.43V20a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z\"></svg>", !1, !0, !1), DE = /*#__PURE__*/ m("<svg><path d=\"M13 2v4.29c0 .94.9 1.71 2 1.71h5\"></svg>", !1, !0, !1), OE = /*#__PURE__*/ m("<svg><path d=\"M14 12a1 1 0 0 1 1 1v.87c0 .33.17.63.45.8l.48.29q.04.04 0 .08l-.48.29a1 1 0 0 0-.45.8V17a1 1 0 0 1-1 1\"></svg>", !1, !0, !1), kE = /*#__PURE__*/ m("<svg><path d=\"M10 12a1 1 0 0 0-1 1v.87c0 .33-.17.63-.45.8l-.48.29a.05.05 0 0 0 0 .08l.48.29c.28.17.45.47.45.8V17a1 1 0 0 0 1 1\"></svg>", !1, !0, !1);
function AE(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			EE(),
			DE(),
			OE(),
			kE()
		];
	} }));
}
AE.displayName = "FileJson";
//#endregion
//#region src/icons/file-lock.tsx
var jE = /*#__PURE__*/ m("<svg><path d=\"M14 22h4a2 2 0 0 0 2-2V8.83a2 2 0 0 0-.59-1.42L14.6 2.6a2 2 0 0 0-1.43-.6H6a2 2 0 0 0-2 2v5\"></svg>", !1, !0, !1), ME = /*#__PURE__*/ m("<svg><path d=\"M13 2v4.29c0 .94.9 1.71 2 1.71h5\"></svg>", !1, !0, !1), NE = /*#__PURE__*/ m("<svg><rect width=8 height=5 x=2 y=17 rx=1></svg>", !1, !0, !1), PE = /*#__PURE__*/ m("<svg><path d=\"M8 17v-2a2 2 0 1 0-4 0v2\"></svg>", !1, !0, !1);
function FE(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			jE(),
			ME(),
			NE(),
			PE()
		];
	} }));
}
FE.displayName = "FileLock";
//#endregion
//#region src/icons/file-minus-2.tsx
var IE = /*#__PURE__*/ m("<svg><path d=\"M18 22H6a2 2 0 0 1-2-2V4c0-1.1.9-2 2-2h7.17a2 2 0 0 1 1.42.59L19.4 7.4a2 2 0 0 1 .6 1.43V14\"></svg>", !1, !0, !1), LE = /*#__PURE__*/ m("<svg><path d=\"M13 2v4.29c0 .94.9 1.71 2 1.71h5\"></svg>", !1, !0, !1), RE = /*#__PURE__*/ m("<svg><path d=\"M14 18h6\"></svg>", !1, !0, !1);
function zE(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			IE(),
			LE(),
			RE()
		];
	} }));
}
zE.displayName = "FileMinus2";
//#endregion
//#region src/icons/file-minus.tsx
var BE = /*#__PURE__*/ m("<svg><path d=\"M4 4c0-1.1.9-2 2-2h7.17a2 2 0 0 1 1.42.59L19.4 7.4a2 2 0 0 1 .6 1.43V20a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z\"></svg>", !1, !0, !1), VE = /*#__PURE__*/ m("<svg><path d=\"M13 2v4.29c0 .94.9 1.71 2 1.71h5\"></svg>", !1, !0, !1), HE = /*#__PURE__*/ m("<svg><path d=\"M9 15h6\"></svg>", !1, !0, !1);
function UE(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			BE(),
			VE(),
			HE()
		];
	} }));
}
UE.displayName = "FileMinus";
//#endregion
//#region src/icons/file-output.tsx
var WE = /*#__PURE__*/ m("<svg><path d=\"M4.27 21c.34.6.99 1 1.73 1h12a2 2 0 0 0 2-2V8.83a2 2 0 0 0-.59-1.42L14.6 2.6a2 2 0 0 0-1.43-.6H6a2 2 0 0 0-2 2v3\"></svg>", !1, !0, !1), GE = /*#__PURE__*/ m("<svg><path d=\"M13 2v4.29c0 .94.9 1.71 2 1.71h5\"></svg>", !1, !0, !1), KE = /*#__PURE__*/ m("<svg><path d=\"M12 14H2\"></svg>", !1, !0, !1), qE = /*#__PURE__*/ m("<svg><path d=\"m5 11-2.96 2.96a.05.05 0 0 0 0 .08L5 17\"></svg>", !1, !0, !1);
function JE(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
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
JE.displayName = "FileOutput";
//#endregion
//#region src/icons/file-plus-2.tsx
var YE = /*#__PURE__*/ m("<svg><path d=\"M20 13V8.83a2 2 0 0 0-.59-1.42L14.6 2.6a2 2 0 0 0-1.43-.6H6a2 2 0 0 0-2 2v16c0 1.1.9 2 2 2h6\"></svg>", !1, !0, !1), XE = /*#__PURE__*/ m("<svg><path d=\"M13 2v4.29c0 .94.9 1.71 2 1.71h5\"></svg>", !1, !0, !1), ZE = /*#__PURE__*/ m("<svg><path d=\"M17 16v6\"></svg>", !1, !0, !1), QE = /*#__PURE__*/ m("<svg><path d=\"M14 19h6\"></svg>", !1, !0, !1);
function $E(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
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
$E.displayName = "FilePlus2";
//#endregion
//#region src/icons/file-plus.tsx
var eD = /*#__PURE__*/ m("<svg><path d=\"M4 4c0-1.1.9-2 2-2h7.17a2 2 0 0 1 1.42.59L19.4 7.4a2 2 0 0 1 .6 1.43V20a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z\"></svg>", !1, !0, !1), tD = /*#__PURE__*/ m("<svg><path d=\"M13 2v4.29c0 .94.9 1.71 2 1.71h5\"></svg>", !1, !0, !1), nD = /*#__PURE__*/ m("<svg><path d=\"M12 12v6\"></svg>", !1, !0, !1), rD = /*#__PURE__*/ m("<svg><path d=\"M9 15h6\"></svg>", !1, !0, !1);
function iD(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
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
iD.displayName = "FilePlus";
//#endregion
//#region src/icons/file-question-mark.tsx
var aD = /*#__PURE__*/ m("<svg><path d=\"M4 4c0-1.1.9-2 2-2h7.17a2 2 0 0 1 1.42.59L19.4 7.4a2 2 0 0 1 .6 1.43V20a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z\"></svg>", !1, !0, !1), oD = /*#__PURE__*/ m("<svg><path d=\"M9 10c.42-1.17 1.57-2 2.91-2C13.61 8 15 9.34 15 11s-2 2.5-3.09 3\"></svg>", !1, !0, !1);
function sD(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [aD(), oD()];
	} }));
}
sD.displayName = "FileQuestionMark";
//#endregion
//#region src/icons/file-search-2.tsx
var cD = /*#__PURE__*/ m("<svg><path d=\"M20 12V8.83a2 2 0 0 0-.59-1.42L14.6 2.6a2 2 0 0 0-1.43-.6H6a2 2 0 0 0-2 2v16c0 1.1.9 2 2 2h4\"></svg>", !1, !0, !1), lD = /*#__PURE__*/ m("<svg><path d=\"M13 2v4.29c0 .94.9 1.71 2 1.71h5\"></svg>", !1, !0, !1), uD = /*#__PURE__*/ m("<svg><circle cx=15 cy=17 r=3></svg>", !1, !0, !1), dD = /*#__PURE__*/ m("<svg><path d=\"M17.5 19.5 20 22\"></svg>", !1, !0, !1);
function fD(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			cD(),
			lD(),
			uD(),
			dD()
		];
	} }));
}
fD.displayName = "FileSearch2";
//#endregion
//#region src/icons/file-symlink.tsx
var pD = /*#__PURE__*/ m("<svg><path d=\"M4 11V4c0-1.1.9-2 2-2h7.17a2 2 0 0 1 1.42.59L19.4 7.4a2 2 0 0 1 .6 1.43V20a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-3c0-1.1.9-2 2-2h4\"></svg>", !1, !0, !1), mD = /*#__PURE__*/ m("<svg><path d=\"m8 12 2.96 2.96q.03.04 0 .08L8 18\"></svg>", !1, !0, !1), hD = /*#__PURE__*/ m("<svg><path d=\"M14 3v5a1 1 0 0 0 1 1h5\"></svg>", !1, !0, !1);
function gD(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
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
			hD()
		];
	} }));
}
gD.displayName = "FileSymlink";
//#endregion
//#region src/icons/file-text.tsx
var _D = /*#__PURE__*/ m("<svg><path d=\"M4 4c0-1.1.9-2 2-2h7.17a2 2 0 0 1 1.42.59L19.4 7.4a2 2 0 0 1 .6 1.43V20a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z\"></svg>", !1, !0, !1), vD = /*#__PURE__*/ m("<svg><path d=\"M13 2v5c0 1.1.9 2 2 2h5\"></svg>", !1, !0, !1), yD = /*#__PURE__*/ m("<svg><path d=\"M8 10h2\"></svg>", !1, !0, !1), bD = /*#__PURE__*/ m("<svg><path d=\"M8 14h8\"></svg>", !1, !0, !1), xD = /*#__PURE__*/ m("<svg><path d=\"M8 18h8\"></svg>", !1, !0, !1);
function SD(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			_D(),
			vD(),
			yD(),
			bD(),
			xD()
		];
	} }));
}
SD.displayName = "FileText";
//#endregion
//#region src/icons/file-volume.tsx
var CD = /*#__PURE__*/ m("<svg><path d=\"M4 10V4c0-1.1.9-2 2-2h7.17a2 2 0 0 1 1.42.59L19.4 7.4a2 2 0 0 1 .6 1.43V20a2 2 0 0 1-2 2h-3\"></svg>", !1, !0, !1), wD = /*#__PURE__*/ m("<svg><path d=\"M13 2v5c0 1.1.9 2 2 2h5\"></svg>", !1, !0, !1), TD = /*#__PURE__*/ m("<svg><path d=\"M3 19.07v-3.14a1 1 0 0 1 1-1h1.4a1 1 0 0 0 .66-.25l1.11-.96a.5.5 0 0 1 .83.38v6.94a.5.5 0 0 1-.79.41l-1.73-1.2a1 1 0 0 0-.57-.18H4a1 1 0 0 1-1-1\"></svg>", !1, !0, !1), ED = /*#__PURE__*/ m("<svg><path d=\"M11.99 14.53c.76.79 1.82 2.98.02 5.5\"></svg>", !1, !0, !1);
function DD(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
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
DD.displayName = "FileVolume";
//#endregion
//#region src/icons/file-x-2.tsx
var OD = /*#__PURE__*/ m("<svg><path d=\"M20 13V8.83a2 2 0 0 0-.59-1.42L14.6 2.6a2 2 0 0 0-1.43-.6H6a2 2 0 0 0-2 2v16c0 1.1.9 2 2 2h5\"></svg>", !1, !0, !1), kD = /*#__PURE__*/ m("<svg><path d=\"M13 2v4.29c0 .94.9 1.71 2 1.71h5\"></svg>", !1, !0, !1), AD = /*#__PURE__*/ m("<svg><path d=\"m15 22 5-5\"></svg>", !1, !0, !1), jD = /*#__PURE__*/ m("<svg><path d=\"m15 17 5 5\"></svg>", !1, !0, !1);
function MD(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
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
			AD(),
			jD()
		];
	} }));
}
MD.displayName = "FileX2";
//#endregion
//#region src/icons/file-x.tsx
var ND = /*#__PURE__*/ m("<svg><path d=\"M4 4c0-1.1.9-2 2-2h7.17a2 2 0 0 1 1.42.59L19.4 7.4a2 2 0 0 1 .6 1.43V20a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z\"></svg>", !1, !0, !1), PD = /*#__PURE__*/ m("<svg><path d=\"M13 2v4.29c0 .94.9 1.71 2 1.71h5\"></svg>", !1, !0, !1), FD = /*#__PURE__*/ m("<svg><path d=\"m9.5 17.5 5-5\"></svg>", !1, !0, !1), ID = /*#__PURE__*/ m("<svg><path d=\"m9.5 12.5 5 5\"></svg>", !1, !0, !1);
function LD(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			ND(),
			PD(),
			FD(),
			ID()
		];
	} }));
}
LD.displayName = "FileX";
//#endregion
//#region src/icons/file.tsx
var RD = /*#__PURE__*/ m("<svg><path d=\"M4 4c0-1.1.9-2 2-2h7.17a2 2 0 0 1 1.42.59L19.4 7.4a2 2 0 0 1 .6 1.43V20a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z\"></svg>", !1, !0, !1), zD = /*#__PURE__*/ m("<svg><path d=\"M13 2v5c0 1.1.9 2 2 2h5\"></svg>", !1, !0, !1);
function BD(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [RD(), zD()];
	} }));
}
BD.displayName = "File";
//#endregion
//#region src/icons/film.tsx
var VD = /*#__PURE__*/ m("<svg><rect width=18 height=18 x=3 y=3 rx=2></svg>", !1, !0, !1), HD = /*#__PURE__*/ m("<svg><path d=\"M7 3v18M17 3v18\"></svg>", !1, !0, !1), UD = /*#__PURE__*/ m("<svg><path d=\"M3 12h18\"></svg>", !1, !0, !1), WD = /*#__PURE__*/ m("<svg><path d=\"M3 16.5h4\"></svg>", !1, !0, !1), GD = /*#__PURE__*/ m("<svg><path d=\"M3 7.5h4\"></svg>", !1, !0, !1), KD = /*#__PURE__*/ m("<svg><path d=\"M17 7.5h4\"></svg>", !1, !0, !1), qD = /*#__PURE__*/ m("<svg><path d=\"M17 16.5h4\"></svg>", !1, !0, !1);
function JD(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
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
			GD(),
			KD(),
			qD()
		];
	} }));
}
JD.displayName = "Film";
//#endregion
//#region src/icons/finger-print.tsx
var YD = /*#__PURE__*/ m("<svg><path d=\"M20 6c-1.61-2.43-4.87-4-8-4C7.03 2 2 5 2 12\"></svg>", !1, !0, !1), XD = /*#__PURE__*/ m("<svg><path d=\"M2 16v3\"></svg>", !1, !0, !1), ZD = /*#__PURE__*/ m("<svg><path d=\"M21.5 10c.5 1.5.5 5 .5 7\"></svg>", !1, !0, !1), QD = /*#__PURE__*/ m("<svg><path d=\"M17.78 10.5q.21.75.22 1.5v8\"></svg>", !1, !0, !1), $D = /*#__PURE__*/ m("<svg><path d=\"M15 6.87A5.7 5.7 0 0 0 12 6a6.1 6.1 0 0 0-5.11 3\"></svg>", !1, !0, !1), eO = /*#__PURE__*/ m("<svg><path d=\"M6 13v7\"></svg>", !1, !0, !1), tO = /*#__PURE__*/ m("<svg><path d=\"M10 22v-3\"></svg>", !1, !0, !1), nO = /*#__PURE__*/ m("<svg><path d=\"M14 22v-5m-4-2v-3a2 2 0 1 1 4 0v1\"></svg>", !1, !0, !1);
function rO(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			YD(),
			XD(),
			ZD(),
			QD(),
			$D(),
			eO(),
			tO(),
			nO()
		];
	} }));
}
rO.displayName = "FingerPrint";
//#endregion
//#region src/icons/flame.tsx
var iO = /*#__PURE__*/ m("<svg><path d=\"M5 15c0-1.27.4-1.97 1-3v.01a2.56 2.56 0 0 0 3.63 1.72c.51-.26.88-.76 1-1.32.2-.88-.1-1.7-.4-2.6l-.01-.03c-.77-2.2-.99-5.19 1.7-6.74q.07-.03.08.04c.08 2.19 3.28 6.07 5.36 8.26q.64.65 1.09 1.46c.34.66.55 1.28.55 2.2a7 7 0 1 1-14 0\"></svg>", !1, !0, !1);
function aO(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return iO();
	} }));
}
aO.displayName = "Flame";
//#endregion
//#region src/icons/flask-conical-off.tsx
var oO = /*#__PURE__*/ m("<svg><path d=\"m9.35 9.5-4.92 9.91A1.8 1.8 0 0 0 6.03 22h11.24a3 3 0 0 0 2.6-1.5l.13-.22\"></svg>", !1, !0, !1), sO = /*#__PURE__*/ m("<svg><path d=\"m14.45 9.1-.14-.27A3 3 0 0 1 14 7.5V2\"></svg>", !1, !0, !1), cO = /*#__PURE__*/ m("<svg><path d=\"M10 4.5V2\"></svg>", !1, !0, !1), lO = /*#__PURE__*/ m("<svg><path d=\"M8 2h8\"></svg>", !1, !0, !1), uO = /*#__PURE__*/ m("<svg><path d=\"M7.5 15H15\"></svg>", !1, !0, !1), dO = /*#__PURE__*/ m("<svg><path d=\"m2 2 20 20\"></svg>", !1, !0, !1);
function fO(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			oO(),
			sO(),
			cO(),
			lO(),
			uO(),
			dO()
		];
	} }));
}
fO.displayName = "FlaskConicalOff";
//#endregion
//#region src/icons/flask-conical.tsx
var pO = /*#__PURE__*/ m("<svg><path d=\"M10 2v5.5a3 3 0 0 1-.31 1.33L4.43 19.41A1.8 1.8 0 0 0 6.03 22h11.94a1.8 1.8 0 0 0 1.6-2.59L14.31 8.83A3 3 0 0 1 14 7.5V2\"></svg>", !1, !0, !1), mO = /*#__PURE__*/ m("<svg><path d=\"M8 2h8\"></svg>", !1, !0, !1), hO = /*#__PURE__*/ m("<svg><path d=\"M7.5 15h9\"></svg>", !1, !0, !1);
function gO(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			pO(),
			mO(),
			hO()
		];
	} }));
}
gO.displayName = "FlaskConical";
//#endregion
//#region src/icons/folder-check.tsx
var _O = /*#__PURE__*/ m("<svg><path d=\"M9.17 3H4a2 2 0 0 0-2 2v13c0 1.1.9 2 2 2h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-6.17a2 2 0 0 1-1.42-.59L10.6 3.6A2 2 0 0 0 9.17 3\"></svg>", !1, !0, !1), vO = /*#__PURE__*/ m("<svg><path d=\"m9 13.08 2.46 1.97q.04.03.07 0L15 11.08\"></svg>", !1, !0, !1);
function yO(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [_O(), vO()];
	} }));
}
yO.displayName = "FolderCheck";
//#endregion
//#region src/icons/folder-down.tsx
var bO = /*#__PURE__*/ m("<svg><path d=\"M9.17 3H4a2 2 0 0 0-2 2v13c0 1.1.9 2 2 2h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-6.17a2 2 0 0 1-1.42-.59L10.6 3.6A2 2 0 0 0 9.17 3\"></svg>", !1, !0, !1), xO = /*#__PURE__*/ m("<svg><path d=\"M12 15v-5\"></svg>", !1, !0, !1), SO = /*#__PURE__*/ m("<svg><path d=\"m9 13 2.96 2.96q.04.03.08 0L15 13\"></svg>", !1, !0, !1);
function CO(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			bO(),
			xO(),
			SO()
		];
	} }));
}
CO.displayName = "FolderDown";
//#endregion
//#region src/icons/folder-heart.tsx
var wO = /*#__PURE__*/ m("<svg><path d=\"M10 20H4a2 2 0 0 1-2-2V5c0-1.1.9-2 2-2h5.17a2 2 0 0 1 1.42.59L12.4 5.4a2 2 0 0 0 1.42.59H20a2 2 0 0 1 2 2v3\"></svg>", !1, !0, !1), TO = /*#__PURE__*/ m("<svg><path d=\"m17.51 15.7.47.56h.04l.47-.55c1.25-1.47 3.51-.5 3.51 1.5 0 .63-.25 1.23-.68 1.65l-3.24 3.1a.1.1 0 0 1-.16 0l-3.24-3.1A2.3 2.3 0 0 1 14 17.2c0-2 2.26-2.97 3.51-1.5\"></svg>", !1, !0, !1);
function EO(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [wO(), TO()];
	} }));
}
EO.displayName = "FolderHeart";
//#endregion
//#region src/icons/folder-lock.tsx
var DO = /*#__PURE__*/ m("<svg><path d=\"M10 20H4a2 2 0 0 1-2-2V5c0-1.1.9-2 2-2h5.17a2 2 0 0 1 1.42.59L12.4 5.4a2 2 0 0 0 1.42.59H20a2 2 0 0 1 2 2v2\"></svg>", !1, !0, !1), OO = /*#__PURE__*/ m("<svg><rect width=8 height=5 x=14 y=17 rx=1></svg>", !1, !0, !1), kO = /*#__PURE__*/ m("<svg><path d=\"M20 17v-2a2 2 0 1 0-4 0v2\"></svg>", !1, !0, !1);
function AO(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			DO(),
			OO(),
			kO()
		];
	} }));
}
AO.displayName = "FolderLock";
//#endregion
//#region src/icons/folder-minus.tsx
var jO = /*#__PURE__*/ m("<svg><path d=\"M9.17 3H4a2 2 0 0 0-2 2v13c0 1.1.9 2 2 2h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-6.17a2 2 0 0 1-1.42-.59L10.6 3.6A2 2 0 0 0 9.17 3\"></svg>", !1, !0, !1), MO = /*#__PURE__*/ m("<svg><path d=\"M9 13h6\"></svg>", !1, !0, !1);
function NO(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [jO(), MO()];
	} }));
}
NO.displayName = "FolderMinus";
//#endregion
//#region src/icons/folder-open.tsx
var PO = /*#__PURE__*/ m("<svg><path d=\"M20 10V8a2 2 0 0 0-2-2h-4.17a2 2 0 0 1-1.42-.59L10.6 3.6A2 2 0 0 0 9.17 3H4a2 2 0 0 0-2 2v13c0 1.1.9 2 2 2h14.36a2 2 0 0 0 1.96-1.6l1.44-7.2a1 1 0 0 0-.98-1.2zm0 0H10a2 2 0 0 0-1.6.8L6 14\"></svg>", !1, !0, !1);
function FO(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return PO();
	} }));
}
FO.displayName = "FolderOpen";
//#endregion
//#region src/icons/folder-plus.tsx
var IO = /*#__PURE__*/ m("<svg><path d=\"M9.17 3H4a2 2 0 0 0-2 2v13c0 1.1.9 2 2 2h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-6.17a2 2 0 0 1-1.42-.59L10.6 3.6A2 2 0 0 0 9.17 3\"></svg>", !1, !0, !1), LO = /*#__PURE__*/ m("<svg><path d=\"M12 10v6\"></svg>", !1, !0, !1), RO = /*#__PURE__*/ m("<svg><path d=\"M9 13h6\"></svg>", !1, !0, !1);
function zO(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			IO(),
			LO(),
			RO()
		];
	} }));
}
zO.displayName = "FolderPlus";
//#endregion
//#region src/icons/folder-root.tsx
var BO = /*#__PURE__*/ m("<svg><path d=\"M9.17 3H4a2 2 0 0 0-2 2v13c0 1.1.9 2 2 2h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-6.17a2 2 0 0 1-1.42-.59L10.6 3.6A2 2 0 0 0 9.17 3\"></svg>", !1, !0, !1), VO = /*#__PURE__*/ m("<svg><path d=\"M12 20v-5\"></svg>", !1, !0, !1), HO = /*#__PURE__*/ m("<svg><circle cx=12 cy=13 r=2></svg>", !1, !0, !1);
function UO(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			BO(),
			VO(),
			HO()
		];
	} }));
}
UO.displayName = "FolderRoot";
//#endregion
//#region src/icons/folder-search-2.tsx
var WO = /*#__PURE__*/ m("<svg><path d=\"M10 20H4a2 2 0 0 1-2-2V5c0-1.1.9-2 2-2h5.17a2 2 0 0 1 1.42.59L12.4 5.4a2 2 0 0 0 1.42.59H20a2 2 0 0 1 2 2v4\"></svg>", !1, !0, !1), GO = /*#__PURE__*/ m("<svg><circle cx=16 cy=16 r=3></svg>", !1, !0, !1), KO = /*#__PURE__*/ m("<svg><path d=\"M18.5 18.5 21 21\"></svg>", !1, !0, !1);
function qO(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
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
qO.displayName = "FolderSearch2";
//#endregion
//#region src/icons/folder-search.tsx
var JO = /*#__PURE__*/ m("<svg><path d=\"M9.17 3H4a2 2 0 0 0-2 2v13c0 1.1.9 2 2 2h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-6.17a2 2 0 0 1-1.42-.59L10.6 3.6A2 2 0 0 0 9.17 3\"></svg>", !1, !0, !1), YO = /*#__PURE__*/ m("<svg><circle cx=11.5 cy=12.5 r=2.5></svg>", !1, !0, !1), XO = /*#__PURE__*/ m("<svg><path d=\"m14 15 1 1\"></svg>", !1, !0, !1);
function ZO(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			JO(),
			YO(),
			XO()
		];
	} }));
}
ZO.displayName = "FolderSearch";
//#endregion
//#region src/icons/folder-up.tsx
var QO = /*#__PURE__*/ m("<svg><path d=\"M9.17 3H4a2 2 0 0 0-2 2v13c0 1.1.9 2 2 2h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-6.17a2 2 0 0 1-1.42-.59L10.6 3.6A2 2 0 0 0 9.17 3\"></svg>", !1, !0, !1), $O = /*#__PURE__*/ m("<svg><path d=\"M12 11v5\"></svg>", !1, !0, !1), ek = /*#__PURE__*/ m("<svg><path d=\"m9 13 2.96-2.96a.05.05 0 0 1 .08 0L15 13\"></svg>", !1, !0, !1);
function tk(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			QO(),
			$O(),
			ek()
		];
	} }));
}
tk.displayName = "FolderUp";
//#endregion
//#region src/icons/folder-x.tsx
var nk = /*#__PURE__*/ m("<svg><path d=\"M9.17 3H4a2 2 0 0 0-2 2v13c0 1.1.9 2 2 2h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-6.17a2 2 0 0 1-1.42-.59L10.6 3.6A2 2 0 0 0 9.17 3\"></svg>", !1, !0, !1), rk = /*#__PURE__*/ m("<svg><path d=\"m9.5 15.5 5-5\"></svg>", !1, !0, !1), ik = /*#__PURE__*/ m("<svg><path d=\"m14.5 15.5-5-5\"></svg>", !1, !0, !1);
function ak(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			nk(),
			rk(),
			ik()
		];
	} }));
}
ak.displayName = "FolderX";
//#endregion
//#region src/icons/folder.tsx
var ok = /*#__PURE__*/ m("<svg><path d=\"M9.17 3H4a2 2 0 0 0-2 2v13c0 1.1.9 2 2 2h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-6.17a2 2 0 0 1-1.42-.59L10.6 3.6A2 2 0 0 0 9.17 3\"></svg>", !1, !0, !1);
function sk(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return ok();
	} }));
}
sk.displayName = "Folder";
//#endregion
//#region src/icons/frown.tsx
var ck = /*#__PURE__*/ m("<svg><circle cx=12 cy=12 r=10></svg>", !1, !0, !1), lk = /*#__PURE__*/ m("<svg><circle cx=8 cy=10 r=0.5></svg>", !1, !0, !1), uk = /*#__PURE__*/ m("<svg><circle cx=16 cy=10 r=0.5></svg>", !1, !0, !1), dk = /*#__PURE__*/ m("<svg><path d=\"M8 16a4.6 4.6 0 0 1 8 0\"></svg>", !1, !0, !1);
function fk(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			ck(),
			lk(),
			uk(),
			dk()
		];
	} }));
}
fk.displayName = "Frown";
//#endregion
//#region src/icons/gallery-horizontal.tsx
var pk = /*#__PURE__*/ m("<svg><path d=\"M2 3v18\"></svg>", !1, !0, !1), mk = /*#__PURE__*/ m("<svg><path d=\"M22 3v18\"></svg>", !1, !0, !1), hk = /*#__PURE__*/ m("<svg><rect width=12 height=18 x=6 y=3 rx=2></svg>", !1, !0, !1);
function gk(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			pk(),
			mk(),
			hk()
		];
	} }));
}
gk.displayName = "GalleryHorizontal";
//#endregion
//#region src/icons/gallery-vertical.tsx
var _k = /*#__PURE__*/ m("<svg><path d=\"M2.99 2h18\"></svg>", !1, !0, !1), vk = /*#__PURE__*/ m("<svg><path d=\"M3.01 22h18\"></svg>", !1, !0, !1), yk = /*#__PURE__*/ m("<svg><rect width=18 height=12 x=3 y=6 rx=2></svg>", !1, !0, !1);
function bk(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			_k(),
			vk(),
			yk()
		];
	} }));
}
bk.displayName = "GalleryVertical";
//#endregion
//#region src/icons/gem.tsx
var xk = /*#__PURE__*/ m("<svg><path d=\"M12.02 21.98h-.04L2.02 9.03A.02.02 0 0 1 2.04 9h19.92q.03 0 .02.03z\"></svg>", !1, !0, !1), Sk = /*#__PURE__*/ m("<svg><path d=\"m2 9 3.4-5.1A2 2 0 0 1 7.08 3h9.86a2 2 0 0 1 1.66.9L22 9\"></svg>", !1, !0, !1), Ck = /*#__PURE__*/ m("<svg><path d=\"M10.67 3 8.32 8.3a2 2 0 0 0-.07 1.44L12 21\"></svg>", !1, !0, !1), wk = /*#__PURE__*/ m("<svg><path d=\"m13.33 3 2.36 5.3a2 2 0 0 1 .06 1.44L12 21\"></svg>", !1, !0, !1);
function Tk(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			xk(),
			Sk(),
			Ck(),
			wk()
		];
	} }));
}
Tk.displayName = "Gem";
//#endregion
//#region src/icons/generic-layout.tsx
var Ek = /*#__PURE__*/ m("<svg><rect width=18 height=18 x=3 y=3 rx=2></svg>", !1, !0, !1), Dk = /*#__PURE__*/ m("<svg><path d=\"M3 9h18\"></svg>", !1, !0, !1), Ok = /*#__PURE__*/ m("<svg><path d=\"M12 9v12\"></svg>", !1, !0, !1);
function kk(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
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
kk.displayName = "GenericLayout";
//#endregion
//#region src/icons/gift.tsx
var Ak = /*#__PURE__*/ m("<svg><rect width=16 height=10 x=4 y=11 rx=2></svg>", !1, !0, !1), jk = /*#__PURE__*/ m("<svg><path d=\"M5.5 11H4a1 1 0 0 1-1-1V8a1 1 0 0 1 1-1h16a1 1 0 0 1 1 1v2a1 1 0 0 1-1 1h-1.5\"></svg>", !1, !0, !1), Mk = /*#__PURE__*/ m("<svg><path d=\"M12 7v14\"></svg>", !1, !0, !1), Nk = /*#__PURE__*/ m("<svg><path d=\"M8 7 5.85 4.85A1.67 1.67 0 0 1 7.03 2h.42q.55 0 1.04.25l.34.16c.76.38 1.38 1 1.76 1.76L12 7\"></svg>", !1, !0, !1), Pk = /*#__PURE__*/ m("<svg><path d=\"m16 7 2.15-2.15A1.67 1.67 0 0 0 16.97 2h-.42q-.55 0-1.04.25l-.34.16c-.76.38-1.38 1-1.76 1.76L12 7\"></svg>", !1, !0, !1);
function $(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			Ak(),
			jk(),
			Mk(),
			Nk(),
			Pk()
		];
	} }));
}
$.displayName = "Gift";
//#endregion
//#region src/icons/git-branch-minus.tsx
var Fk = /*#__PURE__*/ m("<svg><path d=\"M9 18a3 3 0 1 1-6 0 3 3 0 0 1 6 0\"></svg>", !1, !0, !1), Ik = /*#__PURE__*/ m("<svg><path d=\"M21 6a3 3 0 1 1-6 0 3 3 0 0 1 6 0\"></svg>", !1, !0, !1), Lk = /*#__PURE__*/ m("<svg><path d=\"M15 6c-3.33-.33-9.8 1-9 9\"></svg>", !1, !0, !1), Rk = /*#__PURE__*/ m("<svg><path d=\"M6 3v12\"></svg>", !1, !0, !1), zk = /*#__PURE__*/ m("<svg><path d=\"M15 18h6\"></svg>", !1, !0, !1);
function Bk(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			Fk(),
			Ik(),
			Lk(),
			Rk(),
			zk()
		];
	} }));
}
Bk.displayName = "GitBranchMinus";
//#endregion
//#region src/icons/git-branch-plus.tsx
var Vk = /*#__PURE__*/ m("<svg><path d=\"M9 18a3 3 0 1 1-6 0 3 3 0 0 1 6 0\"></svg>", !1, !0, !1), Hk = /*#__PURE__*/ m("<svg><path d=\"M21 6a3 3 0 1 1-6 0 3 3 0 0 1 6 0\"></svg>", !1, !0, !1), Uk = /*#__PURE__*/ m("<svg><path d=\"M15 6c-3.33-.33-9.8 1-9 9\"></svg>", !1, !0, !1), Wk = /*#__PURE__*/ m("<svg><path d=\"M6 3v12\"></svg>", !1, !0, !1), Gk = /*#__PURE__*/ m("<svg><path d=\"M18 15v6\"></svg>", !1, !0, !1), Kk = /*#__PURE__*/ m("<svg><path d=\"M15 18h6\"></svg>", !1, !0, !1);
function qk(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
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
			Uk(),
			Wk(),
			Gk(),
			Kk()
		];
	} }));
}
qk.displayName = "GitBranchPlus";
//#endregion
//#region src/icons/git-branch.tsx
var Jk = /*#__PURE__*/ m("<svg><circle cx=6 cy=18 r=3></svg>", !1, !0, !1), Yk = /*#__PURE__*/ m("<svg><circle cx=18 cy=6 r=3></svg>", !1, !0, !1), Xk = /*#__PURE__*/ m("<svg><path d=\"M15 6c-3.33-.33-9.8 1-9 9\"></svg>", !1, !0, !1), Zk = /*#__PURE__*/ m("<svg><path d=\"M6 3v12\"></svg>", !1, !0, !1);
function Qk(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			Jk(),
			Yk(),
			Xk(),
			Zk()
		];
	} }));
}
Qk.displayName = "GitBranch";
//#endregion
//#region src/icons/git-commit-horizontal.tsx
var $k = /*#__PURE__*/ m("<svg><circle cx=12 cy=12 r=3></svg>", !1, !0, !1), eA = /*#__PURE__*/ m("<svg><path d=\"M9 12H3\"></svg>", !1, !0, !1), tA = /*#__PURE__*/ m("<svg><path d=\"M15 12h6\"></svg>", !1, !0, !1);
function nA(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			$k(),
			eA(),
			tA()
		];
	} }));
}
nA.displayName = "GitCommitHorizontal";
//#endregion
//#region src/icons/git-commit-vertical.tsx
var rA = /*#__PURE__*/ m("<svg><circle cx=12 cy=12 r=3></svg>", !1, !0, !1), iA = /*#__PURE__*/ m("<svg><path d=\"M12 9V3\"></svg>", !1, !0, !1), aA = /*#__PURE__*/ m("<svg><path d=\"M12 15v6\"></svg>", !1, !0, !1);
function oA(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			rA(),
			iA(),
			aA()
		];
	} }));
}
oA.displayName = "GitCommitVertical";
//#endregion
//#region src/icons/git-compare-arrows.tsx
var sA = /*#__PURE__*/ m("<svg><circle cx=3 cy=3 r=3 transform=\"matrix(1 0 0 -1 2 8)\"></svg>", !1, !0, !1), cA = /*#__PURE__*/ m("<svg><circle cx=3 cy=3 r=3 transform=\"matrix(1 0 0 -1 16 22)\"></svg>", !1, !0, !1), lA = /*#__PURE__*/ m("<svg><path d=\"M19 16V9a2 2 0 0 0-2-2h-5\"></svg>", !1, !0, !1), uA = /*#__PURE__*/ m("<svg><path d=\"M5 8v7c0 1.1.9 2 2 2h5\"></svg>", !1, !0, !1), dA = /*#__PURE__*/ m("<svg><path d=\"m9 14 2.96 2.96q.03.04 0 .08L9 20\"></svg>", !1, !0, !1), fA = /*#__PURE__*/ m("<svg><path d=\"M14.98 10 12 7.04a.05.05 0 0 1 0-.08L14.98 4\"></svg>", !1, !0, !1);
function pA(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			sA(),
			cA(),
			lA(),
			uA(),
			dA(),
			fA()
		];
	} }));
}
pA.displayName = "GitCompareArrows";
//#endregion
//#region src/icons/git-compare.tsx
var mA = /*#__PURE__*/ m("<svg><circle cx=3 cy=3 r=3 transform=\"matrix(1 0 0 -1 3 9)\"></svg>", !1, !0, !1), hA = /*#__PURE__*/ m("<svg><circle cx=3 cy=3 r=3 transform=\"matrix(1 0 0 -1 15 21)\"></svg>", !1, !0, !1), gA = /*#__PURE__*/ m("<svg><path d=\"M18 15V8a2 2 0 0 0-2-2h-3\"></svg>", !1, !0, !1), _A = /*#__PURE__*/ m("<svg><path d=\"M6 9v7c0 1.1.9 2 2 2h3\"></svg>", !1, !0, !1);
function vA(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			mA(),
			hA(),
			gA(),
			_A()
		];
	} }));
}
vA.displayName = "GitCompare";
//#endregion
//#region src/icons/git-fork.tsx
var yA = /*#__PURE__*/ m("<svg><circle cx=3 cy=3 r=3 transform=\"matrix(1 0 0 -1 3 9)\"></svg>", !1, !0, !1), bA = /*#__PURE__*/ m("<svg><circle cx=3 cy=3 r=3 transform=\"matrix(1 0 0 -1 15 9)\"></svg>", !1, !0, !1), xA = /*#__PURE__*/ m("<svg><circle cx=3 cy=3 r=3 transform=\"matrix(1 0 0 -1 9 21)\"></svg>", !1, !0, !1), SA = /*#__PURE__*/ m("<svg><path d=\"M6 9v2a1 1 0 0 0 1 1h10a1 1 0 0 0 1-1V9\"></svg>", !1, !0, !1), CA = /*#__PURE__*/ m("<svg><path d=\"M12 15v-3\"></svg>", !1, !0, !1);
function wA(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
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
			SA(),
			CA()
		];
	} }));
}
wA.displayName = "GitFork";
//#endregion
//#region src/icons/git-merge.tsx
var TA = /*#__PURE__*/ m("<svg><circle cx=3 cy=3 r=3 transform=\"matrix(1 0 0 -1 3 9)\"></svg>", !1, !0, !1), EA = /*#__PURE__*/ m("<svg><circle cx=3 cy=3 r=3 transform=\"matrix(1 0 0 -1 15 21)\"></svg>", !1, !0, !1), DA = /*#__PURE__*/ m("<svg><path d=\"M15 18c-3.33.33-9.8-1-9-9\"></svg>", !1, !0, !1), OA = /*#__PURE__*/ m("<svg><path d=\"M6 21V9\"></svg>", !1, !0, !1);
function kA(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			TA(),
			EA(),
			DA(),
			OA()
		];
	} }));
}
kA.displayName = "GitMerge";
//#endregion
//#region src/icons/git-pull-request.tsx
var AA = /*#__PURE__*/ m("<svg><circle cx=3 cy=3 r=3 transform=\"matrix(1 0 0 -1 3 9)\"></svg>", !1, !0, !1), jA = /*#__PURE__*/ m("<svg><circle cx=3 cy=3 r=3 transform=\"matrix(1 0 0 -1 15 21)\"></svg>", !1, !0, !1), MA = /*#__PURE__*/ m("<svg><path d=\"M6 21V9\"></svg>", !1, !0, !1), NA = /*#__PURE__*/ m("<svg><path d=\"M18 15V8a2 2 0 0 0-2-2h-3\"></svg>", !1, !0, !1);
function PA(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			AA(),
			jA(),
			MA(),
			NA()
		];
	} }));
}
PA.displayName = "GitPullRequest";
//#endregion
//#region src/icons/globe-check.tsx
var FA = /*#__PURE__*/ m("<svg><path d=\"M11 2.05A10 10 0 1 0 22 12\"></svg>", !1, !0, !1), IA = /*#__PURE__*/ m("<svg><path d=\"M2 12h20\"></svg>", !1, !0, !1), LA = /*#__PURE__*/ m("<svg><path d=\"M11 2.31C9.27 3.43 8 7.34 8 12c0 5.52 1.8 10 4 10s4-4.48 4-10\"></svg>", !1, !0, !1), RA = /*#__PURE__*/ m("<svg><path d=\"m13 6 2.62 1.75c.21.14.5.1.67-.1L20 3\"></svg>", !1, !0, !1);
function zA(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			FA(),
			IA(),
			LA(),
			RA()
		];
	} }));
}
zA.displayName = "GlobeCheck";
//#endregion
//#region src/icons/globe-lock.tsx
var BA = /*#__PURE__*/ m("<svg><path d=\"M21.8 14A10 10 0 1 1 11 2.05\"></svg>", !1, !0, !1), VA = /*#__PURE__*/ m("<svg><path d=\"M2 12h8\"></svg>", !1, !0, !1), HA = /*#__PURE__*/ m("<svg><path d=\"M11 2.31C9.27 3.43 8 7.34 8 12c0 5.52 1.8 10 4 10 1.64 0 3.38-3.47 4-7\"></svg>", !1, !0, !1), UA = /*#__PURE__*/ m("<svg><rect width=8 height=5 x=13 y=6 rx=1></svg>", !1, !0, !1), WA = /*#__PURE__*/ m("<svg><path d=\"M15 5V4a2 2 0 1 1 4 0v1\"></svg>", !1, !0, !1);
function GA(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			BA(),
			VA(),
			HA(),
			UA(),
			WA()
		];
	} }));
}
GA.displayName = "GlobeLock";
//#endregion
//#region src/icons/globe-off.tsx
var KA = /*#__PURE__*/ m("<svg><path d=\"M21.17 16q.81-1.85.83-4A10 10 0 0 0 8 2.83\"></svg>", !1, !0, !1), qA = /*#__PURE__*/ m("<svg><path d=\"M4.86 5A10 10 0 0 0 19 19.14\"></svg>", !1, !0, !1), JA = /*#__PURE__*/ m("<svg><path d=\"M2 12h10\"></svg>", !1, !0, !1), YA = /*#__PURE__*/ m("<svg><path d=\"M17 12h5\"></svg>", !1, !0, !1), XA = /*#__PURE__*/ m("<svg><path d=\"M15.98 11c-.1-2.52-.62-4.74-1.36-6.36C13.76 2.7 12.76 2 12 2s-1.75.71-2.62 2.64\"></svg>", !1, !0, !1), ZA = /*#__PURE__*/ m("<svg><path d=\"M8.2 9Q8 10.42 8 12c0 2.93.54 5.53 1.38 7.36C10.25 21.3 11.25 22 12 22s1.75-.71 2.63-2.64c.42-.93.77-2.08 1.01-3.36\"></svg>", !1, !0, !1), QA = /*#__PURE__*/ m("<svg><path d=\"m2 2 20 20\"></svg>", !1, !0, !1);
function $A(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			KA(),
			qA(),
			JA(),
			YA(),
			XA(),
			ZA(),
			QA()
		];
	} }));
}
$A.displayName = "GlobeOff";
//#endregion
//#region src/icons/globe-x.tsx
var ej = /*#__PURE__*/ m("<svg><path d=\"M11 2.05A10 10 0 1 0 22 12\"></svg>", !1, !0, !1), tj = /*#__PURE__*/ m("<svg><path d=\"M2 12h20\"></svg>", !1, !0, !1), nj = /*#__PURE__*/ m("<svg><path d=\"M11 2.31C9.27 3.43 8 7.34 8 12c0 5.52 1.8 10 4 10s4-4.48 4-10\"></svg>", !1, !0, !1), rj = /*#__PURE__*/ m("<svg><path d=\"m15 3 5 5\"></svg>", !1, !0, !1), ij = /*#__PURE__*/ m("<svg><path d=\"m15 8 5-5\"></svg>", !1, !0, !1);
function aj(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			ej(),
			tj(),
			nj(),
			rj(),
			ij()
		];
	} }));
}
aj.displayName = "GlobeX";
//#endregion
//#region src/icons/globe.tsx
var oj = /*#__PURE__*/ m("<svg><circle cx=12 cy=12 r=10></svg>", !1, !0, !1), sj = /*#__PURE__*/ m("<svg><path d=\"M2 12h20\"></svg>", !1, !0, !1), cj = /*#__PURE__*/ m("<svg><path d=\"M12 2c.75 0 1.75.71 2.63 2.64A18 18 0 0 1 16 12c0 2.93-.54 5.53-1.37 7.36C13.75 21.3 12.75 22 12 22s-1.75-.71-2.62-2.64A18 18 0 0 1 8 12c0-2.93.54-5.53 1.38-7.36C10.25 2.7 11.25 2 12 2\"></svg>", !1, !0, !1);
function lj(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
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
			cj()
		];
	} }));
}
lj.displayName = "Globe";
//#endregion
//#region src/icons/graduation-cap.tsx
var uj = /*#__PURE__*/ m("<svg><path d=\"M22 16v-5.5m0 0-8.77 3.95a3 3 0 0 1-2.46 0L2.46 10.7a.77.77 0 0 1 0-1.42l8.3-3.74a3 3 0 0 1 2.47 0L21.1 9.1c.55.25.91.8.91 1.41Z\"></svg>", !1, !0, !1), dj = /*#__PURE__*/ m("<svg><path d=\"M6 13v2.8c0 .74.3 1.25.95 1.68a9 9 0 0 0 9.94.04c.73-.46 1.11-.9 1.11-1.72V13\"></svg>", !1, !0, !1);
function fj(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [uj(), dj()];
	} }));
}
fj.displayName = "GraduationCap";
//#endregion
//#region src/icons/grid-2x2-plus.tsx
var pj = /*#__PURE__*/ m("<svg><path d=\"M12 21H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h16a1 1 0 0 1 1 1v8\"></svg>", !1, !0, !1), mj = /*#__PURE__*/ m("<svg><path d=\"M3 12h18\"></svg>", !1, !0, !1), hj = /*#__PURE__*/ m("<svg><path d=\"M12 3v18\"></svg>", !1, !0, !1), gj = /*#__PURE__*/ m("<svg><path d=\"M19 16v6\"></svg>", !1, !0, !1), _j = /*#__PURE__*/ m("<svg><path d=\"M16 19h6\"></svg>", !1, !0, !1);
function vj(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			pj(),
			mj(),
			hj(),
			gj(),
			_j()
		];
	} }));
}
vj.displayName = "Grid2x2Plus";
//#endregion
//#region src/icons/grid-2x2-x.tsx
var yj = /*#__PURE__*/ m("<svg><path d=\"M12 21H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h16a1 1 0 0 1 1 1v8\"></svg>", !1, !0, !1), bj = /*#__PURE__*/ m("<svg><path d=\"M3 12h18\"></svg>", !1, !0, !1), xj = /*#__PURE__*/ m("<svg><path d=\"M12 3v18\"></svg>", !1, !0, !1), Sj = /*#__PURE__*/ m("<svg><path d=\"m16 16 6 5\"></svg>", !1, !0, !1), Cj = /*#__PURE__*/ m("<svg><path d=\"m16 21 6-5\"></svg>", !1, !0, !1);
function wj(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			yj(),
			bj(),
			xj(),
			Sj(),
			Cj()
		];
	} }));
}
wj.displayName = "Grid2x2X";
//#endregion
//#region src/icons/grid-2x2.tsx
var Tj = /*#__PURE__*/ m("<svg><rect width=18 height=18 x=3 y=3 rx=1></svg>", !1, !0, !1), Ej = /*#__PURE__*/ m("<svg><path d=\"M3 12h18\"></svg>", !1, !0, !1), Dj = /*#__PURE__*/ m("<svg><path d=\"M12 3v18\"></svg>", !1, !0, !1);
function Oj(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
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
			Dj()
		];
	} }));
}
Oj.displayName = "Grid2x2";
//#endregion
//#region src/icons/grid-3x3-plus.tsx
var kj = /*#__PURE__*/ m("<svg><path d=\"M12 21H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h16a1 1 0 0 1 1 1v8\"></svg>", !1, !0, !1), Aj = /*#__PURE__*/ m("<svg><path d=\"M9 3v18\"></svg>", !1, !0, !1), jj = /*#__PURE__*/ m("<svg><path d=\"M15 3v12\"></svg>", !1, !0, !1), Mj = /*#__PURE__*/ m("<svg><path d=\"M3 9h18\"></svg>", !1, !0, !1), Nj = /*#__PURE__*/ m("<svg><path d=\"M3 15h12\"></svg>", !1, !0, !1), Pj = /*#__PURE__*/ m("<svg><path d=\"M19 16v6\"></svg>", !1, !0, !1), Fj = /*#__PURE__*/ m("<svg><path d=\"M16 19h6\"></svg>", !1, !0, !1);
function Ij(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			kj(),
			Aj(),
			jj(),
			Mj(),
			Nj(),
			Pj(),
			Fj()
		];
	} }));
}
Ij.displayName = "Grid3x3Plus";
//#endregion
//#region src/icons/grid-3x3.tsx
var Lj = /*#__PURE__*/ m("<svg><path d=\"M3 4a1 1 0 0 1 1-1h16a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1z\"></svg>", !1, !0, !1), Rj = /*#__PURE__*/ m("<svg><path d=\"M9 3v18\"></svg>", !1, !0, !1), zj = /*#__PURE__*/ m("<svg><path d=\"M15 3v18\"></svg>", !1, !0, !1), Bj = /*#__PURE__*/ m("<svg><path d=\"M3 9h18\"></svg>", !1, !0, !1), Vj = /*#__PURE__*/ m("<svg><path d=\"M3 15h18\"></svg>", !1, !0, !1);
function Hj(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			Lj(),
			Rj(),
			zj(),
			Bj(),
			Vj()
		];
	} }));
}
Hj.displayName = "Grid3x3";
//#endregion
//#region src/icons/hammer.tsx
var Uj = /*#__PURE__*/ m("<svg><path d=\"m12.5 7.5-8.15 9a2.12 2.12 0 0 0 3.15 2.85L16 10\"></svg>", !1, !0, !1), Wj = /*#__PURE__*/ m("<svg><path d=\"m19.6 11.88-2.5-1.97a.8.8 0 0 0-1.07.07.8.8 0 0 1-1.1.04l-2.3-1.99a.76.76 0 0 1-.05-1.11c.25-.25.3-.64.05-.88-1.2-1.18-3.84-1.63-5.58-2.33q0 0 0 0c5.97-3.43 9.4-.31 11.08 1.8.2.26.12.63-.17.8a.27.27 0 0 0-.04.44l3.58 2.91M18.7 13 22 9\"></svg>", !1, !0, !1);
function Gj(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [Uj(), Wj()];
	} }));
}
Gj.displayName = "Hammer";
//#endregion
//#region src/icons/handbag.tsx
var Kj = /*#__PURE__*/ m("<svg><path d=\"M20.25 21H3.75a1.5 1.5 0 0 1-1.48-1.73L3.74 9.7A2 2 0 0 1 5.72 8h12.56a2 2 0 0 1 1.98 1.7l1.47 9.57A1.5 1.5 0 0 1 20.25 21\"></svg>", !1, !0, !1), qj = /*#__PURE__*/ m("<svg><path d=\"M16 12V6a4 4 0 0 0-8 0v6\"></svg>", !1, !0, !1);
function Jj(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [Kj(), qj()];
	} }));
}
Jj.displayName = "Handbag";
//#endregion
//#region src/icons/hard-drive.tsx
var Yj = /*#__PURE__*/ m("<svg><path d=\"M2 12v6c0 1.1.9 2 2 2h16a2 2 0 0 0 2-2v-6l-3.77-6.95A2 2 0 0 0 16.48 4H7.52a2 2 0 0 0-1.75 1.05z\"></svg>", !1, !0, !1), Xj = /*#__PURE__*/ m("<svg><path d=\"M3 12h18\"></svg>", !1, !0, !1);
function Zj(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [Yj(), Xj()];
	} }));
}
Zj.displayName = "HardDrive";
//#endregion
//#region src/icons/hashtag.tsx
var Qj = /*#__PURE__*/ m("<svg><path d=\"M4 9h16\"></svg>", !1, !0, !1), $j = /*#__PURE__*/ m("<svg><path d=\"M4 15h16\"></svg>", !1, !0, !1), eM = /*#__PURE__*/ m("<svg><path d=\"m7 21 3-18\"></svg>", !1, !0, !1), tM = /*#__PURE__*/ m("<svg><path d=\"m14 21 3-18\"></svg>", !1, !0, !1);
function nM(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			Qj(),
			$j(),
			eM(),
			tM()
		];
	} }));
}
nM.displayName = "Hashtag";
//#endregion
//#region src/icons/hat-glasses.tsx
var rM = /*#__PURE__*/ m("<svg><path d=\"m19 11-.68-6.15a2 2 0 0 0-2.89-1.57L14.02 4a2 2 0 0 1-1.1.2L9 3.8H7.74a2 2 0 0 0-1.98 1.72L5 11\"></svg>", !1, !0, !1), iM = /*#__PURE__*/ m("<svg><path d=\"M2 11h20\"></svg>", !1, !0, !1), aM = /*#__PURE__*/ m("<svg><circle cx=7 cy=18 r=3></svg>", !1, !0, !1), oM = /*#__PURE__*/ m("<svg><circle cx=17 cy=18 r=3></svg>", !1, !0, !1), sM = /*#__PURE__*/ m("<svg><path d=\"M10 18.5c.5-.83 2-2 4 0\"></svg>", !1, !0, !1);
function cM(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			rM(),
			iM(),
			aM(),
			oM(),
			sM()
		];
	} }));
}
cM.displayName = "HatGlasses";
//#endregion
//#region src/icons/headphones.tsx
var lM = /*#__PURE__*/ m("<svg><path d=\"M3 13.59V19c0 1.1.9 2 2 2h1a2 2 0 0 0 2-2v-3.41a2 2 0 0 0-2-2zm0 0V12a9 9 0 0 1 18 0v1.59m0 0V19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3.41c0-1.1.9-2 2-2z\"></svg>", !1, !0, !1);
function uM(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return lM();
	} }));
}
uM.displayName = "Headphones";
//#endregion
//#region src/icons/heart-crack.tsx
var dM = /*#__PURE__*/ m("<svg><path d=\"m11.96 7.7-1.19-1.28a5.07 5.07 0 1 0-7.06 7.25l8.1 7.16c.1.1.27.1.38 0l8.1-7.16a5.07 5.07 0 1 0-7.06-7.25L12.04 7.7z\"></svg>", !1, !0, !1), fM = /*#__PURE__*/ m("<svg><path d=\"m12 8-1 1.98.02.03 1.96.98v.03l-1.97 1.97V13L13 15\"></svg>", !1, !0, !1);
function pM(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [dM(), fM()];
	} }));
}
pM.displayName = "HeartCrack";
//#endregion
//#region src/icons/heart-off.tsx
var mM = /*#__PURE__*/ m("<svg><path d=\"m16.73 16.82-4.54 4.01c-.1.1-.27.1-.38 0l-8.1-7.16A5.07 5.07 0 0 1 5 5.25\"></svg>", !1, !0, !1), hM = /*#__PURE__*/ m("<svg><path d=\"m19 14.81 1.29-1.14a5.07 5.07 0 1 0-7.06-7.25L12.04 7.7h-.08l-1.19-1.27a5 5 0 0 0-1.27-1\"></svg>", !1, !0, !1), gM = /*#__PURE__*/ m("<svg><path d=\"m2 2 20 20\"></svg>", !1, !0, !1);
function _M(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			mM(),
			hM(),
			gM()
		];
	} }));
}
_M.displayName = "HeartOff";
//#endregion
//#region src/icons/heart.tsx
var vM = /*#__PURE__*/ m("<svg><g clip-path=url(#a)><path d=\"m11.96 7.7-1.19-1.28a5.07 5.07 0 1 0-7.06 7.25l8.1 7.16c.1.1.27.1.38 0l8.1-7.16a5.07 5.07 0 1 0-7.06-7.25L12.04 7.7z\"></svg>", !1, !0, !1), yM = /*#__PURE__*/ m("<svg><defs><clipPath id=a><rect width=24 height=24></svg>", !1, !0, !1);
function bM(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [vM(), yM()];
	} }));
}
bM.displayName = "Heart";
//#endregion
//#region src/icons/home.tsx
var xM = /*#__PURE__*/ m("<svg><path d=\"M3 9.47a1 1 0 0 1 .36-.77l8-6.67a1 1 0 0 1 1.28 0l8 6.67a1 1 0 0 1 .36.77V20a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1z\"></svg>", !1, !0, !1), SM = /*#__PURE__*/ m("<svg><path d=\"M9 21v-7a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v7\"></svg>", !1, !0, !1);
function CM(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [xM(), SM()];
	} }));
}
CM.displayName = "Home";
//#endregion
//#region src/icons/hotel.tsx
var wM = /*#__PURE__*/ m("<svg><rect width=16 height=20 x=4 y=2 rx=2></svg>", !1, !0, !1), TM = /*#__PURE__*/ m("<svg><path d=\"M16.01 7H16\"></svg>", !1, !0, !1), EM = /*#__PURE__*/ m("<svg><path d=\"M16.01 11H16\"></svg>", !1, !0, !1), DM = /*#__PURE__*/ m("<svg><path d=\"M14 15v7m-4 0v-7\"></svg>", !1, !0, !1), OM = /*#__PURE__*/ m("<svg><path d=\"M9 15c.75-.87 3.5-1.73 6 0\"></svg>", !1, !0, !1);
function kM(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			wM(),
			TM(),
			EM(),
			DM(),
			OM()
		];
	} }));
}
kM.displayName = "Hotel";
//#endregion
//#region src/icons/image-minus.tsx
var AM = /*#__PURE__*/ m("<svg><path d=\"M11 3H5a2 2 0 0 0-2 2v14c0 1.1.9 2 2 2h14a2 2 0 0 0 2-2v-8\"></svg>", !1, !0, !1), jM = /*#__PURE__*/ m("<svg><path d=\"m6 21 8.13-8.13a2 2 0 0 1 2.04-.48L21 14\"></svg>", !1, !0, !1), MM = /*#__PURE__*/ m("<svg><path d=\"M9 11a2 2 0 1 0 0-4 2 2 0 0 0 0 4\"></svg>", !1, !0, !1), NM = /*#__PURE__*/ m("<svg><path d=\"M16 5h6\"></svg>", !1, !0, !1);
function PM(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			AM(),
			jM(),
			MM(),
			NM()
		];
	} }));
}
PM.displayName = "ImageMinus";
//#endregion
//#region src/icons/image-off.tsx
var FM = /*#__PURE__*/ m("<svg><path d=\"M21 15V5a2 2 0 0 0-2-2H9\"></svg>", !1, !0, !1), IM = /*#__PURE__*/ m("<svg><path d=\"M20.32 20.5A2 2 0 0 1 19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 .5-1.32\"></svg>", !1, !0, !1), LM = /*#__PURE__*/ m("<svg><path d=\"m6 21 7-7\"></svg>", !1, !0, !1), RM = /*#__PURE__*/ m("<svg><path d=\"m18 12 3 3\"></svg>", !1, !0, !1), zM = /*#__PURE__*/ m("<svg><path d=\"M10.73 10a2 2 0 1 1-3.05-2.5\"></svg>", !1, !0, !1), BM = /*#__PURE__*/ m("<svg><path d=\"m2 2 20 20\"></svg>", !1, !0, !1);
function VM(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			FM(),
			IM(),
			LM(),
			RM(),
			zM(),
			BM()
		];
	} }));
}
VM.displayName = "ImageOff";
//#endregion
//#region src/icons/image-plus.tsx
var HM = /*#__PURE__*/ m("<svg><path d=\"M12 3H5a2 2 0 0 0-2 2v14c0 1.1.9 2 2 2h14a2 2 0 0 0 2-2v-7\"></svg>", !1, !0, !1), UM = /*#__PURE__*/ m("<svg><path d=\"m6 21 8.13-8.13a2 2 0 0 1 2.04-.48L21 14\"></svg>", !1, !0, !1), WM = /*#__PURE__*/ m("<svg><path d=\"M9 11a2 2 0 1 0 0-4 2 2 0 0 0 0 4\"></svg>", !1, !0, !1), GM = /*#__PURE__*/ m("<svg><path d=\"M19 2v6\"></svg>", !1, !0, !1), KM = /*#__PURE__*/ m("<svg><path d=\"M16 5h6\"></svg>", !1, !0, !1);
function qM(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			HM(),
			UM(),
			WM(),
			GM(),
			KM()
		];
	} }));
}
qM.displayName = "ImagePlus";
//#endregion
//#region src/icons/image.tsx
var JM = /*#__PURE__*/ m("<svg><rect width=18 height=18 x=3 y=3 rx=2></svg>", !1, !0, !1), YM = /*#__PURE__*/ m("<svg><path d=\"m6 21 8.13-8.13a2 2 0 0 1 2.04-.48L21 14\"></svg>", !1, !0, !1), XM = /*#__PURE__*/ m("<svg><circle cx=9 cy=9 r=2></svg>", !1, !0, !1);
function ZM(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			JM(),
			YM(),
			XM()
		];
	} }));
}
ZM.displayName = "Image";
//#endregion
//#region src/icons/images.tsx
var QM = /*#__PURE__*/ m("<svg><rect width=14 height=14 x=8 y=2 rx=2></svg>", !1, !0, !1), $M = /*#__PURE__*/ m("<svg><path d=\"m11 16 4.98-4.87a2 2 0 0 1 1.8-.53l4.22.84\"></svg>", !1, !0, !1), eN = /*#__PURE__*/ m("<svg><circle cx=13 cy=7 r=1></svg>", !1, !0, !1), tN = /*#__PURE__*/ m("<svg><path d=\"M3.47 8C2.66 8 2 8.66 2 9.47V20c0 1.1.9 2 2 2h10.44c.86 0 1.56-.7 1.56-1.56\"></svg>", !1, !0, !1);
function nN(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			QM(),
			$M(),
			eN(),
			tN()
		];
	} }));
}
nN.displayName = "Images";
//#endregion
//#region src/icons/infinity.tsx
var rN = /*#__PURE__*/ m("<svg><path d=\"M12 12 7.73 8.73C5.32 6.88 2 8.77 2 12s3.08 4.97 5.5 3.12zm0 0 4.5-3.27C18.92 6.88 22 8.77 22 12s-3.32 5.12-5.73 3.27z\"></svg>", !1, !0, !1);
function iN(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return rN();
	} }));
}
iN.displayName = "Infinity";
//#endregion
//#region src/icons/info.tsx
var aN = /*#__PURE__*/ m("<svg><circle cx=12 cy=12 r=10></svg>", !1, !0, !1), oN = /*#__PURE__*/ m("<svg><path d=\"M12 12v4\"></svg>", !1, !0, !1), sN = /*#__PURE__*/ m("<svg><circle cx=12 cy=8 r=0.5></svg>", !1, !0, !1);
function cN(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			aN(),
			oN(),
			sN()
		];
	} }));
}
cN.displayName = "Info";
//#endregion
//#region src/icons/key-round.tsx
var lN = /*#__PURE__*/ m("<svg><path d=\"M10 8q0 1.2.45 2.28c.18.43.1.95-.24 1.26L2.33 18.7a1 1 0 0 0-.33.74V21a1 1 0 0 0 1 1h2.98Q6 22 6 21.98v-1.96q0-.02.02-.02h2.96Q9 20 9 19.98v-2.96q0-.02.02-.02h1.53a1 1 0 0 0 .75-.33l2.25-2.51c.27-.3.7-.4 1.1-.31A6.02 6.02 0 0 0 22 8a6 6 0 0 0-12 0\"></svg>", !1, !0, !1), uN = /*#__PURE__*/ m("<svg><circle cx=16.5 cy=7.5 r=0.5></svg>", !1, !0, !1);
function dN(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [lN(), uN()];
	} }));
}
dN.displayName = "KeyRound";
//#endregion
//#region src/icons/key.tsx
var fN = /*#__PURE__*/ m("<svg><circle cx=7.5 cy=15.5 r=5.5></svg>", !1, !0, !1), pN = /*#__PURE__*/ m("<svg><path d=\"M11.5 11.5 20 2\"></svg>", !1, !0, !1), mN = /*#__PURE__*/ m("<svg><path d=\"m18.64 4.1 2.18 1.84a1 1 0 0 1 .08 1.45l-2.27 2.44a1 1 0 0 1-1.35.1l-1.99-1.55\"></svg>", !1, !0, !1);
function hN(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			fN(),
			pN(),
			mN()
		];
	} }));
}
hN.displayName = "Key";
//#endregion
//#region src/icons/laptop.tsx
var gN = /*#__PURE__*/ m("<svg><path d=\"M4.22 12V7c0-1.1.9-2 2-2h11.56a2 2 0 0 1 2 2v8.74a1 1 0 0 0 .12.49l1.44 2.58a.8.8 0 0 1-.7 1.19H3.36a.8.8 0 0 1-.7-1.19l1.44-2.58a1 1 0 0 0 .12-.49z\"></svg>", !1, !0, !1), _N = /*#__PURE__*/ m("<svg><path d=\"M5 16h14\"></svg>", !1, !0, !1);
function vN(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [gN(), _N()];
	} }));
}
vN.displayName = "Laptop";
//#endregion
//#region src/icons/laugh-wink.tsx
var yN = /*#__PURE__*/ m("<svg><path d=\"M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20\"></svg>", !1, !0, !1), bN = /*#__PURE__*/ m("<svg><path d=\"M8 9.5a.5.5 0 1 0 0-1 .5.5 0 0 0 0 1\"></svg>", !1, !0, !1), xN = /*#__PURE__*/ m("<svg><path d=\"M16.93 14.14c-2.45 5.15-7.41 5.15-9.86 0a.1.1 0 0 1 .09-.14h9.68a.1.1 0 0 1 .1.14Z\"></svg>", !1, !0, !1), SN = /*#__PURE__*/ m("<svg><path d=\"M13 9c.6-.94 1.69-1.68 3 0\"></svg>", !1, !0, !1);
function CN(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			yN(),
			bN(),
			xN(),
			SN()
		];
	} }));
}
CN.displayName = "LaughWink";
//#endregion
//#region src/icons/laugh.tsx
var wN = /*#__PURE__*/ m("<svg><path d=\"M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20\"></svg>", !1, !0, !1), TN = /*#__PURE__*/ m("<svg><path d=\"M16.93 14.14c-2.45 5.15-7.41 5.15-9.86 0a.1.1 0 0 1 .09-.14h9.68a.1.1 0 0 1 .1.14Z\"></svg>", !1, !0, !1), EN = /*#__PURE__*/ m("<svg><path d=\"M8 10.5a.5.5 0 1 0 0-1 .5.5 0 0 0 0 1\"></svg>", !1, !0, !1), DN = /*#__PURE__*/ m("<svg><path d=\"M16 10.5a.5.5 0 1 0 0-1 .5.5 0 0 0 0 1\"></svg>", !1, !0, !1);
function ON(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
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
ON.displayName = "Laugh";
//#endregion
//#region src/icons/layers.tsx
var kN = /*#__PURE__*/ m("<svg><path d=\"m3.25 6.37 7.86-3.92a2 2 0 0 1 1.78 0l7.86 3.92a.7.7 0 0 1 0 1.26l-7.86 3.92a2 2 0 0 1-1.78 0L3.25 7.63a.7.7 0 0 1 0-1.26\"></svg>", !1, !0, !1), AN = /*#__PURE__*/ m("<svg><path d=\"M2 12v.17c0 .28.16.53.42.64l8.78 3.84a2 2 0 0 0 1.6 0l8.78-3.84a.7.7 0 0 0 .42-.64V12\"></svg>", !1, !0, !1), jN = /*#__PURE__*/ m("<svg><path d=\"M2 17v.17c0 .28.16.53.42.64l8.78 3.84a2 2 0 0 0 1.6 0l8.78-3.84a.7.7 0 0 0 .42-.64V17\"></svg>", !1, !0, !1);
function MN(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			kN(),
			AN(),
			jN()
		];
	} }));
}
MN.displayName = "Layers";
//#endregion
//#region src/icons/layout-dashboard.tsx
var NN = /*#__PURE__*/ m("<svg><rect width=7 height=9 x=3 y=3 rx=0.5></svg>", !1, !0, !1), PN = /*#__PURE__*/ m("<svg><rect width=7 height=9 x=14 y=12 rx=0.5></svg>", !1, !0, !1), FN = /*#__PURE__*/ m("<svg><rect width=7 height=5 x=3 y=16 rx=0.5></svg>", !1, !0, !1), IN = /*#__PURE__*/ m("<svg><rect width=7 height=5 x=14 y=3 rx=0.5></svg>", !1, !0, !1);
function LN(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			NN(),
			PN(),
			FN(),
			IN()
		];
	} }));
}
LN.displayName = "LayoutDashboard";
//#endregion
//#region src/icons/layout-grid.tsx
var RN = /*#__PURE__*/ m("<svg><rect width=7 height=7 x=3 y=3 rx=0.5></svg>", !1, !0, !1), zN = /*#__PURE__*/ m("<svg><rect width=7 height=7 x=14 y=3 rx=0.5></svg>", !1, !0, !1), BN = /*#__PURE__*/ m("<svg><rect width=7 height=7 x=3 y=14 rx=0.5></svg>", !1, !0, !1), VN = /*#__PURE__*/ m("<svg><rect width=7 height=7 x=14 y=14 rx=0.5></svg>", !1, !0, !1);
function HN(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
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
			BN(),
			VN()
		];
	} }));
}
HN.displayName = "LayoutGrid";
//#endregion
//#region src/icons/layout-kanban.tsx
var UN = /*#__PURE__*/ m("<svg><path d=\"M4 4h6\"></svg>", !1, !0, !1), WN = /*#__PURE__*/ m("<svg><path d=\"M14 4h6\"></svg>", !1, !0, !1), GN = /*#__PURE__*/ m("<svg><rect width=6 height=12 x=4 y=8 rx=2></svg>", !1, !0, !1), KN = /*#__PURE__*/ m("<svg><rect width=6 height=6 x=14 y=8 rx=2></svg>", !1, !0, !1);
function qN(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			UN(),
			WN(),
			GN(),
			KN()
		];
	} }));
}
qN.displayName = "LayoutKanban";
//#endregion
//#region src/icons/layout-list.tsx
var JN = /*#__PURE__*/ m("<svg><rect width=7 height=7 x=3 y=3 rx=1></svg>", !1, !0, !1), YN = /*#__PURE__*/ m("<svg><rect width=7 height=7 x=3 y=14 rx=1></svg>", !1, !0, !1), XN = /*#__PURE__*/ m("<svg><path d=\"M14 20h7\"></svg>", !1, !0, !1), ZN = /*#__PURE__*/ m("<svg><path d=\"M14 15h7\"></svg>", !1, !0, !1), QN = /*#__PURE__*/ m("<svg><path d=\"M14 9h7\"></svg>", !1, !0, !1), $N = /*#__PURE__*/ m("<svg><path d=\"M14 4h7\"></svg>", !1, !0, !1);
function eP(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			JN(),
			YN(),
			XN(),
			ZN(),
			QN(),
			$N()
		];
	} }));
}
eP.displayName = "LayoutList";
//#endregion
//#region src/icons/layout-panel-left.tsx
var tP = /*#__PURE__*/ m("<svg><path d=\"M20 3h-5a1 1 0 0 0-1 1v5a1 1 0 0 0 1 1h5a1 1 0 0 0 1-1V4a1 1 0 0 0-1-1\"></svg>", !1, !0, !1), nP = /*#__PURE__*/ m("<svg><path d=\"M20 14h-5a1 1 0 0 0-1 1v5a1 1 0 0 0 1 1h5a1 1 0 0 0 1-1v-5a1 1 0 0 0-1-1\"></svg>", !1, !0, !1), rP = /*#__PURE__*/ m("<svg><rect width=7 height=18 x=3 y=3 rx=1></svg>", !1, !0, !1);
function iP(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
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
iP.displayName = "LayoutPanelLeft";
//#endregion
//#region src/icons/layout-panel-right.tsx
var aP = /*#__PURE__*/ m("<svg><path d=\"M9 3H4a1 1 0 0 0-1 1v5a1 1 0 0 0 1 1h5a1 1 0 0 0 1-1V4a1 1 0 0 0-1-1\"></svg>", !1, !0, !1), oP = /*#__PURE__*/ m("<svg><path d=\"M9 14H4a1 1 0 0 0-1 1v5a1 1 0 0 0 1 1h5a1 1 0 0 0 1-1v-5a1 1 0 0 0-1-1\"></svg>", !1, !0, !1), sP = /*#__PURE__*/ m("<svg><path d=\"M21 3h-5a1 1 0 0 0-1 1v16a1 1 0 0 0 1 1h5a1 1 0 0 0 1-1V4a1 1 0 0 0-1-1\"></svg>", !1, !0, !1);
function cP(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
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
			sP()
		];
	} }));
}
cP.displayName = "LayoutPanelRight";
//#endregion
//#region src/icons/layout-panel-top.tsx
var lP = /*#__PURE__*/ m("<svg><path d=\"M9 14H4a1 1 0 0 0-1 1v5a1 1 0 0 0 1 1h5a1 1 0 0 0 1-1v-5a1 1 0 0 0-1-1\"></svg>", !1, !0, !1), uP = /*#__PURE__*/ m("<svg><path d=\"M20 14h-5a1 1 0 0 0-1 1v5a1 1 0 0 0 1 1h5a1 1 0 0 0 1-1v-5a1 1 0 0 0-1-1\"></svg>", !1, !0, !1), dP = /*#__PURE__*/ m("<svg><rect width=18 height=7 x=3 y=3 rx=1></svg>", !1, !0, !1);
function fP(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			lP(),
			uP(),
			dP()
		];
	} }));
}
fP.displayName = "LayoutPanelTop";
//#endregion
//#region src/icons/layout-template.tsx
var pP = /*#__PURE__*/ m("<svg><path d=\"M10.71 14H4.3c-.72 0-1.3.45-1.3 1v5c0 .55.58 1 1.29 1h6.42c.71 0 1.29-.45 1.29-1v-5c0-.55-.58-1-1.29-1\"></svg>", !1, !0, !1), mP = /*#__PURE__*/ m("<svg><path d=\"M20.29 14H16.7c-.39 0-.71.45-.71 1v5c0 .55.32 1 .71 1h3.58c.39 0 .71-.45.71-1v-5c0-.55-.32-1-.71-1Z\"></svg>", !1, !0, !1), hP = /*#__PURE__*/ m("<svg><path d=\"M20 3H4a1 1 0 0 0-1 1v5a1 1 0 0 0 1 1h16a1 1 0 0 0 1-1V4a1 1 0 0 0-1-1\"></svg>", !1, !0, !1);
function gP(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			pP(),
			mP(),
			hP()
		];
	} }));
}
gP.displayName = "LayoutTemplate";
//#endregion
//#region src/icons/leaf.tsx
var _P = /*#__PURE__*/ m("<svg><g clip-path=url(#a)><path d=\"M5.77 16.89C4.38 11.07 5.28.16 19.88 2.77q.04 0 .04.04c2.6 14.6-8.3 15.5-14.12 14.11z\"></path><path d=\"M5 21.5c.5-7.5 6-10 6-10\"></svg>", !1, !0, !1), vP = /*#__PURE__*/ m("<svg><defs><clipPath id=a><rect width=24 height=24></svg>", !1, !0, !1);
function yP(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [_P(), vP()];
	} }));
}
yP.displayName = "Leaf";
//#endregion
//#region src/icons/link-2-off.tsx
var bP = /*#__PURE__*/ m("<svg><path d=\"M17 17a5 5 0 0 0 0-10h-1\"></svg>", !1, !0, !1), xP = /*#__PURE__*/ m("<svg><path d=\"M8 17H7A5 5 0 0 1 7 7\"></svg>", !1, !0, !1), SP = /*#__PURE__*/ m("<svg><path d=\"M7 12h5\"></svg>", !1, !0, !1), CP = /*#__PURE__*/ m("<svg><path d=\"m2 2 20 20\"></svg>", !1, !0, !1);
function wP(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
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
			CP()
		];
	} }));
}
wP.displayName = "Link2Off";
//#endregion
//#region src/icons/link-2.tsx
var TP = /*#__PURE__*/ m("<svg><path d=\"M8 7H7a5 5 0 0 0 0 10h1m8-10h1a5 5 0 0 1 0 10h-1\"></svg>", !1, !0, !1), EP = /*#__PURE__*/ m("<svg><path d=\"M7 12h9\"></svg>", !1, !0, !1);
function DP(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [TP(), EP()];
	} }));
}
DP.displayName = "Link2";
//#endregion
//#region src/icons/link-off.tsx
var OP = /*#__PURE__*/ m("<svg><path d=\"m16 15 3.75-3.72a4.99 4.99 0 1 0-7.04-7.06\"></svg>", !1, !0, !1), kP = /*#__PURE__*/ m("<svg><path d=\"m8 9-3.75 3.72a4.99 4.99 0 1 0 7.04 7.06\"></svg>", !1, !0, !1), AP = /*#__PURE__*/ m("<svg><path d=\"m2 2 20 20\"></svg>", !1, !0, !1);
function jP(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			OP(),
			kP(),
			AP()
		];
	} }));
}
jP.displayName = "LinkOff";
//#endregion
//#region src/icons/link.tsx
var MP = /*#__PURE__*/ m("<svg><path d=\"M12.7 4.22a5 5 0 0 1 7.08 7.07l-2.83 2.83a5 5 0 0 1-7.07 0\"></svg>", !1, !0, !1), NP = /*#__PURE__*/ m("<svg><path d=\"M11.3 19.78a5 5 0 1 1-7.08-7.07l2.83-2.83a5 5 0 0 1 7.07 0\"></svg>", !1, !0, !1);
function PP(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [MP(), NP()];
	} }));
}
PP.displayName = "Link";
//#endregion
//#region src/icons/list-chevrons-down-up.tsx
var FP = /*#__PURE__*/ m("<svg><path d=\"m14 19 3.25-2.9a.4.4 0 0 1 .5 0L21 19\"></svg>", !1, !0, !1), IP = /*#__PURE__*/ m("<svg><path d=\"M3 5h7\"></svg>", !1, !0, !1), LP = /*#__PURE__*/ m("<svg><path d=\"M3 12h7\"></svg>", !1, !0, !1), RP = /*#__PURE__*/ m("<svg><path d=\"M3 19h7\"></svg>", !1, !0, !1), zP = /*#__PURE__*/ m("<svg><path d=\"m14 5 3.25 2.9c.14.13.36.13.5 0L21 5\"></svg>", !1, !0, !1);
function BP(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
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
			LP(),
			RP(),
			zP()
		];
	} }));
}
BP.displayName = "ListChevronsDownUp";
//#endregion
//#region src/icons/list-chevrons-up-down.tsx
var VP = /*#__PURE__*/ m("<svg><path d=\"m14 8 3.25-2.9a.4.4 0 0 1 .5 0L21 8\"></svg>", !1, !0, !1), HP = /*#__PURE__*/ m("<svg><path d=\"m14 16 3.25 2.9c.14.13.36.13.5 0L21 16\"></svg>", !1, !0, !1), UP = /*#__PURE__*/ m("<svg><path d=\"M3 5h7\"></svg>", !1, !0, !1), WP = /*#__PURE__*/ m("<svg><path d=\"M3 12h7\"></svg>", !1, !0, !1), GP = /*#__PURE__*/ m("<svg><path d=\"M3 19h7\"></svg>", !1, !0, !1);
function KP(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			VP(),
			HP(),
			UP(),
			WP(),
			GP()
		];
	} }));
}
KP.displayName = "ListChevronsUpDown";
//#endregion
//#region src/icons/list-filter.tsx
var qP = /*#__PURE__*/ m("<svg><path d=\"M2 5h20\"></svg>", !1, !0, !1), JP = /*#__PURE__*/ m("<svg><path d=\"M6 12h12\"></svg>", !1, !0, !1), YP = /*#__PURE__*/ m("<svg><path d=\"M10 19h4\"></svg>", !1, !0, !1);
function XP(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			qP(),
			JP(),
			YP()
		];
	} }));
}
XP.displayName = "ListFilter";
//#endregion
//#region src/icons/list-ordered.tsx
var ZP = /*#__PURE__*/ m("<svg><path d=\"M13 5h8\"></svg>", !1, !0, !1), QP = /*#__PURE__*/ m("<svg><path d=\"M13 12h8\"></svg>", !1, !0, !1), $P = /*#__PURE__*/ m("<svg><path d=\"M13 19h8\"></svg>", !1, !0, !1), eF = /*#__PURE__*/ m("<svg><path d=\"M4.5 4h1c.28 0 .5.22.5.5V10m0 0H4.5M6 10h1.5\"></svg>", !1, !0, !1), tF = /*#__PURE__*/ m("<svg><path d=\"m4.5 15.29.63-.54a1.63 1.63 0 1 1 2.12 2.47L6 18.29l-.97.83a.5.5 0 0 0 .32.88H9\"></svg>", !1, !0, !1);
function nF(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			ZP(),
			QP(),
			$P(),
			eF(),
			tF()
		];
	} }));
}
nF.displayName = "ListOrdered";
//#endregion
//#region src/icons/list-todo.tsx
var rF = /*#__PURE__*/ m("<svg><path d=\"M13 5h8\"></svg>", !1, !0, !1), iF = /*#__PURE__*/ m("<svg><path d=\"M13 12h8\"></svg>", !1, !0, !1), aF = /*#__PURE__*/ m("<svg><path d=\"M13 19h8\"></svg>", !1, !0, !1), oF = /*#__PURE__*/ m("<svg><rect width=6 height=6 x=3 y=4 rx=1></svg>", !1, !0, !1), sF = /*#__PURE__*/ m("<svg><path d=\"m3 18 1.65 1.65c.2.2.5.2.7 0L9 16\"></svg>", !1, !0, !1);
function cF(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			rF(),
			iF(),
			aF(),
			oF(),
			sF()
		];
	} }));
}
cF.displayName = "ListTodo";
//#endregion
//#region src/icons/list.tsx
var lF = /*#__PURE__*/ m("<svg><circle cx=3 cy=5 r=1></svg>", !1, !0, !1), uF = /*#__PURE__*/ m("<svg><circle cx=3 cy=12 r=1></svg>", !1, !0, !1), dF = /*#__PURE__*/ m("<svg><circle cx=3 cy=19 r=1></svg>", !1, !0, !1), fF = /*#__PURE__*/ m("<svg><path d=\"M8 5h13\"></svg>", !1, !0, !1), pF = /*#__PURE__*/ m("<svg><path d=\"M8 12h13\"></svg>", !1, !0, !1), mF = /*#__PURE__*/ m("<svg><path d=\"M8 19h13\"></svg>", !1, !0, !1);
function hF(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			lF(),
			uF(),
			dF(),
			fF(),
			pF(),
			mF()
		];
	} }));
}
hF.displayName = "List";
//#endregion
//#region src/icons/lock-check.tsx
var gF = /*#__PURE__*/ m("<svg><path d=\"M21 13v-1a1 1 0 0 0-1-1H4a1 1 0 0 0-1 1v9a1 1 0 0 0 1 1h8\"></svg>", !1, !0, !1), _F = /*#__PURE__*/ m("<svg><path d=\"M7 11V7a5 5 0 0 1 10 0v4\"></svg>", !1, !0, !1), vF = /*#__PURE__*/ m("<svg><path d=\"m15 19.12 1.98 1.98q.14.12.28 0L21 17\"></svg>", !1, !0, !1);
function yF(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			gF(),
			_F(),
			vF()
		];
	} }));
}
yF.displayName = "LockCheck";
//#endregion
//#region src/icons/lock-keyhole.tsx
var bF = /*#__PURE__*/ m("<svg><path d=\"M20 10H4c-.55 0-1 .49-1 1.1v9.8c0 .61.45 1.1 1 1.1h16c.55 0 1-.49 1-1.1v-9.8c0-.61-.45-1.1-1-1.1\"></svg>", !1, !0, !1), xF = /*#__PURE__*/ m("<svg><path d=\"M7 10V6.44C7 4 9.24 2 12 2s5 1.99 5 4.44V10\"></svg>", !1, !0, !1), SF = /*#__PURE__*/ m("<svg><circle cx=12 cy=16 r=1></svg>", !1, !0, !1);
function CF(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			bF(),
			xF(),
			SF()
		];
	} }));
}
CF.displayName = "LockKeyhole";
//#endregion
//#region src/icons/lock-open-keyhole.tsx
var wF = /*#__PURE__*/ m("<svg><path d=\"M20 10H4c-.55 0-1 .49-1 1.1v9.8c0 .61.45 1.1 1 1.1h16c.55 0 1-.49 1-1.1v-9.8c0-.61-.45-1.1-1-1.1\"></svg>", !1, !0, !1), TF = /*#__PURE__*/ m("<svg><path d=\"M16.87 5c-.52-1.87-2.5-3-4.87-3-2.76 0-5 1.99-5 4.44V10\"></svg>", !1, !0, !1), EF = /*#__PURE__*/ m("<svg><path d=\"M12 17a1 1 0 1 0 0-2 1 1 0 0 0 0 2\"></svg>", !1, !0, !1);
function DF(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			wF(),
			TF(),
			EF()
		];
	} }));
}
DF.displayName = "LockOpenKeyhole";
//#endregion
//#region src/icons/lock-open.tsx
var OF = /*#__PURE__*/ m("<svg><path d=\"M20 11H4a1 1 0 0 0-1 1v9a1 1 0 0 0 1 1h16a1 1 0 0 0 1-1v-9a1 1 0 0 0-1-1\"></svg>", !1, !0, !1), kF = /*#__PURE__*/ m("<svg><path d=\"M17 6a5.1 5.1 0 0 0-5-4 5 5 0 0 0-5 5v4\"></svg>", !1, !0, !1);
function AF(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [OF(), kF()];
	} }));
}
AF.displayName = "LockOpen";
//#endregion
//#region src/icons/lock-square.tsx
var jF = /*#__PURE__*/ m("<svg><path d=\"M16.44 11H7.56a.55.55 0 0 0-.56.55v4.9c0 .3.25.55.56.55h8.88c.31 0 .56-.24.56-.55v-4.9c0-.3-.25-.55-.56-.55\"></svg>", !1, !0, !1), MF = /*#__PURE__*/ m("<svg><path d=\"M10 11V9.22C10 8 10.9 7 12 7s2 1 2 2.22V11\"></svg>", !1, !0, !1), NF = /*#__PURE__*/ m("<svg><path d=\"M19 21H5a2 2 0 0 1-2-2V5c0-1.1.9-2 2-2h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2\"></svg>", !1, !0, !1);
function PF(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			jF(),
			MF(),
			NF()
		];
	} }));
}
PF.displayName = "LockSquare";
//#endregion
//#region src/icons/lock.tsx
var FF = /*#__PURE__*/ m("<svg><rect width=18 height=11 x=3 y=11 rx=1></svg>", !1, !0, !1), IF = /*#__PURE__*/ m("<svg><path d=\"M7 11V7a5 5 0 0 1 10 0v4\"></svg>", !1, !0, !1);
function LF(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [FF(), IF()];
	} }));
}
LF.displayName = "Lock";
//#endregion
//#region src/icons/log-in.tsx
var RF = /*#__PURE__*/ m("<svg><path d=\"M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4\"></svg>", !1, !0, !1), zF = /*#__PURE__*/ m("<svg><path d=\"m10 7 5.08 4.23a1 1 0 0 1 0 1.54L10 17\"></svg>", !1, !0, !1), BF = /*#__PURE__*/ m("<svg><path d=\"M3 12h11\"></svg>", !1, !0, !1);
function VF(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			RF(),
			zF(),
			BF()
		];
	} }));
}
VF.displayName = "LogIn";
//#endregion
//#region src/icons/log-out.tsx
var HF = /*#__PURE__*/ m("<svg><path d=\"M9 21H5a2 2 0 0 1-2-2V5c0-1.1.9-2 2-2h4\"></svg>", !1, !0, !1), UF = /*#__PURE__*/ m("<svg><path d=\"m16 7 5.08 4.23a1 1 0 0 1 0 1.54L16 17\"></svg>", !1, !0, !1), WF = /*#__PURE__*/ m("<svg><path d=\"M9 12h11\"></svg>", !1, !0, !1);
function GF(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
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
GF.displayName = "LogOut";
//#endregion
//#region src/icons/mail-check.tsx
var KF = /*#__PURE__*/ m("<svg><path d=\"M22 13V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v12c0 1.1.9 2 2 2h7\"></svg>", !1, !0, !1), qF = /*#__PURE__*/ m("<svg><path d=\"m15 19 2.99 2 .02-.01L22 17\"></svg>", !1, !0, !1), JF = /*#__PURE__*/ m("<svg><path d=\"m2 8 9.1 4.55a2 2 0 0 0 1.8 0L22 8\"></svg>", !1, !0, !1);
function YF(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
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
YF.displayName = "MailCheck";
//#endregion
//#region src/icons/mail-minus.tsx
var XF = /*#__PURE__*/ m("<svg><path d=\"M22 15V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v12c0 1.1.9 2 2 2h8\"></svg>", !1, !0, !1), ZF = /*#__PURE__*/ m("<svg><path d=\"M16 19h6\"></svg>", !1, !0, !1), QF = /*#__PURE__*/ m("<svg><path d=\"m2 8 9.1 4.55a2 2 0 0 0 1.8 0L22 8\"></svg>", !1, !0, !1);
function $F(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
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
$F.displayName = "MailMinus";
//#endregion
//#region src/icons/mail-open.tsx
var eI = /*#__PURE__*/ m("<svg><path d=\"M2 10.9a2 2 0 0 1 .66-1.5l8-7.2a2 2 0 0 1 2.68 0l8 7.2a2 2 0 0 1 .66 1.5V20a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2z\"></svg>", !1, !0, !1), tI = /*#__PURE__*/ m("<svg><path d=\"m3 10 7.9 5.26a2 2 0 0 0 2.2 0L21 10\"></svg>", !1, !0, !1);
function nI(t) {
	return e(S, n({
		get size() {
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
nI.displayName = "MailOpen";
//#endregion
//#region src/icons/mail-plus.tsx
var rI = /*#__PURE__*/ m("<svg><path d=\"M12 20H4a2 2 0 0 1-2-2V6c0-1.1.9-2 2-2h16a2 2 0 0 1 2 2v6\"></svg>", !1, !0, !1), iI = /*#__PURE__*/ m("<svg><path d=\"M19 16v6\"></svg>", !1, !0, !1), aI = /*#__PURE__*/ m("<svg><path d=\"M16 19h6\"></svg>", !1, !0, !1), oI = /*#__PURE__*/ m("<svg><path d=\"m2 8 9.1 4.55a2 2 0 0 0 1.8 0L22 8\"></svg>", !1, !0, !1);
function sI(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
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
			aI(),
			oI()
		];
	} }));
}
sI.displayName = "MailPlus";
//#endregion
//#region src/icons/mail-x.tsx
var cI = /*#__PURE__*/ m("<svg><path d=\"M13 20H4a2 2 0 0 1-2-2V6c0-1.1.9-2 2-2h16a2 2 0 0 1 2 2v7\"></svg>", !1, !0, !1), lI = /*#__PURE__*/ m("<svg><path d=\"m2 8 9.1 4.55a2 2 0 0 0 1.8 0L22 8\"></svg>", !1, !0, !1), uI = /*#__PURE__*/ m("<svg><path d=\"m17 17 4 4\"></svg>", !1, !0, !1), dI = /*#__PURE__*/ m("<svg><path d=\"m17 21 4-4\"></svg>", !1, !0, !1);
function fI(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			cI(),
			lI(),
			uI(),
			dI()
		];
	} }));
}
fI.displayName = "MailX";
//#endregion
//#region src/icons/mail.tsx
var pI = /*#__PURE__*/ m("<svg><path d=\"M2 18V6c0-1.1.9-2 2-2h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2\"></svg>", !1, !0, !1), mI = /*#__PURE__*/ m("<svg><path d=\"m2 8 9.1 4.55a2 2 0 0 0 1.8 0L22 8\"></svg>", !1, !0, !1);
function hI(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [pI(), mI()];
	} }));
}
hI.displayName = "Mail";
//#endregion
//#region src/icons/map-pin-check.tsx
var gI = /*#__PURE__*/ m("<svg><path d=\"m12.04 21.93 5.79-9.64a6.8 6.8 0 1 0-11.66 0l5.79 9.64q.04.05.08 0\"></svg>", !1, !0, !1), _I = /*#__PURE__*/ m("<svg><path d=\"m10 9.5 1.56 1.46q.04.03.07 0L14 8\"></svg>", !1, !0, !1);
function vI(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [gI(), _I()];
	} }));
}
vI.displayName = "MapPinCheck";
//#endregion
//#region src/icons/map-pin.tsx
var yI = /*#__PURE__*/ m("<svg><path d=\"m12.04 21.93 5.79-9.64a6.8 6.8 0 1 0-11.66 0l5.79 9.64q.04.05.08 0\"></svg>", !1, !0, !1), bI = /*#__PURE__*/ m("<svg><circle cx=12 cy=9 r=2></svg>", !1, !0, !1);
function xI(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [yI(), bI()];
	} }));
}
xI.displayName = "MapPin";
//#endregion
//#region src/icons/map-pinned.tsx
var SI = /*#__PURE__*/ m("<svg><path d=\"m12.04 12.94 3.2-5.03a3.84 3.84 0 1 0-6.48 0l3.2 5.03q.04.04.08 0\"></svg>", !1, !0, !1), CI = /*#__PURE__*/ m("<svg><circle cx=12 cy=5.5 r=0.5></svg>", !1, !0, !1), wI = /*#__PURE__*/ m("<svg><path d=\"m3 21 5.19-1.78a2 2 0 0 1 1.27-.01l4.83 1.59a2 2 0 0 0 1.25 0L21 19\"></svg>", !1, !0, !1), TI = /*#__PURE__*/ m("<svg><path d=\"M21 11v8\"></svg>", !1, !0, !1), EI = /*#__PURE__*/ m("<svg><path d=\"M3 14v7\"></svg>", !1, !0, !1), DI = /*#__PURE__*/ m("<svg><path d=\"M9 11v8\"></svg>", !1, !0, !1), OI = /*#__PURE__*/ m("<svg><path d=\"M15 14v6\"></svg>", !1, !0, !1), kI = /*#__PURE__*/ m("<svg><path d=\"M9 10.5 3 14\"></svg>", !1, !0, !1), AI = /*#__PURE__*/ m("<svg><path d=\"m13 12.5 1.19.82a2 2 0 0 0 2.05.13L21 11\"></svg>", !1, !0, !1);
function jI(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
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
			wI(),
			TI(),
			EI(),
			DI(),
			OI(),
			kI(),
			AI()
		];
	} }));
}
jI.displayName = "MapPinned";
//#endregion
//#region src/icons/map.tsx
var MI = /*#__PURE__*/ m("<svg><path d=\"m3 8 4.74-3.26a2 2 0 0 1 2.2-.04l4.12 2.6a2 2 0 0 0 2.2-.04L21 4\"></svg>", !1, !0, !1), NI = /*#__PURE__*/ m("<svg><path d=\"m3 20 4.93-2.54a2 2 0 0 1 1.8-.01l4.3 2.11a2 2 0 0 0 1.77 0L21 17\"></svg>", !1, !0, !1), PI = /*#__PURE__*/ m("<svg><path d=\"M21 4v13\"></svg>", !1, !0, !1), FI = /*#__PURE__*/ m("<svg><path d=\"M3 8v12\"></svg>", !1, !0, !1), II = /*#__PURE__*/ m("<svg><path d=\"M9 5v12\"></svg>", !1, !0, !1), LI = /*#__PURE__*/ m("<svg><path d=\"M15 8v11\"></svg>", !1, !0, !1);
function RI(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			MI(),
			NI(),
			PI(),
			FI(),
			II(),
			LI()
		];
	} }));
}
RI.displayName = "Map";
//#endregion
//#region src/icons/meh-blank.tsx
var zI = /*#__PURE__*/ m("<svg><path d=\"M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20\"></svg>", !1, !0, !1), BI = /*#__PURE__*/ m("<svg><path d=\"M8 10.5a.5.5 0 1 0 0-1 .5.5 0 0 0 0 1\"></svg>", !1, !0, !1), VI = /*#__PURE__*/ m("<svg><path d=\"M16 10.5a.5.5 0 1 0 0-1 .5.5 0 0 0 0 1\"></svg>", !1, !0, !1);
function HI(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			zI(),
			BI(),
			VI()
		];
	} }));
}
HI.displayName = "MehBlank";
//#endregion
//#region src/icons/meh.tsx
var UI = /*#__PURE__*/ m("<svg><path d=\"M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20\"></svg>", !1, !0, !1), WI = /*#__PURE__*/ m("<svg><path d=\"M7 15h10\"></svg>", !1, !0, !1), GI = /*#__PURE__*/ m("<svg><path d=\"M8 10.5a.5.5 0 1 0 0-1 .5.5 0 0 0 0 1\"></svg>", !1, !0, !1), KI = /*#__PURE__*/ m("<svg><path d=\"M16 10.5a.5.5 0 1 0 0-1 .5.5 0 0 0 0 1\"></svg>", !1, !0, !1);
function qI(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			UI(),
			WI(),
			GI(),
			KI()
		];
	} }));
}
qI.displayName = "Meh";
//#endregion
//#region src/icons/menu-horizontal.tsx
var JI = /*#__PURE__*/ m("<svg><circle cx=5 cy=12 r=1></svg>", !1, !0, !1), YI = /*#__PURE__*/ m("<svg><circle cx=12 cy=12 r=1></svg>", !1, !0, !1), XI = /*#__PURE__*/ m("<svg><circle cx=19 cy=12 r=1></svg>", !1, !0, !1);
function ZI(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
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
			XI()
		];
	} }));
}
ZI.displayName = "MenuHorizontal";
//#endregion
//#region src/icons/menu-vertical.tsx
var QI = /*#__PURE__*/ m("<svg><rect width=2 height=2 x=11 y=4 rx=1></svg>", !1, !0, !1), $I = /*#__PURE__*/ m("<svg><rect width=2 height=2 x=11 y=11 rx=1></svg>", !1, !0, !1), eL = /*#__PURE__*/ m("<svg><rect width=2 height=2 x=11 y=18 rx=1></svg>", !1, !0, !1);
function tL(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			QI(),
			$I(),
			eL()
		];
	} }));
}
tL.displayName = "MenuVertical";
//#endregion
//#region src/icons/menu.tsx
var nL = /*#__PURE__*/ m("<svg><path d=\"M4 5h15\"></svg>", !1, !0, !1), rL = /*#__PURE__*/ m("<svg><path d=\"M4 12h15\"></svg>", !1, !0, !1), iL = /*#__PURE__*/ m("<svg><path d=\"M4 19h15\"></svg>", !1, !0, !1);
function aL(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			nL(),
			rL(),
			iL()
		];
	} }));
}
aL.displayName = "Menu";
//#endregion
//#region src/icons/message-square-more.tsx
var oL = /*#__PURE__*/ m("<svg><path d=\"M14 19h6a2 2 0 0 0 2-2V5a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v16.6c0 .16.19.26.32.16L5.2 19.6A3 3 0 0 1 7 19z\"></svg>", !1, !0, !1), sL = /*#__PURE__*/ m("<svg><circle cx=8 cy=10 r=1></svg>", !1, !0, !1), cL = /*#__PURE__*/ m("<svg><circle cx=12 cy=10 r=1></svg>", !1, !0, !1), lL = /*#__PURE__*/ m("<svg><circle cx=16 cy=10 r=1></svg>", !1, !0, !1);
function uL(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			oL(),
			sL(),
			cL(),
			lL()
		];
	} }));
}
uL.displayName = "MessageSquareMore";
//#endregion
//#region src/icons/message-square-plus.tsx
var dL = /*#__PURE__*/ m("<svg><path d=\"M2 5c0-1.1.9-2 2-2h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H7a3 3 0 0 0-1.8.6l-2.88 2.16A.2.2 0 0 1 2 21.6z\"></svg>", !1, !0, !1), fL = /*#__PURE__*/ m("<svg><path d=\"M12 8v6\"></svg>", !1, !0, !1), pL = /*#__PURE__*/ m("<svg><path d=\"M9 11h6\"></svg>", !1, !0, !1);
function mL(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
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
mL.displayName = "MessageSquarePlus";
//#endregion
//#region src/icons/message-square-text.tsx
var hL = /*#__PURE__*/ m("<svg><path d=\"M2 5c0-1.1.9-2 2-2h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H7a3 3 0 0 0-1.8.6l-2.88 2.16A.2.2 0 0 1 2 21.6z\"></svg>", !1, !0, !1), gL = /*#__PURE__*/ m("<svg><path d=\"M7 7h8\"></svg>", !1, !0, !1), _L = /*#__PURE__*/ m("<svg><path d=\"M7 15h6\"></svg>", !1, !0, !1), vL = /*#__PURE__*/ m("<svg><path d=\"M7 11h10\"></svg>", !1, !0, !1);
function yL(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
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
yL.displayName = "MessageSquareText";
//#endregion
//#region src/icons/message-square.tsx
var bL = /*#__PURE__*/ m("<svg><path d=\"M2 5c0-1.1.9-2 2-2h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H7a3 3 0 0 0-1.8.6l-2.88 2.16A.2.2 0 0 1 2 21.6z\"></svg>", !1, !0, !1);
function xL(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return bL();
	} }));
}
xL.displayName = "MessageSquare";
//#endregion
//#region src/icons/mic-off.tsx
var SL = /*#__PURE__*/ m("<svg><path d=\"M9.17 4A3 3 0 0 1 15 5v5\"></svg>", !1, !0, !1), CL = /*#__PURE__*/ m("<svg><path d=\"M14 14.24A3 3 0 0 1 9 12V9\"></svg>", !1, !0, !1), wL = /*#__PURE__*/ m("<svg><path d=\"M18.84 13.5q.16-.73.16-1.5v-2\"></svg>", !1, !0, !1), TL = /*#__PURE__*/ m("<svg><path d=\"M5 10v2a7 7 0 0 0 7 7m4-1.25A7 7 0 0 1 12 19m0 0v3\"></svg>", !1, !0, !1), EL = /*#__PURE__*/ m("<svg><path d=\"m2 2 20 20\"></svg>", !1, !0, !1);
function DL(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			SL(),
			CL(),
			wL(),
			TL(),
			EL()
		];
	} }));
}
DL.displayName = "MicOff";
//#endregion
//#region src/icons/mic-vintage.tsx
var OL = /*#__PURE__*/ m("<svg><path d=\"M9 12a3 3 0 1 0 6 0V5a3 3 0 1 0-6 0m0 7V8.5M9 12h2M9 5v3.5M9 5h2M9 8.5h2\"></svg>", !1, !0, !1), kL = /*#__PURE__*/ m("<svg><path d=\"M5 10v2a7 7 0 0 0 7 7m0 0a7 7 0 0 0 7-7v-2m-7 9v3\"></svg>", !1, !0, !1);
function AL(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [OL(), kL()];
	} }));
}
AL.displayName = "MicVintage";
//#endregion
//#region src/icons/mic.tsx
var jL = /*#__PURE__*/ m("<svg><rect width=6 height=13 x=9 y=2 rx=3></svg>", !1, !0, !1), ML = /*#__PURE__*/ m("<svg><path d=\"M5 10v2a7 7 0 0 0 7 7m7-9v2a7 7 0 0 1-7 7m0 0v3\"></svg>", !1, !0, !1);
function NL(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [jL(), ML()];
	} }));
}
NL.displayName = "Mic";
//#endregion
//#region src/icons/minus.tsx
var PL = /*#__PURE__*/ m("<svg><path d=\"M5 12h14\"></svg>", !1, !0, !1);
function FL(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return PL();
	} }));
}
FL.displayName = "Minus";
//#endregion
//#region src/icons/monitor-pc.tsx
var IL = /*#__PURE__*/ m("<svg><path d=\"M10 5H3.4C2.63 5 2 5.64 2 6.43v7.14c0 .79.63 1.43 1.4 1.43H10\"></svg>", !1, !0, !1), LL = /*#__PURE__*/ m("<svg><path d=\"M9 16v3\"></svg>", !1, !0, !1), RL = /*#__PURE__*/ m("<svg><path d=\"M5 19h5\"></svg>", !1, !0, !1), zL = /*#__PURE__*/ m("<svg><path d=\"M14 7h8\"></svg>", !1, !0, !1), BL = /*#__PURE__*/ m("<svg><path d=\"M14 11h8\"></svg>", !1, !0, !1), VL = /*#__PURE__*/ m("<svg><rect width=8 height=18 x=14 y=3 rx=1></svg>", !1, !0, !1), HL = /*#__PURE__*/ m("<svg><path d=\"M18.01 17H18\"></svg>", !1, !0, !1);
function UL(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			IL(),
			LL(),
			RL(),
			zL(),
			BL(),
			VL(),
			HL()
		];
	} }));
}
UL.displayName = "MonitorPc";
//#endregion
//#region src/icons/monitor.tsx
var WL = /*#__PURE__*/ m("<svg><rect width=20 height=14 x=2 y=3 rx=3></svg>", !1, !0, !1), GL = /*#__PURE__*/ m("<svg><path d=\"M12 17v4\"></svg>", !1, !0, !1), KL = /*#__PURE__*/ m("<svg><path d=\"M8 21h8\"></svg>", !1, !0, !1);
function qL(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			WL(),
			GL(),
			KL()
		];
	} }));
}
qL.displayName = "Monitor";
//#endregion
//#region src/icons/moon-star.tsx
var JL = /*#__PURE__*/ m("<svg><path d=\"M12 21c4.57 0 7.92-3.38 8.82-7.8.12-.62-.4-1.14-1.03-1.12-8.53.34-8.45-4.73-7.98-7.92.09-.6-.38-1.16-.99-1.08A9 9 0 0 0 12 21\"></svg>", !1, !0, !1), YL = /*#__PURE__*/ m("<svg><path d=\"M19.54 3.26a1 1 0 0 0 .95.7h1.73l-1.4 1.01a1 1 0 0 0-.37 1.12L21 7.74l-1.4-1.02a1 1 0 0 0-1.18 0l-1.4 1.02.54-1.65a1 1 0 0 0-.37-1.12l-1.4-1.01h1.73a1 1 0 0 0 .95-.7L19 1.62z\"></svg>", !1, !0, !1);
function XL(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [JL(), YL()];
	} }));
}
XL.displayName = "MoonStar";
//#endregion
//#region src/icons/moon.tsx
var ZL = /*#__PURE__*/ m("<svg><path d=\"M12 21c4.57 0 7.92-3.38 8.82-7.8.12-.62-.4-1.14-1.03-1.12-8.53.34-8.45-4.73-7.98-7.92.09-.6-.38-1.16-.99-1.08A9 9 0 0 0 12 21\"></svg>", !1, !0, !1);
function QL(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return ZL();
	} }));
}
QL.displayName = "Moon";
//#endregion
//#region src/icons/mouse-pointer.tsx
var $L = /*#__PURE__*/ m("<svg><path d=\"M9.95 19.88 3.05 3.1a.05.05 0 0 1 .06-.06l16.77 6.9c.04.02.04.08 0 .1l-6.43 2.13a2 2 0 0 0-1.27 1.27l-2.14 6.42a.05.05 0 0 1-.1 0Z\"></svg>", !1, !0, !1), eR = /*#__PURE__*/ m("<svg><path d=\"m13 13 6 6\"></svg>", !1, !0, !1);
function tR(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [$L(), eR()];
	} }));
}
tR.displayName = "MousePointer";
//#endregion
//#region src/icons/navigation-2.tsx
var nR = /*#__PURE__*/ m("<svg><path d=\"M11.98 2.04h.04l7.96 18.92q0 .03-.02.02l-7.6-2.85a1 1 0 0 0-.71 0l-7.6 2.85a.02.02 0 0 1-.03-.02z\"></svg>", !1, !0, !1);
function rR(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return nR();
	} }));
}
rR.displayName = "Navigation2";
//#endregion
//#region src/icons/navigation.tsx
var iR = /*#__PURE__*/ m("<svg><g clip-path=url(#a)><path d=\"M21.96 2.02q.03-.01.02.02l-7.96 18.91q-.01.03-.04 0l-2.84-7.58a1 1 0 0 0-.5-.55l-7.6-3.8a.02.02 0 0 1 0-.04z\"></svg>", !1, !0, !1), aR = /*#__PURE__*/ m("<svg><defs><clipPath id=a><rect width=24 height=24></svg>", !1, !0, !1);
function oR(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [iR(), aR()];
	} }));
}
oR.displayName = "Navigation";
//#endregion
//#region src/icons/notification.tsx
var sR = /*#__PURE__*/ m("<svg><path d=\"M5 9a7 7 0 0 1 14 0v4.06a4 4 0 0 0 .42 1.78l1.16 2.32a4 4 0 0 1 .42 1.78V19H3v-.06a4 4 0 0 1 .42-1.78l1.16-2.32A4 4 0 0 0 5 13.06z\"></svg>", !1, !0, !1), cR = /*#__PURE__*/ m("<svg><path d=\"M10 22h4\"></svg>", !1, !0, !1);
function lR(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [sR(), cR()];
	} }));
}
lR.displayName = "Notification";
//#endregion
//#region src/icons/nut.tsx
var uR = /*#__PURE__*/ m("<svg><path d=\"M5 10c0 3.2 1.53 6.22 4.1 8.1l2.9 2.11M19 10c0 3.2-1.53 6.22-4.1 8.1L12 20.21m0 0V21\"></svg>", !1, !0, !1), dR = /*#__PURE__*/ m("<svg><path d=\"M12 3v1m0 0H8a5 5 0 0 0-5 5v.27c0 .36.35.61.7.5L6 9q0 0 0 0l2 1q0 0 0 0l2-1q0 0 0 0l2 1q0 0 0 0l2-1q0 0 0 0l2 1q0 0 0 0l2-1q0 0 0 0l2.3.77c.35.11.7-.14.7-.5V9a5 5 0 0 0-5-5z\"></svg>", !1, !0, !1);
function fR(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [uR(), dR()];
	} }));
}
fR.displayName = "Nut";
//#endregion
//#region src/icons/package-check.tsx
var pR = /*#__PURE__*/ m("<svg><path d=\"m15.38 20.13-1.13.62-1.28.71a2 2 0 0 1-1.94 0l-7-3.89A2 2 0 0 1 3 15.82V8.18a2 2 0 0 1 1.03-1.75l7-3.89a2 2 0 0 1 1.94 0l7 3.89A2 2 0 0 1 21 8.18V11\"></svg>", !1, !0, !1), mR = /*#__PURE__*/ m("<svg><path d=\"m17 16 1.84 1.84a.2.2 0 0 0 .3-.02L22 14\"></svg>", !1, !0, !1), hR = /*#__PURE__*/ m("<svg><path d=\"m3.5 7.5 7.56 4a2 2 0 0 0 1.88 0l7.56-4\"></svg>", !1, !0, !1), gR = /*#__PURE__*/ m("<svg><path d=\"M12 12v9\"></svg>", !1, !0, !1), _R = /*#__PURE__*/ m("<svg><path d=\"m8.5 4.5 8 5\"></svg>", !1, !0, !1);
function vR(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			pR(),
			mR(),
			hR(),
			gR(),
			_R()
		];
	} }));
}
vR.displayName = "PackageCheck";
//#endregion
//#region src/icons/package-minus.tsx
var yR = /*#__PURE__*/ m("<svg><path d=\"m3.5 7.5 8.1 4.32a1 1 0 0 0 .8 0l8.1-4.32\"></svg>", !1, !0, !1), bR = /*#__PURE__*/ m("<svg><path d=\"M12 12v9.5\"></svg>", !1, !0, !1), xR = /*#__PURE__*/ m("<svg><path d=\"M21 13V7.59a1 1 0 0 0-.51-.88l-8-4.44a1 1 0 0 0-.98 0l-8 4.44A1 1 0 0 0 3 7.6v8.82c0 .36.2.7.51.88l8 4.44a1 1 0 0 0 .98 0l2.01-1.12\"></svg>", !1, !0, !1), SR = /*#__PURE__*/ m("<svg><path d=\"M16 17h6\"></svg>", !1, !0, !1), CR = /*#__PURE__*/ m("<svg><path d=\"m8 5 8.5 4.5\"></svg>", !1, !0, !1);
function wR(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			yR(),
			bR(),
			xR(),
			SR(),
			CR()
		];
	} }));
}
wR.displayName = "PackageMinus";
//#endregion
//#region src/icons/package-open.tsx
var TR = /*#__PURE__*/ m("<svg><path d=\"M12 12v8\"></svg>", !1, !0, !1), ER = /*#__PURE__*/ m("<svg><path d=\"M19.79 12.32V16a1 1 0 0 1-.5.86l-7 4.17a1 1 0 0 1-1.02 0l-7-4.17a1 1 0 0 1-.48-.86v-3.67\"></svg>", !1, !0, !1), DR = /*#__PURE__*/ m("<svg><path d=\"M2.95 3.96 5.5 2.57a4.7 4.7 0 0 1 4.55.05l11.08 6.33a1.3 1.3 0 0 1 .01 2.25l-3.2 1.86a4.3 4.3 0 0 1-4.33.02L2.92 6.97a1.72 1.72 0 0 1 .03-3.01\"></svg>", !1, !0, !1), OR = /*#__PURE__*/ m("<svg><path d=\"m2.86 11.48 2.52 1.45c1.4.8 3.13.83 4.55.06L21.16 6.9a1.3 1.3 0 0 0 .06-2.25l-3.15-1.94a4.3 4.3 0 0 0-4.34-.11L2.9 8.47a1.72 1.72 0 0 0-.04 3.01\"></svg>", !1, !0, !1);
function kR(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			TR(),
			ER(),
			DR(),
			OR()
		];
	} }));
}
kR.displayName = "PackageOpen";
//#endregion
//#region src/icons/package-plus.tsx
var AR = /*#__PURE__*/ m("<svg><path d=\"m3.5 7.5 8.1 4.32a1 1 0 0 0 .8 0l8.1-4.32\"></svg>", !1, !0, !1), jR = /*#__PURE__*/ m("<svg><path d=\"M12 12v9.5\"></svg>", !1, !0, !1), MR = /*#__PURE__*/ m("<svg><path d=\"M21 10V7.59a1 1 0 0 0-.51-.88l-8-4.44a1 1 0 0 0-.98 0l-8 4.44A1 1 0 0 0 3 7.6v8.82c0 .36.2.7.51.88l8 4.44a1 1 0 0 0 .98 0l2.01-1.12\"></svg>", !1, !0, !1), NR = /*#__PURE__*/ m("<svg><path d=\"M16 17h6\"></svg>", !1, !0, !1), PR = /*#__PURE__*/ m("<svg><path d=\"M19 14v6\"></svg>", !1, !0, !1), FR = /*#__PURE__*/ m("<svg><path d=\"m8 5 8.5 4.5\"></svg>", !1, !0, !1);
function IR(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			AR(),
			jR(),
			MR(),
			NR(),
			PR(),
			FR()
		];
	} }));
}
IR.displayName = "PackagePlus";
//#endregion
//#region src/icons/package-x.tsx
var LR = /*#__PURE__*/ m("<svg><path d=\"m3.5 7.5 8.1 4.32a1 1 0 0 0 .8 0l8.1-4.32\"></svg>", !1, !0, !1), RR = /*#__PURE__*/ m("<svg><path d=\"M12 12v9.5\"></svg>", !1, !0, !1), zR = /*#__PURE__*/ m("<svg><path d=\"m13.25 21.3-.76.43a1 1 0 0 1-.98 0l-8-4.44A1 1 0 0 1 3 16.4V7.6c0-.36.2-.7.51-.88l8-4.44a1 1 0 0 1 .98 0l8 4.44a1 1 0 0 1 .51.88V10\"></svg>", !1, !0, !1), BR = /*#__PURE__*/ m("<svg><path d=\"m16.5 14.5 5 5\"></svg>", !1, !0, !1), VR = /*#__PURE__*/ m("<svg><path d=\"m21.5 14.5-5 5\"></svg>", !1, !0, !1), HR = /*#__PURE__*/ m("<svg><path d=\"m8 5 8.5 4.5\"></svg>", !1, !0, !1);
function UR(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			LR(),
			RR(),
			zR(),
			BR(),
			VR(),
			HR()
		];
	} }));
}
UR.displayName = "PackageX";
//#endregion
//#region src/icons/package.tsx
var WR = /*#__PURE__*/ m("<svg><path d=\"m3.5 7.5 8.1 4.32a1 1 0 0 0 .8 0l8.1-4.32\"></svg>", !1, !0, !1), GR = /*#__PURE__*/ m("<svg><path d=\"M12 12v9.5\"></svg>", !1, !0, !1), KR = /*#__PURE__*/ m("<svg><path d=\"m12.49 2.27 8 4.44a1 1 0 0 1 .51.88v8.82a1 1 0 0 1-.51.88l-8 4.44a1 1 0 0 1-.98 0l-8-4.44A1 1 0 0 1 3 16.4V7.6c0-.36.2-.7.51-.88l8-4.44a1 1 0 0 1 .98 0Z\"></svg>", !1, !0, !1), qR = /*#__PURE__*/ m("<svg><path d=\"m8 5 8.5 4.5\"></svg>", !1, !0, !1);
function JR(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			WR(),
			GR(),
			KR(),
			qR()
		];
	} }));
}
JR.displayName = "Package";
//#endregion
//#region src/icons/paint-bucket.tsx
var YR = /*#__PURE__*/ m("<svg><path d=\"m10 5 2.3-2.3a1 1 0 0 1 1.4 0l6.95 6.95c.2.2.2.5 0 .7l-8.03 8.03a3 3 0 0 1-4.24 0l-3.76-3.76a3 3 0 0 1 0-4.24L7 8\"></svg>", !1, !0, !1), XR = /*#__PURE__*/ m("<svg><path d=\"m8 3.5 3 3\"></svg>", !1, !0, !1), ZR = /*#__PURE__*/ m("<svg><path d=\"M4 12.5h14.5\"></svg>", !1, !0, !1), QR = /*#__PURE__*/ m("<svg><path d=\"M19.98 15.06q.01-.03.04 0l1.35 4.04a1.44 1.44 0 1 1-2.74 0z\"></svg>", !1, !0, !1);
function $R(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			YR(),
			XR(),
			ZR(),
			QR()
		];
	} }));
}
$R.displayName = "PaintBucket";
//#endregion
//#region src/icons/paperclip.tsx
var ez = /*#__PURE__*/ m("<svg><path d=\"M10 6.21v9.58a2 2 0 0 0 4 0V6a4 4 0 0 0-8 0v10a6 6 0 0 0 12 0V6.21\"></svg>", !1, !0, !1);
function tz(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return ez();
	} }));
}
tz.displayName = "Paperclip";
//#endregion
//#region src/icons/party-popper.tsx
var nz = /*#__PURE__*/ m("<svg><path d=\"M7 10 2 21.93q0 .07.07.07L14 17\"></svg>", !1, !0, !1), rz = /*#__PURE__*/ m("<svg><path d=\"M14.5 9.5c-.13-.83.68-2 2.82-2 .9 0 2.18-.5 2.18-2.5 0-.83.9-2.6 2.5-3\"></svg>", !1, !0, !1), iz = /*#__PURE__*/ m("<svg><path d=\"M10 6c0-.56-.2-1.73 1-2s1-1.44 1-2\"></svg>", !1, !0, !1), az = /*#__PURE__*/ m("<svg><path d=\"M18.02 16.06c.56 0 1.74.2 2-1 .27-1.2 1.45-1 2-1\"></svg>", !1, !0, !1), oz = /*#__PURE__*/ m("<svg><path d=\"M21 20h.01\"></svg>", !1, !0, !1), sz = /*#__PURE__*/ m("<svg><path d=\"M16 2h.01\"></svg>", !1, !0, !1), cz = /*#__PURE__*/ m("<svg><path d=\"M22 10h.01\"></svg>", !1, !0, !1), lz = /*#__PURE__*/ m("<svg><path d=\"M4 2z\"></svg>", !1, !0, !1), uz = /*#__PURE__*/ m("<svg><path d=\"M12.58 11.35c2.03 2.02 2.97 4.38 2.1 5.3-.88.9-3.23.01-5.26-2-2.03-2.02-2.97-4.38-2.1-5.3.88-.9 3.23-.01 5.26 2\"></svg>", !1, !0, !1);
function dz(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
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
			sz(),
			cz(),
			lz(),
			uz()
		];
	} }));
}
dz.displayName = "PartyPopper";
//#endregion
//#region src/icons/pause-square.tsx
var fz = /*#__PURE__*/ m("<svg><rect width=18 height=18 x=3 y=3 rx=2></svg>", !1, !0, !1), pz = /*#__PURE__*/ m("<svg><path d=\"M10 9v6\"></svg>", !1, !0, !1), mz = /*#__PURE__*/ m("<svg><path d=\"M14 9v6\"></svg>", !1, !0, !1);
function hz(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			fz(),
			pz(),
			mz()
		];
	} }));
}
hz.displayName = "PauseSquare";
//#endregion
//#region src/icons/pause.tsx
var gz = /*#__PURE__*/ m("<svg><rect width=5 height=18 x=5 y=3 rx=0.5></svg>", !1, !0, !1), _z = /*#__PURE__*/ m("<svg><rect width=5 height=18 x=14 y=3 rx=0.5></svg>", !1, !0, !1);
function vz(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [gz(), _z()];
	} }));
}
vz.displayName = "Pause";
//#endregion
//#region src/icons/pc-case.tsx
var yz = /*#__PURE__*/ m("<svg><rect width=14 height=20 x=5 y=2 rx=2></svg>", !1, !0, !1), bz = /*#__PURE__*/ m("<svg><path d=\"M9 6h6\"></svg>", !1, !0, !1), xz = /*#__PURE__*/ m("<svg><path d=\"M9 10h6\"></svg>", !1, !0, !1), Sz = /*#__PURE__*/ m("<svg><path d=\"M15.01 14.02 15 14\"></svg>", !1, !0, !1);
function Cz(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			yz(),
			bz(),
			xz(),
			Sz()
		];
	} }));
}
Cz.displayName = "PcCase";
//#endregion
//#region src/icons/pen-line.tsx
var wz = /*#__PURE__*/ m("<svg><g clip-path=url(#a)><path d=\"m8.21 20.06 12.9-13.65a2.74 2.74 0 1 0-3.97-3.76L4.19 16.35a1 1 0 0 0-.19.28l-2.27 5.03a.5.5 0 0 0 .63.67l5.47-2.01a1 1 0 0 0 .38-.26\"></path><path d=\"M12 21h9\"></svg>", !1, !0, !1), Tz = /*#__PURE__*/ m("<svg><defs><clipPath id=a><rect width=24 height=24></svg>", !1, !0, !1);
function Ez(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [wz(), Tz()];
	} }));
}
Ez.displayName = "PenLine";
//#endregion
//#region src/icons/pen-tool.tsx
var Dz = /*#__PURE__*/ m("<svg><path d=\"M10.73 16.34 6.1 14.33a1 1 0 0 1-.57-.68L2.8 2.85l.02-.02 10.82 2.69a1 1 0 0 1 .67.56l2.07 4.6\"></svg>", !1, !0, !1), Oz = /*#__PURE__*/ m("<svg><rect width=10 height=4 x=10.66 y=17.68 rx=1 transform=\"rotate(-45.78 10.66 17.68)\"></svg>", !1, !0, !1), kz = /*#__PURE__*/ m("<svg><path d=\"m3.53 3.53 4.5 4.5\"></svg>", !1, !0, !1), Az = /*#__PURE__*/ m("<svg><circle cx=8.53 cy=8.53 r=0.5></svg>", !1, !0, !1);
function jz(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			Dz(),
			Oz(),
			kz(),
			Az()
		];
	} }));
}
jz.displayName = "PenTool";
//#endregion
//#region src/icons/pencil.tsx
var Mz = /*#__PURE__*/ m("<svg><path d=\"m8.21 20.06 12.9-13.65a2.74 2.74 0 1 0-3.97-3.76L4.19 16.35a1 1 0 0 0-.19.28l-2.27 5.03a.5.5 0 0 0 .63.67l5.47-2.01a1 1 0 0 0 .38-.26\"></svg>", !1, !0, !1), Nz = /*#__PURE__*/ m("<svg><path d=\"M15.5 4.5 19 8\"></svg>", !1, !0, !1);
function Pz(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [Mz(), Nz()];
	} }));
}
Pz.displayName = "Pencil";
//#endregion
//#region src/icons/percent.tsx
var Fz = /*#__PURE__*/ m("<svg><path d=\"M5 19 19 5\"></svg>", !1, !0, !1), Iz = /*#__PURE__*/ m("<svg><circle cx=7 cy=7 r=2></svg>", !1, !0, !1), Lz = /*#__PURE__*/ m("<svg><circle cx=17 cy=17 r=2></svg>", !1, !0, !1);
function Rz(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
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
Rz.displayName = "Percent";
//#endregion
//#region src/icons/phone-call.tsx
var zz = /*#__PURE__*/ m("<svg><path d=\"M7.5 2.5H3.3a.95.95 0 0 0-.95.8C1.3 10.14 4.98 20.1 20.91 21.9a1 1 0 0 0 1.09-1v-5a1 1 0 0 0-.91-1l-4.26-.38a1 1 0 0 0-.61.14l-2.13 1.28a.2.2 0 0 1-.18 0 18.5 18.5 0 0 1-6.53-5.45l-.29-.38a.2.2 0 0 1 0-.24l1.21-1.6a1 1 0 0 0 .2-.6V3.5a1 1 0 0 0-1-1\"></svg>", !1, !0, !1), Bz = /*#__PURE__*/ m("<svg><path d=\"M13 6c2.59-.52 5 1.46 5 4.1v.9\"></svg>", !1, !0, !1), Vz = /*#__PURE__*/ m("<svg><path d=\"M14 2h1a7 7 0 0 1 7 7v2\"></svg>", !1, !0, !1);
function Hz(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			zz(),
			Bz(),
			Vz()
		];
	} }));
}
Hz.displayName = "PhoneCall";
//#endregion
//#region src/icons/phone-forward.tsx
var Uz = /*#__PURE__*/ m("<svg><path d=\"M7.36 2H3.13a1 1 0 0 0-.96.82C1.1 9.89 4.82 20.15 20.9 21.99a1 1 0 0 0 1.1-1v-5.16c0-.53-.4-.98-.92-1.03l-4.3-.4a1 1 0 0 0-.61.15L14 15.86a.2.2 0 0 1-.18.01 19 19 0 0 1-6.6-5.62l-.28-.39a.2.2 0 0 1 0-.25l1.22-1.66q.2-.28.2-.62v-4.3c0-.57-.45-1.03-1-1.03\"></svg>", !1, !0, !1), Wz = /*#__PURE__*/ m("<svg><path d=\"M13 6h7\"></svg>", !1, !0, !1), Gz = /*#__PURE__*/ m("<svg><path d=\"m18 2 3.82 3.6c.24.22.24.58 0 .8L18 10\"></svg>", !1, !0, !1);
function Kz(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			Uz(),
			Wz(),
			Gz()
		];
	} }));
}
Kz.displayName = "PhoneForward";
//#endregion
//#region src/icons/phone-incoming.tsx
var qz = /*#__PURE__*/ m("<svg><path d=\"M7.36 2H3.13a1 1 0 0 0-.96.82C1.1 9.89 4.82 20.15 20.9 21.99a1 1 0 0 0 1.1-1v-5.16c0-.53-.4-.98-.92-1.03l-4.3-.4a1 1 0 0 0-.61.15L14 15.86a.2.2 0 0 1-.18.01 19 19 0 0 1-6.6-5.62l-.28-.39a.2.2 0 0 1 0-.25l1.22-1.66q.2-.28.2-.62v-4.3c0-.57-.45-1.03-1-1.03\"></svg>", !1, !0, !1), Jz = /*#__PURE__*/ m("<svg><path d=\"M16 2v5a1 1 0 0 0 1 1h5\"></svg>", !1, !0, !1), Yz = /*#__PURE__*/ m("<svg><path d=\"m17 7 5-5\"></svg>", !1, !0, !1);
function Xz(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			qz(),
			Jz(),
			Yz()
		];
	} }));
}
Xz.displayName = "PhoneIncoming";
//#endregion
//#region src/icons/phone-off.tsx
var Zz = /*#__PURE__*/ m("<svg><path d=\"M10 13.33a19 19 0 0 0 3.9 2.62q.1.04.19 0l2.13-1.28a1 1 0 0 1 .6-.14l4.27.39a1 1 0 0 1 .91 1v5a1 1 0 0 1-1.1.97C14.3 21.15 9.8 19 6.88 16.25\"></svg>", !1, !0, !1), Qz = /*#__PURE__*/ m("<svg><path d=\"m7.76 11-.38-.5-.29-.38a.2.2 0 0 1 0-.24L8.3 8.27a1 1 0 0 0 .2-.6V3.5a1 1 0 0 0-1-1H3.3a.95.95 0 0 0-.95.8c-.47 3.08.02 6.8 2.15 10.12\"></svg>", !1, !0, !1), $z = /*#__PURE__*/ m("<svg><path d=\"M2 22 22 2\"></svg>", !1, !0, !1);
function eB(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			Zz(),
			Qz(),
			$z()
		];
	} }));
}
eB.displayName = "PhoneOff";
//#endregion
//#region src/icons/phone-outgoing.tsx
var tB = /*#__PURE__*/ m("<svg><path d=\"M7.36 2H3.13a1 1 0 0 0-.96.82C1.1 9.89 4.82 20.15 20.9 21.99a1 1 0 0 0 1.1-1v-5.16c0-.53-.4-.98-.92-1.03l-4.3-.4a1 1 0 0 0-.61.15L14 15.86a.2.2 0 0 1-.18.01 19 19 0 0 1-6.6-5.62l-.28-.39a.2.2 0 0 1 0-.25l1.22-1.66q.2-.28.2-.62v-4.3c0-.57-.45-1.03-1-1.03\"></svg>", !1, !0, !1), nB = /*#__PURE__*/ m("<svg><path d=\"M22 8V3a1 1 0 0 0-1-1h-5\"></svg>", !1, !0, !1), rB = /*#__PURE__*/ m("<svg><path d=\"m21 3-5 5\"></svg>", !1, !0, !1);
function iB(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			tB(),
			nB(),
			rB()
		];
	} }));
}
iB.displayName = "PhoneOutgoing";
//#endregion
//#region src/icons/phone-x.tsx
var aB = /*#__PURE__*/ m("<svg><path d=\"M7.5 2.5H3.3a.95.95 0 0 0-.95.8C1.3 10.14 4.98 20.1 20.91 21.9a1 1 0 0 0 1.09-1v-5a1 1 0 0 0-.91-1l-4.26-.38a1 1 0 0 0-.61.14l-2.13 1.28a.2.2 0 0 1-.18 0 18.5 18.5 0 0 1-6.53-5.45l-.29-.38a.2.2 0 0 1 0-.24l1.21-1.6a1 1 0 0 0 .2-.6V3.5a1 1 0 0 0-1-1\"></svg>", !1, !0, !1), oB = /*#__PURE__*/ m("<svg><path d=\"m15 3 6 6\"></svg>", !1, !0, !1), sB = /*#__PURE__*/ m("<svg><path d=\"m21 3-6 6\"></svg>", !1, !0, !1);
function cB(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			aB(),
			oB(),
			sB()
		];
	} }));
}
cB.displayName = "PhoneX";
//#endregion
//#region src/icons/phone.tsx
var lB = /*#__PURE__*/ m("<svg><path d=\"M7.5 2.5H3.3a.95.95 0 0 0-.95.8C1.3 10.14 4.98 20.1 20.91 21.9a1 1 0 0 0 1.09-1v-5a1 1 0 0 0-.91-1l-4.26-.38a1 1 0 0 0-.61.14l-2.13 1.28a.2.2 0 0 1-.18 0 18.5 18.5 0 0 1-6.53-5.45l-.29-.38a.2.2 0 0 1 0-.24l1.21-1.6a1 1 0 0 0 .2-.6V3.5a1 1 0 0 0-1-1\"></svg>", !1, !0, !1);
function uB(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return lB();
	} }));
}
uB.displayName = "Phone";
//#endregion
//#region src/icons/pie-chart.tsx
var dB = /*#__PURE__*/ m("<svg><path d=\"M22 13.1A10.8 10.8 0 0 0 10.9 2a.94.94 0 0 0-.9.96V13a1 1 0 0 0 1 1h10.04c.5 0 .94-.38.96-.9\"></svg>", !1, !0, !1), fB = /*#__PURE__*/ m("<svg><path d=\"M20 17.63A9.82 9.82 0 1 1 6.37 4\"></svg>", !1, !0, !1);
function pB(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [dB(), fB()];
	} }));
}
pB.displayName = "PieChart";
//#endregion
//#region src/icons/pin.tsx
var mB = /*#__PURE__*/ m("<svg><path d=\"M6 4c0-1.1.9-2 2-2h8a2 2 0 1 1 0 4 1 1 0 0 0-1 1v2.33a2 2 0 0 0 .4 1.2l2.2 2.94a2 2 0 0 1 .4 1.2V16a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1v-1.17a2 2 0 0 1 .59-1.42L8.4 11.6a2 2 0 0 0 .6-1.43V7a1 1 0 0 0-1-1 2 2 0 0 1-2-2\"></svg>", !1, !0, !1), hB = /*#__PURE__*/ m("<svg><path d=\"M12 17v5\"></svg>", !1, !0, !1);
function gB(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [mB(), hB()];
	} }));
}
gB.displayName = "Pin";
//#endregion
//#region src/icons/pipette.tsx
var _B = /*#__PURE__*/ m("<svg><path d=\"M13.64 7.26 7.1 14.03l-.15.23L6 18m0 0c-2 2-.35.13 0 0m0 0 4.18-.7a1 1 0 0 0 .32-.2l6.36-6.6\"></svg>", !1, !0, !1), vB = /*#__PURE__*/ m("<svg><path d=\"m15.31 5.41 2.7-2.7a2.36 2.36 0 0 1 3.27-.1c.92.87.96 2.3.09 3.2l-2.83 2.83\"></svg>", !1, !0, !1), yB = /*#__PURE__*/ m("<svg><path d=\"M19.07 7.76a2 2 0 0 1-2.83 2.83l-2.83-2.83a2 2 0 0 1 2.83-2.83\"></svg>", !1, !0, !1);
function bB(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			_B(),
			vB(),
			yB()
		];
	} }));
}
bB.displayName = "Pipette";
//#endregion
//#region src/icons/play-square.tsx
var xB = /*#__PURE__*/ m("<svg><path d=\"M9 15.12V8.88c0-.29.3-.47.55-.34l5.25 2.78c.25.13.27.5.03.65l-5.25 3.47a.37.37 0 0 1-.58-.32\"></svg>", !1, !0, !1), SB = /*#__PURE__*/ m("<svg><path d=\"M3 20V4a1 1 0 0 1 1-1h16a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1\"></svg>", !1, !0, !1);
function CB(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [xB(), SB()];
	} }));
}
CB.displayName = "PlaySquare";
//#endregion
//#region src/icons/play.tsx
var wB = /*#__PURE__*/ m("<svg><path d=\"M5 20.15V3.65a1 1 0 0 1 1.46-.88L20.5 10.1a1 1 0 0 1 .08 1.72L6.55 21A1 1 0 0 1 5 20.15\"></svg>", !1, !0, !1);
function TB(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return wB();
	} }));
}
TB.displayName = "Play";
//#endregion
//#region src/icons/plug-zap.tsx
var EB = /*#__PURE__*/ m("<svg><g clip-path=url(#a)><path d=\"M5.13 18.77 2.86 21.1m7.65-10.7L7.8 13.19m5.58 0L10.65 16m-6 2.32.96.93a3.3 3.3 0 0 0 4.66 0l1.36-1.4a.66.66 0 0 0-.03-.93l-4.77-4.65a.66.66 0 0 0-.93 0l-1.36 1.4a3.3 3.3 0 0 0 .12 4.65Z\"></path><path d=\"m19.75 3-3.67 3.92q-.03.06.04.08h4.76q.08.02.04.08L17.25 11\"></svg>", !1, !0, !1), DB = /*#__PURE__*/ m("<svg><defs><clipPath id=a><rect width=24 height=24></svg>", !1, !0, !1);
function OB(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [EB(), DB()];
	} }));
}
OB.displayName = "PlugZap";
//#endregion
//#region src/icons/plug.tsx
var kB = /*#__PURE__*/ m("<svg><path d=\"M11 17h2a5 5 0 0 0 5-5V9a1 1 0 0 0-1-1H7a1 1 0 0 0-1 1v3a5 5 0 0 0 5 5\"></svg>", !1, !0, !1), AB = /*#__PURE__*/ m("<svg><path d=\"M12 17v5\"></svg>", !1, !0, !1), jB = /*#__PURE__*/ m("<svg><path d=\"M9 2v6\"></svg>", !1, !0, !1), MB = /*#__PURE__*/ m("<svg><path d=\"M15 2v6\"></svg>", !1, !0, !1);
function NB(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			kB(),
			AB(),
			jB(),
			MB()
		];
	} }));
}
NB.displayName = "Plug";
//#endregion
//#region src/icons/plus.tsx
var PB = /*#__PURE__*/ m("<svg><path d=\"M12 5v14\"></svg>", !1, !0, !1), FB = /*#__PURE__*/ m("<svg><path d=\"M5 12h14\"></svg>", !1, !0, !1);
function IB(t) {
	return e(S, n({
		get size() {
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
IB.displayName = "Plus";
//#endregion
//#region src/icons/pound-sterling.tsx
var LB = /*#__PURE__*/ m("<svg><path d=\"M18 9V7a4 4 0 0 0-8 0v14\"></svg>", !1, !0, !1), RB = /*#__PURE__*/ m("<svg><path d=\"M6 21h12\"></svg>", !1, !0, !1), zB = /*#__PURE__*/ m("<svg><path d=\"M6 14h10\"></svg>", !1, !0, !1);
function BB(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			LB(),
			RB(),
			zB()
		];
	} }));
}
BB.displayName = "PoundSterling";
//#endregion
//#region src/icons/power-off.tsx
var VB = /*#__PURE__*/ m("<svg><path d=\"M20.78 15a9 9 0 0 0-2.07-8\"></svg>", !1, !0, !1), HB = /*#__PURE__*/ m("<svg><path d=\"M5.3 7a9 9 0 1 0 13.42 12\"></svg>", !1, !0, !1), UB = /*#__PURE__*/ m("<svg><path d=\"M12 2v4\"></svg>", !1, !0, !1), WB = /*#__PURE__*/ m("<svg><path d=\"m2 2 20 20\"></svg>", !1, !0, !1);
function GB(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			VB(),
			HB(),
			UB(),
			WB()
		];
	} }));
}
GB.displayName = "PowerOff";
//#endregion
//#region src/icons/power.tsx
var KB = /*#__PURE__*/ m("<svg><path d=\"M5.3 7a9 9 0 1 0 13.42 0\"></svg>", !1, !0, !1), qB = /*#__PURE__*/ m("<svg><path d=\"M12 2v10\"></svg>", !1, !0, !1);
function JB(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [KB(), qB()];
	} }));
}
JB.displayName = "Power";
//#endregion
//#region src/icons/qr-code.tsx
var YB = /*#__PURE__*/ m("<svg><rect width=5 height=5 x=3 y=3 rx=1></svg>", !1, !0, !1), XB = /*#__PURE__*/ m("<svg><rect width=5 height=5 x=3 y=16 rx=1></svg>", !1, !0, !1), ZB = /*#__PURE__*/ m("<svg><rect width=5 height=5 x=16 y=3 rx=1></svg>", !1, !0, !1), QB = /*#__PURE__*/ m("<svg><path d=\"M21 16h-3a2 2 0 0 0-2 2v3\"></svg>", !1, !0, !1), $B = /*#__PURE__*/ m("<svg><path d=\"M12 20v1\"></svg>", !1, !0, !1), eV = /*#__PURE__*/ m("<svg><path d=\"M21.01 12H21\"></svg>", !1, !0, !1), tV = /*#__PURE__*/ m("<svg><path d=\"M16 12h1\"></svg>", !1, !0, !1), nV = /*#__PURE__*/ m("<svg><path d=\"M7 12h3a2 2 0 0 0 2-2V7\"></svg>", !1, !0, !1);
function rV(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			YB(),
			XB(),
			ZB(),
			QB(),
			$B(),
			eV(),
			tV(),
			nV()
		];
	} }));
}
rV.displayName = "QrCode";
//#endregion
//#region src/icons/radio.tsx
var iV = /*#__PURE__*/ m("<svg><path d=\"M18 20a9.98 9.98 0 0 0 0-16\"></svg>", !1, !0, !1), aV = /*#__PURE__*/ m("<svg><path d=\"M6 20A9.98 9.98 0 0 1 6 4\"></svg>", !1, !0, !1), oV = /*#__PURE__*/ m("<svg><path d=\"M8.26 16.69a6 6 0 0 1 0-9.38\"></svg>", !1, !0, !1), sV = /*#__PURE__*/ m("<svg><path d=\"M15.74 7.3a6 6 0 0 1 0 9.4\"></svg>", !1, !0, !1), cV = /*#__PURE__*/ m("<svg><path d=\"M12 14a2 2 0 1 0 0-4 2 2 0 0 0 0 4\"></svg>", !1, !0, !1);
function lV(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			iV(),
			aV(),
			oV(),
			sV(),
			cV()
		];
	} }));
}
lV.displayName = "Radio";
//#endregion
//#region src/icons/receipt-text.tsx
var uV = /*#__PURE__*/ m("<svg><path d=\"M4 2.72a.5.5 0 0 1 .68-.47l1.77.67q.22.07.42-.03l1.33-.75a.5.5 0 0 1 .49 0l1.29.72a.5.5 0 0 0 .49 0l1.28-.72a.5.5 0 0 1 .5 0l1.28.72a.5.5 0 0 0 .5 0l1.28-.72a.5.5 0 0 1 .5 0l1.32.75a.5.5 0 0 0 .42.03l1.77-.67a.5.5 0 0 1 .68.47V21a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1z\"></svg>", !1, !0, !1), dV = /*#__PURE__*/ m("<svg><path d=\"M8 9h5\"></svg>", !1, !0, !1), fV = /*#__PURE__*/ m("<svg><path d=\"M8 17h5\"></svg>", !1, !0, !1), pV = /*#__PURE__*/ m("<svg><path d=\"M8 13h8\"></svg>", !1, !0, !1);
function mV(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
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
mV.displayName = "ReceiptText";
//#endregion
//#region src/icons/receipt.tsx
var hV = /*#__PURE__*/ m("<svg><path d=\"M12 8v10\"></svg>", !1, !0, !1), gV = /*#__PURE__*/ m("<svg><path d=\"M14 9h-3.33C9.75 9 9 9.9 9 11s.75 2 1.67 2h2.42\"></svg>", !1, !0, !1), _V = /*#__PURE__*/ m("<svg><path d=\"M11.36 13h1.97c.92 0 1.67.9 1.67 2s-.75 2-1.67 2H10\"></svg>", !1, !0, !1), vV = /*#__PURE__*/ m("<svg><path d=\"M4 2.72a.5.5 0 0 1 .68-.47l1.77.67q.22.08.42-.03l1.33-.75a.5.5 0 0 1 .49 0l1.29.72a.5.5 0 0 0 .49 0l1.28-.72a.5.5 0 0 1 .5 0l1.28.72a.5.5 0 0 0 .5 0l1.28-.72a.5.5 0 0 1 .5 0l1.32.75a.5.5 0 0 0 .42.03l1.77-.67a.5.5 0 0 1 .68.47V21a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1z\"></svg>", !1, !0, !1);
function yV(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			hV(),
			gV(),
			_V(),
			vV()
		];
	} }));
}
yV.displayName = "Receipt";
//#endregion
//#region src/icons/redo-2.tsx
var bV = /*#__PURE__*/ m("<svg><path d=\"M20 9H9.5a5.5 5.5 0 1 0 0 11H12\"></svg>", !1, !0, !1), xV = /*#__PURE__*/ m("<svg><path d=\"m15 4 4.86 4.86a.2.2 0 0 1 0 .28L15 14\"></svg>", !1, !0, !1);
function SV(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [bV(), xV()];
	} }));
}
SV.displayName = "Redo2";
//#endregion
//#region src/icons/refresh-cw.tsx
var CV = /*#__PURE__*/ m("<svg><path d=\"M19.48 6.77a10.5 10.5 0 0 0-5.94-3.63 9 9 0 0 0-10.48 7.23\"></svg>", !1, !0, !1), wV = /*#__PURE__*/ m("<svg><path d=\"M20.9 11.61q.05 1-.14 2a9 9 0 0 1-10.48 7.23C7.22 20.28 5.15 17.66 4 15\"></svg>", !1, !0, !1), TV = /*#__PURE__*/ m("<svg><path d=\"M8 14H3.5a.5.5 0 0 0-.5.5V19\"></svg>", !1, !0, !1), EV = /*#__PURE__*/ m("<svg><path d=\"M20 3v4.5a.5.5 0 0 1-.5.5H15\"></svg>", !1, !0, !1);
function DV(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			CV(),
			wV(),
			TV(),
			EV()
		];
	} }));
}
DV.displayName = "RefreshCw";
//#endregion
//#region src/icons/repeat-1.tsx
var OV = /*#__PURE__*/ m("<svg><path d=\"M3 11V9a3 3 0 0 1 3-3h15\"></svg>", !1, !0, !1), kV = /*#__PURE__*/ m("<svg><path d=\"M21 13v2.04A2.96 2.96 0 0 1 18.04 18H3\"></svg>", !1, !0, !1), AV = /*#__PURE__*/ m("<svg><path d=\"m18 2 2.64 3.01c.5.57.5 1.41 0 1.98L18 10\"></svg>", !1, !0, !1), jV = /*#__PURE__*/ m("<svg><path d=\"m6 22-2.64-3.01a1.5 1.5 0 0 1 0-1.98L6 14\"></svg>", !1, !0, !1), MV = /*#__PURE__*/ m("<svg><path d=\"M10.5 10h1.3q.18.02.2.2V14\"></svg>", !1, !0, !1);
function NV(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			OV(),
			kV(),
			AV(),
			jV(),
			MV()
		];
	} }));
}
NV.displayName = "Repeat1";
//#endregion
//#region src/icons/repeat.tsx
var PV = /*#__PURE__*/ m("<svg><path d=\"M3 11V9a3 3 0 0 1 3-3h15\"></svg>", !1, !0, !1), FV = /*#__PURE__*/ m("<svg><path d=\"M21 13v2.04A2.96 2.96 0 0 1 18.04 18H3\"></svg>", !1, !0, !1), IV = /*#__PURE__*/ m("<svg><path d=\"m18 2 2.64 3.01c.5.57.5 1.41 0 1.98L18 10\"></svg>", !1, !0, !1), LV = /*#__PURE__*/ m("<svg><path d=\"m6 22-2.64-3.01a1.5 1.5 0 0 1 0-1.98L6 14\"></svg>", !1, !0, !1);
function RV(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			PV(),
			FV(),
			IV(),
			LV()
		];
	} }));
}
RV.displayName = "Repeat";
//#endregion
//#region src/icons/rewind.tsx
var zV = /*#__PURE__*/ m("<svg><path d=\"M12.73 13.41a1.8 1.8 0 0 1 0-2.78l6.85-5.6a1.5 1.5 0 0 1 2.45 1.15v11.67a1.5 1.5 0 0 1-2.45 1.16z\"></svg>", !1, !0, !1), BV = /*#__PURE__*/ m("<svg><path d=\"M2.45 13.21a1.5 1.5 0 0 1 0-2.32l7.13-5.83a1.5 1.5 0 0 1 2.45 1.16v11.67a1.5 1.5 0 0 1-2.45 1.16z\"></svg>", !1, !0, !1);
function VV(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [zV(), BV()];
	} }));
}
VV.displayName = "Rewind";
//#endregion
//#region src/icons/rotate-cw-square.tsx
var HV = /*#__PURE__*/ m("<svg><path d=\"M15.5 5H17a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-3.25M11 5H7a2 2 0 0 0-2 2v3.25\"></svg>", !1, !0, !1), UV = /*#__PURE__*/ m("<svg><path d=\"m9 2 2.3 2.3a1 1 0 0 1 0 1.4L9 8\"></svg>", !1, !0, !1);
function WV(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [HV(), UV()];
	} }));
}
WV.displayName = "RotateCwSquare";
//#endregion
//#region src/icons/rows-2.tsx
var GV = /*#__PURE__*/ m("<svg><rect width=18 height=18 x=3 y=3 rx=2></svg>", !1, !0, !1), KV = /*#__PURE__*/ m("<svg><path d=\"M3 12h18\"></svg>", !1, !0, !1);
function qV(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [GV(), KV()];
	} }));
}
qV.displayName = "Rows2";
//#endregion
//#region src/icons/rows-3.tsx
var JV = /*#__PURE__*/ m("<svg><rect width=18 height=18 x=3 y=3 rx=2></svg>", !1, !0, !1), YV = /*#__PURE__*/ m("<svg><path d=\"M3 9h18\"></svg>", !1, !0, !1), XV = /*#__PURE__*/ m("<svg><path d=\"M3 15h18\"></svg>", !1, !0, !1);
function ZV(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			JV(),
			YV(),
			XV()
		];
	} }));
}
ZV.displayName = "Rows3";
//#endregion
//#region src/icons/save.tsx
var QV = /*#__PURE__*/ m("<svg><path d=\"M3 5c0-1.1.9-2 2-2h9.17a2 2 0 0 1 1.42.59L20.4 8.4a2 2 0 0 1 .6 1.43V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z\"></svg>", !1, !0, !1), $V = /*#__PURE__*/ m("<svg><path d=\"M17 21v-7a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v7\"></svg>", !1, !0, !1), eH = /*#__PURE__*/ m("<svg><path d=\"M7 3v4a1 1 0 0 0 1 1h6\"></svg>", !1, !0, !1);
function tH(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			QV(),
			$V(),
			eH()
		];
	} }));
}
tH.displayName = "Save";
//#endregion
//#region src/icons/scan-barcode.tsx
var nH = /*#__PURE__*/ m("<svg><path d=\"M3 7V5c0-1.1.9-2 2-2h2M3 17v2c0 1.1.9 2 2 2h2M21 7V5a2 2 0 0 0-2-2h-2m4 14v2a2 2 0 0 1-2 2h-2\"></svg>", !1, !0, !1), rH = /*#__PURE__*/ m("<svg><path d=\"M8 7v10\"></svg>", !1, !0, !1), iH = /*#__PURE__*/ m("<svg><path d=\"M12 7v10\"></svg>", !1, !0, !1), aH = /*#__PURE__*/ m("<svg><path d=\"M17 7v10\"></svg>", !1, !0, !1);
function oH(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			nH(),
			rH(),
			iH(),
			aH()
		];
	} }));
}
oH.displayName = "ScanBarcode";
//#endregion
//#region src/icons/scan-face.tsx
var sH = /*#__PURE__*/ m("<svg><path d=\"M3 7V5c0-1.1.9-2 2-2h2M3 17v2c0 1.1.9 2 2 2h2M21 7V5a2 2 0 0 0-2-2h-2m4 14v2a2 2 0 0 1-2 2h-2\"></svg>", !1, !0, !1), cH = /*#__PURE__*/ m("<svg><path d=\"M8 14c1.17 1.5 4.4 3.62 8 0\"></svg>", !1, !0, !1);
function lH(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [sH(), cH()];
	} }));
}
lH.displayName = "ScanFace";
//#endregion
//#region src/icons/scan-line.tsx
var uH = /*#__PURE__*/ m("<svg><path d=\"M3 7V5c0-1.1.9-2 2-2h2M3 17v2c0 1.1.9 2 2 2h2M21 7V5a2 2 0 0 0-2-2h-2m4 14v2a2 2 0 0 1-2 2h-2\"></svg>", !1, !0, !1), dH = /*#__PURE__*/ m("<svg><path d=\"M7 12h10\"></svg>", !1, !0, !1);
function fH(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [uH(), dH()];
	} }));
}
fH.displayName = "ScanLine";
//#endregion
//#region src/icons/scan-qr.tsx
var pH = /*#__PURE__*/ m("<svg><path d=\"M21 8V5a2 2 0 0 0-2-2h-3\"></svg>", !1, !0, !1), mH = /*#__PURE__*/ m("<svg><path d=\"M21 16v3a2 2 0 0 1-2 2h-3\"></svg>", !1, !0, !1), hH = /*#__PURE__*/ m("<svg><path d=\"M3 16v3c0 1.1.9 2 2 2h3\"></svg>", !1, !0, !1), gH = /*#__PURE__*/ m("<svg><path d=\"M3 8V5c0-1.1.9-2 2-2h3\"></svg>", !1, !0, !1), _H = /*#__PURE__*/ m("<svg><path d=\"M17 7v1m-5 9h3a2 2 0 0 0 2-2v-3\"></svg>", !1, !0, !1), vH = /*#__PURE__*/ m("<svg><rect width=6 height=6 x=7 y=7 rx=1></svg>", !1, !0, !1), yH = /*#__PURE__*/ m("<svg><circle cx=7 cy=17 r=0.5></svg>", !1, !0, !1);
function bH(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			pH(),
			mH(),
			hH(),
			gH(),
			_H(),
			vH(),
			yH()
		];
	} }));
}
bH.displayName = "ScanQr";
//#endregion
//#region src/icons/scan.tsx
var xH = /*#__PURE__*/ m("<svg><path d=\"M3 7V5c0-1.1.9-2 2-2h2M3 17v2c0 1.1.9 2 2 2h2M21 7V5a2 2 0 0 0-2-2h-2m4 14v2a2 2 0 0 1-2 2h-2\"></svg>", !1, !0, !1);
function SH(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return xH();
	} }));
}
SH.displayName = "Scan";
//#endregion
//#region src/icons/scissors.tsx
var CH = /*#__PURE__*/ m("<svg><circle cx=6 cy=6 r=3></svg>", !1, !0, !1), wH = /*#__PURE__*/ m("<svg><ellipse cx=2.97 cy=3 rx=2.97 ry=3 transform=\"rotate(269.5 11.92 9)skewY(-.02)\"></svg>", !1, !0, !1), TH = /*#__PURE__*/ m("<svg><path d=\"m8.5 8.5 3 3\"></svg>", !1, !0, !1), EH = /*#__PURE__*/ m("<svg><path d=\"m15 15 5 5\"></svg>", !1, !0, !1), DH = /*#__PURE__*/ m("<svg><path d=\"M8.5 15.5 20 4\"></svg>", !1, !0, !1);
function OH(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			CH(),
			wH(),
			TH(),
			EH(),
			DH()
		];
	} }));
}
OH.displayName = "Scissors";
//#endregion
//#region src/icons/search-minus.tsx
var kH = /*#__PURE__*/ m("<svg><path d=\"M11 19a8 8 0 1 0 0-16 8 8 0 0 0 0 16\"></svg>", !1, !0, !1), AH = /*#__PURE__*/ m("<svg><path d=\"M16.95 17.05 21 21\"></svg>", !1, !0, !1), jH = /*#__PURE__*/ m("<svg><path d=\"M8 11h6\"></svg>", !1, !0, !1);
function MH(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			kH(),
			AH(),
			jH()
		];
	} }));
}
MH.displayName = "SearchMinus";
//#endregion
//#region src/icons/search-plus.tsx
var NH = /*#__PURE__*/ m("<svg><path d=\"M11 19a8 8 0 1 0 0-16 8 8 0 0 0 0 16\"></svg>", !1, !0, !1), PH = /*#__PURE__*/ m("<svg><path d=\"M16.95 17.05 21 21\"></svg>", !1, !0, !1), FH = /*#__PURE__*/ m("<svg><path d=\"M11 8v6\"></svg>", !1, !0, !1), IH = /*#__PURE__*/ m("<svg><path d=\"M8 11h6\"></svg>", !1, !0, !1);
function LH(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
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
LH.displayName = "SearchPlus";
//#endregion
//#region src/icons/search.tsx
var RH = /*#__PURE__*/ m("<svg><circle cx=11 cy=11 r=8></svg>", !1, !0, !1), zH = /*#__PURE__*/ m("<svg><path d=\"M16.95 17.05 21 21\"></svg>", !1, !0, !1);
function BH(t) {
	return e(S, n({
		get size() {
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
BH.displayName = "Search";
//#endregion
//#region src/icons/send.tsx
var VH = /*#__PURE__*/ m("<svg><path d=\"M21.7 12.48 2.77 21a.5.5 0 0 1-.7-.57l2.05-8.29v-.24L2.09 3.62a.5.5 0 0 1 .69-.58l18.91 8.53c.4.17.4.73 0 .9Z\"></svg>", !1, !0, !1), HH = /*#__PURE__*/ m("<svg><path d=\"M4.16 12.02h17.39\"></svg>", !1, !0, !1);
function UH(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [VH(), HH()];
	} }));
}
UH.displayName = "Send";
//#endregion
//#region src/icons/server-crash.tsx
var WH = /*#__PURE__*/ m("<svg><path d=\"M7 10H4a2 2 0 0 1-2-2V4c0-1.1.9-2 2-2h16a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2h-3\"></svg>", !1, !0, !1), GH = /*#__PURE__*/ m("<svg><path d=\"M7 14H4a2 2 0 0 0-2 2v4c0 1.1.9 2 2 2h16a2 2 0 0 0 2-2v-4a2 2 0 0 0-2-2h-3\"></svg>", !1, !0, !1), KH = /*#__PURE__*/ m("<svg><path d=\"m12.5 8-2.45 3.71q-.03.07.04.08h3.81q.07.02.04.08L11 16\"></svg>", !1, !0, !1);
function qH(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			WH(),
			GH(),
			KH()
		];
	} }));
}
qH.displayName = "ServerCrash";
//#endregion
//#region src/icons/server-off.tsx
var JH = /*#__PURE__*/ m("<svg><path d=\"M8 2h12a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2h-4\"></svg>", !1, !0, !1), YH = /*#__PURE__*/ m("<svg><path d=\"M10 10H4a2 2 0 0 1-2-2V2\"></svg>", !1, !0, !1), XH = /*#__PURE__*/ m("<svg><path d=\"M22 22H4a2 2 0 0 1-2-2v-4c0-1.1.9-2 2-2h10m5.5 0h.5a2 2 0 0 1 2 2\"></svg>", !1, !0, !1), ZH = /*#__PURE__*/ m("<svg><path d=\"m2 2 20 20\"></svg>", !1, !0, !1);
function QH(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			JH(),
			YH(),
			XH(),
			ZH()
		];
	} }));
}
QH.displayName = "ServerOff";
//#endregion
//#region src/icons/server.tsx
var $H = /*#__PURE__*/ m("<svg><rect width=20 height=8 x=2 y=2 rx=2></svg>", !1, !0, !1), eU = /*#__PURE__*/ m("<svg><rect width=20 height=8 x=2 y=14 rx=2></svg>", !1, !0, !1);
function tU(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [$H(), eU()];
	} }));
}
tU.displayName = "Server";
//#endregion
//#region src/icons/settings-control.tsx
var nU = /*#__PURE__*/ m("<svg><path d=\"M10 7a3 3 0 1 1-6 0 3 3 0 0 1 6 0m0 0h9\"></svg>", !1, !0, !1), rU = /*#__PURE__*/ m("<svg><path d=\"M14 17a3 3 0 1 0 6 0 3 3 0 0 0-6 0m0 0H5\"></svg>", !1, !0, !1);
function iU(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [nU(), rU()];
	} }));
}
iU.displayName = "SettingsControl";
//#endregion
//#region src/icons/settings.tsx
var aU = /*#__PURE__*/ m("<svg><path d=\"M12.8 22h-1.6a1 1 0 0 1-1-1v-1.82a2 2 0 0 0-3.09-1.68l-1.33.87a1 1 0 0 1-1.46-.43l-.94-2.1a1 1 0 0 1 .42-1.29l1.45-.8a2 2 0 0 0 0-3.5l-1.45-.8a1 1 0 0 1-.42-1.29l.94-2.1a1 1 0 0 1 1.46-.43l1.33.87a2 2 0 0 0 3.09-1.68V3a1 1 0 0 1 1-1h1.6a1 1 0 0 1 1 1v1.82a2 2 0 0 0 3.09 1.68l1.33-.87a1 1 0 0 1 1.46.43l.94 2.1a1 1 0 0 1-.42 1.29l-1.45.8a2 2 0 0 0 0 3.5l1.45.8a1 1 0 0 1 .42 1.29l-.94 2.1a1 1 0 0 1-1.46.43l-1.33-.87a2 2 0 0 0-3.09 1.68V21a1 1 0 0 1-1 1\"></svg>", !1, !0, !1), oU = /*#__PURE__*/ m("<svg><circle cx=12 cy=12 r=3></svg>", !1, !0, !1);
function sU(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [aU(), oU()];
	} }));
}
sU.displayName = "Settings";
//#endregion
//#region src/icons/shield-alert.tsx
var cU = /*#__PURE__*/ m("<svg><path d=\"M4 5.26q.02-.21.23-.23c2.45-.02 4.83-.82 6.79-2.3l.8-.6c.1-.08.25-.08.35 0l.81.6a11.5 11.5 0 0 0 6.8 2.3q.2.02.22.23v6.71a10.3 10.3 0 0 1-8.02 10.02A10.3 10.3 0 0 1 4 11.97z\"></svg>", !1, !0, !1), lU = /*#__PURE__*/ m("<svg><path d=\"M12 8v5\"></svg>", !1, !0, !1), uU = /*#__PURE__*/ m("<svg><circle cx=12 cy=16 r=0.5></svg>", !1, !0, !1);
function dU(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			cU(),
			lU(),
			uU()
		];
	} }));
}
dU.displayName = "ShieldAlert";
//#endregion
//#region src/icons/shield-check.tsx
var fU = /*#__PURE__*/ m("<svg><path d=\"M4 5.26q.02-.21.23-.23c2.45-.02 4.83-.82 6.79-2.3l.8-.6c.1-.08.25-.08.35 0l.81.6a11.5 11.5 0 0 0 6.8 2.3q.2.02.22.23v6.71a10.3 10.3 0 0 1-8.02 10.02A10.3 10.3 0 0 1 4 11.97z\"></svg>", !1, !0, !1), pU = /*#__PURE__*/ m("<svg><path d=\"m9 12 1.74 1.63c.22.2.56.17.74-.06L15 9\"></svg>", !1, !0, !1);
function mU(t) {
	return e(S, n({
		get size() {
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
mU.displayName = "ShieldCheck";
//#endregion
//#region src/icons/shield-ellipsis.tsx
var hU = /*#__PURE__*/ m("<svg><path d=\"M4 5.26q.02-.21.23-.23c2.45-.02 4.83-.82 6.79-2.3l.8-.6c.1-.08.25-.08.35 0l.81.6a11.5 11.5 0 0 0 6.8 2.3q.2.02.22.23v6.71a10.3 10.3 0 0 1-8.02 10.02A10.3 10.3 0 0 1 4 11.97z\"></svg>", !1, !0, !1), gU = /*#__PURE__*/ m("<svg><circle cx=8 cy=12 r=0.5></svg>", !1, !0, !1), _U = /*#__PURE__*/ m("<svg><circle cx=12 cy=12 r=0.5></svg>", !1, !0, !1), vU = /*#__PURE__*/ m("<svg><circle cx=16 cy=12 r=0.5></svg>", !1, !0, !1);
function yU(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			hU(),
			gU(),
			_U(),
			vU()
		];
	} }));
}
yU.displayName = "ShieldEllipsis";
//#endregion
//#region src/icons/shield-lock.tsx
var bU = /*#__PURE__*/ m("<svg><path d=\"M4 5.26q.02-.21.23-.23c2.45-.02 4.83-.82 6.79-2.3l.8-.6c.1-.08.25-.08.35 0l.81.6a11.5 11.5 0 0 0 6.8 2.3q.2.02.22.23v6.71a10.3 10.3 0 0 1-8.02 10.02A10.3 10.3 0 0 1 4 11.97z\"></svg>", !1, !0, !1), xU = /*#__PURE__*/ m("<svg><rect width=6 height=5 x=9 y=11 rx=0.5></svg>", !1, !0, !1), SU = /*#__PURE__*/ m("<svg><path d=\"M14 11v-1a2 2 0 1 0-4 0v1\"></svg>", !1, !0, !1);
function CU(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			bU(),
			xU(),
			SU()
		];
	} }));
}
CU.displayName = "ShieldLock";
//#endregion
//#region src/icons/shield-off.tsx
var wU = /*#__PURE__*/ m("<svg><path d=\"M19.68 14.5q.32-1.22.32-2.53V5.26q-.02-.21-.23-.23a11.5 11.5 0 0 1-6.79-2.3l-.8-.6a.3.3 0 0 0-.35 0l-.81.6q-1 .75-2.13 1.27\"></svg>", !1, !0, !1), TU = /*#__PURE__*/ m("<svg><path d=\"M17.98 18.1a10.3 10.3 0 0 1-6 3.9A10.3 10.3 0 0 1 4 11.96v-6.7q.02-.21.23-.23.38 0 .77-.03\"></svg>", !1, !0, !1), EU = /*#__PURE__*/ m("<svg><path d=\"m2 2 20 20\"></svg>", !1, !0, !1);
function DU(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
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
			EU()
		];
	} }));
}
DU.displayName = "ShieldOff";
//#endregion
//#region src/icons/shield-question.tsx
var OU = /*#__PURE__*/ m("<svg><path d=\"M4 5.18q.02-.2.23-.23a11.4 11.4 0 0 0 6.79-2.29l.8-.6c.1-.08.25-.08.35 0l.81.6a11.5 11.5 0 0 0 6.8 2.3q.2.02.22.22v6.72a10.3 10.3 0 0 1-8.02 10.02A10.3 10.3 0 0 1 4 11.9z\"></svg>", !1, !0, !1), kU = /*#__PURE__*/ m("<svg><path d=\"M9.17 9A3 3 0 0 1 15 10c0 1.66-1.34 3.5-3 3.5\"></svg>", !1, !0, !1), AU = /*#__PURE__*/ m("<svg><circle cx=12 cy=17 r=0.5></svg>", !1, !0, !1);
function jU(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			OU(),
			kU(),
			AU()
		];
	} }));
}
jU.displayName = "ShieldQuestion";
//#endregion
//#region src/icons/shield-user.tsx
var MU = /*#__PURE__*/ m("<svg><path d=\"M4 5.2q.02-.21.23-.23c2.45-.02 4.83-.83 6.79-2.3l.8-.61c.1-.08.25-.08.35 0l.81.6a11.4 11.4 0 0 0 6.8 2.3q.2.01.22.24v6.73A10.3 10.3 0 0 1 11.98 22 10.3 10.3 0 0 1 4 11.93z\"></svg>", !1, !0, !1), NU = /*#__PURE__*/ m("<svg><path d=\"M12 14a3 3 0 1 0 0-6 3 3 0 0 0 0 6\"></svg>", !1, !0, !1), PU = /*#__PURE__*/ m("<svg><path d=\"M17.5 18.5c0-2.2-2.74-4.5-5.5-4.5s-5.5 2.3-5.5 4.5\"></svg>", !1, !0, !1);
function FU(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			MU(),
			NU(),
			PU()
		];
	} }));
}
FU.displayName = "ShieldUser";
//#endregion
//#region src/icons/shield-x.tsx
var IU = /*#__PURE__*/ m("<svg><path d=\"M4 5.26q.02-.21.23-.23c2.45-.02 4.83-.82 6.79-2.3l.8-.6c.1-.08.25-.08.35 0l.81.6a11.5 11.5 0 0 0 6.8 2.3q.2.02.22.23v6.71a10.3 10.3 0 0 1-8.02 10.02A10.3 10.3 0 0 1 4 11.97z\"></svg>", !1, !0, !1), LU = /*#__PURE__*/ m("<svg><path d=\"m10 10 4 4\"></svg>", !1, !0, !1), RU = /*#__PURE__*/ m("<svg><path d=\"m10 14 4-4\"></svg>", !1, !0, !1);
function zU(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			IU(),
			LU(),
			RU()
		];
	} }));
}
zU.displayName = "ShieldX";
//#endregion
//#region src/icons/shield.tsx
var BU = /*#__PURE__*/ m("<svg><path d=\"M4 5.26q.02-.21.23-.23c2.45-.02 4.83-.82 6.79-2.3l.8-.6c.1-.08.25-.08.35 0l.81.6a11.5 11.5 0 0 0 6.8 2.3q.2.02.22.23v6.71a10.3 10.3 0 0 1-8.02 10.02A10.3 10.3 0 0 1 4 11.97z\"></svg>", !1, !0, !1);
function VU(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return BU();
	} }));
}
VU.displayName = "Shield";
//#endregion
//#region src/icons/shopping-bag-check.tsx
var HU = /*#__PURE__*/ m("<svg><path d=\"M13 22H4a1 1 0 0 1-1-1V6l2.7-3.6a1 1 0 0 1 .8-.4h11a1 1 0 0 1 .8.4L21 6v7m0-7H3\"></svg>", !1, !0, !1), UU = /*#__PURE__*/ m("<svg><path d=\"M16 10a4 4 0 0 1-8 0\"></svg>", !1, !0, !1), WU = /*#__PURE__*/ m("<svg><path d=\"m16 19.12 1.98 1.98q.14.12.28 0L22 17\"></svg>", !1, !0, !1);
function GU(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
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
GU.displayName = "ShoppingBagCheck";
//#endregion
//#region src/icons/shopping-bag-plus.tsx
var KU = /*#__PURE__*/ m("<svg><path d=\"M21 13V6l-2.7-3.6a1 1 0 0 0-.8-.4h-11a1 1 0 0 0-.8.4L3 6v15a1 1 0 0 0 1 1h9m8-16H3\"></svg>", !1, !0, !1), qU = /*#__PURE__*/ m("<svg><path d=\"M19 17v4\"></svg>", !1, !0, !1), JU = /*#__PURE__*/ m("<svg><path d=\"M17 19h4\"></svg>", !1, !0, !1), YU = /*#__PURE__*/ m("<svg><path d=\"M16 10a4 4 0 0 1-8 0\"></svg>", !1, !0, !1);
function XU(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			KU(),
			qU(),
			JU(),
			YU()
		];
	} }));
}
XU.displayName = "ShoppingBagPlus";
//#endregion
//#region src/icons/shopping-bag.tsx
var ZU = /*#__PURE__*/ m("<svg><path d=\"m21 6-2.7-3.6a1 1 0 0 0-.8-.4h-11a1 1 0 0 0-.8.4L3 6v15a1 1 0 0 0 1 1h16a1 1 0 0 0 1-1zM3 6h18\"></svg>", !1, !0, !1), QU = /*#__PURE__*/ m("<svg><path d=\"M16 10a4 4 0 0 1-8 0\"></svg>", !1, !0, !1);
function $U(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [ZU(), QU()];
	} }));
}
$U.displayName = "ShoppingBag";
//#endregion
//#region src/icons/shopping-cart-plus.tsx
var eW = /*#__PURE__*/ m("<svg><path d=\"m4 2 1 5 1.65 7.43A2 2 0 0 0 8.6 16h9.8a2 2 0 0 0 1.95-1.57l1.1-5M5 7h7.25\"></svg>", !1, !0, !1), tW = /*#__PURE__*/ m("<svg><path d=\"M2 2h2\"></svg>", !1, !0, !1), nW = /*#__PURE__*/ m("<svg><path d=\"M9 22a1 1 0 1 0 0-2 1 1 0 0 0 0 2\"></svg>", !1, !0, !1), rW = /*#__PURE__*/ m("<svg><path d=\"M18 22a1 1 0 1 0 0-2 1 1 0 0 0 0 2\"></svg>", !1, !0, !1), iW = /*#__PURE__*/ m("<svg><path d=\"M18 4v4\"></svg>", !1, !0, !1), aW = /*#__PURE__*/ m("<svg><path d=\"M16 6h4\"></svg>", !1, !0, !1);
function oW(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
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
			nW(),
			rW(),
			iW(),
			aW()
		];
	} }));
}
oW.displayName = "ShoppingCartPlus";
//#endregion
//#region src/icons/shopping-cart.tsx
var sW = /*#__PURE__*/ m("<svg><path d=\"M5 7h14.5a2 2 0 0 1 1.96 2.43l-1.11 5A2 2 0 0 1 18.4 16H8.6a2 2 0 0 1-1.95-1.57zm0 0L4 2\"></svg>", !1, !0, !1), cW = /*#__PURE__*/ m("<svg><path d=\"M2 2h2\"></svg>", !1, !0, !1), lW = /*#__PURE__*/ m("<svg><circle cx=9 cy=21 r=1></svg>", !1, !0, !1), uW = /*#__PURE__*/ m("<svg><circle cx=18 cy=21 r=1></svg>", !1, !0, !1);
function dW(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			sW(),
			cW(),
			lW(),
			uW()
		];
	} }));
}
dW.displayName = "ShoppingCart";
//#endregion
//#region src/icons/shuffle.tsx
var fW = /*#__PURE__*/ m("<svg><path d=\"M2 18h4.93a2 2 0 0 0 1.66-.9l6.82-10.2a2 2 0 0 1 1.66-.9H22\"></svg>", !1, !0, !1), pW = /*#__PURE__*/ m("<svg><path d=\"M10.1 9.14 8.6 6.89A2 2 0 0 0 6.92 6H2\"></svg>", !1, !0, !1), mW = /*#__PURE__*/ m("<svg><path d=\"M22 18h-4.93a2 2 0 0 1-1.66-.9L14 15\"></svg>", !1, !0, !1), hW = /*#__PURE__*/ m("<svg><path d=\"m19 2 2.92 3.34a1 1 0 0 1 0 1.32L19 10\"></svg>", !1, !0, !1), gW = /*#__PURE__*/ m("<svg><path d=\"m19 22 2.92-3.34a1 1 0 0 0 0-1.32L19 14\"></svg>", !1, !0, !1);
function _W(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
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
			mW(),
			hW(),
			gW()
		];
	} }));
}
_W.displayName = "Shuffle";
//#endregion
//#region src/icons/sigma.tsx
var vW = /*#__PURE__*/ m("<svg><path d=\"M18 6V5a1 1 0 0 0-1-1H6.9a.5.5 0 0 0-.42.76l4.19 6.71a1 1 0 0 1 0 1.06l-4.2 6.7a.5.5 0 0 0 .43.77H17a1 1 0 0 0 1-1v-1\"></svg>", !1, !0, !1);
function yW(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return vW();
	} }));
}
yW.displayName = "Sigma";
//#endregion
//#region src/icons/sim-card.tsx
var bW = /*#__PURE__*/ m("<svg><path d=\"M3 4c0-1.1.9-2 2-2h9.35a2 2 0 0 1 1.62.83l4.65 6.42a2 2 0 0 1 .38 1.18V20a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z\"></svg>", !1, !0, !1), xW = /*#__PURE__*/ m("<svg><rect width=8 height=9 x=8 y=9 rx=0.5></svg>", !1, !0, !1), SW = /*#__PURE__*/ m("<svg><path d=\"M12 9v2.98q0 .02.02.02H16\"></svg>", !1, !0, !1), CW = /*#__PURE__*/ m("<svg><path d=\"M8.5 15h3.48q.02 0 .02.02V18\"></svg>", !1, !0, !1);
function wW(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			bW(),
			xW(),
			SW(),
			CW()
		];
	} }));
}
wW.displayName = "SimCard";
//#endregion
//#region src/icons/siren-off.tsx
var TW = /*#__PURE__*/ m("<svg><path d=\"M6 22h12a1 1 0 0 0 1-1v-1a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v1a1 1 0 0 0 1 1\"></svg>", !1, !0, !1), EW = /*#__PURE__*/ m("<svg><path d=\"M12 7a5 5 0 0 1 5 5\"></svg>", !1, !0, !1), DW = /*#__PURE__*/ m("<svg><path d=\"M17 17v1\"></svg>", !1, !0, !1), OW = /*#__PURE__*/ m("<svg><path d=\"M8.43 8.5A5 5 0 0 0 7 12v6\"></svg>", !1, !0, !1), kW = /*#__PURE__*/ m("<svg><path d=\"M3 12H2\"></svg>", !1, !0, !1), AW = /*#__PURE__*/ m("<svg><path d=\"M22 12h-1\"></svg>", !1, !0, !1), jW = /*#__PURE__*/ m("<svg><path d=\"M12 2v1\"></svg>", !1, !0, !1), MW = /*#__PURE__*/ m("<svg><path d=\"M12 18v-6\"></svg>", !1, !0, !1), NW = /*#__PURE__*/ m("<svg><path d=\"m18.5 5.5 1-1\"></svg>", !1, !0, !1), PW = /*#__PURE__*/ m("<svg><path d=\"m2 2 20 20\"></svg>", !1, !0, !1);
function FW(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			TW(),
			EW(),
			DW(),
			OW(),
			kW(),
			AW(),
			jW(),
			MW(),
			NW(),
			PW()
		];
	} }));
}
FW.displayName = "SirenOff";
//#endregion
//#region src/icons/siren.tsx
var IW = /*#__PURE__*/ m("<svg><path d=\"M6 22h12a1 1 0 0 0 1-1v-1a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v1a1 1 0 0 0 1 1\"></svg>", !1, !0, !1), LW = /*#__PURE__*/ m("<svg><path d=\"M17 18v-6a5 5 0 0 0-10 0v6\"></svg>", !1, !0, !1), RW = /*#__PURE__*/ m("<svg><path d=\"M3 12H2\"></svg>", !1, !0, !1), zW = /*#__PURE__*/ m("<svg><path d=\"M22 12h-1\"></svg>", !1, !0, !1), BW = /*#__PURE__*/ m("<svg><path d=\"M12 2v1\"></svg>", !1, !0, !1), VW = /*#__PURE__*/ m("<svg><path d=\"M12 18v-6\"></svg>", !1, !0, !1), HW = /*#__PURE__*/ m("<svg><path d=\"m4.5 4.5 1 1\"></svg>", !1, !0, !1), UW = /*#__PURE__*/ m("<svg><path d=\"m18.5 5.5 1-1\"></svg>", !1, !0, !1);
function WW(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			IW(),
			LW(),
			RW(),
			zW(),
			BW(),
			VW(),
			HW(),
			UW()
		];
	} }));
}
WW.displayName = "Siren";
//#endregion
//#region src/icons/skip-back.tsx
var GW = /*#__PURE__*/ m("<svg><path d=\"M3 4v16\"></svg>", !1, !0, !1), KW = /*#__PURE__*/ m("<svg><path d=\"M7.77 13.38a1.62 1.62 0 0 1 0-2.76L18.8 4.2c.99-.58 2.2.18 2.2 1.38v12.84c0 1.2-1.21 1.96-2.2 1.38z\"></svg>", !1, !0, !1);
function qW(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [GW(), KW()];
	} }));
}
qW.displayName = "SkipBack";
//#endregion
//#region src/icons/skip-forward.tsx
var JW = /*#__PURE__*/ m("<svg><g clip-path=url(#a)><path d=\"M21 4v16\"></path><path d=\"M16.61 10.69a1.5 1.5 0 0 1 0 2.62L5.47 19.44a1.5 1.5 0 0 1-2.22-1.32V5.88a1.5 1.5 0 0 1 2.22-1.32z\"></svg>", !1, !0, !1), YW = /*#__PURE__*/ m("<svg><defs><clipPath id=a><rect width=24 height=24></svg>", !1, !0, !1);
function XW(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [JW(), YW()];
	} }));
}
XW.displayName = "SkipForward";
//#endregion
//#region src/icons/sliders-horizontal.tsx
var ZW = /*#__PURE__*/ m("<svg><path d=\"M3 5h7\"></svg>", !1, !0, !1), QW = /*#__PURE__*/ m("<svg><path d=\"M14 5V3m0 2v2m0-2h7\"></svg>", !1, !0, !1), $W = /*#__PURE__*/ m("<svg><path d=\"M8 12v-2m0 2v2m0-2H3\"></svg>", !1, !0, !1), eG = /*#__PURE__*/ m("<svg><path d=\"M12 12h9\"></svg>", !1, !0, !1), tG = /*#__PURE__*/ m("<svg><path d=\"M3 19h9\"></svg>", !1, !0, !1), nG = /*#__PURE__*/ m("<svg><path d=\"M16 19v-2m0 2v2m0-2h5\"></svg>", !1, !0, !1);
function rG(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			ZW(),
			QW(),
			$W(),
			eG(),
			tG(),
			nG()
		];
	} }));
}
rG.displayName = "SlidersHorizontal";
//#endregion
//#region src/icons/sliders-vertical.tsx
var iG = /*#__PURE__*/ m("<svg><path d=\"M5 3v7\"></svg>", !1, !0, !1), aG = /*#__PURE__*/ m("<svg><path d=\"M5 14v7m0-7H3m2 0h2\"></svg>", !1, !0, !1), oG = /*#__PURE__*/ m("<svg><path d=\"M12 8h2m-2 0h-2m2 0V3\"></svg>", !1, !0, !1), sG = /*#__PURE__*/ m("<svg><path d=\"M12 12v9\"></svg>", !1, !0, !1), cG = /*#__PURE__*/ m("<svg><path d=\"M19 3v9\"></svg>", !1, !0, !1), lG = /*#__PURE__*/ m("<svg><path d=\"M19 16h2m-2 0h-2m2 0v5\"></svg>", !1, !0, !1);
function uG(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			iG(),
			aG(),
			oG(),
			sG(),
			cG(),
			lG()
		];
	} }));
}
uG.displayName = "SlidersVertical";
//#endregion
//#region src/icons/smartphone.tsx
var dG = /*#__PURE__*/ m("<svg><rect width=14 height=20 x=5 y=2 rx=2></svg>", !1, !0, !1);
function fG(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return dG();
	} }));
}
fG.displayName = "Smartphone";
//#endregion
//#region src/icons/smile-plus.tsx
var pG = /*#__PURE__*/ m("<svg><path d=\"M21.95 11q.05.5.05 1a10 10 0 1 1-9-9.95\"></svg>", !1, !0, !1), mG = /*#__PURE__*/ m("<svg><path d=\"M7 15a6.14 6.14 0 0 0 10 0\"></svg>", !1, !0, !1), hG = /*#__PURE__*/ m("<svg><path d=\"M8 10.5a.5.5 0 1 0 0-1 .5.5 0 0 0 0 1\"></svg>", !1, !0, !1), gG = /*#__PURE__*/ m("<svg><path d=\"M16 10.5a.5.5 0 1 0 0-1 .5.5 0 0 0 0 1\"></svg>", !1, !0, !1), _G = /*#__PURE__*/ m("<svg><path d=\"M19 2v6\"></svg>", !1, !0, !1), vG = /*#__PURE__*/ m("<svg><path d=\"M16 5h6\"></svg>", !1, !0, !1);
function yG(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			pG(),
			mG(),
			hG(),
			gG(),
			_G(),
			vG()
		];
	} }));
}
yG.displayName = "SmilePlus";
//#endregion
//#region src/icons/smile-wink.tsx
var bG = /*#__PURE__*/ m("<svg><path d=\"M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20\"></svg>", !1, !0, !1), xG = /*#__PURE__*/ m("<svg><path d=\"M7 15a6.14 6.14 0 0 0 10 0\"></svg>", !1, !0, !1), SG = /*#__PURE__*/ m("<svg><path d=\"M8 10.5a.5.5 0 1 0 0-1 .5.5 0 0 0 0 1\"></svg>", !1, !0, !1), CG = /*#__PURE__*/ m("<svg><path d=\"M14 10c.6-.94 1.69-1.68 3 0\"></svg>", !1, !0, !1);
function wG(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			bG(),
			xG(),
			SG(),
			CG()
		];
	} }));
}
wG.displayName = "SmileWink";
//#endregion
//#region src/icons/smile.tsx
var TG = /*#__PURE__*/ m("<svg><circle cx=12 cy=12 r=10></svg>", !1, !0, !1), EG = /*#__PURE__*/ m("<svg><path d=\"M7 15a6.14 6.14 0 0 0 10 0\"></svg>", !1, !0, !1), DG = /*#__PURE__*/ m("<svg><circle cx=8 cy=10 r=0.5></svg>", !1, !0, !1), OG = /*#__PURE__*/ m("<svg><circle cx=16 cy=10 r=0.5></svg>", !1, !0, !1);
function kG(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			TG(),
			EG(),
			DG(),
			OG()
		];
	} }));
}
kG.displayName = "Smile";
//#endregion
//#region src/icons/sparkles-text.tsx
var AG = /*#__PURE__*/ m("<svg><path d=\"m15.99 6.8-1.96-.83a.05.05 0 0 1 0-.1l1.96-.83a2 2 0 0 0 1.05-1.05l.84-1.96a.05.05 0 0 1 .09 0l.84 1.96a2 2 0 0 0 1.05 1.05l1.96.84c.04.01.04.07 0 .09l-1.96.84a2 2 0 0 0-1.05 1.05l-.84 1.96a.05.05 0 0 1-.1 0l-.83-1.96a2 2 0 0 0-1.05-1.05Z\"></svg>", !1, !0, !1), jG = /*#__PURE__*/ m("<svg><path d=\"M3 5h6\"></svg>", !1, !0, !1), MG = /*#__PURE__*/ m("<svg><path d=\"M3 9h8\"></svg>", !1, !0, !1), NG = /*#__PURE__*/ m("<svg><path d=\"M3 13h15.5\"></svg>", !1, !0, !1), PG = /*#__PURE__*/ m("<svg><path d=\"M3 17h12\"></svg>", !1, !0, !1), FG = /*#__PURE__*/ m("<svg><path d=\"M3 21h17.5\"></svg>", !1, !0, !1);
function IG(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			AG(),
			jG(),
			MG(),
			NG(),
			PG(),
			FG()
		];
	} }));
}
IG.displayName = "SparklesText";
//#endregion
//#region src/icons/sparkles.tsx
var LG = /*#__PURE__*/ m("<svg><path d=\"m10.86 12.08-4.43-1.9a.2.2 0 0 1 0-.36l4.43-1.9a2 2 0 0 0 1.06-1.06l1.9-4.43a.2.2 0 0 1 .36 0l1.9 4.43a2 2 0 0 0 1.06 1.06l4.43 1.9a.2.2 0 0 1 0 .36l-4.43 1.9a2 2 0 0 0-1.06 1.06l-1.9 4.43a.2.2 0 0 1-.36 0l-1.9-4.43a2 2 0 0 0-1.06-1.06\"></svg>", !1, !0, !1), RG = /*#__PURE__*/ m("<svg><path d=\"m4.06 18.88-1.95-.83a.05.05 0 0 1 0-.1l1.95-.83a2 2 0 0 0 1.06-1.06l.83-1.95a.05.05 0 0 1 .1 0l.83 1.95a2 2 0 0 0 1.06 1.06l1.95.83q.06.05 0 .1l-1.95.83a2 2 0 0 0-1.06 1.06l-.83 1.95a.05.05 0 0 1-.1 0l-.83-1.95a2 2 0 0 0-1.06-1.06\"></svg>", !1, !0, !1), zG = /*#__PURE__*/ m("<svg><path d=\"M5 2v4\"></svg>", !1, !0, !1), BG = /*#__PURE__*/ m("<svg><path d=\"M3 4h4\"></svg>", !1, !0, !1);
function VG(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			LG(),
			RG(),
			zG(),
			BG()
		];
	} }));
}
VG.displayName = "Sparkles";
//#endregion
//#region src/icons/speaker.tsx
var HG = /*#__PURE__*/ m("<svg><rect width=16 height=20 x=4 y=2 rx=2></svg>", !1, !0, !1), UG = /*#__PURE__*/ m("<svg><circle cx=12 cy=14 r=4></svg>", !1, !0, !1);
function WG(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [HG(), UG()];
	} }));
}
WG.displayName = "Speaker";
//#endregion
//#region src/icons/split.tsx
var GG = /*#__PURE__*/ m("<svg><path d=\"m4 4 7.32 6.4a2 2 0 0 1 .68 1.5V22\"></svg>", !1, !0, !1), KG = /*#__PURE__*/ m("<svg><path d=\"M3 8V3.5c0-.28.22-.5.5-.5H8\"></svg>", !1, !0, !1), qG = /*#__PURE__*/ m("<svg><path d=\"M21 8V3.5a.5.5 0 0 0-.5-.5H16\"></svg>", !1, !0, !1), JG = /*#__PURE__*/ m("<svg><path d=\"m20 4-5 4\"></svg>", !1, !0, !1);
function YG(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			GG(),
			KG(),
			qG(),
			JG()
		];
	} }));
}
YG.displayName = "Split";
//#endregion
//#region src/icons/square-activity.tsx
var XG = /*#__PURE__*/ m("<svg><path d=\"M7 11.98h1.35q.03 0 .05-.04l1.33-4.9c.01-.05.09-.05.1 0l3.23 9.92c.02.05.09.05.1 0l2.02-4.94q.01-.03.05-.04H17\"></svg>", !1, !0, !1), ZG = /*#__PURE__*/ m("<svg><rect width=18 height=18 x=3 y=3 rx=2></svg>", !1, !0, !1);
function QG(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [XG(), ZG()];
	} }));
}
QG.displayName = "SquareActivity";
//#endregion
//#region src/icons/square-arrow-down-left.tsx
var $G = /*#__PURE__*/ m("<svg><rect width=18 height=18 x=3 y=3 rx=2></svg>", !1, !0, !1), eK = /*#__PURE__*/ m("<svg><path d=\"M15 15H9.3a.3.3 0 0 1-.3-.3V9\"></svg>", !1, !0, !1), tK = /*#__PURE__*/ m("<svg><path d=\"M14.5 9.5 9 15\"></svg>", !1, !0, !1);
function nK(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			$G(),
			eK(),
			tK()
		];
	} }));
}
nK.displayName = "SquareArrowDownLeft";
//#endregion
//#region src/icons/square-arrow-down-right.tsx
var rK = /*#__PURE__*/ m("<svg><path d=\"M19 3H5a2 2 0 0 0-2 2v14c0 1.1.9 2 2 2h14a2 2 0 0 0 2-2V5a2 2 0 0 0-2-2\"></svg>", !1, !0, !1), iK = /*#__PURE__*/ m("<svg><path d=\"M9 15h5.7a.3.3 0 0 0 .3-.3V9\"></svg>", !1, !0, !1), aK = /*#__PURE__*/ m("<svg><path d=\"M9.5 9.5 15 15\"></svg>", !1, !0, !1);
function oK(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			rK(),
			iK(),
			aK()
		];
	} }));
}
oK.displayName = "SquareArrowDownRight";
//#endregion
//#region src/icons/square-arrow-out-up-left.tsx
var sK = /*#__PURE__*/ m("<svg><path d=\"M3 9V3.5c0-.28.22-.5.5-.5H9\"></svg>", !1, !0, !1), cK = /*#__PURE__*/ m("<svg><path d=\"m4 4 8 8\"></svg>", !1, !0, !1), lK = /*#__PURE__*/ m("<svg><path d=\"M3 13v7.5c0 .28.22.5.5.5h17a.5.5 0 0 0 .5-.5v-17a.5.5 0 0 0-.5-.5H13\"></svg>", !1, !0, !1);
function uK(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			sK(),
			cK(),
			lK()
		];
	} }));
}
uK.displayName = "SquareArrowOutUpLeft";
//#endregion
//#region src/icons/square-arrow-out-up-right.tsx
var dK = /*#__PURE__*/ m("<svg><path d=\"M21 13v7.5a.5.5 0 0 1-.5.5h-17a.5.5 0 0 1-.5-.5v-17c0-.28.22-.5.5-.5H11\"></svg>", !1, !0, !1), fK = /*#__PURE__*/ m("<svg><path d=\"M15 3h5.5c.28 0 .5.22.5.5V9\"></svg>", !1, !0, !1), pK = /*#__PURE__*/ m("<svg><path d=\"m12 12 8-8\"></svg>", !1, !0, !1);
function mK(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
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
			pK()
		];
	} }));
}
mK.displayName = "SquareArrowOutUpRight";
//#endregion
//#region src/icons/square-arrow-up-left.tsx
var hK = /*#__PURE__*/ m("<svg><path d=\"m10 10 5 5\"></svg>", !1, !0, !1), gK = /*#__PURE__*/ m("<svg><path d=\"M20.5 21h-17a.5.5 0 0 1-.5-.5v-17c0-.28.22-.5.5-.5h17c.28 0 .5.22.5.5v17a.5.5 0 0 1-.5.5\"></svg>", !1, !0, !1), _K = /*#__PURE__*/ m("<svg><path d=\"M9 15V9.5c0-.28.22-.5.5-.5H15\"></svg>", !1, !0, !1);
function vK(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			hK(),
			gK(),
			_K()
		];
	} }));
}
vK.displayName = "SquareArrowUpLeft";
//#endregion
//#region src/icons/square-arrow-up-right.tsx
var yK = /*#__PURE__*/ m("<svg><path d=\"M9 9h5.7c.17 0 .3.13.3.3V15\"></svg>", !1, !0, !1), bK = /*#__PURE__*/ m("<svg><path d=\"m9 15 5-5\"></svg>", !1, !0, !1), xK = /*#__PURE__*/ m("<svg><path d=\"M20.5 21h-17a.5.5 0 0 1-.5-.5v-17c0-.28.22-.5.5-.5h17c.28 0 .5.22.5.5v17a.5.5 0 0 1-.5.5\"></svg>", !1, !0, !1);
function SK(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			yK(),
			bK(),
			xK()
		];
	} }));
}
SK.displayName = "SquareArrowUpRight";
//#endregion
//#region src/icons/square-chart-gantt.tsx
var CK = /*#__PURE__*/ m("<svg><path d=\"M5 21h14a2 2 0 0 0 2-2V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14c0 1.1.9 2 2 2\"></svg>", !1, !0, !1), wK = /*#__PURE__*/ m("<svg><path d=\"M9 8h7\"></svg>", !1, !0, !1), TK = /*#__PURE__*/ m("<svg><path d=\"M8 12h6\"></svg>", !1, !0, !1), EK = /*#__PURE__*/ m("<svg><path d=\"M11 16h5\"></svg>", !1, !0, !1);
function DK(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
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
DK.displayName = "SquareChartGantt";
//#endregion
//#region src/icons/square-chevron-down.tsx
var OK = /*#__PURE__*/ m("<svg><path d=\"m8 10 3.76 3.9c.13.13.35.13.48 0L16 10\"></svg>", !1, !0, !1), kK = /*#__PURE__*/ m("<svg><rect width=18 height=18 x=3 y=3 rx=1.5></svg>", !1, !0, !1);
function AK(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [OK(), kK()];
	} }));
}
AK.displayName = "SquareChevronDown";
//#endregion
//#region src/icons/square-chevron-left.tsx
var jK = /*#__PURE__*/ m("<svg><path d=\"m14 16-3.65-3.65a.5.5 0 0 1 0-.7L14 8\"></svg>", !1, !0, !1), MK = /*#__PURE__*/ m("<svg><path d=\"M3 20V4a1 1 0 0 1 1-1h16a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1\"></svg>", !1, !0, !1);
function NK(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [jK(), MK()];
	} }));
}
NK.displayName = "SquareChevronLeft";
//#endregion
//#region src/icons/square-chevron-right.tsx
var PK = /*#__PURE__*/ m("<svg><path d=\"m10 16 3.85-3.65c.2-.2.2-.5 0-.7L10 8\"></svg>", !1, !0, !1), FK = /*#__PURE__*/ m("<svg><path d=\"M21 20V4a1 1 0 0 0-1-1H4a1 1 0 0 0-1 1v16a1 1 0 0 0 1 1h16a1 1 0 0 0 1-1\"></svg>", !1, !0, !1);
function IK(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [PK(), FK()];
	} }));
}
IK.displayName = "SquareChevronRight";
//#endregion
//#region src/icons/square-chevron-up.tsx
var LK = /*#__PURE__*/ m("<svg><path d=\"m8 14 3.65-3.65c.2-.2.5-.2.7 0L16 14\"></svg>", !1, !0, !1), RK = /*#__PURE__*/ m("<svg><rect width=18 height=18 x=3 y=3 rx=1></svg>", !1, !0, !1);
function zK(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [LK(), RK()];
	} }));
}
zK.displayName = "SquareChevronUp";
//#endregion
//#region src/icons/square-code.tsx
var BK = /*#__PURE__*/ m("<svg><path d=\"m14 9 2.97 2.93a.1.1 0 0 1 0 .14L14 15\"></svg>", !1, !0, !1), VK = /*#__PURE__*/ m("<svg><path d=\"m10 9-2.97 2.93a.1.1 0 0 0 0 .14L10 15\"></svg>", !1, !0, !1), HK = /*#__PURE__*/ m("<svg><rect width=18 height=18 x=3 y=3 rx=2></svg>", !1, !0, !1);
function UK(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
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
UK.displayName = "SquareCode";
//#endregion
//#region src/icons/square-sigma.tsx
var WK = /*#__PURE__*/ m("<svg><rect width=18 height=18 x=3 y=3 rx=2></svg>", !1, !0, !1), GK = /*#__PURE__*/ m("<svg><path d=\"M16 8.5V8a1 1 0 0 0-1-1H8.1a.05.05 0 0 0-.04.08l3.24 4.63a.5.5 0 0 1 0 .58l-3.24 4.63q-.03.06.04.08H15a1 1 0 0 0 1-1v-.5\"></svg>", !1, !0, !1);
function KK(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [WK(), GK()];
	} }));
}
KK.displayName = "SquareSigma";
//#endregion
//#region src/icons/square-terminal.tsx
var qK = /*#__PURE__*/ m("<svg><path d=\"m7 7 1.98 1.95q.04.05 0 .1L7 11\"></svg>", !1, !0, !1), JK = /*#__PURE__*/ m("<svg><path d=\"M11 13h4\"></svg>", !1, !0, !1), YK = /*#__PURE__*/ m("<svg><rect width=18 height=18 x=3 y=3 rx=2></svg>", !1, !0, !1);
function XK(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			qK(),
			JK(),
			YK()
		];
	} }));
}
XK.displayName = "SquareTerminal";
//#endregion
//#region src/icons/square-user.tsx
var ZK = /*#__PURE__*/ m("<svg><path d=\"M12 15a4 4 0 1 0 0-8 4 4 0 0 0 0 8\"></svg>", !1, !0, !1), QK = /*#__PURE__*/ m("<svg><path d=\"M18 20c0-2.76-2.69-5-6-5s-6 2.24-6 5\"></svg>", !1, !0, !1), $K = /*#__PURE__*/ m("<svg><rect width=18 height=18 x=3 y=3 rx=2></svg>", !1, !0, !1);
function eq(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			ZK(),
			QK(),
			$K()
		];
	} }));
}
eq.displayName = "SquareUser";
//#endregion
//#region src/icons/square-x.tsx
var tq = /*#__PURE__*/ m("<svg><rect width=18 height=18 x=3 y=3 rx=2></svg>", !1, !0, !1), nq = /*#__PURE__*/ m("<svg><path d=\"m9 9 6 6\"></svg>", !1, !0, !1), rq = /*#__PURE__*/ m("<svg><path d=\"m15 9-6 6\"></svg>", !1, !0, !1);
function iq(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			tq(),
			nq(),
			rq()
		];
	} }));
}
iq.displayName = "SquareX";
//#endregion
//#region src/icons/square.tsx
var aq = /*#__PURE__*/ m("<svg><path d=\"M20 3H4a1 1 0 0 0-1 1v16a1 1 0 0 0 1 1h16a1 1 0 0 0 1-1V4a1 1 0 0 0-1-1\"></svg>", !1, !0, !1);
function oq(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return aq();
	} }));
}
oq.displayName = "Square";
//#endregion
//#region src/icons/star.tsx
var sq = /*#__PURE__*/ m("<svg><path d=\"M11.95 2.15a.05.05 0 0 1 .1 0l2.4 7.42q.02.03.06.03h7.8c.05 0 .07.06.03.1l-6.31 4.58-.02.05 2.4 7.42a.05.05 0 0 1-.07.06l-6.31-4.59h-.06l-6.31 4.59a.05.05 0 0 1-.08-.06L8 14.33q0-.03-.02-.05l-6.3-4.59a.05.05 0 0 1 .02-.09h7.8q.04 0 .05-.03z\"></svg>", !1, !0, !1);
function cq(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return sq();
	} }));
}
cq.displayName = "Star";
//#endregion
//#region src/icons/sun-dim.tsx
var lq = /*#__PURE__*/ m("<svg><path d=\"M12 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8\"></svg>", !1, !0, !1), uq = /*#__PURE__*/ m("<svg><circle cx=4 cy=12 r=0.5></svg>", !1, !0, !1), dq = /*#__PURE__*/ m("<svg><circle cx=12 cy=4 r=0.5></svg>", !1, !0, !1), fq = /*#__PURE__*/ m("<svg><circle cx=20 cy=12 r=0.5></svg>", !1, !0, !1), pq = /*#__PURE__*/ m("<svg><circle cx=12 cy=20 r=0.5></svg>", !1, !0, !1), mq = /*#__PURE__*/ m("<svg><circle cx=6 cy=18 r=0.5></svg>", !1, !0, !1), hq = /*#__PURE__*/ m("<svg><circle cx=6 cy=6 r=0.5></svg>", !1, !0, !1), gq = /*#__PURE__*/ m("<svg><circle cx=18 cy=6 r=0.5></svg>", !1, !0, !1), _q = /*#__PURE__*/ m("<svg><circle cx=18 cy=18 r=0.5></svg>", !1, !0, !1);
function vq(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			lq(),
			uq(),
			dq(),
			fq(),
			pq(),
			mq(),
			hq(),
			gq(),
			_q()
		];
	} }));
}
vq.displayName = "SunDim";
//#endregion
//#region src/icons/sun-moon.tsx
var yq = /*#__PURE__*/ m("<svg><path d=\"M9.05 21c3.08 0 5.33-2.26 5.94-5.22.08-.41-.28-.77-.7-.75-5.73.23-5.68-3.17-5.36-5.3.06-.4-.26-.78-.67-.72A6 6 0 0 0 3 14.98 6.04 6.04 0 0 0 9.05 21\"></svg>", !1, !0, !1), bq = /*#__PURE__*/ m("<svg><path d=\"M15.97 12C15.8 10 15 8.07 12 8\"></svg>", !1, !0, !1), xq = /*#__PURE__*/ m("<svg><path d=\"M12 4V2\"></svg>", !1, !0, !1), Sq = /*#__PURE__*/ m("<svg><path d=\"M20 12h2\"></svg>", !1, !0, !1), Cq = /*#__PURE__*/ m("<svg><path d=\"M18 6.5 19.5 5\"></svg>", !1, !0, !1);
function wq(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			yq(),
			bq(),
			xq(),
			Sq(),
			Cq()
		];
	} }));
}
wq.displayName = "SunMoon";
//#endregion
//#region src/icons/sun.tsx
var Tq = /*#__PURE__*/ m("<svg><circle cx=12 cy=12 r=4></svg>", !1, !0, !1), Eq = /*#__PURE__*/ m("<svg><path d=\"M12 4V2\"></svg>", !1, !0, !1), Dq = /*#__PURE__*/ m("<svg><path d=\"M12 20v2\"></svg>", !1, !0, !1), Oq = /*#__PURE__*/ m("<svg><path d=\"M4 12H2\"></svg>", !1, !0, !1), kq = /*#__PURE__*/ m("<svg><path d=\"M20 12h2\"></svg>", !1, !0, !1), Aq = /*#__PURE__*/ m("<svg><path d=\"M6.5 5.5 5 4\"></svg>", !1, !0, !1), jq = /*#__PURE__*/ m("<svg><path d=\"M17.5 5.5 19 4\"></svg>", !1, !0, !1), Mq = /*#__PURE__*/ m("<svg><path d=\"M18.5 18.5 20 20\"></svg>", !1, !0, !1), Nq = /*#__PURE__*/ m("<svg><path d=\"m4 20 1.5-1.5\"></svg>", !1, !0, !1);
function Pq(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			Tq(),
			Eq(),
			Dq(),
			Oq(),
			kq(),
			Aq(),
			jq(),
			Mq(),
			Nq()
		];
	} }));
}
Pq.displayName = "Sun";
//#endregion
//#region src/icons/swap-horizontal.tsx
var Fq = /*#__PURE__*/ m("<svg><path d=\"M8 3 4.13 6.8c-.17.11-.17.29 0 .4L8 11\"></svg>", !1, !0, !1), Iq = /*#__PURE__*/ m("<svg><path d=\"M6 7h14\"></svg>", !1, !0, !1), Lq = /*#__PURE__*/ m("<svg><path d=\"m16 13 3.65 3.65c.2.2.2.5 0 .7L16 21\"></svg>", !1, !0, !1), Rq = /*#__PURE__*/ m("<svg><path d=\"M4 17h14\"></svg>", !1, !0, !1);
function zq(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			Fq(),
			Iq(),
			Lq(),
			Rq()
		];
	} }));
}
zq.displayName = "SwapHorizontal";
//#endregion
//#region src/icons/swap-vertical.tsx
var Bq = /*#__PURE__*/ m("<svg><path d=\"M7 4v14\"></svg>", !1, !0, !1), Vq = /*#__PURE__*/ m("<svg><path d=\"m3 16 3.65 3.65c.2.2.5.2.7 0L11 16\"></svg>", !1, !0, !1), Hq = /*#__PURE__*/ m("<svg><path d=\"m13 8 3.65-3.65c.2-.2.5-.2.7 0L21 8\"></svg>", !1, !0, !1), Uq = /*#__PURE__*/ m("<svg><path d=\"M17 6v14\"></svg>", !1, !0, !1);
function Wq(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			Bq(),
			Vq(),
			Hq(),
			Uq()
		];
	} }));
}
Wq.displayName = "SwapVertical";
//#endregion
//#region src/icons/table-properties.tsx
var Gq = /*#__PURE__*/ m("<svg><rect width=18 height=18 x=3 y=3 rx=2></svg>", !1, !0, !1), Kq = /*#__PURE__*/ m("<svg><path d=\"M3 9h18\"></svg>", !1, !0, !1), qq = /*#__PURE__*/ m("<svg><path d=\"M3 15h18\"></svg>", !1, !0, !1), Jq = /*#__PURE__*/ m("<svg><path d=\"M15 3v18\"></svg>", !1, !0, !1);
function Yq(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			Gq(),
			Kq(),
			qq(),
			Jq()
		];
	} }));
}
Yq.displayName = "TableProperties";
//#endregion
//#region src/icons/tablet.tsx
var Xq = /*#__PURE__*/ m("<svg><rect width=16 height=20 x=4 y=2 rx=2></svg>", !1, !0, !1);
function Zq(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return Xq();
	} }));
}
Zq.displayName = "Tablet";
//#endregion
//#region src/icons/tag-check.tsx
var Qq = /*#__PURE__*/ m("<svg><path d=\"m16 6-4.24-3.72a1 1 0 0 0-.69-.28H3a1 1 0 0 0-1 1v8.57a1 1 0 0 0 .31.73l9.49 9.01a1 1 0 0 0 1.41-.04L17.27 17\"></svg>", !1, !0, !1), $q = /*#__PURE__*/ m("<svg><path d=\"M6.5 7a.5.5 0 1 0 0-1 .5.5 0 0 0 0 1\"></svg>", !1, !0, !1), eJ = /*#__PURE__*/ m("<svg><path d=\"m14 10.12 1.98 1.98q.14.12.28 0L20 8\"></svg>", !1, !0, !1);
function tJ(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			Qq(),
			$q(),
			eJ()
		];
	} }));
}
tJ.displayName = "TagCheck";
//#endregion
//#region src/icons/tag-minus.tsx
var nJ = /*#__PURE__*/ m("<svg><path d=\"m16 6-4.24-3.72a1 1 0 0 0-.69-.28H3a1 1 0 0 0-1 1v8.57a1 1 0 0 0 .31.73l9.49 9.01a1 1 0 0 0 1.41-.04L17.27 17\"></svg>", !1, !0, !1), rJ = /*#__PURE__*/ m("<svg><path d=\"M6.5 7a.5.5 0 1 0 0-1 .5.5 0 0 0 0 1\"></svg>", !1, !0, !1), iJ = /*#__PURE__*/ m("<svg><path d=\"M16 11h6\"></svg>", !1, !0, !1);
function aJ(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			nJ(),
			rJ(),
			iJ()
		];
	} }));
}
aJ.displayName = "TagMinus";
//#endregion
//#region src/icons/tag-plus.tsx
var oJ = /*#__PURE__*/ m("<svg><path d=\"m16 6-4.24-3.72a1 1 0 0 0-.69-.28H3a1 1 0 0 0-1 1v8.57a1 1 0 0 0 .31.73l9.49 9.01a1 1 0 0 0 1.41-.04L17.27 17\"></svg>", !1, !0, !1), sJ = /*#__PURE__*/ m("<svg><path d=\"M6.5 7a.5.5 0 1 0 0-1 .5.5 0 0 0 0 1\"></svg>", !1, !0, !1), cJ = /*#__PURE__*/ m("<svg><path d=\"M19 8v6\"></svg>", !1, !0, !1), lJ = /*#__PURE__*/ m("<svg><path d=\"M16 11h6\"></svg>", !1, !0, !1);
function uJ(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			oJ(),
			sJ(),
			cJ(),
			lJ()
		];
	} }));
}
uJ.displayName = "TagPlus";
//#endregion
//#region src/icons/tag-x.tsx
var dJ = /*#__PURE__*/ m("<svg><path d=\"m16 6-4.24-3.72a1 1 0 0 0-.69-.28H3a1 1 0 0 0-1 1v8.57a1 1 0 0 0 .31.73l9.49 9.01a1 1 0 0 0 1.41-.04L17.27 17\"></svg>", !1, !0, !1), fJ = /*#__PURE__*/ m("<svg><path d=\"M6.5 7a.5.5 0 1 0 0-1 .5.5 0 0 0 0 1\"></svg>", !1, !0, !1), pJ = /*#__PURE__*/ m("<svg><path d=\"m17 13 4-4\"></svg>", !1, !0, !1), mJ = /*#__PURE__*/ m("<svg><path d=\"m17 9 4 4\"></svg>", !1, !0, !1);
function hJ(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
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
			mJ()
		];
	} }));
}
hJ.displayName = "TagX";
//#endregion
//#region src/icons/tags.tsx
var gJ = /*#__PURE__*/ m("<svg><path d=\"M7 9.33V2.77c0-.43.34-.77.77-.77h6.18q.3 0 .53.21l7.28 6.92c.3.3.32.78.03 1.08l-6.2 6.55c-.3.3-.78.32-1.08.03l-7.27-6.9A.8.8 0 0 1 7 9.33\"></svg>", !1, !0, !1), _J = /*#__PURE__*/ m("<svg><path d=\"M10.5 6a.5.5 0 1 0 0-1 .5.5 0 0 0 0 1\"></svg>", !1, !0, !1), vJ = /*#__PURE__*/ m("<svg><path d=\"M3 8v3.17a2 2 0 0 0 .59 1.42l7.4 7.4a2 2 0 0 0 2.3.37L14 20\"></svg>", !1, !0, !1);
function yJ(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			gJ(),
			_J(),
			vJ()
		];
	} }));
}
yJ.displayName = "Tags";
//#endregion
//#region src/icons/target.tsx
var bJ = /*#__PURE__*/ m("<svg><circle cx=12 cy=12 r=10></svg>", !1, !0, !1), xJ = /*#__PURE__*/ m("<svg><circle cx=12 cy=12 r=6></svg>", !1, !0, !1), SJ = /*#__PURE__*/ m("<svg><circle cx=12 cy=12 r=2></svg>", !1, !0, !1);
function CJ(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			bJ(),
			xJ(),
			SJ()
		];
	} }));
}
CJ.displayName = "Target";
//#endregion
//#region src/icons/terminal.tsx
var wJ = /*#__PURE__*/ m("<svg><path d=\"m4 5 5.86 5.86a.2.2 0 0 1 0 .28L4 17\"></svg>", !1, !0, !1), TJ = /*#__PURE__*/ m("<svg><path d=\"M12 19h8\"></svg>", !1, !0, !1);
function EJ(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [wJ(), TJ()];
	} }));
}
EJ.displayName = "Terminal";
//#endregion
//#region src/icons/test-tube-diagonal.tsx
var DJ = /*#__PURE__*/ m("<svg><path d=\"M20.14 7.4 7.4 20.15c-1.07 1.07-2.72 1.14-3.7.17-.98-.98-.9-2.63.16-3.7L16.6 3.87\"></svg>", !1, !0, !1), OJ = /*#__PURE__*/ m("<svg><path d=\"m16.53 2.39 4.95 4.95\"></svg>", !1, !0, !1), kJ = /*#__PURE__*/ m("<svg><path d=\"M6 15h6\"></svg>", !1, !0, !1);
function AJ(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			DJ(),
			OJ(),
			kJ()
		];
	} }));
}
AJ.displayName = "TestTubeDiagonal";
//#endregion
//#region src/icons/test-tube.tsx
var jJ = /*#__PURE__*/ m("<svg><path d=\"M14.5 3v16.5a2.5 2.5 0 0 1-5 0V3\"></svg>", !1, !0, !1), MJ = /*#__PURE__*/ m("<svg><path d=\"M8.5 2h7\"></svg>", !1, !0, !1), NJ = /*#__PURE__*/ m("<svg><path d=\"M10 14h4\"></svg>", !1, !0, !1);
function PJ(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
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
			NJ()
		];
	} }));
}
PJ.displayName = "TestTube";
//#endregion
//#region src/icons/thumbs-down.tsx
var FJ = /*#__PURE__*/ m("<svg><path d=\"M17 14h4a1 1 0 0 0 1-1V3a1 1 0 0 0-1-1h-4m0 12h-.26a1 1 0 0 0-.96.7l-2.16 6.93a.4.4 0 0 1-.48.24 4.1 4.1 0 0 1-2.66-3.4l-.4-3.66a.9.9 0 0 0-.9-.81h-6a1 1 0 0 1-.99-1.16l1.67-10A1 1 0 0 1 4.85 2H17m0 12V2\"></svg>", !1, !0, !1);
function IJ(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return FJ();
	} }));
}
IJ.displayName = "ThumbsDown";
//#endregion
//#region src/icons/thumbs-up.tsx
var LJ = /*#__PURE__*/ m("<svg><path d=\"M7 10H3a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h4m0-12h.26a1 1 0 0 0 .96-.7l2.16-6.93c.07-.2.29-.31.48-.24a4.1 4.1 0 0 1 2.66 3.4l.4 3.66a.9.9 0 0 0 .9.81h6a1 1 0 0 1 .99 1.16l-1.67 10a1 1 0 0 1-.99.84H7m0-12v12\"></svg>", !1, !0, !1);
function RJ(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return LJ();
	} }));
}
RJ.displayName = "ThumbsUp";
//#endregion
//#region src/icons/ticket.tsx
var zJ = /*#__PURE__*/ m("<svg><path d=\"M2 9V7c0-1.1.9-2 2-2h16a2 2 0 0 1 2 2v2M2 15v2c0 1.1.9 2 2 2h16a2 2 0 0 0 2-2v-2\"></svg>", !1, !0, !1), BJ = /*#__PURE__*/ m("<svg><path d=\"M2 15a3 3 0 1 0 0-6\"></svg>", !1, !0, !1), VJ = /*#__PURE__*/ m("<svg><path d=\"M22 15a3 3 0 1 1 0-6\"></svg>", !1, !0, !1), HJ = /*#__PURE__*/ m("<svg><path d=\"M13 5v3m0 11v-2m0-5v1\"></svg>", !1, !0, !1);
function UJ(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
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
			VJ(),
			HJ()
		];
	} }));
}
UJ.displayName = "Ticket";
//#endregion
//#region src/icons/timer-off.tsx
var WJ = /*#__PURE__*/ m("<svg><path d=\"M12 6a8 8 0 0 1 8 8\"></svg>", !1, !0, !1), GJ = /*#__PURE__*/ m("<svg><path d=\"M7 7.75A7.99 7.99 0 0 0 12 22a8 8 0 0 0 6.25-3\"></svg>", !1, !0, !1), KJ = /*#__PURE__*/ m("<svg><path d=\"M10 2h4\"></svg>", !1, !0, !1), qJ = /*#__PURE__*/ m("<svg><path d=\"m12 14 1-1\"></svg>", !1, !0, !1), JJ = /*#__PURE__*/ m("<svg><path d=\"m2 2 20 20\"></svg>", !1, !0, !1);
function YJ(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			WJ(),
			GJ(),
			KJ(),
			qJ(),
			JJ()
		];
	} }));
}
YJ.displayName = "TimerOff";
//#endregion
//#region src/icons/timer-reset.tsx
var XJ = /*#__PURE__*/ m("<svg><path d=\"M4.5 17.5C5.72 20.35 8.7 22 12 22a8 8 0 1 0-7.94-9\"></svg>", !1, !0, !1), ZJ = /*#__PURE__*/ m("<svg><path d=\"M9 17H4.5a.5.5 0 0 0-.5.5V22\"></svg>", !1, !0, !1), QJ = /*#__PURE__*/ m("<svg><path d=\"M10 2h4\"></svg>", !1, !0, !1), $J = /*#__PURE__*/ m("<svg><path d=\"M12 14v-4\"></svg>", !1, !0, !1);
function eY(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			XJ(),
			ZJ(),
			QJ(),
			$J()
		];
	} }));
}
eY.displayName = "TimerReset";
//#endregion
//#region src/icons/timer.tsx
var tY = /*#__PURE__*/ m("<svg><circle cx=12 cy=14 r=8></svg>", !1, !0, !1), nY = /*#__PURE__*/ m("<svg><path d=\"M10 2h4\"></svg>", !1, !0, !1), rY = /*#__PURE__*/ m("<svg><path d=\"m12 14 3-3\"></svg>", !1, !0, !1);
function iY(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			tY(),
			nY(),
			rY()
		];
	} }));
}
iY.displayName = "Timer";
//#endregion
//#region src/icons/trash-2.tsx
var aY = /*#__PURE__*/ m("<svg><path d=\"M3 6h2m0 0h3M5 6v14c0 1.1.9 2 2 2h10a2 2 0 0 0 2-2V6m2 0h-2m0 0h-3M8 6V4c0-1.1.9-2 2-2h4a2 2 0 0 1 2 2v2M8 6h8\"></svg>", !1, !0, !1), oY = /*#__PURE__*/ m("<svg><path d=\"M10 11v6\"></svg>", !1, !0, !1), sY = /*#__PURE__*/ m("<svg><path d=\"M14 11v6\"></svg>", !1, !0, !1);
function cY(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			aY(),
			oY(),
			sY()
		];
	} }));
}
cY.displayName = "Trash2";
//#endregion
//#region src/icons/trash.tsx
var lY = /*#__PURE__*/ m("<svg><path d=\"M3 6h2m16 0h-2M8 6V4c0-1.1.9-2 2-2h4a2 2 0 0 1 2 2v2M8 6h8M8 6H5m11 0h3M5 6v14c0 1.1.9 2 2 2h10a2 2 0 0 0 2-2V6\"></svg>", !1, !0, !1);
function uY(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return lY();
	} }));
}
uY.displayName = "Trash";
//#endregion
//#region src/icons/trophy.tsx
var dY = /*#__PURE__*/ m("<svg><path d=\"M12 15a6 6 0 0 1-6-6V3a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v6a6 6 0 0 1-6 6\"></svg>", !1, !0, !1), fY = /*#__PURE__*/ m("<svg><path d=\"M18 4h1.5a2.5 2.5 0 0 1 0 5H18\"></svg>", !1, !0, !1), pY = /*#__PURE__*/ m("<svg><path d=\"M6 4H4.5a2.5 2.5 0 0 0 0 5H6\"></svg>", !1, !0, !1), mY = /*#__PURE__*/ m("<svg><path d=\"M4 22h16\"></svg>", !1, !0, !1), hY = /*#__PURE__*/ m("<svg><path d=\"M7 22v-2.5c0-.83.67-1.5 1.5-1.5s1.5-.67 1.5-1.5V15\"></svg>", !1, !0, !1), gY = /*#__PURE__*/ m("<svg><path d=\"M17 22v-2.5c0-.83-.67-1.5-1.5-1.5a1.5 1.5 0 0 1-1.5-1.5V15\"></svg>", !1, !0, !1);
function _Y(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			dY(),
			fY(),
			pY(),
			mY(),
			hY(),
			gY()
		];
	} }));
}
_Y.displayName = "Trophy";
//#endregion
//#region src/icons/truck-electric.tsx
var vY = /*#__PURE__*/ m("<svg><path d=\"M7 20a2 2 0 1 0 0-4 2 2 0 0 0 0 4\"></svg>", !1, !0, !1), yY = /*#__PURE__*/ m("<svg><path d=\"M17 20a2 2 0 1 0 0-4 2 2 0 0 0 0 4\"></svg>", !1, !0, !1), bY = /*#__PURE__*/ m("<svg><path d=\"M5 18H4a2 2 0 0 1-2-2v-5m12 7V6a2 2 0 0 0-2-2H8\"></svg>", !1, !0, !1), xY = /*#__PURE__*/ m("<svg><path d=\"M4 2 2.13 5.74c-.05.1.04.2.14.17l2.51-.84c.1-.03.18.06.16.15L4 8.5\"></svg>", !1, !0, !1), SY = /*#__PURE__*/ m("<svg><path d=\"M9 18h6\"></svg>", !1, !0, !1), CY = /*#__PURE__*/ m("<svg><path d=\"M19 18h1a2 2 0 0 0 2-2v-3.54a2 2 0 0 0-.65-1.47l-3.78-3.46A2 2 0 0 0 16.22 7H14\"></svg>", !1, !0, !1);
function wY(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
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
			bY(),
			xY(),
			SY(),
			CY()
		];
	} }));
}
wY.displayName = "TruckElectric";
//#endregion
//#region src/icons/truck.tsx
var TY = /*#__PURE__*/ m("<svg><circle cx=7 cy=18 r=2></svg>", !1, !0, !1), EY = /*#__PURE__*/ m("<svg><circle cx=17 cy=18 r=2></svg>", !1, !0, !1), DY = /*#__PURE__*/ m("<svg><path d=\"M5 18H4a2 2 0 0 1-2-2V6c0-1.1.9-2 2-2h8a2 2 0 0 1 2 2v12\"></svg>", !1, !0, !1), OY = /*#__PURE__*/ m("<svg><path d=\"M9 18h6\"></svg>", !1, !0, !1), kY = /*#__PURE__*/ m("<svg><path d=\"M19 18h1a2 2 0 0 0 2-2v-3.54a2 2 0 0 0-.65-1.47l-3.78-3.46A2 2 0 0 0 16.22 7H14\"></svg>", !1, !0, !1);
function AY(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			TY(),
			EY(),
			DY(),
			OY(),
			kY()
		];
	} }));
}
AY.displayName = "Truck";
//#endregion
//#region src/icons/tv.tsx
var jY = /*#__PURE__*/ m("<svg><rect width=20 height=15 x=2 y=7 rx=3></svg>", !1, !0, !1), MY = /*#__PURE__*/ m("<svg><path d=\"m8 2 4 5\"></svg>", !1, !0, !1), NY = /*#__PURE__*/ m("<svg><path d=\"m16 2-4 5\"></svg>", !1, !0, !1);
function PY(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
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
			NY()
		];
	} }));
}
PY.displayName = "Tv";
//#endregion
//#region src/icons/undo-2.tsx
var FY = /*#__PURE__*/ m("<svg><path d=\"M4 9h10.5a5.5 5.5 0 1 1 0 11H12\"></svg>", !1, !0, !1), IY = /*#__PURE__*/ m("<svg><path d=\"M9 4 4.14 8.86a.2.2 0 0 0 0 .28L9 14\"></svg>", !1, !0, !1);
function LY(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [FY(), IY()];
	} }));
}
LY.displayName = "Undo2";
//#endregion
//#region src/icons/unlink.tsx
var RY = /*#__PURE__*/ m("<svg><path d=\"m16.46 20.21.68 2.13\"></svg>", !1, !0, !1), zY = /*#__PURE__*/ m("<svg><path d=\"m3.93 7.3-2.11-.75\"></svg>", !1, !0, !1), BY = /*#__PURE__*/ m("<svg><path d=\"m19.68 17.09 2.1.74\"></svg>", !1, !0, !1), VY = /*#__PURE__*/ m("<svg><path d=\"m7.15 4.17-.68-2.13\"></svg>", !1, !0, !1), HY = /*#__PURE__*/ m("<svg><path d=\"M12.95 4.46a5 5 0 1 1 7.07 7.08l-2.83 2.82a5 5 0 0 1-7.07 0\"></svg>", !1, !0, !1), UY = /*#__PURE__*/ m("<svg><path d=\"M11.54 20.02a5 5 0 1 1-7.08-7.07l2.83-2.83a5 5 0 0 1 7.07 0\"></svg>", !1, !0, !1);
function WY(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			RY(),
			zY(),
			BY(),
			VY(),
			HY(),
			UY()
		];
	} }));
}
WY.displayName = "Unlink";
//#endregion
//#region src/icons/upload.tsx
var GY = /*#__PURE__*/ m("<svg><path d=\"M3 14v5c0 1.1.9 2 2 2h14a2 2 0 0 0 2-2v-5\"></svg>", !1, !0, !1), KY = /*#__PURE__*/ m("<svg><path d=\"m7 8 4.65-4.65c.2-.2.5-.2.7 0L17 8\"></svg>", !1, !0, !1), qY = /*#__PURE__*/ m("<svg><path d=\"M12 4v11\"></svg>", !1, !0, !1);
function JY(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			GY(),
			KY(),
			qY()
		];
	} }));
}
JY.displayName = "Upload";
//#endregion
//#region src/icons/user-check.tsx
var YY = /*#__PURE__*/ m("<svg><circle cx=10 cy=8 r=5></svg>", !1, !0, !1), XY = /*#__PURE__*/ m("<svg><path d=\"M15 14.75A8 8 0 0 0 2 21\"></svg>", !1, !0, !1), ZY = /*#__PURE__*/ m("<svg><path d=\"m16 19.33 1.6 1.34a.5.5 0 0 0 .72-.07L22 16\"></svg>", !1, !0, !1);
function QY(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			YY(),
			XY(),
			ZY()
		];
	} }));
}
QY.displayName = "UserCheck";
//#endregion
//#region src/icons/user-cog.tsx
var $Y = /*#__PURE__*/ m("<svg><path d=\"M12 13a5 5 0 1 0 0-10 5 5 0 0 0 0 10\"></svg>", !1, !0, !1), eX = /*#__PURE__*/ m("<svg><path d=\"M15.15 13.64A8 8 0 0 0 4 21\"></svg>", !1, !0, !1), tX = /*#__PURE__*/ m("<svg><circle cx=19 cy=19 r=2></svg>", !1, !0, !1), nX = /*#__PURE__*/ m("<svg><path d=\"M19 16v1\"></svg>", !1, !0, !1), rX = /*#__PURE__*/ m("<svg><path d=\"M19 21v1\"></svg>", !1, !0, !1), iX = /*#__PURE__*/ m("<svg><path d=\"M16 19h1\"></svg>", !1, !0, !1), aX = /*#__PURE__*/ m("<svg><path d=\"M21 19h1\"></svg>", !1, !0, !1), oX = /*#__PURE__*/ m("<svg><path d=\"m17 17 .5.5\"></svg>", !1, !0, !1), sX = /*#__PURE__*/ m("<svg><path d=\"m20.5 20.5.5.5\"></svg>", !1, !0, !1), cX = /*#__PURE__*/ m("<svg><path d=\"m17 21 .5-.5\"></svg>", !1, !0, !1), lX = /*#__PURE__*/ m("<svg><path d=\"m20.5 17.5.5-.5\"></svg>", !1, !0, !1);
function uX(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			$Y(),
			eX(),
			tX(),
			nX(),
			rX(),
			iX(),
			aX(),
			oX(),
			sX(),
			cX(),
			lX()
		];
	} }));
}
uX.displayName = "UserCog";
//#endregion
//#region src/icons/user-lock.tsx
var dX = /*#__PURE__*/ m("<svg><path d=\"M11 12a5 5 0 1 0 0-10 5 5 0 0 0 0 10\"></svg>", !1, !0, !1), fX = /*#__PURE__*/ m("<svg><path d=\"M14.15 12.64A8 8 0 0 0 3 20\"></svg>", !1, !0, !1), pX = /*#__PURE__*/ m("<svg><path d=\"M21.61 18H15.4c-.22 0-.39.16-.39.36v3.28c0 .2.17.36.39.36h6.22c.22 0 .39-.16.39-.36v-3.28c0-.2-.17-.36-.39-.36Z\"></svg>", !1, !0, !1), mX = /*#__PURE__*/ m("<svg><path d=\"M17 18v-1.33c0-.92.67-1.67 1.5-1.67s1.5.75 1.5 1.67V18\"></svg>", !1, !0, !1);
function hX(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			dX(),
			fX(),
			pX(),
			mX()
		];
	} }));
}
hX.displayName = "UserLock";
//#endregion
//#region src/icons/user-minus.tsx
var gX = /*#__PURE__*/ m("<svg><path d=\"M12 13a5 5 0 1 0 0-10 5 5 0 0 0 0 10\"></svg>", !1, !0, !1), _X = /*#__PURE__*/ m("<svg><path d=\"M15.15 13.64A8 8 0 0 0 4 21\"></svg>", !1, !0, !1), vX = /*#__PURE__*/ m("<svg><path d=\"M16 19h6\"></svg>", !1, !0, !1);
function yX(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			gX(),
			_X(),
			vX()
		];
	} }));
}
yX.displayName = "UserMinus";
//#endregion
//#region src/icons/user-plus.tsx
var bX = /*#__PURE__*/ m("<svg><path d=\"M12 13a5 5 0 1 0 0-10 5 5 0 0 0 0 10\"></svg>", !1, !0, !1), xX = /*#__PURE__*/ m("<svg><path d=\"M15.15 13.64A8 8 0 0 0 4 21\"></svg>", !1, !0, !1), SX = /*#__PURE__*/ m("<svg><path d=\"M16 19h6\"></svg>", !1, !0, !1), CX = /*#__PURE__*/ m("<svg><path d=\"M19 16v6\"></svg>", !1, !0, !1);
function wX(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			bX(),
			xX(),
			SX(),
			CX()
		];
	} }));
}
wX.displayName = "UserPlus";
//#endregion
//#region src/icons/user-search.tsx
var TX = /*#__PURE__*/ m("<svg><path d=\"M12 13a5 5 0 1 0 0-10 5 5 0 0 0 0 10\"></svg>", !1, !0, !1), EX = /*#__PURE__*/ m("<svg><path d=\"M15.15 13.64A8 8 0 0 0 4 21\"></svg>", !1, !0, !1), DX = /*#__PURE__*/ m("<svg><circle cx=19 cy=19 r=2></svg>", !1, !0, !1), OX = /*#__PURE__*/ m("<svg><path d=\"M20.5 20.5 22 22\"></svg>", !1, !0, !1);
function kX(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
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
			OX()
		];
	} }));
}
kX.displayName = "UserSearch";
//#endregion
//#region src/icons/user-x.tsx
var AX = /*#__PURE__*/ m("<svg><path d=\"M12 13a5 5 0 1 0 0-10 5 5 0 0 0 0 10\"></svg>", !1, !0, !1), jX = /*#__PURE__*/ m("<svg><path d=\"M15.15 13.64A8 8 0 0 0 4 21\"></svg>", !1, !0, !1), MX = /*#__PURE__*/ m("<svg><path d=\"m17 17 5 5\"></svg>", !1, !0, !1), NX = /*#__PURE__*/ m("<svg><path d=\"m17 22 5-5\"></svg>", !1, !0, !1);
function PX(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			AX(),
			jX(),
			MX(),
			NX()
		];
	} }));
}
PX.displayName = "UserX";
//#endregion
//#region src/icons/user.tsx
var FX = /*#__PURE__*/ m("<svg><circle cx=12 cy=8 r=5></svg>", !1, !0, !1), IX = /*#__PURE__*/ m("<svg><path d=\"M20 21a8 8 0 1 0-16 0\"></svg>", !1, !0, !1);
function LX(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [FX(), IX()];
	} }));
}
LX.displayName = "User";
//#endregion
//#region src/icons/users-shield.tsx
var RX = /*#__PURE__*/ m("<svg><path d=\"M11 12a5 5 0 1 0 0-10 5 5 0 0 0 0 10\"></svg>", !1, !0, !1), zX = /*#__PURE__*/ m("<svg><path d=\"M14.15 12.64A8 8 0 0 0 3 20\"></svg>", !1, !0, !1), BX = /*#__PURE__*/ m("<svg><path d=\"M16 16.12q0-.08.09-.08c.91 0 1.8-.29 2.54-.8l.3-.22q.07-.04.14 0l.3.21c.73.52 1.63.8 2.54.8q.08 0 .09.09v2.36A3.7 3.7 0 0 1 19 22a3.7 3.7 0 0 1-3-3.52z\"></svg>", !1, !0, !1);
function VX(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			RX(),
			zX(),
			BX()
		];
	} }));
}
VX.displayName = "UsersShield";
//#endregion
//#region src/icons/users.tsx
var HX = /*#__PURE__*/ m("<svg><circle cx=10 cy=8 r=5></svg>", !1, !0, !1), UX = /*#__PURE__*/ m("<svg><path d=\"M18 21a8 8 0 1 0-16 0\"></svg>", !1, !0, !1), WX = /*#__PURE__*/ m("<svg><path d=\"M18 4c.83 1.33 2 4.9 0 8.5\"></svg>", !1, !0, !1), GX = /*#__PURE__*/ m("<svg><path d=\"M18 12.5c1.5 1.33 4.4 4.9 4 8.5\"></svg>", !1, !0, !1);
function KX(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			HX(),
			UX(),
			WX(),
			GX()
		];
	} }));
}
KX.displayName = "Users";
//#endregion
//#region src/icons/van.tsx
var qX = /*#__PURE__*/ m("<svg><path d=\"M7 20a2 2 0 1 0 0-4 2 2 0 0 0 0 4\"></svg>", !1, !0, !1), JX = /*#__PURE__*/ m("<svg><path d=\"M17 20a2 2 0 1 0 0-4 2 2 0 0 0 0 4\"></svg>", !1, !0, !1), YX = /*#__PURE__*/ m("<svg><path d=\"M5 18H4c-1.1 0-2-.77-2-1.71V7.7C2 6.77 2.9 6 4 6h11.56a2 2 0 0 1 1.9 1.37L19 12\"></svg>", !1, !0, !1), XX = /*#__PURE__*/ m("<svg><path d=\"M9 18h6\"></svg>", !1, !0, !1), ZX = /*#__PURE__*/ m("<svg><path d=\"M19.55 18H20a2 2 0 0 0 2-2v-.7a3 3 0 0 0-.83-2.08l-.28-.3a3 3 0 0 0-2.17-.92H14a1 1 0 0 1-1-1V6\"></svg>", !1, !0, !1);
function QX(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			qX(),
			JX(),
			YX(),
			XX(),
			ZX()
		];
	} }));
}
QX.displayName = "Van";
//#endregion
//#region src/icons/video-camera.tsx
var $X = /*#__PURE__*/ m("<svg><path d=\"M14.21 7H4.8a.77.77 0 0 0-.79.75v7.5c0 .41.35.75.79.75h9.42c.44 0 .79-.34.79-.75v-7.5a.77.77 0 0 0-.79-.75Z\"></svg>", !1, !0, !1), eZ = /*#__PURE__*/ m("<svg><path d=\"m15 12.1 3.7 1.8c.56.27 1.3-.02 1.3-.5V9.6c0-.48-.74-.77-1.3-.5L15 10.9\"></svg>", !1, !0, !1), tZ = /*#__PURE__*/ m("<svg><path d=\"m7 21 2.14-3.57a1 1 0 0 1 1.72 0L13 21\"></svg>", !1, !0, !1), nZ = /*#__PURE__*/ m("<svg><circle cx=6.5 cy=3.5 r=1.5></svg>", !1, !0, !1), rZ = /*#__PURE__*/ m("<svg><circle cx=11.5 cy=3.5 r=1.5></svg>", !1, !0, !1);
function iZ(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			$X(),
			eZ(),
			tZ(),
			nZ(),
			rZ()
		];
	} }));
}
iZ.displayName = "VideoCamera";
//#endregion
//#region src/icons/video.tsx
var aZ = /*#__PURE__*/ m("<svg><rect width=14 height=12 x=2 y=6 rx=1></svg>", !1, !0, !1), oZ = /*#__PURE__*/ m("<svg><path d=\"m16 13 4.45 2.96a1 1 0 0 0 1.55-.83V8.87a1 1 0 0 0-1.55-.83L16 11\"></svg>", !1, !0, !1);
function sZ(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [aZ(), oZ()];
	} }));
}
sZ.displayName = "Video";
//#endregion
//#region src/icons/volume-1.tsx
var cZ = /*#__PURE__*/ m("<svg><path d=\"M2 15.57V8.43a1 1 0 0 1 1-1h4.21a1 1 0 0 0 .62-.21l3.36-2.6a.5.5 0 0 1 .81.4V19.1a.5.5 0 0 1-.76.43l-4.55-2.81a1 1 0 0 0-.53-.15H3a1 1 0 0 1-1-1\"></svg>", !1, !0, !1), lZ = /*#__PURE__*/ m("<svg><path d=\"M17 7c1.17 1.33 2.8 5.2 0 10\"></svg>", !1, !0, !1);
function uZ(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [cZ(), lZ()];
	} }));
}
uZ.displayName = "Volume1";
//#endregion
//#region src/icons/volume-2.tsx
var dZ = /*#__PURE__*/ m("<svg><path d=\"M2 15V9a1 1 0 0 1 1-1h3.67a1 1 0 0 0 .6-.2l2.93-2.2a.5.5 0 0 1 .8.4v12.12a.5.5 0 0 1-.76.43l-4-2.4a1 1 0 0 0-.52-.15H3a1 1 0 0 1-1-1\"></svg>", !1, !0, !1), fZ = /*#__PURE__*/ m("<svg><path d=\"M16 9c.83 1 2 3.6 0 6\"></svg>", !1, !0, !1), pZ = /*#__PURE__*/ m("<svg><path d=\"M19 5c2.33 2.33 5.6 8.4 0 14\"></svg>", !1, !0, !1);
function mZ(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			dZ(),
			fZ(),
			pZ()
		];
	} }));
}
mZ.displayName = "Volume2";
//#endregion
//#region src/icons/volume-off.tsx
var hZ = /*#__PURE__*/ m("<svg><path d=\"M7 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.72a1 1 0 0 1 .52.14l4 2.4a.5.5 0 0 0 .76-.42V12\"></svg>", !1, !0, !1), gZ = /*#__PURE__*/ m("<svg><path d=\"m10 5.75.2-.15a.5.5 0 0 1 .8.4v1\"></svg>", !1, !0, !1), _Z = /*#__PURE__*/ m("<svg><path d=\"M16 9a5 5 0 0 1 1.08 3.5\"></svg>", !1, !0, !1), vZ = /*#__PURE__*/ m("<svg><path d=\"M19 5c1.92 1.92 4.47 6.37 2.2 11\"></svg>", !1, !0, !1), yZ = /*#__PURE__*/ m("<svg><path d=\"m2 2 20 20\"></svg>", !1, !0, !1);
function bZ(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			hZ(),
			gZ(),
			_Z(),
			vZ(),
			yZ()
		];
	} }));
}
bZ.displayName = "VolumeOff";
//#endregion
//#region src/icons/volume-x.tsx
var xZ = /*#__PURE__*/ m("<svg><path d=\"M2 15.57V8.43a1 1 0 0 1 1-1h4.21a1 1 0 0 0 .62-.21l3.36-2.6a.5.5 0 0 1 .81.4V19.1a.5.5 0 0 1-.76.43l-4.55-2.81a1 1 0 0 0-.53-.15H3a1 1 0 0 1-1-1\"></svg>", !1, !0, !1), SZ = /*#__PURE__*/ m("<svg><path d=\"m16 9 6 6\"></svg>", !1, !0, !1), CZ = /*#__PURE__*/ m("<svg><path d=\"m22 9-6 6\"></svg>", !1, !0, !1);
function wZ(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			xZ(),
			SZ(),
			CZ()
		];
	} }));
}
wZ.displayName = "VolumeX";
//#endregion
//#region src/icons/volume.tsx
var TZ = /*#__PURE__*/ m("<svg><path d=\"M2 15.57V8.43a1 1 0 0 1 1-1h4.21a1 1 0 0 0 .62-.21l3.36-2.6a.5.5 0 0 1 .81.4V19.1a.5.5 0 0 1-.76.43l-4.55-2.81a1 1 0 0 0-.53-.15H3a1 1 0 0 1-1-1\"></svg>", !1, !0, !1);
function EZ(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return TZ();
	} }));
}
EZ.displayName = "Volume";
//#endregion
//#region src/icons/wallet-cards.tsx
var DZ = /*#__PURE__*/ m("<svg><path d=\"M21 9H5a2 2 0 1 1 0-4h4\"></svg>", !1, !0, !1), OZ = /*#__PURE__*/ m("<svg><path d=\"M21 13V9\"></svg>", !1, !0, !1), kZ = /*#__PURE__*/ m("<svg><path d=\"M21 16.63V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7\"></svg>", !1, !0, !1), AZ = /*#__PURE__*/ m("<svg><path d=\"M17 15c0-1.1.9-2 2-2h2.93q.06 0 .07.07v3.86q0 .06-.07.07H19a2 2 0 0 1-2-2\"></svg>", !1, !0, !1), jZ = /*#__PURE__*/ m("<svg><path d=\"m18.5 9.04.26-.26a2 2 0 0 0 0-2.83l-3.53-3.54a2 2 0 0 0-2.83 0L5.8 9\"></svg>", !1, !0, !1), MZ = /*#__PURE__*/ m("<svg><path d=\"m10.59 9.17 5.65-5.66\"></svg>", !1, !0, !1);
function NZ(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			DZ(),
			OZ(),
			kZ(),
			AZ(),
			jZ(),
			MZ()
		];
	} }));
}
NZ.displayName = "WalletCards";
//#endregion
//#region src/icons/wallet.tsx
var PZ = /*#__PURE__*/ m("<svg><path d=\"M21 7h-3m0 0H5a2 2 0 1 1 0-4h11a2 2 0 0 1 2 2z\"></svg>", !1, !0, !1), FZ = /*#__PURE__*/ m("<svg><path d=\"M21 12V7\"></svg>", !1, !0, !1), IZ = /*#__PURE__*/ m("<svg><path d=\"M21 16v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5\"></svg>", !1, !0, !1), LZ = /*#__PURE__*/ m("<svg><path d=\"M17 14c0-1.1.9-2 2-2h2.93q.06 0 .07.07v3.86q0 .06-.07.07H19a2 2 0 0 1-2-2\"></svg>", !1, !0, !1);
function RZ(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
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
			LZ()
		];
	} }));
}
RZ.displayName = "Wallet";
//#endregion
//#region src/icons/wand-sparkles.tsx
var zZ = /*#__PURE__*/ m("<svg><rect width=4 height=25.5 x=19.53 y=1.5 rx=1 transform=\"rotate(45 19.53 1.5)\"></svg>", !1, !0, !1), BZ = /*#__PURE__*/ m("<svg><path d=\"m13 9 2 2\"></svg>", !1, !0, !1), VZ = /*#__PURE__*/ m("<svg><path d=\"M19 14v4\"></svg>", !1, !0, !1), HZ = /*#__PURE__*/ m("<svg><path d=\"M5 6v4\"></svg>", !1, !0, !1), UZ = /*#__PURE__*/ m("<svg><path d=\"M17 16h4\"></svg>", !1, !0, !1), WZ = /*#__PURE__*/ m("<svg><path d=\"M3 8h4\"></svg>", !1, !0, !1), GZ = /*#__PURE__*/ m("<svg><path d=\"M11 2v2\"></svg>", !1, !0, !1), KZ = /*#__PURE__*/ m("<svg><path d=\"M10 3h2\"></svg>", !1, !0, !1);
function qZ(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			zZ(),
			BZ(),
			VZ(),
			HZ(),
			UZ(),
			WZ(),
			GZ(),
			KZ()
		];
	} }));
}
qZ.displayName = "WandSparkles";
//#endregion
//#region src/icons/wand.tsx
var JZ = /*#__PURE__*/ m("<svg><path d=\"m12 12-9 9\"></svg>", !1, !0, !1), YZ = /*#__PURE__*/ m("<svg><path d=\"M10 9H8\"></svg>", !1, !0, !1), XZ = /*#__PURE__*/ m("<svg><path d=\"m12 6-1-1\"></svg>", !1, !0, !1), ZZ = /*#__PURE__*/ m("<svg><path d=\"M15 4V2\"></svg>", !1, !0, !1), QZ = /*#__PURE__*/ m("<svg><path d=\"M20 9h2\"></svg>", !1, !0, !1), $Z = /*#__PURE__*/ m("<svg><path d=\"M15 14v2\"></svg>", !1, !0, !1), eQ = /*#__PURE__*/ m("<svg><path d=\"m18 12 1 1\"></svg>", !1, !0, !1), tQ = /*#__PURE__*/ m("<svg><path d=\"m18 6 1-1\"></svg>", !1, !0, !1), nQ = /*#__PURE__*/ m("<svg><circle cx=15 cy=9 r=0.5></svg>", !1, !0, !1);
function rQ(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			JZ(),
			YZ(),
			XZ(),
			ZZ(),
			QZ(),
			$Z(),
			eQ(),
			tQ(),
			nQ()
		];
	} }));
}
rQ.displayName = "Wand";
//#endregion
//#region src/icons/wifi-off.tsx
var iQ = /*#__PURE__*/ m("<svg><path d=\"M5 13a9.7 9.7 0 0 1 5-2.8\"></svg>", !1, !0, !1), aQ = /*#__PURE__*/ m("<svg><path d=\"M17 11.53q1 .6 2 1.47\"></svg>", !1, !0, !1), oQ = /*#__PURE__*/ m("<svg><path d=\"M9 16a5 5 0 0 1 6 0\"></svg>", !1, !0, !1), sQ = /*#__PURE__*/ m("<svg><path d=\"M2 9c.9-.92 2.27-1.95 4-2.73\"></svg>", !1, !0, !1), cQ = /*#__PURE__*/ m("<svg><path d=\"M11 5.02c3.25-.18 7.05.78 11 3.98\"></svg>", !1, !0, !1), lQ = /*#__PURE__*/ m("<svg><path d=\"m2 2 20 20\"></svg>", !1, !0, !1);
function uQ(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			iQ(),
			aQ(),
			oQ(),
			sQ(),
			cQ(),
			lQ()
		];
	} }));
}
uQ.displayName = "WifiOff";
//#endregion
//#region src/icons/wifi.tsx
var dQ = /*#__PURE__*/ m("<svg><path d=\"M5 13c2.06-2.26 7.74-5.43 14 0\"></svg>", !1, !0, !1), fQ = /*#__PURE__*/ m("<svg><path d=\"M9 16a5 5 0 0 1 6 0\"></svg>", !1, !0, !1), pQ = /*#__PURE__*/ m("<svg><path d=\"M2 9c2.94-3.02 11.06-7.24 20 0\"></svg>", !1, !0, !1);
function mQ(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			dQ(),
			fQ(),
			pQ()
		];
	} }));
}
mQ.displayName = "Wifi";
//#endregion
//#region src/icons/window-restore.tsx
var hQ = /*#__PURE__*/ m("<svg><rect width=14 height=14 x=2 y=8 rx=1></svg>", !1, !0, !1), gQ = /*#__PURE__*/ m("<svg><path d=\"M8 4V3a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1h-1\"></svg>", !1, !0, !1);
function _Q(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [hQ(), gQ()];
	} }));
}
_Q.displayName = "WindowRestore";
//#endregion
//#region src/icons/wrench.tsx
var vQ = /*#__PURE__*/ m("<svg><path d=\"m10.5 10.5-5.72 5.72a1.98 1.98 0 0 0 2.75 2.85l5.97-5.57\"></svg>", !1, !0, !1), yQ = /*#__PURE__*/ m("<svg><path d=\"m18 2.5-2.86 3.22a1.82 1.82 0 0 0 2.65 2.5L21 5\"></svg>", !1, !0, !1), bQ = /*#__PURE__*/ m("<svg><path d=\"M18 2.5a4 4 0 0 0-2-.5 6 6 0 0 0-5.5 8.4\"></svg>", !1, !0, !1), xQ = /*#__PURE__*/ m("<svg><path d=\"M21 5c.56.91 1 1.85 1 3a6 6 0 0 1-8.4 5.5\"></svg>", !1, !0, !1);
function SQ(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [
			vQ(),
			yQ(),
			bQ(),
			xQ()
		];
	} }));
}
SQ.displayName = "Wrench";
//#endregion
//#region src/icons/x.tsx
var CQ = /*#__PURE__*/ m("<svg><path d=\"m6 6 12 12\"></svg>", !1, !0, !1), wQ = /*#__PURE__*/ m("<svg><path d=\"M18 6 6 18\"></svg>", !1, !0, !1);
function TQ(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return [CQ(), wQ()];
	} }));
}
TQ.displayName = "X";
//#endregion
//#region src/icons/zap-off.tsx
var EQ = /*#__PURE__*/ m("<svg><path d=\"m18.48 12 1.8-2.1a.5.5 0 0 0-.37-.83h-4.66a.5.5 0 0 1-.5-.52l.2-6.2a.5.5 0 0 0-.86-.36L11.3 5\"></svg>", !1, !0, !1), DQ = /*#__PURE__*/ m("<svg><path d=\"m8 8.55-4.23 4.63a.5.5 0 0 0 .37.84h5.1a.5.5 0 0 1 .5.54l-.6 6.9a.5.5 0 0 0 .87.37l5.45-6.33\"></svg>", !1, !0, !1), OQ = /*#__PURE__*/ m("<svg><path d=\"m2 2 20 20\"></svg>", !1, !0, !1);
function kQ(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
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
			OQ()
		];
	} }));
}
kQ.displayName = "ZapOff";
//#endregion
//#region src/icons/zap.tsx
var AQ = /*#__PURE__*/ m("<svg><path d=\"M14.09 1.99a.5.5 0 0 1 .86.36l-.2 6.2a.5.5 0 0 0 .5.52h4.66c.43 0 .66.5.38.83L10 21.83a.5.5 0 0 1-.88-.37l.6-6.9a.5.5 0 0 0-.5-.54H4.14a.5.5 0 0 1-.37-.84z\"></svg>", !1, !0, !1);
function jQ(t) {
	return e(S, n({
		get size() {
			return t.size ?? 24;
		},
		get color() {
			return t.color ?? "currentColor";
		},
		get strokeWidth() {
			return t.strokeWidth ?? 2;
		}
	}, t, { get children() {
		return AQ();
	} }));
}
jQ.displayName = "Zap";
//#endregion
export { C as Activity, w as Alert, T as Anchor, E as Angry, D as Annoyed, O as Anvil, k as AreaChart, P as ArrowDown, A as ArrowDownFromLine, j as ArrowDownLeft, M as ArrowDownRight, N as ArrowDownToLine, L as ArrowLeft, F as ArrowLeftFromLine, I as ArrowLeftToLine, B as ArrowRight, R as ArrowRightFromLine, z as ArrowRightToLine, V as ArrowUpFromLine, H as ArrowUpLeft, U as ArrowUpRight, W as ArrowUpToLine, G as Atom, K as Axe, q as Backpack, J as Badge, Y as Banana, X as BarChart, Q as Barcode, Z as BarcodeRead, tn as Baseline, Sn as Battery, on as BatteryCharging, un as BatteryLow, hn as BatteryMedium, yn as BatteryWarning, En as Beaker, Fn as Bean, Mn as BeanOff, Vn as Beer, er as Bell, Kn as BellOff, Zn as BellRing, sr as Binoculars, mr as Bird, yr as Bitcoin, Sr as Blend, Tr as Blocks, zr as Bluetooth, kr as BluetoothConnected, Pr as BluetoothOff, Lr as BluetoothSearching, Hr as Bolt, Gr as Bomb, _i as Book, Jr as BookBookmark, Zr as BookCopy, di as BookOpen, ti as BookOpenCheck, ci as BookOpenText, hi as BookUp, Ni as Bookmark, bi as BookmarkCheck, Ci as BookmarkMinus, Di as BookmarkPlus, ji as BookmarkX, Vi as BoomBox, ua as Bot, Ji as BotOff, ra as BotSmile, ma as Box, wa as Boxes, Da as Braces, Ha as BrainCircuit, io as BrainCog, mo as BrickWall, Mo as Briefcase, So as BriefcaseConveyorBelt, ko as BriefcaseMedical, zo as Brush, ms as Bug, Xo as BugOff, as as BugPlay, bs as Building, Os as Cable, Ns as CakeSlice, Us as Calculator, Rs as Calculator2, vl as Calendar, Ys as CalendarCheck, nc as CalendarClock, pc as CalendarDays, yc as CalendarHeart, jc as CalendarMinus, Tc as CalendarMinus2, Gc as CalendarPlus, Rc as CalendarPlus2, $c as CalendarRange, ol as CalendarSearch, pl as CalendarX, wl as Candy, Dl as Cannabis, zl as Captions, Nl as CaptionsOff, ql as CarFront, nu as CarTaxiFront, su as Caravan, fu as Carrot, vu as CassetteTape, wu as Castle, Ou as Cat, Bu as Cctv, Fu as CctvOff, Ju as ChartCandlestick, $u as ChartGantt, nd as ChartLine, ud as ChartNetwork, vd as ChartQuadrant, Td as ChartScatter, Od as ChartSpline, Ld as Chat, Nd as ChatBubbleLeftRight, Hd as Check, Bd as CheckCheck, qd as ChefHat, $d as Cherry, tf as ChevronDown, rf as ChevronLeft, of as ChevronRight, cf as ChevronUp, mf as ChevronsDown, df as ChevronsDownUp, bf as ChevronsLeft, _f as ChevronsLeftRight, Cf as ChevronsRight, kf as ChevronsUp, Ef as ChevronsUpDown, Hf as Cigarette, If as CigaretteOff, vh as Circle, Kf as CircleArrowDown, Xf as CircleArrowLeft, ep as CircleArrowOutUpLeft, ip as CircleArrowOutUpRight, cp as CircleArrowRight, fp as CircleArrowUp, vp as CircleCheck, hp as CircleCheckBig, xp as CircleChevronDown, wp as CircleChevronLeft, Dp as CircleChevronRight, Ap as CircleChevronUp, Pp as CircleDollarSign, Bp as CircleDot, Lp as CircleDotDashed, Wp as CircleEqual, Qp as CircleFadingArrowUp, om as CircleFadingPlus, um as CircleGauge, pm as CircleLetterC, Sm as CircleLetterP, ym as CircleLetterPOff, Tm as CircleMinus, km as CirclePause, Mm as CirclePercent, zm as CirclePile, Hm as CirclePlay, Km as CirclePlus, Xm as CirclePower, $m as CircleQuestionMark, ah as CircleSlash, nh as CircleSlash2, ch as CircleStop, fh as CircleUser, gh as CircleX, Ch as Citrus, Ah as Clapperboard, Pg as Clipboard, Ph as ClipboardCheck, Bh as ClipboardCopy, Yh as ClipboardList, tg as ClipboardPaste, fg as ClipboardPen, sg as ClipboardPenLine, _g as ClipboardPlus, Cg as ClipboardType, Og as ClipboardX, zg as ClockArrowLeft, mv as Cloud, Xg as CloudCog, e_ as CloudDownload, c_ as CloudDrizzle, f_ as CloudFog, v_ as CloudHail, x_ as CloudLightning, k_ as CloudMoon, E_ as CloudMoonRain, N_ as CloudOff, U_ as CloudRain, R_ as CloudRainWind, K_ as CloudSnow, cv as CloudSun, tv as CloudSunRain, fv as CloudUpload, vv as Clover, xv as Club, Ov as Code, Tv as CodeXml, jv as CoffeeBean, Yv as Cog, Qv as Coin, sy as ColumnChart, ny as ColumnChartPlainIncreasing, uy as Columns2, my as Columns3, xy as Combine, Cy as Command, Ey as Compass, jy as Component, Iy as Computer, Vy as ConciergeBell, Wy as Cone, $y as Construction, db as Contact, ab as ContactRound, _b as Cookie, Sb as CookingPot, qb as Copy, Eb as CopyCheck, Ab as CopyMinus, Fb as CopyPlus, zb as CopySlash, Wb as CopyX, Xb as CornerDownLeft, $b as CornerDownRight, nx as CornerLeftDown, ax as CornerLeftUp, cx as CornerRightDown, dx as CornerRightUp, mx as CornerUpLeft, _x as CornerUpRight, pS as Cpu, Fx as Cpu2, Qx as CpuAi, _S as CreativeCommons, DS as CreditCard, xS as CreditCardDisabled, TS as CreditCardPlus, NS as Croissant, zS as Crosshair, qS as Crown, WS as Crown3, ZS as Cuboid, rC as Currency, oC as Cylinder, mC as Dam, RC as Database, xC as DatabaseBackup, OC as DatabaseSearch, PC as DatabaseZap, HC as Delete, KC as Dessert, QC as Diameter, uw as Diamond, tw as DiamondMinus, iw as DiamondPercent, cw as DiamondPlus, mw as Diff, _w as Disc, xw as Divide, Nw as Dna, Lw as DollarSign, Vw as Download, Ww as DraftBook, Xw as DraftingCompass, sT as Ear, rT as EarOff, uT as Equal, _T as Equalizer, bT as Eraser, wT as Euro, OT as ExternalLink, RT as Eye, PT as EyeClosed, VT as FastForward, BD as File, YT as FileCheck, GT as FileCheck2, eE as FileClock, uE as FileCode, aE as FileCodeCorner, hE as FileDiff, bE as FileInput, AE as FileJson, TE as FileJson2, FE as FileLock, UE as FileMinus, zE as FileMinus2, JE as FileOutput, iD as FilePlus, $E as FilePlus2, sD as FileQuestionMark, fD as FileSearch2, gD as FileSymlink, SD as FileText, DD as FileVolume, LD as FileX, MD as FileX2, JD as Film, rO as FingerPrint, aO as Flame, gO as FlaskConical, fO as FlaskConicalOff, sk as Folder, yO as FolderCheck, CO as FolderDown, EO as FolderHeart, AO as FolderLock, NO as FolderMinus, FO as FolderOpen, zO as FolderPlus, UO as FolderRoot, ZO as FolderSearch, qO as FolderSearch2, tk as FolderUp, ak as FolderX, fk as Frown, gk as GalleryHorizontal, bk as GalleryVertical, Tk as Gem, kk as GenericLayout, $ as Gift, Qk as GitBranch, Bk as GitBranchMinus, qk as GitBranchPlus, nA as GitCommitHorizontal, oA as GitCommitVertical, vA as GitCompare, pA as GitCompareArrows, wA as GitFork, kA as GitMerge, PA as GitPullRequest, lj as Globe, zA as GlobeCheck, GA as GlobeLock, $A as GlobeOff, aj as GlobeX, fj as GraduationCap, Oj as Grid2x2, vj as Grid2x2Plus, wj as Grid2x2X, Hj as Grid3x3, Ij as Grid3x3Plus, Gj as Hammer, Jj as Handbag, Zj as HardDrive, nM as Hashtag, cM as HatGlasses, uM as Headphones, bM as Heart, pM as HeartCrack, _M as HeartOff, CM as Home, kM as Hotel, ZM as Image, PM as ImageMinus, VM as ImageOff, qM as ImagePlus, nN as Images, iN as Infinity, cN as Info, hN as Key, dN as KeyRound, vN as Laptop, ON as Laugh, CN as LaughWink, MN as Layers, LN as LayoutDashboard, HN as LayoutGrid, qN as LayoutKanban, eP as LayoutList, iP as LayoutPanelLeft, cP as LayoutPanelRight, fP as LayoutPanelTop, gP as LayoutTemplate, yP as Leaf, PP as Link, DP as Link2, wP as Link2Off, jP as LinkOff, hF as List, BP as ListChevronsDownUp, KP as ListChevronsUpDown, XP as ListFilter, nF as ListOrdered, cF as ListTodo, LF as Lock, yF as LockCheck, CF as LockKeyhole, AF as LockOpen, DF as LockOpenKeyhole, PF as LockSquare, VF as LogIn, GF as LogOut, hI as Mail, YF as MailCheck, $F as MailMinus, nI as MailOpen, sI as MailPlus, fI as MailX, RI as Map, xI as MapPin, vI as MapPinCheck, jI as MapPinned, qI as Meh, HI as MehBlank, aL as Menu, ZI as MenuHorizontal, tL as MenuVertical, xL as MessageSquare, uL as MessageSquareMore, mL as MessageSquarePlus, yL as MessageSquareText, NL as Mic, DL as MicOff, AL as MicVintage, FL as Minus, qL as Monitor, UL as MonitorPc, QL as Moon, XL as MoonStar, tR as MousePointer, oR as Navigation, rR as Navigation2, lR as Notification, fR as Nut, JR as Package, vR as PackageCheck, wR as PackageMinus, kR as PackageOpen, IR as PackagePlus, UR as PackageX, $R as PaintBucket, tz as Paperclip, dz as PartyPopper, vz as Pause, hz as PauseSquare, Cz as PcCase, Ez as PenLine, jz as PenTool, Pz as Pencil, Rz as Percent, uB as Phone, Hz as PhoneCall, Kz as PhoneForward, Xz as PhoneIncoming, eB as PhoneOff, iB as PhoneOutgoing, cB as PhoneX, pB as PieChart, gB as Pin, bB as Pipette, TB as Play, CB as PlaySquare, NB as Plug, OB as PlugZap, IB as Plus, BB as PoundSterling, JB as Power, GB as PowerOff, rV as QrCode, lV as Radio, yV as Receipt, mV as ReceiptText, SV as Redo2, DV as RefreshCw, RV as Repeat, NV as Repeat1, VV as Rewind, WV as RotateCwSquare, qV as Rows2, ZV as Rows3, tH as Save, SH as Scan, oH as ScanBarcode, lH as ScanFace, fH as ScanLine, bH as ScanQr, OH as Scissors, BH as Search, MH as SearchMinus, LH as SearchPlus, UH as Send, tU as Server, qH as ServerCrash, QH as ServerOff, sU as Settings, iU as SettingsControl, VU as Shield, dU as ShieldAlert, mU as ShieldCheck, yU as ShieldEllipsis, CU as ShieldLock, DU as ShieldOff, jU as ShieldQuestion, FU as ShieldUser, zU as ShieldX, $U as ShoppingBag, GU as ShoppingBagCheck, XU as ShoppingBagPlus, dW as ShoppingCart, oW as ShoppingCartPlus, _W as Shuffle, yW as Sigma, wW as SimCard, WW as Siren, FW as SirenOff, qW as SkipBack, XW as SkipForward, rG as SlidersHorizontal, uG as SlidersVertical, fG as Smartphone, kG as Smile, yG as SmilePlus, wG as SmileWink, VG as Sparkles, IG as SparklesText, WG as Speaker, YG as Split, oq as Square, QG as SquareActivity, nK as SquareArrowDownLeft, oK as SquareArrowDownRight, uK as SquareArrowOutUpLeft, mK as SquareArrowOutUpRight, vK as SquareArrowUpLeft, SK as SquareArrowUpRight, DK as SquareChartGantt, AK as SquareChevronDown, NK as SquareChevronLeft, IK as SquareChevronRight, zK as SquareChevronUp, UK as SquareCode, KK as SquareSigma, XK as SquareTerminal, eq as SquareUser, iq as SquareX, cq as Star, Pq as Sun, vq as SunDim, wq as SunMoon, zq as SwapHorizontal, Wq as SwapVertical, Yq as TableProperties, Zq as Tablet, tJ as TagCheck, aJ as TagMinus, uJ as TagPlus, hJ as TagX, yJ as Tags, CJ as Target, EJ as Terminal, PJ as TestTube, AJ as TestTubeDiagonal, IJ as ThumbsDown, RJ as ThumbsUp, UJ as Ticket, iY as Timer, YJ as TimerOff, eY as TimerReset, uY as Trash, cY as Trash2, _Y as Trophy, AY as Truck, wY as TruckElectric, PY as Tv, LY as Undo2, WY as Unlink, JY as Upload, LX as User, QY as UserCheck, uX as UserCog, hX as UserLock, yX as UserMinus, wX as UserPlus, kX as UserSearch, PX as UserX, KX as Users, VX as UsersShield, QX as Van, sZ as Video, iZ as VideoCamera, EZ as Volume, uZ as Volume1, mZ as Volume2, bZ as VolumeOff, wZ as VolumeX, RZ as Wallet, NZ as WalletCards, rQ as Wand, qZ as WandSparkles, mQ as Wifi, uQ as WifiOff, _Q as WindowRestore, SQ as Wrench, TQ as X, jQ as Zap, kQ as ZapOff };

//# sourceMappingURL=index.js.map