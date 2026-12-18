import { Fragment as e, Teleport as t, computed as n, createBlock as r, createCommentVNode as i, createElementBlock as a, createElementVNode as o, createTextVNode as s, createVNode as c, defineComponent as l, getCurrentInstance as u, h as d, inject as f, mergeModels as p, nextTick as m, normalizeClass as h, normalizeStyle as g, onBeforeUnmount as _, onMounted as v, openBlock as y, provide as b, reactive as x, ref as S, render as C, renderList as w, renderSlot as T, toDisplayString as E, unref as D, useModel as O, watch as k, watchEffect as A, withModifiers as j } from "vue";
import { icons as M } from "@simple-portal-ui/core/icons";
// src/components/SpIcon.vue?vue&type=script&setup=true&lang.ts
var N = [
	"width",
	"height",
	"innerHTML"
], P = /* @__PURE__ */ l({
	__name: "SpIcon",
	props: {
		name: {},
		size: { default: 24 }
	},
	setup(e) {
		let t = e, r = /* @__PURE__ */ new Set([
			"google",
			"facebook",
			"apple",
			"paypal",
			"github",
			"twitter",
			"linkedin",
			"instagram",
			"youtube"
		]), i = n(() => M[t.name] ?? M.dot), o = n(() => r.has(t.name));
		return (t, n) => (y(), a("svg", {
			class: h(["spui-icon", { "spui-icon--solid": o.value }]),
			width: e.size,
			height: e.size,
			viewBox: "0 0 24 24",
			"aria-hidden": "true",
			focusable: "false",
			innerHTML: i.value
		}, null, 10, N));
	}
}), F = 0;
function I(e) {
	return F += 1, `${e}-${F}`;
}
// src/components/SpAccordion.vue?vue&type=script&setup=true&lang.ts
var L = { class: "spui-accordion" }, R = [
	"id",
	"aria-expanded",
	"aria-controls",
	"onClick"
], z = ["id", "aria-labelledby"], B = { class: "spui-accordion__content" }, V = /* @__PURE__ */ l({
	__name: "SpAccordion",
	props: /*@__PURE__*/ p({
		items: {},
		single: {
			type: Boolean,
			default: !1
		}
	}, {
		modelValue: {},
		modelModifiers: {}
	}),
	emits: /*@__PURE__*/ p(["change"], ["update:modelValue"]),
	setup(t, { emit: r }) {
		let i = t, s = r, l = O(t, "modelValue"), u = I("spui-accordion"), d = S([]), f = n(() => {
			let e = l.value;
			return e === void 0 ? d.value : Array.isArray(e) ? e : [e];
		});
		function p(e) {
			return f.value.includes(e);
		}
		function m(e) {
			let t = f.value, n;
			n = t.includes(e) ? t.filter((t) => t !== e) : i.single ? [e] : [...t, e], d.value = n, l.value = i.single ? n[0] ?? -1 : n, s("change", n);
		}
		return (n, r) => (y(), a("div", L, [(y(!0), a(e, null, w(t.items, (e, t) => (y(), a("div", {
			key: e.title,
			class: h(["spui-accordion__item", { "is-open": p(t) }])
		}, [o("button", {
			id: `${D(u)}-trigger-${t}`,
			type: "button",
			class: "spui-accordion__trigger",
			"aria-expanded": p(t) ? "true" : "false",
			"aria-controls": `${D(u)}-panel-${t}`,
			onClick: (e) => m(t)
		}, [o("span", null, E(e.title), 1), c(P, {
			name: "chevron-down",
			size: 20
		})], 8, R), o("div", {
			id: `${D(u)}-panel-${t}`,
			class: "spui-accordion__panel",
			role: "region",
			"aria-labelledby": `${D(u)}-trigger-${t}`
		}, [o("div", null, [o("div", B, E(e.content), 1)])], 8, z)], 2))), 128))]));
	}
}), H = { class: "spui-alert__text" }, U = /* @__PURE__ */ l({
	__name: "SpAlert",
	props: {
		tone: { default: "primary" },
		light: {
			type: Boolean,
			default: !1
		},
		dismissible: {
			type: Boolean,
			default: !1
		}
	},
	emits: ["dismiss"],
	setup(e, { emit: t }) {
		let r = e, s = t, l = S(!0), u = {
			primary: "info",
			success: "check-circle",
			warning: "alert-triangle",
			danger: "alert-circle",
			neutral: "info"
		}, d = n(() => [`spui-alert--${r.tone}`, r.light ? "spui-alert--light" : ""]), f = n(() => u[r.tone] ?? "info");
		function p() {
			l.value = !1, s("dismiss");
		}
		return (t, n) => l.value ? (y(), a("div", {
			key: 0,
			class: h(["spui-alert", d.value]),
			role: "status"
		}, [
			c(P, {
				name: f.value,
				size: 20
			}, null, 8, ["name"]),
			o("span", H, [T(t.$slots, "default")]),
			e.dismissible ? (y(), a("button", {
				key: 0,
				type: "button",
				class: "spui-alert__close",
				"aria-label": "Dismiss",
				onClick: p
			}, [c(P, {
				name: "close",
				size: 18
			})])) : i("", !0)
		], 2)) : i("", !0);
	}
}), W = /* @__PURE__ */ l({
	__name: "SpAvatar",
	props: {
		name: {},
		tone: { default: "blue" },
		size: { default: 48 },
		icon: {}
	},
	setup(t) {
		let i = {
			blue: ["#ecf2ff", "#1e5eff"],
			grey: ["#e6e9f4", "#5a607f"],
			green: ["#daf9ec", "#06a561"],
			red: ["#fde7ea", "#f0142f"],
			yellow: ["#fff9e1", "#f99600"],
			purple: ["#f0e9ff", "#7b4dff"],
			cyan: ["#e0f8ff", "#0aa5d8"]
		}, o = t, c = n(() => {
			let e = (o.name ?? "").trim().split(/\s+/).filter(Boolean);
			return e.length === 0 ? "" : e.slice(0, 2).map((e) => e.charAt(0).toUpperCase()).join("");
		}), l = n(() => i[o.tone] ?? i.blue), u = n(() => ({
			"--spui-avatar-size": `${o.size}px`,
			"--spui-avatar-bg": l.value[0],
			"--spui-avatar-fg": l.value[1]
		})), d = n(() => Math.round(o.size * .52));
		return (n, i) => (y(), a("span", {
			class: h(["spui-avatar", [`spui-avatar--${t.size}`, `spui-avatar--${t.tone}`]]),
			style: g(u.value),
			"aria-hidden": "true"
		}, [t.icon ? (y(), r(P, {
			key: 0,
			name: t.icon,
			size: d.value
		}, null, 8, ["name", "size"])) : (y(), a(e, { key: 1 }, [s(E(c.value), 1)], 64))], 6));
	}
}), G = /* @__PURE__ */ l({
	__name: "SpBadge",
	props: {
		tone: { default: "primary" },
		solid: {
			type: Boolean,
			default: !1
		},
		dot: {
			type: Boolean,
			default: !1
		},
		size: { default: "sm" }
	},
	setup(e) {
		let t = e, r = n(() => [
			t.tone === "primary" ? "" : `spui-badge--${t.tone}`,
			t.solid ? "spui-badge--solid" : "",
			t.dot ? "spui-badge--dot" : "",
			t.size === "md" ? "spui-badge--md" : ""
		]);
		return (e, t) => (y(), a("span", { class: h(["spui-badge", r.value]) }, [T(e.$slots, "default")], 2));
	}
}), ee = [
	"type",
	"disabled",
	"aria-busy"
], te = /* @__PURE__ */ l({
	__name: "SpButton",
	props: {
		variant: { default: "primary" },
		size: { default: "lg" },
		icon: {},
		iconOnly: {
			type: Boolean,
			default: !1
		},
		block: {
			type: Boolean,
			default: !1
		},
		loading: {
			type: Boolean,
			default: !1
		},
		disabled: {
			type: Boolean,
			default: !1
		},
		type: { default: "button" }
	},
	emits: ["click"],
	setup(e, { emit: t }) {
		let o = e, s = t, c = n(() => o.loading ? "loader" : o.icon), l = n(() => !!c.value), u = n(() => [
			`spui-btn--${o.variant}`,
			o.size === "lg" ? "" : `spui-btn--${o.size}`,
			o.iconOnly ? "spui-btn--icon-only" : l.value ? "spui-btn--icon" : "",
			o.block ? "spui-btn--block" : ""
		]), d = n(() => o.size === "sm" ? 20 : 24);
		function f(e) {
			o.disabled || o.loading ? e.preventDefault() : s("click", e);
		}
		return (t, n) => (y(), a("button", {
			class: h(["spui-btn", u.value]),
			type: e.type,
			disabled: e.disabled || e.loading,
			"aria-busy": e.loading ? "true" : void 0,
			onClick: f
		}, [l.value ? (y(), r(P, {
			key: 0,
			name: c.value,
			size: d.value
		}, null, 8, ["name", "size"])) : i("", !0), e.iconOnly ? i("", !0) : T(t.$slots, "default", {}, void 0, void 0, 1)], 10, ee));
	}
}), ne = {
	key: 0,
	class: "spui-card__header"
}, re = {
	key: 0,
	class: "spui-card__title"
}, ie = {
	key: 1,
	class: "spui-card__subtitle"
}, ae = /* @__PURE__ */ l({
	__name: "SpCard",
	props: {
		title: {},
		subtitle: {},
		flat: {
			type: Boolean,
			default: !1
		},
		bordered: {
			type: Boolean,
			default: !1
		},
		borderedShadow: {
			type: Boolean,
			default: !1
		},
		pad: { default: "md" }
	},
	setup(e) {
		let t = e, r = n(() => [
			t.flat ? "spui-card--flat" : "",
			t.bordered ? "spui-card--bordered" : "",
			t.borderedShadow ? "spui-card--bordered-shadow" : "",
			t.pad === "md" ? "" : `spui-card--pad-${t.pad}`
		]), s = n(() => !!(t.title || t.subtitle));
		return (t, n) => (y(), a("section", { class: h(["spui-card", r.value]) }, [s.value || t.$slots.header || t.$slots.actions ? (y(), a("div", ne, [T(t.$slots, "header", {}, () => [o("div", null, [e.title ? (y(), a("h3", re, E(e.title), 1)) : i("", !0), e.subtitle ? (y(), a("div", ie, E(e.subtitle), 1)) : i("", !0)])]), T(t.$slots, "actions")])) : i("", !0), T(t.$slots, "default")], 2));
	}
}), oe = [
	"checked",
	"disabled",
	"aria-label"
], se = { class: "spui-check__box" }, ce = {
	key: 0,
	class: "spui-check__label"
}, K = /* @__PURE__ */ l({
	__name: "SpCheckbox",
	props: /*@__PURE__*/ p({
		label: {},
		disabled: {
			type: Boolean,
			default: !1
		},
		indeterminate: {
			type: Boolean,
			default: !1
		},
		ariaLabel: {}
	}, {
		modelValue: {
			type: Boolean,
			default: !1
		},
		modelModifiers: {}
	}),
	emits: /*@__PURE__*/ p(["change"], ["update:modelValue"]),
	setup(e, { emit: t }) {
		let n = e, r = t, l = O(e, "modelValue"), u = S(null);
		A(() => {
			u.value && (u.value.indeterminate = !!n.indeterminate && !l.value);
		});
		function d(e) {
			let t = e.target.checked;
			l.value = t, r("change", t);
		}
		return (t, n) => (y(), a("label", { class: h(["spui-check", { "is-disabled": e.disabled }]) }, [
			o("input", {
				ref_key: "inputRef",
				ref: u,
				type: "checkbox",
				checked: l.value,
				disabled: e.disabled,
				"aria-label": e.ariaLabel,
				onChange: d
			}, null, 40, oe),
			o("span", se, [c(P, {
				name: "check",
				size: 14
			})]),
			e.label || t.$slots.default ? (y(), a("span", ce, [T(t.$slots, "default", {}, () => [s(E(e.label), 1)])])) : i("", !0)
		], 2));
	}
}), le = ["for"], ue = { class: "spui-input-wrap" }, de = {
	key: 0,
	class: "spui-input-icon"
}, et = [
	"id",
	"type",
	"value",
	"placeholder",
	"disabled",
	"readonly",
	"name",
	"aria-label",
	"aria-invalid",
	"aria-describedby"
], tt = ["id"], nt = ["id"], q = /* @__PURE__ */ l({
	__name: "SpInput",
	props: /*@__PURE__*/ p({
		label: {},
		size: { default: "md" },
		type: { default: "text" },
		placeholder: {},
		hint: {},
		error: {
			type: [String, Boolean],
			default: !1
		},
		success: {
			type: Boolean,
			default: !1
		},
		icon: {},
		disabled: {
			type: Boolean,
			default: !1
		},
		readonly: {
			type: Boolean,
			default: !1
		},
		name: {},
		id: {},
		ariaLabel: {}
	}, {
		modelValue: { default: "" },
		modelModifiers: {}
	}),
	emits: /*@__PURE__*/ p(["input", "change"], ["update:modelValue"]),
	setup(e, { emit: t }) {
		let r = e, s = t, l = O(e, "modelValue"), u = I("spui-input"), d = n(() => r.id ?? u), f = n(() => !!r.error), p = n(() => typeof r.error == "string" ? r.error : ""), m = n(() => {
			if (f.value && p.value) return `${d.value}-error`;
			if (r.hint) return `${d.value}-hint`;
		}), g = n(() => r.size === "lg" || r.size === "sm" ? `spui-input--${r.size}` : ""), _ = n(() => r.type === "number" || r.type === "range");
		function v(e) {
			return _.value ? e === "" ? "" : Number(e) : e;
		}
		function b(e) {
			let t = v(e.target.value);
			l.value = t, s("input", t);
		}
		function x(e) {
			s("change", v(e.target.value));
		}
		return (t, n) => (y(), a("div", { class: h(["spui-field", {
			"spui-field--error": f.value,
			"spui-field--lg": e.size === "lg"
		}]) }, [
			e.label ? (y(), a("label", {
				key: 0,
				class: "spui-field__label",
				for: d.value
			}, E(e.label), 9, le)) : i("", !0),
			o("div", ue, [e.icon ? (y(), a("span", de, [c(P, {
				name: e.icon,
				size: 20
			}, null, 8, ["name"])])) : i("", !0), o("input", {
				id: d.value,
				class: h(["spui-input", [g.value, {
					"spui-input--error": f.value,
					"spui-input--success": e.success && !f.value
				}]]),
				type: e.type,
				value: l.value,
				placeholder: e.placeholder,
				disabled: e.disabled,
				readonly: e.readonly,
				name: e.name,
				"aria-label": e.ariaLabel,
				"aria-invalid": f.value ? "true" : void 0,
				"aria-describedby": m.value,
				onInput: b,
				onChange: x
			}, null, 42, et)]),
			f.value && p.value ? (y(), a("span", {
				key: 1,
				id: `${d.value}-error`,
				class: "spui-field__error"
			}, E(p.value), 9, tt)) : e.hint ? (y(), a("span", {
				key: 2,
				id: `${d.value}-hint`,
				class: "spui-field__hint"
			}, E(e.hint), 9, nt)) : i("", !0)
		], 2));
	}
}), J = 0;
function Y() {
	typeof document < "u" && (J > 0 && --J, J === 0 && document.body.classList.remove("spui-modal-open"));
}
// src/components/SpModal.vue?vue&type=script&setup=true&lang.ts
var rt = {
	key: 0,
	class: "spui-modal is-open",
	"aria-hidden": "false"
}, it = ["aria-labelledby", "aria-label"], at = { class: "spui-modal__header" }, ot = {
	key: 0,
	class: "spui-modal__heading"
}, st = ["id"], ct = { class: "spui-modal__body" }, lt = {
	key: 0,
	class: "spui-modal__footer"
}, ut = "a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex=\"-1\"])", X = /* @__PURE__ */ l({
	__name: "SpModal",
	props: /*@__PURE__*/ p({
		title: {},
		size: {}
	}, {
		open: {
			type: Boolean,
			default: !1
		},
		openModifiers: {}
	}),
	emits: /*@__PURE__*/ p(["close"], ["update:open"]),
	setup(e, { emit: s }) {
		let l = e, u = s, d = O(e, "open"), f = I("spui-modal-title"), p = S(null), h = null, v = n(() => {
			if (l.size !== void 0) return { maxWidth: typeof l.size == "number" ? `${l.size}px` : l.size };
		});
		function b() {
			d.value && (d.value = !1, u("close"));
		}
		function x(e) {
			if (e.key === "Escape") {
				e.stopPropagation(), b();
				return;
			}
			if (e.key !== "Tab" || !p.value) return;
			let t = Array.from(p.value.querySelectorAll(ut)).filter((e) => e.offsetParent !== null || e === document.activeElement);
			if (t.length === 0) {
				e.preventDefault(), p.value.focus();
				return;
			}
			let n = t[0], r = t[t.length - 1], i = document.activeElement;
			e.shiftKey && (i === n || i === p.value) ? (e.preventDefault(), r.focus()) : !e.shiftKey && i === r && (e.preventDefault(), n.focus());
		}
		function C() {
			typeof document < "u" && document.removeEventListener("keydown", x);
		}
		let w = !1;
		return k(d, (e) => {
			typeof document < "u" && (e && !w ? (w = !0, h = document.activeElement instanceof HTMLElement ? document.activeElement : null, typeof document < "u" && (J += 1, document.body.classList.add("spui-modal-open")), typeof document < "u" && document.addEventListener("keydown", x), m(() => {
				(p.value?.querySelector("[data-autofocus]") ?? p.value)?.focus();
			})) : !e && w && (w = !1, Y(), C(), h?.focus?.(), h = null));
		}, { immediate: !0 }), _(() => {
			w && (w = !1, Y(), C());
		}), (n, s) => (y(), r(t, { to: "body" }, [d.value ? (y(), a("div", rt, [o("div", {
			class: "spui-modal__overlay",
			onClick: b
		}), o("div", {
			ref_key: "dialogRef",
			ref: p,
			class: "spui-modal__dialog",
			style: g(v.value),
			role: "dialog",
			"aria-modal": "true",
			"aria-labelledby": e.title ? D(f) : void 0,
			"aria-label": e.title ? void 0 : "Dialog",
			tabindex: "-1"
		}, [
			o("div", at, [e.title || n.$slots.header ? (y(), a("div", ot, [T(n.$slots, "header", {}, () => [o("h2", {
				id: D(f),
				class: "spui-modal__title"
			}, E(e.title), 9, st)])])) : i("", !0), o("button", {
				type: "button",
				class: "spui-modal__close",
				"aria-label": "Close",
				onClick: b
			}, [c(P, {
				name: "close",
				size: 22
			})])]),
			o("div", ct, [T(n.$slots, "default")]),
			n.$slots.footer ? (y(), a("div", lt, [T(n.$slots, "footer")])) : i("", !0)
		], 12, it)])) : i("", !0)]));
	}
}), dt = {
	class: "spui-pagination",
	"aria-label": "Pagination"
}, en = ["disabled"], tn = {
	key: 0,
	class: "spui-page-btn spui-page-btn--ellipsis",
	"aria-hidden": "true"
}, nn = [
	"aria-current",
	"aria-label",
	"onClick"
], rn = ["disabled"], an = /* @__PURE__ */ l({
	__name: "SpPagination",
	props: /*@__PURE__*/ p({ pageCount: {} }, {
		page: { required: !0 },
		pageModifiers: {}
	}),
	emits: /*@__PURE__*/ p(["change"], ["update:page"]),
	setup(t, { emit: r }) {
		let i = t, s = r, l = O(t, "page"), u = n(() => Math.max(1, Math.floor(i.pageCount) || 1)), d = n(() => Math.min(Math.max(1, Math.floor(l.value) || 1), u.value)), f = n(() => {
			let e = u.value, t = d.value;
			return e <= 7 ? Array.from({ length: e }, (e, t) => t + 1) : t <= 3 ? [
				1,
				2,
				3,
				4,
				"ellipsis-end",
				e
			] : t >= e - 2 ? [
				1,
				"ellipsis-start",
				e - 3,
				e - 2,
				e - 1,
				e
			] : [
				1,
				"ellipsis-start",
				t - 1,
				t,
				t + 1,
				"ellipsis-end",
				e
			];
		});
		function p(e) {
			return typeof e != "number";
		}
		function m(e) {
			let t = Math.min(Math.max(1, e), u.value);
			t !== l.value && (l.value = t, s("change", t));
		}
		return (t, n) => (y(), a("nav", dt, [
			o("button", {
				type: "button",
				class: "spui-page-btn",
				"aria-label": "Previous page",
				disabled: d.value <= 1,
				onClick: n[0] ||= (e) => m(d.value - 1)
			}, [c(P, {
				name: "chevron-left",
				size: 18
			})], 8, en),
			(y(!0), a(e, null, w(f.value, (t, n) => (y(), a(e, { key: p(t) ? `${t}-${n}` : t }, [p(t) ? (y(), a("span", tn, "...")) : (y(), a("button", {
				key: 1,
				type: "button",
				class: h(["spui-page-btn", { "is-active": t === d.value }]),
				"aria-current": t === d.value ? "page" : void 0,
				"aria-label": `Page ${t}`,
				onClick: (e) => m(t)
			}, E(t), 11, nn))], 64))), 128)),
			o("button", {
				type: "button",
				class: "spui-page-btn",
				"aria-label": "Next page",
				disabled: d.value >= u.value,
				onClick: n[1] ||= (e) => m(d.value + 1)
			}, [c(P, {
				name: "chevron-right",
				size: 18
			})], 8, rn)
		]));
	}
}), on = ["aria-valuenow"], sn = /* @__PURE__ */ l({
	__name: "SpProgress",
	props: {
		value: {},
		tone: { default: "primary" },
		size: { default: "md" }
	},
	setup(e) {
		let t = e, r = n(() => Math.min(100, Math.max(0, Number(t.value) || 0))), i = n(() => [t.tone === "primary" ? "" : `spui-progress--${t.tone}`, t.size === "sm" ? "spui-progress--sm" : ""]), s = n(() => ({ "--spui-value": `${r.value}%` }));
		return (e, t) => (y(), a("div", {
			class: h(["spui-progress", i.value]),
			role: "progressbar",
			"aria-valuemin": "0",
			"aria-valuemax": "100",
			"aria-valuenow": r.value
		}, [o("div", {
			class: "spui-progress__bar",
			style: g(s.value)
		}, null, 4)], 10, on));
	}
}), cn = { class: "spui-radio" }, ln = [
	"name",
	"value",
	"checked",
	"disabled",
	"aria-label"
], un = {
	key: 0,
	class: "spui-radio__label"
}, dn = /* @__PURE__ */ l({
	__name: "SpRadio",
	props: /*@__PURE__*/ p({
		label: {},
		name: {},
		value: {},
		disabled: {
			type: Boolean,
			default: !1
		},
		ariaLabel: {}
	}, {
		modelValue: { default: "" },
		modelModifiers: {}
	}),
	emits: /*@__PURE__*/ p(["change"], ["update:modelValue"]),
	setup(e, { emit: t }) {
		let n = e, r = t, c = O(e, "modelValue");
		function l() {
			c.value = n.value, r("change", n.value);
		}
		return (t, n) => (y(), a("label", cn, [
			o("input", {
				type: "radio",
				name: e.name,
				value: e.value,
				checked: c.value === e.value,
				disabled: e.disabled,
				"aria-label": e.ariaLabel,
				onChange: l
			}, null, 40, ln),
			n[0] ||= o("span", { class: "spui-radio__dot" }, null, -1),
			e.label || t.$slots.default ? (y(), a("span", un, [T(t.$slots, "default", {}, () => [s(E(e.label), 1)])])) : i("", !0)
		]));
	}
}), er = ["aria-label"], tr = [
	"disabled",
	"aria-label",
	"aria-pressed",
	"onMouseenter",
	"onFocus",
	"onClick"
], nr = /* @__PURE__ */ l({
	__name: "SpRating",
	props: /*@__PURE__*/ p({
		value: {},
		max: { default: 5 },
		readonly: {
			type: Boolean,
			default: !1
		}
	}, {
		modelValue: {},
		modelModifiers: {}
	}),
	emits: /*@__PURE__*/ p(["change"], ["update:modelValue"]),
	setup(t, { emit: r }) {
		let i = t, o = r, s = O(t, "modelValue"), l = S(i.value ?? 0), u = S(null), d = n(() => s.value ?? i.value ?? l.value), f = n(() => u.value ?? d.value), p = n(() => Array.from({ length: Math.max(1, Math.floor(i.max)) }, (e, t) => t + 1));
		return (n, r) => (y(), a("span", {
			class: "spui-rating",
			role: "group",
			"aria-label": `Rating: ${d.value} out of ${t.max}`,
			onMouseleave: r[1] ||= (e) => u.value = null
		}, [(y(!0), a(e, null, w(p.value, (e) => (y(), a("button", {
			key: e,
			type: "button",
			class: h(["spui-rating__star", {
				"is-full": e <= Math.floor(f.value),
				"is-half": e === Math.ceil(f.value) && f.value % 1 >= .5
			}]),
			disabled: t.readonly,
			"aria-label": `${e} star${e === 1 ? "" : "s"}`,
			"aria-pressed": e === d.value ? "true" : "false",
			onMouseenter: (n) => t.readonly ? void 0 : u.value = e,
			onFocus: (n) => t.readonly ? void 0 : u.value = e,
			onBlur: r[0] ||= (e) => u.value = null,
			onClick: (t) => function(e) {
				i.readonly || (l.value = e, s.value = e, o("change", e));
			}(e)
		}, [c(P, {
			name: "star",
			size: 20
		})], 42, tr))), 128))], 40, er));
	}
}), rr = ["data-spui-ring-label", "aria-label"], ir = /* @__PURE__ */ l({
	__name: "SpRing",
	props: {
		value: {},
		size: { default: 112 },
		tone: { default: "primary" },
		label: {}
	},
	setup(e) {
		let t = e, r = n(() => Math.min(100, Math.max(0, Number(t.value) || 0))), i = n(() => t.label ?? `${Math.round(r.value)}%`), o = n(() => t.tone === "primary" ? "" : `spui-ring--${t.tone}`), s = n(() => ({
			"--spui-ring-value": String(r.value),
			"--spui-ring-size": `${t.size}px`
		}));
		return (e, t) => (y(), a("div", {
			class: h(["spui-ring", o.value]),
			style: g(s.value),
			"data-spui-ring-label": i.value,
			role: "img",
			"aria-label": `Progress: ${i.value}`
		}, null, 14, rr));
	}
}), ar = [
	"aria-selected",
	"tabindex",
	"onClick"
], or = /* @__PURE__ */ l({
	__name: "SpSegmented",
	props: /*@__PURE__*/ p({
		items: {},
		size: { default: "md" }
	}, {
		modelValue: { default: "" },
		modelModifiers: {}
	}),
	emits: /*@__PURE__*/ p(["change"], ["update:modelValue"]),
	setup(t, { emit: r }) {
		let i = t, o = r, s = O(t, "modelValue"), c = n(() => i.items.map((e) => typeof e == "string" ? {
			label: e,
			value: e
		} : e)), l = n(() => i.size === "md" ? "" : `spui-segmented--${i.size}`);
		return (t, n) => (y(), a("div", {
			class: h(["spui-segmented", l.value]),
			role: "tablist"
		}, [(y(!0), a(e, null, w(c.value, (e) => (y(), a("button", {
			key: e.value,
			type: "button",
			role: "tab",
			class: h(["spui-segmented__item", { "is-active": e.value === s.value }]),
			"aria-selected": e.value === s.value ? "true" : "false",
			tabindex: e.value === s.value ? 0 : -1,
			onClick: (t) => function(e) {
				s.value !== e && (s.value = e, o("change", e));
			}(e.value)
		}, E(e.label), 11, ar))), 128))], 2));
	}
}), sr = {
	key: 0,
	class: "spui-field"
}, cr = ["for"], lr = [
	"id",
	"aria-expanded",
	"aria-activedescendant",
	"aria-label",
	"disabled"
], ur = ["aria-labelledby"], dr = [
	"id",
	"aria-selected",
	"onClick",
	"onMousemove"
], ei = [
	"id",
	"aria-expanded",
	"aria-activedescendant",
	"aria-label",
	"disabled"
], ti = ["aria-labelledby"], ni = [
	"id",
	"aria-selected",
	"onClick",
	"onMousemove"
], ri = /* @__PURE__ */ l({
	__name: "SpSelect",
	props: /*@__PURE__*/ p({
		options: {},
		placeholder: {},
		icon: {},
		size: { default: "md" },
		label: {},
		disabled: {
			type: Boolean,
			default: !1
		},
		id: {},
		ariaLabel: {}
	}, {
		modelValue: { default: "" },
		modelModifiers: {}
	}),
	emits: /*@__PURE__*/ p(["change"], ["update:modelValue"]),
	setup(t, { emit: s }) {
		let l = t, u = s, d = O(t, "modelValue"), f = I("spui-select"), p = n(() => l.id ?? `${f}-toggle`), g = `${f}-menu`, b = S(null), x = S(null), C = S(!1), T = S(-1), D = S(""), A, j = n(() => l.options.map((e) => typeof e == "string" ? {
			label: e,
			value: e
		} : e)), M = n(() => j.value.find((e) => e.value === d.value)), N = n(() => M.value?.label ?? l.placeholder ?? ""), F = n(() => {
			if (l.ariaLabel) return N.value ? `${l.ariaLabel}: ${N.value}` : l.ariaLabel;
		}), L = n(() => l.size === "lg" || l.size === "sm" ? `spui-dropdown--${l.size}` : "");
		function R(e) {
			if (!l.disabled) {
				if (C.value = !0, e !== void 0) T.value = e;
				else {
					let e = j.value.findIndex((e) => e.value === d.value);
					T.value = e >= 0 ? e : 0;
				}
			}
		}
		function z(e = !1) {
			C.value && (C.value = !1, T.value = -1, e && m(() => x.value?.focus()));
		}
		function B() {
			C.value ? z() : R();
		}
		function V(e) {
			d.value = e.value, u("change", e.value), z(!0);
		}
		function H(e) {
			let t = j.value.length;
			if (!t) return;
			let n = T.value < 0 ? 0 : T.value;
			T.value = (n + e + t) % t;
		}
		function U(e) {
			if (!l.disabled) {
				if (e.key === "ArrowDown" || e.key === "ArrowUp") e.preventDefault(), C.value ? H(e.key === "ArrowDown" ? 1 : -1) : R(e.key === "ArrowUp" ? j.value.length - 1 : 0);
				else if (e.key === "Enter" || e.key === " ") {
					if (e.preventDefault(), C.value && T.value >= 0) {
						let e = j.value[T.value];
						e && V(e);
					} else B();
				} else if (e.key === "Escape" && C.value) e.preventDefault(), e.stopPropagation(), z();
				else if (e.key === "Home" && C.value) e.preventDefault(), T.value = 0;
				else if (e.key === "End" && C.value) e.preventDefault(), T.value = j.value.length - 1;
				else if (e.key === "Tab") z();
				else if (e.key.length === 1 && !e.ctrlKey && !e.metaKey && !e.altKey) {
					D.value += e.key.toLowerCase(), A && clearTimeout(A), A = setTimeout(() => {
						D.value = "";
					}, 500);
					let t = j.value.findIndex((e) => e.label.toLowerCase().startsWith(D.value));
					t >= 0 && (C.value ? T.value = t : (d.value = j.value[t].value, u("change", j.value[t].value)));
				}
			}
		}
		function W(e) {
			b.value && !b.value.contains(e.target) && z();
		}
		function G(e) {
			e.key === "Escape" && C.value && (e.stopPropagation(), z(!0));
		}
		return k(C, (e) => {
			typeof document < "u" && (e ? (document.addEventListener("mousedown", W, !0), document.addEventListener("keydown", G, !0)) : (document.removeEventListener("mousedown", W, !0), document.removeEventListener("keydown", G, !0)));
		}), v(() => {
			C.value && (document.addEventListener("mousedown", W, !0), document.addEventListener("keydown", G, !0));
		}), _(() => {
			typeof document < "u" && (document.removeEventListener("mousedown", W, !0), document.removeEventListener("keydown", G, !0)), A && clearTimeout(A);
		}), (n, s) => t.label ? (y(), a("div", sr, [o("label", {
			class: "spui-field__label",
			for: p.value
		}, E(t.label), 9, cr), o("div", {
			ref_key: "rootRef",
			ref: b,
			class: h(["spui-dropdown", [L.value, { "is-open": C.value }]])
		}, [o("button", {
			id: p.value,
			ref_key: "toggleRef",
			ref: x,
			type: "button",
			class: "spui-dropdown__toggle",
			role: "combobox",
			"aria-haspopup": "listbox",
			"aria-expanded": C.value ? "true" : "false",
			"aria-controls": g,
			"aria-activedescendant": C.value && T.value >= 0 ? `${g}-${T.value}` : void 0,
			"aria-label": F.value,
			disabled: t.disabled,
			onClick: B,
			onKeydown: U
		}, [
			t.icon ? (y(), r(P, {
				key: 0,
				name: t.icon,
				size: 20
			}, null, 8, ["name"])) : i("", !0),
			o("span", { class: h(["spui-dropdown__value", { "is-placeholder": !M.value }]) }, E(N.value), 3),
			c(P, {
				name: "chevron-down",
				size: 20
			})
		], 40, lr), o("div", {
			id: g,
			class: "spui-dropdown__menu",
			role: "listbox",
			"aria-labelledby": p.value
		}, [(y(!0), a(e, null, w(j.value, (e, t) => (y(), a("button", {
			id: `${g}-${t}`,
			key: e.value,
			type: "button",
			class: h(["spui-dropdown__item", {
				"is-selected": e.value === d.value,
				"is-active": t === T.value && C.value
			}]),
			role: "option",
			"aria-selected": e.value === d.value ? "true" : "false",
			tabindex: "-1",
			onClick: (t) => V(e),
			onMousemove: (e) => T.value = t
		}, E(e.label), 43, dr))), 128))], 8, ur)], 2)])) : (y(), a("div", {
			key: 1,
			ref_key: "rootRef",
			ref: b,
			class: h(["spui-dropdown", [L.value, { "is-open": C.value }]])
		}, [o("button", {
			id: p.value,
			ref_key: "toggleRef",
			ref: x,
			type: "button",
			class: "spui-dropdown__toggle",
			role: "combobox",
			"aria-haspopup": "listbox",
			"aria-expanded": C.value ? "true" : "false",
			"aria-controls": g,
			"aria-activedescendant": C.value && T.value >= 0 ? `${g}-${T.value}` : void 0,
			"aria-label": F.value,
			disabled: t.disabled,
			onClick: B,
			onKeydown: U
		}, [
			t.icon ? (y(), r(P, {
				key: 0,
				name: t.icon,
				size: 20
			}, null, 8, ["name"])) : i("", !0),
			o("span", { class: h(["spui-dropdown__value", { "is-placeholder": !M.value }]) }, E(N.value), 3),
			c(P, {
				name: "chevron-down",
				size: 20
			})
		], 40, ei), o("div", {
			id: g,
			class: "spui-dropdown__menu",
			role: "listbox",
			"aria-labelledby": p.value
		}, [(y(!0), a(e, null, w(j.value, (e, t) => (y(), a("button", {
			id: `${g}-${t}`,
			key: e.value,
			type: "button",
			class: h(["spui-dropdown__item", {
				"is-selected": e.value === d.value,
				"is-active": t === T.value && C.value
			}]),
			role: "option",
			"aria-selected": e.value === d.value ? "true" : "false",
			tabindex: "-1",
			onClick: (t) => V(e),
			onMousemove: (e) => T.value = t
		}, E(e.label), 43, ni))), 128))], 8, ti)], 2));
	}
}), ii = [
	"checked",
	"disabled",
	"aria-label"
], ai = {
	key: 0,
	class: "spui-switch__label"
}, oi = /* @__PURE__ */ l({
	__name: "SpSwitch",
	props: /*@__PURE__*/ p({
		label: {},
		size: { default: "md" },
		disabled: {
			type: Boolean,
			default: !1
		},
		ariaLabel: {}
	}, {
		modelValue: {
			type: Boolean,
			default: !1
		},
		modelModifiers: {}
	}),
	emits: /*@__PURE__*/ p(["change"], ["update:modelValue"]),
	setup(e, { emit: t }) {
		let n = t, r = O(e, "modelValue");
		function c(e) {
			let t = e.target.checked;
			r.value = t, n("change", t);
		}
		return (t, n) => (y(), a("label", { class: h(["spui-switch", e.size === "md" ? "" : `spui-switch--${e.size}`]) }, [
			o("input", {
				type: "checkbox",
				role: "switch",
				checked: r.value,
				disabled: e.disabled,
				"aria-label": e.ariaLabel,
				onChange: c
			}, null, 40, ii),
			n[0] ||= o("span", { class: "spui-switch__track" }, null, -1),
			e.label || t.$slots.default ? (y(), a("span", ai, [T(t.$slots, "default", {}, () => [s(E(e.label), 1)])])) : i("", !0)
		], 2));
	}
}), si = [
	"aria-selected",
	"tabindex",
	"onClick",
	"onKeydown"
], ci = /* @__PURE__ */ l({
	__name: "SpTabs",
	props: /*@__PURE__*/ p({
		items: {},
		pills: {
			type: Boolean,
			default: !1
		}
	}, {
		modelValue: { default: "" },
		modelModifiers: {}
	}),
	emits: /*@__PURE__*/ p(["change"], ["update:modelValue"]),
	setup(t, { emit: n }) {
		let s = t, c = n, l = O(t, "modelValue"), u = S([]);
		function d(e) {
			l.value !== e && (l.value = e, c("change", e));
		}
		function f(e, t) {
			let n = s.items.length;
			if (!n) return;
			let r = -1;
			if (e.key === "ArrowRight" ? r = (t + 1) % n : e.key === "ArrowLeft" ? r = (t - 1 + n) % n : e.key === "Home" ? r = 0 : e.key === "End" && (r = n - 1), r < 0) return;
			e.preventDefault();
			let i = s.items[r];
			i && (d(i.value), m(() => u.value[r]?.focus()));
		}
		return (n, s) => (y(), a("div", {
			class: h(["spui-tabs", { "spui-tabs--pills": t.pills }]),
			role: "tablist"
		}, [(y(!0), a(e, null, w(t.items, (e, t) => (y(), a("button", {
			key: e.value,
			ref_for: !0,
			ref: (e) => function(e, t) {
				e && (u.value[t] = e);
			}(e, t),
			type: "button",
			role: "tab",
			class: h(["spui-tab", { "is-active": e.value === l.value }]),
			"aria-selected": e.value === l.value ? "true" : "false",
			tabindex: e.value === l.value ? 0 : -1,
			onClick: (t) => d(e.value),
			onKeydown: (e) => f(e, t)
		}, [e.icon ? (y(), r(P, {
			key: 0,
			name: e.icon,
			size: 20
		}, null, 8, ["name"])) : i("", !0), o("span", null, E(e.label), 1)], 42, si))), 128))], 2));
	}
}), li = /* @__PURE__ */ l({
	__name: "SpTag",
	props: {
		tone: { default: "neutral" },
		size: { default: "md" },
		closable: {
			type: Boolean,
			default: !1
		}
	},
	emits: ["close"],
	setup(e, { emit: t }) {
		let r = e, o = t, s = n(() => [r.tone === "neutral" ? "" : `spui-tag--${r.tone}`, r.size === "md" ? "" : `spui-tag--${r.size}`]);
		return (t, n) => (y(), a("span", { class: h(["spui-tag", s.value]) }, [T(t.$slots, "default"), e.closable ? (y(), a("button", {
			key: 0,
			type: "button",
			class: "spui-tag__close",
			"aria-label": "Remove tag",
			onClick: n[0] ||= j((e) => o("close"), ["stop"])
		}, [c(P, {
			name: "close",
			size: 12
		})])) : i("", !0)], 2));
	}
}), ui = {
	key: 0,
	class: "spui-toast-stack",
	"aria-live": "polite"
}, di = { class: "spui-toast__icon" }, ea = { class: "spui-toast__text" }, ta = ["onClick"], na = /* @__PURE__ */ l({
	__name: "SpToastStack",
	props: { toasts: {} },
	emits: ["dismiss"],
	setup(t, { emit: n }) {
		let r = n;
		return (n, s) => t.toasts.length ? (y(), a("div", ui, [(y(!0), a(e, null, w(t.toasts, (e) => (y(), a("div", {
			key: e.id,
			class: h(["spui-toast spui-toast--light", [`spui-toast--${e.type}`, { "is-leaving": e.leaving }]]),
			role: "status"
		}, [
			o("span", di, [c(P, {
				name: e.icon,
				size: 20
			}, null, 8, ["name"])]),
			o("span", ea, E(e.message), 1),
			o("button", {
				type: "button",
				class: "spui-toast__close",
				"aria-label": "Dismiss",
				onClick: (t) => r("dismiss", e.id)
			}, [c(P, {
				name: "close",
				size: 18
			})], 8, ta)
		], 2))), 128))])) : i("", !0);
	}
}), ra = 3200, ia = 180, aa = {
	success: "check-circle",
	warning: "alert-triangle",
	danger: "alert-circle",
	neutral: "info"
}, Z = Symbol("spui-toast");
function Q() {
	let e = x([]), t = /* @__PURE__ */ new Map(), n = /* @__PURE__ */ new Map(), r = 0;
	function i(e) {
		let n = t.get(e);
		n !== void 0 && (clearTimeout(n), t.delete(e));
	}
	function a(t) {
		let r = e.findIndex((e) => e.id === t);
		r >= 0 && e.splice(r, 1), function(e) {
			let t = n.get(e);
			t !== void 0 && (clearTimeout(t), n.delete(e));
		}(t), i(t);
	}
	function o(t) {
		let r = e.find((e) => e.id === t);
		if (!r || r.leaving) return;
		i(t), r.leaving = !0;
		let o = setTimeout(() => a(t), ia);
		n.set(t, o);
	}
	return {
		toasts: e,
		api: { toast: function(n, i = {}) {
			let a = i.type ?? "success", s = i.duration === void 0 ? ra : i.duration, c = {
				id: ++r,
				message: n,
				type: a,
				icon: i.icon ?? aa[a] ?? "check-circle",
				leaving: !1
			};
			if (e.push(c), s > 0) {
				let e = setTimeout(() => o(c.id), s);
				t.set(c.id, e);
			}
		} },
		dismiss: o,
		dispose: function() {
			t.forEach((e) => clearTimeout(e)), n.forEach((e) => clearTimeout(e)), t.clear(), n.clear(), e.splice(0, e.length);
		}
	};
}
var $ = Q(), oa = $, sa = !1;
function ca() {
	if (sa || typeof document > "u") return;
	sa = !0;
	let e = document.createElement("div");
	e.setAttribute("data-spui-toast-host", ""), document.body.appendChild(e), C(d(na, {
		toasts: $.toasts,
		onDismiss: (e) => $.dismiss(e)
	}), e);
}
function la() {
	return (u() ? f(Z, null) : null) ?? $.api;
}
// src/components/SpToastProvider.vue
var ua = /* @__PURE__ */ l({
	__name: "SpToastProvider",
	setup(n) {
		let i = Q();
		return b(Z, i.api), _(() => {
			i.dispose();
		}), (n, o) => (y(), a(e, null, [T(n.$slots, "default"), (y(), r(t, { to: "body" }, [c(na, {
			toasts: D(i).toasts,
			onDismiss: D(i).dismiss
		}, null, 8, ["toasts", "onDismiss"])]))], 64));
	}
}), da = {
	SpAccordion: V,
	SpAlert: U,
	SpAvatar: W,
	SpBadge: G,
	SpButton: te,
	SpCard: ae,
	SpCheckbox: K,
	SpIcon: P,
	SpInput: q,
	SpModal: X,
	SpPagination: an,
	SpProgress: sn,
	SpRadio: dn,
	SpRating: nr,
	SpRing: ir,
	SpSegmented: or,
	SpSelect: ri,
	SpSwitch: oi,
	SpTabs: ci,
	SpTag: li,
	SpToastProvider: ua
}, eo = { install(e, t = {}) {
	for (let [t, n] of Object.entries(da)) e.component(t, n);
	e.provide(Z, oa.api), t.toastHost !== !1 && ca();
} };
export { V as SpAccordion, U as SpAlert, W as SpAvatar, G as SpBadge, te as SpButton, ae as SpCard, K as SpCheckbox, P as SpIcon, q as SpInput, X as SpModal, an as SpPagination, sn as SpProgress, dn as SpRadio, nr as SpRating, ir as SpRing, or as SpSegmented, ri as SpSelect, oi as SpSwitch, ci as SpTabs, li as SpTag, ua as SpToastProvider, eo as SpuiPlugin, eo as default, Z as TOAST_INJECTION_KEY, Q as createToastStore, la as useToast };
