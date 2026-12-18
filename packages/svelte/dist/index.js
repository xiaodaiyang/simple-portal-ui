import "svelte/internal/init-operations";
import "svelte/internal/disclose-version";
import * as e from "svelte/internal/client";
import { icons as t } from "@simple-portal-ui/core/icons";
import { tick as n } from "svelte";
// src/lib/SpIcon.svelte
var r = e.from_svg("<svg viewBox=\"0 0 24 24\" aria-hidden=\"true\" focusable=\"false\"></svg>");
function i(n, i) {
	e.push(i, !0);
	let a = /* @__PURE__ */ new Set([
		"google",
		"facebook",
		"apple",
		"paypal",
		"github",
		"twitter",
		"linkedin",
		"instagram",
		"youtube"
	]), o = t, s = e.prop(i, "size", 3, 24), c = e.prop(i, "class", 3, ""), l = e.derived(() => o[i.name] ?? o.dot), u = e.derived(() => a.has(i.name) ? " spui-icon--solid" : "");
	var d = r();
	e.html(d, () => e.get(l), !0), e.reset(d), e.template_effect(() => {
		e.set_class(d, 0, `spui-icon${e.get(u) ?? ""}${c() ? ` ${c()}` : ""}`), e.set_attribute(d, "width", s()), e.set_attribute(d, "height", s());
	}), e.append(n, d), e.pop();
}
// src/lib/SpButton.svelte
var a = e.from_html("<button><!> <!></button>");
function o(t, n) {
	e.push(n, !0);
	let r = e.prop(n, "variant", 3, "primary"), o = e.prop(n, "size", 3, "lg"), s = e.prop(n, "iconOnly", 3, !1), c = e.prop(n, "block", 3, !1), l = e.prop(n, "loading", 3, !1), u = e.prop(n, "disabled", 3, !1), d = e.prop(n, "type", 3, "button"), f = e.prop(n, "class", 3, ""), p = e.derived(() => u() || l()), m = e.derived(() => l() ? "loader" : n.icon), h = e.derived(() => o() === "lg" ? 24 : 20), g = e.derived(() => [
		"spui-btn",
		`spui-btn--${r()}`,
		`spui-btn--${o()}`,
		n.icon && !s() ? "spui-btn--icon" : "",
		s() ? "spui-btn--icon-only" : "",
		c() ? "spui-btn--block" : "",
		f()
	].filter(Boolean).join(" "));
	var _ = a(), v = e.child(_), y = (t) => {
		{
			let n = e.derived(() => l() ? "spui-btn__loader" : "");
			i(t, {
				get name() {
					return e.get(m);
				},
				get size() {
					return e.get(h);
				},
				get class() {
					return e.get(n);
				}
			});
		}
	};
	e.if(v, (t) => {
		e.get(m) && t(y);
	});
	var b = e.sibling(v, 2), x = (t) => {
		var r = e.comment(), i = e.first_child(r);
		e.snippet(i, () => n.children ?? e.noop), e.append(t, r);
	};
	e.if(b, (e) => {
		s() || e(x);
	}), e.reset(_), e.template_effect(() => {
		e.set_attribute(_, "id", n.id), e.set_attribute(_, "type", d()), e.set_attribute(_, "name", n.name), e.set_value(_, n.value), e.set_attribute(_, "form", n.form), e.set_attribute(_, "title", n.title), e.set_class(_, 1, e.clsx(e.get(g))), e.set_style(_, n.style), _.disabled = e.get(p), e.set_attribute(_, "aria-label", n["aria-label"]), e.set_attribute(_, "aria-expanded", n["aria-expanded"]), e.set_attribute(_, "aria-haspopup", n["aria-haspopup"]), e.set_attribute(_, "aria-controls", n["aria-controls"]), e.set_attribute(_, "aria-busy", l() ? "true" : void 0);
	}), e.delegated("click", _, function(...e) {
		n.onclick?.apply(this, e);
	}), e.append(t, _), e.pop();
}
e.delegate(["click"]);
// src/lib/SpInput.svelte
var s = e.from_html("<label class=\"spui-field__label\"> </label>"), c = e.from_html("<span class=\"spui-input-icon\"><!></span>"), l = e.from_html("<span class=\"spui-field__error\"> </span>"), u = e.from_html("<span class=\"spui-field__hint\"> </span>"), d = e.from_html("<div><!> <div><!> <input/></div> <!></div>");
function f(t, n) {
	let r = e.props_id();
	e.push(n, !0);
	let a = e.prop(n, "size", 3, "md"), o = e.prop(n, "type", 3, "text"), f = e.prop(n, "value", 15, ""), p = e.prop(n, "success", 3, !1), m = e.prop(n, "disabled", 3, !1), h = e.prop(n, "readonly", 3, !1), g = e.prop(n, "required", 3, !1), _ = e.prop(n, "fullWidth", 3, !1), v = e.prop(n, "class", 3, ""), y = e.derived(() => n.id ?? `spui-input-${r}`), b = e.derived(() => `${e.get(y)}-hint`), x = e.derived(() => `${e.get(y)}-error`), S = e.derived(() => typeof n.error == "string" ? n.error : ""), C = e.derived(() => n.error === !0 || e.get(S) !== ""), w = e.derived(() => e.get(S) ? e.get(x) : n.hint ? e.get(b) : void 0), T = e.derived(() => [
		"spui-field",
		a() === "lg" ? "spui-field--lg" : "",
		e.get(C) ? "spui-field--error" : "",
		v()
	].filter(Boolean).join(" ")), E = e.derived(() => [
		"spui-input",
		a() === "lg" ? "spui-input--lg" : a() === "sm" ? "spui-input--sm" : "",
		e.get(C) ? "spui-input--error" : "",
		p() && !e.get(C) ? "spui-input--success" : ""
	].filter(Boolean).join(" "));
	var D = d(), O = e.child(D), k = (t) => {
		var r = s(), i = e.only_child(r, !0);
		e.template_effect(() => {
			e.set_attribute(r, "for", e.get(y)), e.set_text(i, n.label);
		}), e.append(t, r);
	};
	e.if(O, (e) => {
		n.label && e(k);
	});
	var A = e.sibling(O, 2), j = e.child(A), M = (t) => {
		var r = c();
		i(e.child(r), {
			get name() {
				return n.icon;
			},
			size: 20
		}), e.reset(r), e.append(t, r);
	};
	e.if(j, (e) => {
		n.icon && e(M);
	});
	var N = e.sibling(j, 2);
	e.remove_input_defaults(N), e.reset(A);
	var P = e.sibling(A, 2), F = (t) => {
		var n = l(), r = e.only_child(n, !0);
		e.template_effect(() => {
			e.set_attribute(n, "id", e.get(x)), e.set_text(r, e.get(S));
		}), e.append(t, n);
	}, I = (t) => {
		var r = u(), i = e.only_child(r, !0);
		e.template_effect(() => {
			e.set_attribute(r, "id", e.get(b)), e.set_text(i, n.hint);
		}), e.append(t, r);
	};
	e.if(P, (t) => {
		e.get(S) ? t(F) : n.hint && t(I, 1);
	}), e.reset(D), e.template_effect(() => {
		e.set_class(D, 1, e.clsx(e.get(T))), e.set_style(D, n.style), e.set_class(A, 1, `spui-input-wrap${_() ? " spui-w-100" : ""}`), e.set_attribute(N, "id", e.get(y)), e.set_class(N, 1, e.clsx(e.get(E))), e.set_attribute(N, "type", o()), e.set_attribute(N, "name", n.name), e.set_value(N, f()), e.set_attribute(N, "placeholder", n.placeholder), N.disabled = m(), N.readOnly = h(), N.required = g(), e.set_attribute(N, "autocomplete", n.autocomplete), e.set_attribute(N, "inputmode", n.inputmode), e.set_attribute(N, "min", n.min), e.set_attribute(N, "max", n.max), e.set_attribute(N, "step", n.step), e.set_attribute(N, "maxlength", n.maxlength), e.set_attribute(N, "aria-label", n["aria-label"]), e.set_attribute(N, "aria-invalid", e.get(C) ? "true" : void 0), e.set_attribute(N, "aria-describedby", e.get(w));
	}), e.delegated("input", N, function(e) {
		f(e.currentTarget.value), n.oninput?.(f(), e);
	}), e.delegated("change", N, function(e) {
		n.onchange?.(e.currentTarget.value, e);
	}), e.delegated("keydown", N, function(...e) {
		n.onkeydown?.apply(this, e);
	}), e.event("focus", N, function(...e) {
		n.onfocus?.apply(this, e);
	}), e.event("blur", N, function(...e) {
		n.onblur?.apply(this, e);
	}), e.append(t, D), e.pop();
}
e.delegate([
	"input",
	"change",
	"keydown"
]);
// src/lib/SpSelect.svelte
var p = e.from_html("<span class=\"spui-field__label\"> </span>"), m = e.from_html("<button type=\"button\" role=\"option\" tabindex=\"-1\"> </button>"), h = e.from_html("<div class=\"spui-dropdown__menu is-open\" role=\"listbox\" tabindex=\"-1\"></div>"), g = e.from_html("<div><!> <div><button type=\"button\" class=\"spui-dropdown__toggle svelte-ko371c\" aria-haspopup=\"listbox\"><!> <span> </span> <!></button> <!></div></div>");
function _(t, r) {
	let a = e.props_id();
	e.push(r, !0);
	let o = e.prop(r, "options", 19, () => []), s = e.prop(r, "value", 15, ""), c = e.prop(r, "placeholder", 3, "Select an option"), l = e.prop(r, "size", 3, "md"), u = e.prop(r, "disabled", 3, !1), d = e.prop(r, "fullWidth", 3, !1), f = e.prop(r, "class", 3, ""), _ = e.derived(() => `spui-select-${a}-label`), v = e.derived(() => `spui-select-${a}-list`), y = e.state(!1), b = e.state(void 0), x = e.state(void 0), S = e.state(void 0), C = e.derived(() => o().map((e) => typeof e == "string" ? {
		label: e,
		value: e
	} : e)), w = e.derived(() => e.get(C).find((e) => e.value === s())), T = e.derived(() => [
		"spui-field",
		l() === "lg" ? "spui-field--lg" : "",
		f()
	].filter(Boolean).join(" ")), E = e.derived(() => [
		"spui-dropdown",
		l() === "lg" ? "spui-dropdown--lg" : l() === "sm" ? "spui-dropdown--sm" : "",
		d() ? "spui-w-100" : "",
		e.get(y) ? "is-open" : ""
	].filter(Boolean).join(" "));
	function D() {
		return Array.from(e.get(S)?.querySelectorAll(".spui-dropdown__item") ?? []);
	}
	async function O(t = "selected") {
		if (u() || (e.set(y, !0), t === "none")) return;
		await n();
		let r = D();
		if (!r.length) return;
		let i = e.get(C).findIndex((e) => e.value === s());
		(t === "first" || i < 0) && (i = 0), t === "last" && (i = r.length - 1), r[Math.min(Math.max(i, 0), r.length - 1)]?.focus();
	}
	function k(t = !1) {
		e.set(y, !1), t && e.get(x)?.focus();
	}
	function A(e) {
		if (e.key === "Escape") {
			e.preventDefault(), k(!0);
			return;
		}
		if (e.key === "Tab") {
			k(!0);
			return;
		}
		let t = D();
		if (!t.length) return;
		let n = t.indexOf(document.activeElement), r = n;
		if (e.key === "ArrowDown") r = (n + 1 + t.length) % t.length;
		else if (e.key === "ArrowUp") r = (n - 1 + t.length) % t.length;
		else if (e.key === "Home") r = 0;
		else if (e.key === "End") r = t.length - 1;
		else return;
		e.preventDefault(), t[r]?.focus();
	}
	e.user_effect(() => {
		if (!e.get(y)) return;
		let t = (t) => {
			t.target instanceof Node && e.get(b) && !e.get(b).contains(t.target) && e.set(y, !1);
		};
		return document.addEventListener("pointerdown", t, !0), () => document.removeEventListener("pointerdown", t, !0);
	});
	var j = g(), M = e.child(j), N = (t) => {
		var n = p(), i = e.only_child(n, !0);
		e.template_effect(() => {
			e.set_attribute(n, "id", e.get(_)), e.set_text(i, r.label);
		}), e.append(t, n);
	};
	e.if(M, (e) => {
		r.label && e(N);
	});
	var P = e.sibling(M, 2), F = e.child(P), I = e.child(F), L = (e) => {
		i(e, {
			get name() {
				return r.icon;
			},
			size: 20
		});
	};
	e.if(I, (e) => {
		r.icon && e(L);
	});
	var R = e.sibling(I, 2), z = e.only_child(R, !0);
	i(e.sibling(R, 2), {
		name: "chevron-down",
		size: 20
	}), e.reset(F), e.bind_this(F, (t) => e.set(x, t), () => e.get(x));
	var B = e.sibling(F, 2), V = (t) => {
		var n = h();
		e.each(n, 21, () => e.get(C), (e) => e.value, (t, n) => {
			var i = m(), a = e.only_child(i, !0);
			e.template_effect(() => {
				e.set_class(i, 1, `spui-dropdown__item${e.get(n).value === s() ? " is-selected" : ""}`), e.set_attribute(i, "aria-selected", e.get(n).value === s()), e.set_attribute(i, "data-value", e.get(n).value), e.set_text(a, e.get(n).label);
			}), e.delegated("click", i, () => function(t) {
				e.set(y, !1), e.get(x)?.focus(), s() !== t.value && (s(t.value), r.onchange?.(t.value));
			}(e.get(n))), e.append(t, i);
		}), e.reset(n), e.bind_this(n, (t) => e.set(S, t), () => e.get(S)), e.template_effect(() => {
			e.set_attribute(n, "id", e.get(v)), e.set_attribute(n, "aria-labelledby", r.label ? e.get(_) : void 0);
		}), e.delegated("keydown", n, A), e.append(t, n);
	};
	e.if(B, (t) => {
		e.get(y) && t(V);
	}), e.reset(P), e.bind_this(P, (t) => e.set(b, t), () => e.get(b)), e.reset(j), e.template_effect(() => {
		e.set_class(j, 1, e.clsx(e.get(T)), "svelte-ko371c"), e.set_style(j, r.style), e.set_class(P, 1, e.clsx(e.get(E)), "svelte-ko371c"), e.set_attribute(F, "id", r.id), e.set_attribute(F, "aria-expanded", e.get(y)), e.set_attribute(F, "aria-controls", e.get(v)), e.set_attribute(F, "aria-labelledby", r.label ? e.get(_) : void 0), e.set_attribute(F, "aria-label", r.label ? void 0 : r["aria-label"]), F.disabled = u(), e.set_class(R, 1, `spui-dropdown__value${e.get(w) ? "" : " is-placeholder"}`), e.set_text(z, e.get(w) ? e.get(w).label : c());
	}), e.delegated("click", F, function() {
		e.get(y) ? k() : O("none");
	}), e.delegated("keydown", F, function(t) {
		t.key === "ArrowDown" || t.key === "ArrowUp" ? (t.preventDefault(), e.get(y) || O(t.key === "ArrowUp" ? "last" : "selected")) : t.key === "Escape" && e.get(y) && (t.preventDefault(), k());
	}), e.append(t, j), e.pop();
}
e.delegate(["click", "keydown"]);
// src/lib/SpCheckbox.svelte
var v = e.from_html("<span class=\"spui-check__label\"> </span>"), y = e.from_html("<label><input type=\"checkbox\"/> <span class=\"spui-check__box\"><!></span> <!></label>");
function b(t, n) {
	e.push(n, !0);
	let r = e.prop(n, "checked", 15, !1), a = e.prop(n, "disabled", 3, !1), o = e.prop(n, "indeterminate", 3, !1), s = e.prop(n, "class", 3, ""), c = e.state(void 0);
	e.user_effect(() => {
		e.get(c) && (e.get(c).indeterminate = o());
	});
	var l = y(), u = e.child(l);
	e.remove_input_defaults(u), e.bind_this(u, (t) => e.set(c, t), () => e.get(c));
	var d = e.sibling(u, 2);
	i(e.child(d), {
		name: "check",
		size: 14
	}), e.reset(d);
	var f = e.sibling(d, 2), p = (t) => {
		var r = v(), i = e.only_child(r, !0);
		e.template_effect(() => e.set_text(i, n.label)), e.append(t, r);
	};
	e.if(f, (e) => {
		n.label && e(p);
	}), e.reset(l), e.template_effect(() => {
		e.set_class(l, 1, `spui-check${s() ? ` ${s()}` : ""}`), e.set_style(l, n.style), e.set_attribute(u, "id", n.id), e.set_attribute(u, "name", n.name), e.set_value(u, n.value), e.set_checked(u, r()), u.disabled = a(), e.set_attribute(u, "aria-label", n["aria-label"]);
	}), e.delegated("change", u, function(e) {
		r(e.currentTarget.checked), n.onchange?.(r(), e);
	}), e.append(t, l), e.pop();
}
e.delegate(["change"]);
// src/lib/SpRadio.svelte
var x = e.from_html("<span class=\"spui-radio__label\"> </span>"), S = e.from_html("<label><input type=\"radio\"/> <span class=\"spui-radio__dot\"></span> <!></label>");
function C(t, n) {
	e.push(n, !0);
	let r = e.prop(n, "checked", 15, !1), i = e.prop(n, "disabled", 3, !1), a = e.prop(n, "class", 3, "");
	var o = S(), s = e.child(o);
	e.remove_input_defaults(s);
	var c = e.sibling(s, 4), l = (t) => {
		var r = x(), i = e.only_child(r, !0);
		e.template_effect(() => e.set_text(i, n.label)), e.append(t, r);
	};
	e.if(c, (e) => {
		n.label && e(l);
	}), e.reset(o), e.template_effect(() => {
		e.set_class(o, 1, `spui-radio${a() ? ` ${a()}` : ""}`), e.set_style(o, n.style), e.set_attribute(s, "id", n.id), e.set_attribute(s, "name", n.name), e.set_value(s, n.value), e.set_checked(s, r()), s.disabled = i(), e.set_attribute(s, "aria-label", n["aria-label"]);
	}), e.delegated("change", s, function(e) {
		e.currentTarget.checked && (r(!0), n.onchange?.(!0, e));
	}), e.append(t, o), e.pop();
}
e.delegate(["change"]);
// src/lib/SpSwitch.svelte
var w = e.from_html("<span class=\"spui-switch__label\"> </span>"), T = e.from_html("<label><input type=\"checkbox\" role=\"switch\"/> <span class=\"spui-switch__track\"></span> <!></label>");
function E(t, n) {
	e.push(n, !0);
	let r = e.prop(n, "checked", 15, !1), i = e.prop(n, "size", 3, "md"), a = e.prop(n, "disabled", 3, !1), o = e.prop(n, "class", 3, ""), s = e.derived(() => [
		"spui-switch",
		i() === "lg" ? "spui-switch--lg" : i() === "sm" ? "spui-switch--sm" : "",
		o()
	].filter(Boolean).join(" "));
	var c = T(), l = e.child(c);
	e.remove_input_defaults(l);
	var u = e.sibling(l, 4), d = (t) => {
		var r = w(), i = e.only_child(r, !0);
		e.template_effect(() => e.set_text(i, n.label)), e.append(t, r);
	};
	e.if(u, (e) => {
		n.label && e(d);
	}), e.reset(c), e.template_effect(() => {
		e.set_class(c, 1, e.clsx(e.get(s))), e.set_style(c, n.style), e.set_attribute(l, "id", n.id), e.set_attribute(l, "name", n.name), e.set_value(l, n.value), e.set_checked(l, r()), l.disabled = a(), e.set_attribute(l, "aria-label", n["aria-label"]);
	}), e.delegated("change", l, function(e) {
		r(e.currentTarget.checked), n.onchange?.(r(), e);
	}), e.append(t, c), e.pop();
}
e.delegate(["change"]);
// src/lib/SpSegmented.svelte
var D = e.from_html("<button type=\"button\" role=\"tab\"> </button>"), O = e.from_html("<div role=\"tablist\"></div>");
function k(t, n) {
	e.push(n, !0);
	let r = e.prop(n, "items", 19, () => []), i = e.prop(n, "value", 15, ""), a = e.prop(n, "size", 3, "md"), o = e.prop(n, "aria-label", 3, "Segmented control"), s = e.prop(n, "class", 3, ""), c = e.state(void 0), l = e.derived(() => r().map((e) => typeof e == "string" ? {
		label: e,
		value: e
	} : e)), u = e.derived(() => i() === "" ? e.get(l)[0]?.value ?? "" : i()), d = e.derived(() => [
		"spui-segmented",
		a() === "lg" ? "spui-segmented--lg" : a() === "sm" ? "spui-segmented--sm" : "",
		s()
	].filter(Boolean).join(" "));
	function f(e) {
		e !== i() && (i(e), n.onchange?.(e));
	}
	function p(t, n) {
		if (![
			"ArrowLeft",
			"ArrowRight",
			"Home",
			"End"
		].includes(t.key) || !e.get(l).length) return;
		let r = n;
		t.key === "ArrowLeft" ? r = (n - 1 + e.get(l).length) % e.get(l).length : t.key === "ArrowRight" ? r = (n + 1) % e.get(l).length : t.key === "Home" ? r = 0 : t.key === "End" && (r = e.get(l).length - 1);
		let i = e.get(l)[r];
		i && (t.preventDefault(), f(i.value), (e.get(c)?.querySelectorAll(".spui-segmented__item"))?.[r]?.focus());
	}
	var m = O();
	e.each(m, 23, () => e.get(l), (e) => e.value, (t, n, r) => {
		var i = D(), a = e.only_child(i, !0);
		e.template_effect(() => {
			e.set_class(i, 1, `spui-segmented__item${e.get(n).value === e.get(u) ? " is-active" : ""}`), e.set_attribute(i, "aria-selected", e.get(n).value === e.get(u)), e.set_attribute(i, "tabindex", e.get(n).value === e.get(u) ? 0 : -1), e.set_attribute(i, "data-value", e.get(n).value), e.set_text(a, e.get(n).label);
		}), e.delegated("click", i, () => f(e.get(n).value)), e.delegated("keydown", i, (t) => p(t, e.get(r))), e.append(t, i);
	}), e.reset(m), e.bind_this(m, (t) => e.set(c, t), () => e.get(c)), e.template_effect(() => {
		e.set_class(m, 1, e.clsx(e.get(d))), e.set_style(m, n.style), e.set_attribute(m, "aria-label", o());
	}), e.append(t, m), e.pop();
}
e.delegate(["click", "keydown"]);
// src/lib/SpTabs.svelte
var A = e.from_html("<button type=\"button\" role=\"tab\"><!> <span> </span></button>"), j = e.from_html("<div role=\"tablist\"></div>");
function M(t, n) {
	let r = e.props_id();
	e.push(n, !0);
	let a = e.prop(n, "items", 19, () => []), o = e.prop(n, "value", 15, ""), s = e.prop(n, "pills", 3, !1), c = e.prop(n, "aria-label", 3, "Tabs"), l = e.prop(n, "class", 3, ""), u = e.state(void 0), d = e.derived(() => o() === "" ? a()[0]?.value ?? "" : o()), f = e.derived(() => [
		"spui-tabs",
		s() ? "spui-tabs--pills" : "",
		l()
	].filter(Boolean).join(" "));
	function p(e) {
		e !== o() && (o(e), n.onchange?.(e));
	}
	function m(t, n) {
		if (![
			"ArrowLeft",
			"ArrowRight",
			"Home",
			"End"
		].includes(t.key) || !a().length) return;
		let r = n;
		t.key === "ArrowLeft" ? r = (n - 1 + a().length) % a().length : t.key === "ArrowRight" ? r = (n + 1) % a().length : t.key === "Home" ? r = 0 : t.key === "End" && (r = a().length - 1);
		let i = a()[r];
		i && (t.preventDefault(), p(i.value), (e.get(u)?.querySelectorAll(".spui-tab"))?.[r]?.focus());
	}
	var h = j();
	e.each(h, 23, a, (e) => e.value, (t, n, a) => {
		var o = A(), s = e.child(o), c = (t) => {
			i(t, {
				get name() {
					return e.get(n).icon;
				},
				size: 20
			});
		};
		e.if(s, (t) => {
			e.get(n).icon && t(c);
		});
		var l = e.sibling(s, 2), u = e.only_child(l, !0);
		e.reset(o), e.template_effect(() => {
			e.set_class(o, 1, `spui-tab${e.get(n).value === e.get(d) ? " is-active" : ""}`), e.set_attribute(o, "id", `spui-tab-${r}-${e.get(a)}`), e.set_attribute(o, "aria-selected", e.get(n).value === e.get(d)), e.set_attribute(o, "tabindex", e.get(n).value === e.get(d) ? 0 : -1), e.set_text(u, e.get(n).label);
		}), e.delegated("click", o, () => p(e.get(n).value)), e.delegated("keydown", o, (t) => m(t, e.get(a))), e.append(t, o);
	}), e.reset(h), e.bind_this(h, (t) => e.set(u, t), () => e.get(u)), e.template_effect(() => {
		e.set_class(h, 1, e.clsx(e.get(f))), e.set_style(h, n.style), e.set_attribute(h, "aria-label", c());
	}), e.append(t, h), e.pop();
}
e.delegate(["click", "keydown"]);
// src/lib/SpAccordion.svelte
var N = e.from_html("<div><button type=\"button\" class=\"spui-accordion__trigger\"><span> </span> <!></button> <div class=\"spui-accordion__panel\" role=\"region\"><div><div class=\"spui-accordion__content\"> </div></div></div></div>"), P = e.from_html("<div></div>");
function F(t, n) {
	let r = e.props_id();
	e.push(n, !0);
	let a = e.prop(n, "items", 19, () => []), o = e.prop(n, "single", 3, !1), s = e.prop(n, "value", 31, () => e.proxy([])), c = e.prop(n, "class", 3, ""), l = e.derived(() => Array.isArray(s()) ? s() : Number.isInteger(s()) ? [s()] : []);
	function u(t) {
		return e.get(l).includes(t);
	}
	function d(t) {
		let r = e.get(l), i;
		i = r.includes(t) ? r.filter((e) => e !== t) : o() ? [t] : [...r, t].sort((e, t) => e - t), s(i), n.onchange?.(i);
	}
	var f = P();
	e.each(f, 21, a, e.index, (t, n, a) => {
		var o = N(), s = e.child(o), c = e.child(s), l = e.only_child(c, !0);
		i(e.sibling(c, 2), {
			name: "chevron-down",
			size: 20
		}), e.reset(s);
		var f = e.sibling(s, 2), p = e.child(f), m = e.child(p), h = e.only_child(m, !0);
		e.reset(p), e.reset(f), e.reset(o), e.template_effect((t, i) => {
			e.set_class(o, 1, `spui-accordion__item${t ?? ""}`), e.set_attribute(s, "id", `spui-accordion-${r}-trigger-${a}`), e.set_attribute(s, "aria-expanded", i), e.set_attribute(s, "aria-controls", `spui-accordion-${r}-panel-${a}`), e.set_text(l, e.get(n).title), e.set_attribute(f, "id", `spui-accordion-${r}-panel-${a}`), e.set_attribute(f, "aria-labelledby", `spui-accordion-${r}-trigger-${a}`), e.set_text(h, e.get(n).content);
		}, [() => u(a) ? " is-open" : "", () => u(a)]), e.delegated("click", s, () => d(a)), e.append(t, o);
	}), e.reset(f), e.template_effect(() => {
		e.set_class(f, 1, `spui-accordion${c() ? ` ${c()}` : ""}`), e.set_style(f, n.style);
	}), e.append(t, f), e.pop();
}
e.delegate(["click"]);
// src/lib/scroll-lock.ts
var I = 0, L = e.from_html("<h2 class=\"spui-modal__title\"> </h2>"), R = e.from_html("<p class=\"spui-modal__subtitle\"> </p>"), z = e.from_html("<div class=\"spui-modal__footer\"><!></div>"), B = e.from_html("<div role=\"dialog\" aria-modal=\"true\"><div class=\"spui-modal__overlay\" aria-hidden=\"true\"></div> <div class=\"spui-modal__dialog\" tabindex=\"-1\"><div class=\"spui-modal__header\"><div><!> <!></div> <button type=\"button\" class=\"spui-modal__close\" aria-label=\"Close\"><!></button></div> <div class=\"spui-modal__body\"><!></div> <!></div></div>");
function V(t, r) {
	let a = e.props_id();
	e.push(r, !0);
	let o = e.prop(r, "open", 15, !1), s = e.prop(r, "class", 3, ""), c = e.derived(() => `spui-modal-${a}-title`), l = e.state(void 0), u = e.derived(() => typeof r.size == "number" ? `${r.size}px` : r.size), d = e.derived(() => e.get(u) ? `width:${e.get(u)};max-width:min(${e.get(u)}, 100%);` : "");
	function f(e) {
		return document.body.appendChild(e), { destroy() {
			e.remove();
		} };
	}
	function p() {
		o() && (o(!1), r.onclose?.());
	}
	function m() {
		return e.get(l) ? Array.from(e.get(l).querySelectorAll("a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex=\"-1\"])")) : [];
	}
	function h(t) {
		if (!o()) return;
		if (t.key === "Escape") {
			t.preventDefault(), p();
			return;
		}
		if (t.key !== "Tab") return;
		let n = m();
		if (!n.length) {
			t.preventDefault(), e.get(l)?.focus();
			return;
		}
		let r = n[0], i = n[n.length - 1], a = document.activeElement;
		t.shiftKey ? a !== r && e.get(l) && a instanceof Node && e.get(l).contains(a) || (t.preventDefault(), i.focus()) : a === i && (t.preventDefault(), r.focus());
	}
	e.user_effect(() => {
		if (!o() || typeof document > "u") return;
		typeof document < "u" && (I += 1, document.body.classList.add("spui-modal-open"));
		let t = document.activeElement instanceof HTMLElement ? document.activeElement : null;
		return document.addEventListener("keydown", h, !0), n().then(() => {
			o() && e.get(l) && (e.get(l).querySelector("input:not([type=\"hidden\"]):not([disabled]), select:not([disabled]), textarea:not([disabled])") ?? m()[0] ?? e.get(l)).focus();
		}), () => {
			document.removeEventListener("keydown", h, !0), typeof document < "u" && (I = Math.max(0, I - 1)) === 0 && document.body.classList.remove("spui-modal-open"), t && t.isConnected && t.focus();
		};
	});
	var g = e.comment(), _ = e.first_child(g), v = (t) => {
		var n = B(), a = e.child(n), o = e.sibling(a, 2), u = e.child(o), m = e.child(u), h = e.child(m), g = (t) => {
			var n = L(), i = e.only_child(n, !0);
			e.template_effect(() => {
				e.set_attribute(n, "id", e.get(c)), e.set_text(i, r.title);
			}), e.append(t, n);
		};
		e.if(h, (e) => {
			r.title && e(g);
		});
		var _ = e.sibling(h, 2), v = (t) => {
			var n = R(), i = e.only_child(n, !0);
			e.template_effect(() => e.set_text(i, r.subtitle)), e.append(t, n);
		};
		e.if(_, (e) => {
			r.subtitle && e(v);
		}), e.reset(m);
		var y = e.sibling(m, 2);
		i(e.child(y), {
			name: "close",
			size: 20
		}), e.reset(y), e.reset(u);
		var b = e.sibling(u, 2), x = e.child(b);
		e.snippet(x, () => r.children ?? e.noop), e.reset(b);
		var S = e.sibling(b, 2), C = (t) => {
			var n = z(), i = e.child(n);
			e.snippet(i, () => r.footer), e.reset(n), e.append(t, n);
		};
		e.if(S, (e) => {
			r.footer && e(C);
		}), e.reset(o), e.bind_this(o, (t) => e.set(l, t), () => e.get(l)), e.reset(n), e.action(n, (e) => f?.(e)), e.template_effect(() => {
			e.set_class(n, 1, `spui-modal is-open${s() ? ` ${s()}` : ""}`), e.set_attribute(n, "aria-labelledby", r.title ? e.get(c) : void 0), e.set_attribute(n, "aria-label", r.title ? void 0 : r["aria-label"]), e.set_style(n, r.style), e.set_style(o, e.get(d));
		}), e.delegated("click", a, p), e.delegated("click", y, p), e.append(t, n);
	};
	e.if(_, (e) => {
		o() && e(v);
	}), e.append(t, g), e.pop();
}
e.delegate(["click"]);
// src/lib/SpPagination.svelte
var ee = e.from_html("<span class=\"spui-page-btn spui-page-btn--ellipsis\" aria-hidden=\"true\">&hellip;</span>"), te = e.from_html("<button type=\"button\"> </button>"), ne = e.from_html("<nav><button type=\"button\" class=\"spui-page-btn\" aria-label=\"Previous page\"><!></button> <!> <button type=\"button\" class=\"spui-page-btn\" aria-label=\"Next page\"><!></button></nav>");
function H(t, n) {
	e.push(n, !0);
	let r = e.prop(n, "page", 15, 1), a = e.prop(n, "pageCount", 3, 1), o = e.prop(n, "aria-label", 3, "Pagination"), s = e.prop(n, "class", 3, ""), c = e.derived(() => Math.max(1, Math.floor(a()) || 1)), l = e.derived(() => Math.min(Math.max(1, Math.floor(r()) || 1), e.get(c)));
	function u(e, t) {
		if (t <= 7) return Array.from({ length: t }, (e, t) => t + 1);
		let n = [1], r = Math.max(2, Math.min(e - 1, t - 4)), i = Math.min(t - 1, Math.max(e + 1, 5));
		r > 2 && n.push("ellipsis");
		for (let e = r; e <= i; e += 1) n.push(e);
		return i < t - 1 && n.push("ellipsis"), n.push(t), n;
	}
	let d = e.derived(() => u(e.get(l), e.get(c)));
	function f(t) {
		let i = Math.min(Math.max(1, t), e.get(c));
		i !== e.get(l) && (r(i), n.onchange?.(i));
	}
	var p = ne(), m = e.child(p);
	i(e.child(m), {
		name: "chevron-left",
		size: 18
	}), e.reset(m);
	var h = e.sibling(m, 2);
	e.each(h, 17, () => e.get(d), e.index, (t, n) => {
		var r = e.comment(), i = e.first_child(r), a = (t) => {
			var n = ee();
			e.append(t, n);
		}, o = (t) => {
			var r = te(), i = e.only_child(r, !0);
			e.template_effect(() => {
				e.set_class(r, 1, `spui-page-btn${e.get(n) === e.get(l) ? " is-active" : ""}`), e.set_attribute(r, "aria-current", e.get(n) === e.get(l) ? "page" : void 0), e.set_attribute(r, "aria-label", `Page ${e.get(n)}`), e.set_text(i, e.get(n));
			}), e.delegated("click", r, () => f(e.get(n))), e.append(t, r);
		};
		e.if(i, (t) => {
			e.get(n) === "ellipsis" ? t(a) : t(o, -1);
		}), e.append(t, r);
	});
	var g = e.sibling(h, 2);
	i(e.child(g), {
		name: "chevron-right",
		size: 18
	}), e.reset(g), e.reset(p), e.template_effect(() => {
		e.set_class(p, 1, `spui-pagination${s() ? ` ${s()}` : ""}`), e.set_style(p, n.style), e.set_attribute(p, "aria-label", o()), m.disabled = e.get(l) <= 1, g.disabled = e.get(l) >= e.get(c);
	}), e.delegated("click", m, () => f(e.get(l) - 1)), e.delegated("click", g, () => f(e.get(l) + 1)), e.append(t, p), e.pop();
}
e.delegate(["click"]);
// src/lib/SpRating.svelte
var U = e.from_html("<span aria-hidden=\"true\"><!></span>"), W = e.from_html("<button type=\"button\"><!></button>"), G = e.from_html("<span></span>");
function K(t, n) {
	e.push(n, !0);
	let r = e.prop(n, "value", 15, 0), a = e.prop(n, "max", 3, 5), o = e.prop(n, "readonly", 3, !1), s = e.prop(n, "size", 3, "md"), c = e.prop(n, "label", 3, "Rating"), l = e.prop(n, "class", 3, ""), u = e.derived(() => Math.max(1, Math.floor(a()))), d = e.derived(() => Array.from({ length: e.get(u) }, (e, t) => t + 1)), f = e.derived(() => Math.min(Math.max(0, Number(r()) || 0), e.get(u)));
	function p(t) {
		let n = Math.floor(e.get(f)), r = e.get(f) % 1 >= .5;
		return t <= n ? "is-full" : r && t === Math.ceil(e.get(f)) ? "is-half" : "";
	}
	var m = G();
	e.each(m, 20, () => e.get(d), (e) => e, (t, a) => {
		var c = e.comment(), l = e.first_child(c), u = (t) => {
			var n = U(), r = e.child(n);
			{
				let t = e.derived(() => s() === "sm" ? 16 : 20);
				i(r, {
					name: "star",
					get size() {
						return e.get(t);
					}
				});
			}
			e.reset(n), e.template_effect((t) => e.set_class(n, 1, `spui-rating__star ${t ?? ""}`), [() => p(a)]), e.append(t, n);
		}, d = (t) => {
			var c = W(), l = e.child(c);
			{
				let t = e.derived(() => s() === "sm" ? 16 : 20);
				i(l, {
					name: "star",
					get size() {
						return e.get(t);
					}
				});
			}
			e.reset(c), e.template_effect((t) => {
				e.set_class(c, 1, `spui-rating__star ${t ?? ""}`), e.set_attribute(c, "aria-label", `${a} ${a === 1 ? "star" : "stars"}`), e.set_attribute(c, "aria-pressed", a <= e.get(f));
			}, [() => p(a)]), e.delegated("click", c, () => function(e) {
				o() || (r(e), n.onchange?.(e));
			}(a)), e.append(t, c);
		};
		e.if(l, (e) => {
			o() ? e(u) : e(d, -1);
		}), e.append(t, c);
	}), e.reset(m), e.template_effect(() => {
		e.set_class(m, 1, `spui-rating${s() === "sm" ? " spui-rating--sm" : ""}${l() ? ` ${l()}` : ""}`), e.set_style(m, n.style), e.set_attribute(m, "role", o() ? "img" : "group"), e.set_attribute(m, "aria-label", `${c()}: ${e.get(f)} out of ${e.get(u)}`);
	}), e.append(t, m), e.pop();
}
e.delegate(["click"]);
// src/lib/SpProgress.svelte
var q = e.from_html("<div role=\"progressbar\" aria-valuemin=\"0\" aria-valuemax=\"100\"><div class=\"spui-progress__bar\"></div></div>");
function J(t, n) {
	e.push(n, !0);
	let r = e.prop(n, "value", 3, 0), i = e.prop(n, "tone", 3, "primary"), a = e.prop(n, "size", 3, "md"), o = e.prop(n, "class", 3, ""), s = e.derived(() => Math.min(100, Math.max(0, Number(r()) || 0))), c = e.derived(() => [
		"spui-progress",
		i() === "primary" ? "" : `spui-progress--${i()}`,
		a() === "sm" ? "spui-progress--sm" : "",
		o()
	].filter(Boolean).join(" "));
	var l = q(), u = e.only_child(l);
	e.template_effect((t) => {
		e.set_class(l, 1, e.clsx(e.get(c))), e.set_style(l, n.style), e.set_attribute(l, "aria-valuenow", t), e.set_style(u, `--spui-value: ${e.get(s)}%`);
	}, [() => Math.round(e.get(s))]), e.append(t, l), e.pop();
}
// src/lib/SpRing.svelte
var Y = e.from_html("<div role=\"img\"></div>");
function X(t, n) {
	e.push(n, !0);
	let r = e.prop(n, "value", 3, 0), i = e.prop(n, "size", 3, 112), a = e.prop(n, "tone", 3, "primary"), o = e.prop(n, "class", 3, ""), s = e.derived(() => Math.min(100, Math.max(0, Number(r()) || 0))), c = e.derived(() => n.label ?? `${Math.round(e.get(s))}%`), l = e.derived(() => [
		"spui-ring",
		a() === "primary" ? "" : `spui-ring--${a()}`,
		o()
	].filter(Boolean).join(" ")), u = e.derived(() => `--spui-ring-value:${e.get(s)};--spui-ring-size:${i()}px;${n.style ?? ""}`);
	var d = Y();
	e.template_effect(() => {
		e.set_class(d, 1, e.clsx(e.get(l))), e.set_style(d, e.get(u)), e.set_attribute(d, "data-spui-ring-label", e.get(c)), e.set_attribute(d, "aria-label", `${e.get(c)} progress`);
	}), e.append(t, d), e.pop();
}
// src/lib/SpBadge.svelte
var Z = e.from_html("<span><!></span>");
function re(t, n) {
	e.push(n, !0);
	let r = e.prop(n, "tone", 3, "primary"), i = e.prop(n, "solid", 3, !1), a = e.prop(n, "dot", 3, !1), o = e.prop(n, "size", 3, "sm"), s = e.prop(n, "class", 3, ""), c = e.derived(() => [
		"spui-badge",
		`spui-badge--${r()}`,
		i() ? "spui-badge--solid" : "",
		a() ? "spui-badge--dot" : "",
		o() === "md" ? "spui-badge--md" : "",
		s()
	].filter(Boolean).join(" "));
	var l = Z(), u = e.child(l);
	e.snippet(u, () => n.children ?? e.noop), e.reset(l), e.template_effect(() => {
		e.set_class(l, 1, e.clsx(e.get(c))), e.set_style(l, n.style);
	}), e.append(t, l), e.pop();
}
// src/lib/SpTag.svelte
var ie = e.from_html("<button type=\"button\" class=\"spui-tag__close\"><!></button>"), ae = e.from_html("<span><!> <!></span>");
function oe(t, n) {
	e.push(n, !0);
	let r = e.prop(n, "tone", 3, "neutral"), a = e.prop(n, "size", 3, "md"), o = e.prop(n, "closable", 3, !1), s = e.prop(n, "closeLabel", 3, "Remove"), c = e.prop(n, "class", 3, ""), l = e.derived(() => [
		"spui-tag",
		r() === "neutral" ? "" : `spui-tag--${r()}`,
		a() === "lg" ? "spui-tag--lg" : a() === "sm" ? "spui-tag--sm" : "",
		c()
	].filter(Boolean).join(" "));
	var u = ae(), d = e.child(u);
	e.snippet(d, () => n.children ?? e.noop);
	var f = e.sibling(d, 2), p = (t) => {
		var r = ie();
		i(e.child(r), {
			name: "close",
			size: 12
		}), e.reset(r), e.template_effect(() => e.set_attribute(r, "aria-label", s())), e.delegated("click", r, function(...e) {
			n.onclose?.apply(this, e);
		}), e.append(t, r);
	};
	e.if(f, (e) => {
		o() && e(p);
	}), e.reset(u), e.template_effect(() => {
		e.set_class(u, 1, e.clsx(e.get(l))), e.set_style(u, n.style);
	}), e.append(t, u), e.pop();
}
e.delegate(["click"]);
// src/lib/SpAvatar.svelte
var se = e.from_html("<span aria-hidden=\"true\"><!></span>");
function ce(t, n) {
	e.push(n, !0);
	let r = {
		blue: ["#ecf2ff", "#1e5eff"],
		grey: ["#e6e9f4", "#5a607f"],
		green: ["#daf9ec", "#06a561"],
		red: ["#fde7ea", "#f0142f"],
		yellow: ["#fff9e1", "#f99600"],
		purple: ["#f0e9ff", "#7b4dff"],
		cyan: ["#e0f8ff", "#0aa5d8"]
	}, a = e.prop(n, "name", 3, ""), o = e.prop(n, "tone", 3, "blue"), s = e.prop(n, "size", 3, 48), c = e.prop(n, "class", 3, ""), l = e.derived(() => {
		let e = a().trim().split(/\s+/).filter(Boolean);
		return e.length ? e.slice(0, 2).map((e) => Array.from(e)[0] ?? "").join("").toUpperCase() : "";
	}), u = e.derived(() => r[o()] ?? r.blue), d = e.derived(() => n.icon ?? (e.get(l) ? void 0 : "user")), f = e.derived(() => `--spui-avatar-size:${s()}px;--spui-avatar-bg:${e.get(u)[0]};--spui-avatar-fg:${e.get(u)[1]};${n.style ?? ""}`);
	var p = se(), m = e.child(p), h = (t) => {
		{
			let n = e.derived(() => Math.round(s() * .52));
			i(t, {
				get name() {
					return e.get(d);
				},
				get size() {
					return e.get(n);
				}
			});
		}
	}, g = (t) => {
		var n = e.text();
		e.template_effect(() => e.set_text(n, e.get(l))), e.append(t, n);
	};
	e.if(m, (t) => {
		e.get(d) ? t(h) : t(g, -1);
	}), e.reset(p), e.template_effect(() => {
		e.set_class(p, 1, `spui-avatar spui-avatar--${s() ?? ""} spui-avatar--${o() ?? ""}${c() ? ` ${c()}` : ""}`), e.set_style(p, e.get(f));
	}), e.append(t, p), e.pop();
}
// src/lib/SpCard.svelte
var le = e.from_html("<h2 class=\"spui-card__title\"> </h2>"), ue = e.from_html("<p class=\"spui-card__subtitle\"> </p>"), de = e.from_html("<div><!></div>"), et = e.from_html("<div class=\"spui-card__header\"><div><!> <!> <!></div> <!></div> <div class=\"spui-card__body\"><!></div>", 1), tt = e.from_html("<section><!></section>");
function nt(t, n) {
	e.push(n, !0);
	let r = e.prop(n, "flat", 3, !1), i = e.prop(n, "bordered", 3, !1), a = e.prop(n, "borderedShadow", 3, !1), o = e.prop(n, "pad", 3, "md"), s = e.prop(n, "class", 3, ""), c = e.derived(() => !!(n.title || n.subtitle || n.header || n.actions)), l = e.derived(() => [
		"spui-card",
		r() ? "spui-card--flat" : "",
		i() ? "spui-card--bordered" : "",
		a() ? "spui-card--bordered-shadow" : "",
		o() === "sm" ? "spui-card--pad-sm" : o() === "lg" ? "spui-card--pad-lg" : "",
		s()
	].filter(Boolean).join(" "));
	var u = tt(), d = e.child(u), f = (t) => {
		var r = et(), i = e.first_child(r), a = e.child(i), o = e.child(a), s = (t) => {
			var r = le(), i = e.only_child(r, !0);
			e.template_effect(() => e.set_text(i, n.title)), e.append(t, r);
		};
		e.if(o, (e) => {
			n.title && e(s);
		});
		var c = e.sibling(o, 2), l = (t) => {
			var r = ue(), i = e.only_child(r, !0);
			e.template_effect(() => e.set_text(i, n.subtitle)), e.append(t, r);
		};
		e.if(c, (e) => {
			n.subtitle && e(l);
		});
		var u = e.sibling(c, 2);
		e.snippet(u, () => n.header ?? e.noop), e.reset(a);
		var d = e.sibling(a, 2), f = (t) => {
			var r = de(), i = e.child(r);
			e.snippet(i, () => n.actions), e.reset(r), e.append(t, r);
		};
		e.if(d, (e) => {
			n.actions && e(f);
		}), e.reset(i);
		var p = e.sibling(i, 2), m = e.child(p);
		e.snippet(m, () => n.children ?? e.noop), e.reset(p), e.append(t, r);
	}, p = (t) => {
		var r = e.comment(), i = e.first_child(r);
		e.snippet(i, () => n.children ?? e.noop), e.append(t, r);
	};
	e.if(d, (t) => {
		e.get(c) ? t(f) : t(p, -1);
	}), e.reset(u), e.template_effect(() => {
		e.set_class(u, 1, e.clsx(e.get(l))), e.set_attribute(u, "id", n.id), e.set_style(u, n.style);
	}), e.append(t, u), e.pop();
}
// src/lib/SpAlert.svelte
var rt = e.from_html("<button type=\"button\" class=\"spui-alert__close\" aria-label=\"Dismiss\"><!></button>"), Q = e.from_html("<div><!> <div class=\"spui-alert__text\"><!></div> <!></div>");
function it(t, n) {
	e.push(n, !0);
	let r = {
		primary: "info",
		success: "check-circle",
		warning: "alert-triangle",
		danger: "alert-circle",
		neutral: "info"
	}, a = e.prop(n, "tone", 3, "primary"), o = e.prop(n, "light", 3, !1), s = e.prop(n, "dismissible", 3, !1), c = e.prop(n, "class", 3, ""), l = e.state(!0), u = e.derived(() => r[a()] ?? "info"), d = e.derived(() => [
		"spui-alert",
		`spui-alert--${a()}`,
		o() ? "spui-alert--light" : "",
		c()
	].filter(Boolean).join(" "));
	function f() {
		e.set(l, !1), n.ondismiss?.();
	}
	var p = e.comment(), m = e.first_child(p), h = (t) => {
		var r = Q(), o = e.child(r);
		i(o, {
			get name() {
				return e.get(u);
			},
			size: 20
		});
		var c = e.sibling(o, 2), l = e.child(c);
		e.snippet(l, () => n.children ?? e.noop), e.reset(c);
		var p = e.sibling(c, 2), m = (t) => {
			var n = rt();
			i(e.child(n), {
				name: "close",
				size: 18
			}), e.reset(n), e.delegated("click", n, f), e.append(t, n);
		};
		e.if(p, (e) => {
			s() && e(m);
		}), e.reset(r), e.template_effect(() => {
			e.set_class(r, 1, e.clsx(e.get(d))), e.set_style(r, n.style), e.set_attribute(r, "role", a() === "danger" || a() === "warning" ? "alert" : "status");
		}), e.append(t, r);
	};
	e.if(m, (t) => {
		e.get(l) && t(h);
	}), e.append(t, p), e.pop();
}
e.delegate(["click"]);
// src/lib/toast.svelte.ts
var at = 3200, ot = 180, st = {
	success: "check-circle",
	warning: "alert-triangle",
	danger: "alert-circle",
	neutral: "info"
}, $ = new class {
	#e = e.state(e.proxy([]));
	get items() {
		return e.get(this.#e);
	}
	set items(t) {
		e.set(this.#e, t, !0);
	}
	#t = 0;
	#n = /* @__PURE__ */ new Map();
	push(e, t = {}) {
		let n = t.type ?? "success", r = ++this.#t, i = {
			id: r,
			message: e,
			type: n,
			icon: t.icon ?? st[n],
			leaving: !1
		};
		this.items = [...this.items, i];
		let a = t.duration === void 0 ? at : t.duration;
		return a > 0 && this.#n.set(r, setTimeout(() => this.dismiss(r), a)), r;
	}
	dismiss(e) {
		let t = this.items.find((t) => t.id === e);
		if (!t || t.leaving) return;
		let n = this.#n.get(e);
		n && (clearTimeout(n), this.#n.delete(e)), this.items = this.items.map((t) => t.id === e ? {
			...t,
			leaving: !0
		} : t), setTimeout(() => {
			this.items = this.items.filter((t) => t.id !== e);
		}, ot);
	}
	clear() {
		for (let e of this.#n.values()) clearTimeout(e);
		this.#n.clear(), this.items = [];
	}
}();
function ct(e, t = {}) {
	return $.push(e, t);
}
// src/lib/SpToastHost.svelte
var lt = e.from_html("<div role=\"status\"><!> <span class=\"spui-toast__text\"> </span> <button type=\"button\" class=\"spui-toast__close\" aria-label=\"Dismiss\"><!></button></div>"), ut = e.from_html("<div aria-live=\"polite\" aria-atomic=\"false\"></div>");
function dt(t, n) {
	e.push(n, !0);
	let r = e.prop(n, "class", 3, "");
	var a = ut();
	e.each(a, 21, () => $.items, (e) => e.id, (t, n) => {
		var r = lt(), a = e.child(r);
		i(a, {
			get name() {
				return e.get(n).icon;
			},
			size: 20,
			class: "spui-toast__icon"
		});
		var o = e.sibling(a, 2), s = e.only_child(o, !0), c = e.sibling(o, 2);
		i(e.child(c), {
			name: "close",
			size: 18
		}), e.reset(c), e.reset(r), e.template_effect(() => {
			e.set_class(r, 1, `spui-toast spui-toast--light spui-toast--${e.get(n).type ?? ""}${e.get(n).leaving ? " is-leaving" : ""}`), e.set_text(s, e.get(n).message);
		}), e.delegated("click", c, () => $.dismiss(e.get(n).id)), e.append(t, r);
	}), e.reset(a), e.template_effect(() => {
		e.set_class(a, 1, `spui-toast-stack${r() ? ` ${r()}` : ""}`), e.set_style(a, n.style);
	}), e.append(t, a), e.pop();
}
e.delegate(["click"]);
export { F as SpAccordion, it as SpAlert, ce as SpAvatar, re as SpBadge, o as SpButton, nt as SpCard, b as SpCheckbox, i as SpIcon, f as SpInput, V as SpModal, H as SpPagination, J as SpProgress, C as SpRadio, K as SpRating, X as SpRing, k as SpSegmented, _ as SpSelect, E as SpSwitch, M as SpTabs, oe as SpTag, dt as SpToastHost, ct as toast, $ as toastStore };
