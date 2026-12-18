import { icons as e } from "@simple-portal-ui/core/icons";
import { jsx as t, jsxs as n } from "react/jsx-runtime";
import { createContext as r, useCallback as i, useContext as a, useEffect as o, useId as s, useMemo as c, useRef as l, useState as u } from "react";
import { createPortal as d } from "react-dom";
// src/utils.ts
function f(...e) {
	return e.filter(Boolean).join(" ");
}
function p(e, t, n) {
	return Number.isNaN(e) ? t : Math.min(Math.max(e, t), n);
}
var m = {
	blue: ["#ecf2ff", "#1e5eff"],
	grey: ["#e6e9f4", "#5a607f"],
	green: ["#daf9ec", "#06a561"],
	red: ["#fde7ea", "#f0142f"],
	yellow: ["#fff9e1", "#f99600"],
	purple: ["#f0e9ff", "#7b4dff"],
	cyan: ["#e0f8ff", "#0aa5d8"]
};
function h(e) {
	if (!e) return "";
	let t = e.trim().split(/\s+/).filter(Boolean);
	return t.length === 0 ? "" : t.slice(0, 2).map((e) => e.charAt(0).toUpperCase()).join("");
}
function g(e) {
	return e.map((e) => typeof e == "string" ? {
		label: e,
		value: e
	} : e);
}
// src/components/SpIcon.tsx
var _ = /* @__PURE__ */ new Set([
	"google",
	"facebook",
	"apple",
	"paypal",
	"github",
	"twitter",
	"linkedin",
	"instagram",
	"youtube"
]);
function v({ name: n, size: r = 24, className: i, style: a }) {
	let o = e[n] ?? e.dot ?? "", s = _.has(n);
	return /* @__PURE__ */ t("svg", {
		className: f("spui-icon", s && "spui-icon--solid", i),
		width: r,
		height: r,
		viewBox: "0 0 24 24",
		"aria-hidden": "true",
		focusable: "false",
		style: a,
		dangerouslySetInnerHTML: { __html: o }
	});
}
// src/components/SpButton.tsx
function y({ variant: e = "primary", size: r = "lg", icon: i, iconOnly: a = !1, block: o = !1, loading: s = !1, disabled: c = !1, type: l = "button", className: u, children: d, ...p }) {
	let m = r === "sm" ? 20 : 24, h = !!i;
	return /* @__PURE__ */ n("button", {
		...p,
		type: l,
		className: f("spui-btn", `spui-btn--${e}`, r !== "lg" && `spui-btn--${r}`, h && !a && "spui-btn--icon", a && "spui-btn--icon-only", o && "spui-btn--block", s && "is-loading", u),
		disabled: c || s,
		"aria-busy": s || void 0,
		children: [
			s ? /* @__PURE__ */ t(v, {
				name: "loader",
				size: m,
				style: { animation: "spui-spin 0.8s linear infinite" }
			}) : h && i != null && /* @__PURE__ */ t(v, {
				name: i,
				size: m
			}),
			!a && d,
			a && !h && !s && d
		]
	});
}
// src/components/SpInput.tsx
function b({ label: e, size: r = "md", hint: i, error: a, success: o = !1, icon: c, block: l = !1, className: u, style: d, id: p, inputClassName: m, "aria-describedby": h, ...g }) {
	let _ = s(), y = p ?? _, b = !!a, x = typeof a == "string" && a.length > 0 ? a : void 0, S = i && !x ? `${y}-hint` : void 0, C = x ? `${y}-error` : void 0, w = [
		C,
		S,
		h
	].filter(Boolean).join(" ") || void 0;
	return /* @__PURE__ */ n("div", {
		className: f("spui-field", r === "lg" && "spui-field--lg", b && "spui-field--error", u),
		style: d,
		children: [
			e && /* @__PURE__ */ t("label", {
				className: "spui-field__label",
				htmlFor: y,
				children: e
			}),
			/* @__PURE__ */ n("div", {
				className: f("spui-input-wrap", l && "spui-w-100"),
				children: [c && /* @__PURE__ */ t("span", {
					className: "spui-input-icon",
					children: /* @__PURE__ */ t(v, {
						name: c,
						size: 20
					})
				}), /* @__PURE__ */ t("input", {
					...g,
					id: y,
					className: f("spui-input", r !== "md" && `spui-input--${r}`, o && "spui-input--success", b && "spui-input--error", m),
					"aria-invalid": b || void 0,
					"aria-describedby": w
				})]
			}),
			x && /* @__PURE__ */ t("div", {
				className: "spui-field__error",
				id: C,
				children: x
			}),
			S && /* @__PURE__ */ t("div", {
				className: "spui-field__hint",
				id: S,
				children: i
			})
		]
	});
}
// src/components/SpSelect.tsx
function x({ options: e, placeholder: r, icon: a, size: d = "md", label: p, disabled: m = !1, id: h, value: _, onChange: y, className: b, style: x, block: S = !1, name: C, ariaLabel: w }) {
	let [T, E] = u(!1), [D, O] = u(-1), k = l(null), A = l(null), j = s(), M = h ?? `${j}-toggle`, N = `${j}-listbox`, P = c(() => g(e), [e]), F = P.findIndex((e) => e.value === _), I = F >= 0 ? P[F] : void 0, L = I ? I.label : r ?? "", R = !I, z = i(() => {
		m || (O(F >= 0 ? F : 0), E(!0));
	}, [m, F]), B = i((e) => {
		E(!1), y?.(e), A.current?.focus();
	}, [y]);
	o(() => {
		m && T && E(!1);
	}, [m, T]), o(() => {
		if (!T) return;
		let e = (e) => {
			let t = k.current, n = e.target;
			t && n instanceof Node && !t.contains(n) && E(!1);
		}, t = (e) => {
			e.key === "Escape" && (E(!1), A.current?.focus());
		};
		return document.addEventListener("mousedown", e), document.addEventListener("touchstart", e), document.addEventListener("keydown", t), () => {
			document.removeEventListener("mousedown", e), document.removeEventListener("touchstart", e), document.removeEventListener("keydown", t);
		};
	}, [T]), o(() => {
		if (!T || D < 0) return;
		let e = document.getElementById(`${j}-opt-${D}`);
		e && typeof e.scrollIntoView == "function" && e.scrollIntoView({ block: "nearest" });
	}, [
		T,
		D,
		j
	]);
	let V = /* @__PURE__ */ n("div", {
		ref: k,
		className: f("spui-dropdown", d !== "md" && `spui-dropdown--${d}`, S && "spui-w-100", T && "is-open", !p && b),
		style: p ? void 0 : x,
		children: [/* @__PURE__ */ n("button", {
			ref: A,
			id: M,
			type: "button",
			name: C,
			className: "spui-dropdown__toggle",
			"aria-haspopup": "listbox",
			"aria-expanded": T,
			"aria-controls": N,
			"aria-activedescendant": T && D >= 0 && P[D] ? `${j}-opt-${D}` : void 0,
			"aria-label": w,
			disabled: m,
			onClick: () => {
				T ? E(!1) : z();
			},
			onKeyDown: (e) => {
				if (!m) {
					if (e.key === "ArrowDown" || e.key === "ArrowUp") {
						if (e.preventDefault(), !T) {
							z();
							return;
						}
						if (P.length === 0) return;
						let t = e.key === "ArrowDown" ? 1 : -1;
						O((e) => ((e < 0 ? 0 : e) + t + P.length) % P.length);
					} else if (e.key === "Home" && T) e.preventDefault(), O(0);
					else if (e.key === "End" && T) e.preventDefault(), O(Math.max(0, P.length - 1));
					else if ((e.key === "Enter" || e.key === " ") && T) {
						e.preventDefault();
						let t = P[D];
						t && B(t.value);
					}
				}
			},
			children: [
				a && /* @__PURE__ */ t(v, {
					name: a,
					size: 20
				}),
				/* @__PURE__ */ t("span", {
					className: f("spui-dropdown__value", R && "is-placeholder"),
					children: L
				}),
				/* @__PURE__ */ t(v, {
					name: "chevron-down",
					size: 20
				})
			]
		}), /* @__PURE__ */ t("div", {
			className: "spui-dropdown__menu",
			id: N,
			role: "listbox",
			"aria-labelledby": M,
			children: P.map((e, n) => {
				let r = e.value === _, i = T && n === D;
				return /* @__PURE__ */ t("button", {
					id: `${j}-opt-${n}`,
					type: "button",
					role: "option",
					tabIndex: -1,
					"aria-selected": r,
					className: f("spui-dropdown__item", r && "is-selected", i && "is-active"),
					style: i && !r ? {
						background: "var(--spui-bg-subtle)",
						color: "var(--spui-text-heading)"
					} : void 0,
					onMouseDown: (e) => e.preventDefault(),
					onMouseEnter: () => O(n),
					onClick: () => B(e.value),
					children: e.label
				}, e.value);
			})
		})]
	});
	return p ? /* @__PURE__ */ n("div", {
		className: f("spui-field", d === "lg" && "spui-field--lg", b),
		style: x,
		children: [/* @__PURE__ */ t("label", {
			className: "spui-field__label",
			htmlFor: M,
			children: p
		}), V]
	}) : V;
}
// src/components/SpCheckbox.tsx
function S({ label: e, indeterminate: r = !1, checked: i, onChange: a, disabled: s = !1, className: c, style: u, ...d }) {
	let p = l(null);
	return o(() => {
		p.current && (p.current.indeterminate = r);
	}, [r]), /* @__PURE__ */ n("label", {
		className: f("spui-check", c),
		style: u,
		children: [
			/* @__PURE__ */ t("input", {
				...d,
				ref: p,
				type: "checkbox",
				checked: i,
				disabled: s,
				onChange: (e) => a?.(e.target.checked)
			}),
			/* @__PURE__ */ t("span", {
				className: "spui-check__box",
				children: /* @__PURE__ */ t(v, {
					name: "check",
					size: 14
				})
			}),
			e != null && /* @__PURE__ */ t("span", {
				className: "spui-check__label",
				children: e
			})
		]
	});
}
// src/components/SpRadio.tsx
function C({ label: e, value: r, checked: i, onChange: a, disabled: o = !1, className: s, style: c, ...l }) {
	return /* @__PURE__ */ n("label", {
		className: f("spui-radio", s),
		style: c,
		children: [
			/* @__PURE__ */ t("input", {
				...l,
				type: "radio",
				value: r,
				checked: i,
				disabled: o,
				onChange: (e) => a?.(e.target.checked)
			}),
			/* @__PURE__ */ t("span", {
				className: "spui-radio__dot",
				"aria-hidden": "true"
			}),
			e != null && /* @__PURE__ */ t("span", {
				className: "spui-radio__label",
				children: e
			})
		]
	});
}
// src/components/SpSwitch.tsx
function w({ label: e, size: r = "md", checked: i, onChange: a, disabled: o = !1, className: s, style: c, ...l }) {
	return /* @__PURE__ */ n("label", {
		className: f("spui-switch", r !== "md" && `spui-switch--${r}`, s),
		style: c,
		children: [
			/* @__PURE__ */ t("input", {
				...l,
				type: "checkbox",
				role: "switch",
				checked: i,
				disabled: o,
				onChange: (e) => a?.(e.target.checked)
			}),
			/* @__PURE__ */ t("span", {
				className: "spui-switch__track",
				"aria-hidden": "true"
			}),
			e != null && /* @__PURE__ */ t("span", {
				className: "spui-switch__label",
				children: e
			})
		]
	});
}
// src/components/SpSegmented.tsx
function T({ items: e, size: n = "md", value: r, onChange: i, className: a, style: o, ariaLabel: s }) {
	let c = g(e), [d, p] = u(() => c[0]?.value ?? ""), m = r !== void 0, h = m ? r : d, _ = c.some((e) => e.value === h) ? h : c[0]?.value ?? "", v = l([]), y = (e) => {
		m || p(e), i?.(e);
	}, b = (e, t) => {
		if (c.length === 0) return;
		let n = null;
		if (e.key === "ArrowRight" || e.key === "ArrowDown" ? n = (t + 1) % c.length : e.key === "ArrowLeft" || e.key === "ArrowUp" ? n = (t - 1 + c.length) % c.length : e.key === "Home" ? n = 0 : e.key === "End" && (n = c.length - 1), n === null) return;
		e.preventDefault();
		let r = c[n];
		r && (y(r.value), v.current[n]?.focus());
	};
	return /* @__PURE__ */ t("div", {
		className: f("spui-segmented", n !== "md" && `spui-segmented--${n}`, a),
		style: o,
		role: "tablist",
		"aria-label": s,
		children: c.map((e, n) => {
			let r = e.value === _;
			return /* @__PURE__ */ t("button", {
				ref: (e) => {
					v.current[n] = e;
				},
				type: "button",
				role: "tab",
				"aria-selected": r,
				tabIndex: r ? 0 : -1,
				className: f("spui-segmented__item", r && "is-active"),
				onClick: () => y(e.value),
				onKeyDown: (e) => b(e, n),
				children: e.label
			}, e.value);
		})
	});
}
// src/components/SpTabs.tsx
function E({ items: e, pills: r = !1, value: i, onChange: a, className: o, style: s, ariaLabel: c }) {
	let [d, p] = u(() => e[0]?.value ?? ""), m = i !== void 0, h = m ? i : d, g = e.some((e) => e.value === h) ? h : e[0]?.value ?? "", _ = l([]), y = (e) => {
		m || p(e), a?.(e);
	}, b = (t, n) => {
		if (e.length === 0) return;
		let r = null;
		if (t.key === "ArrowRight" ? r = (n + 1) % e.length : t.key === "ArrowLeft" ? r = (n - 1 + e.length) % e.length : t.key === "Home" ? r = 0 : t.key === "End" && (r = e.length - 1), r === null) return;
		t.preventDefault();
		let i = e[r];
		i && (y(i.value), _.current[r]?.focus());
	};
	return /* @__PURE__ */ t("div", {
		className: f("spui-tabs", r && "spui-tabs--pills", o),
		style: s,
		role: "tablist",
		"aria-label": c,
		children: e.map((e, r) => {
			let i = e.value === g;
			return /* @__PURE__ */ n("button", {
				ref: (e) => {
					_.current[r] = e;
				},
				type: "button",
				role: "tab",
				"aria-selected": i,
				tabIndex: i ? 0 : -1,
				className: f("spui-tab", i && "is-active"),
				onClick: () => y(e.value),
				onKeyDown: (e) => b(e, r),
				children: [e.icon && /* @__PURE__ */ t(v, {
					name: e.icon,
					size: 20
				}), /* @__PURE__ */ t("span", { children: e.label })]
			}, e.value);
		})
	});
}
// src/components/SpAccordion.tsx
function D(e) {
	return e === void 0 ? [] : Array.isArray(e) ? e : [e];
}
function O({ items: e, single: r = !1, modelValue: i, defaultValue: a, onChange: o, className: c, style: l }) {
	let d = i !== void 0, [p, m] = u(() => D(d ? i : a)), h = d ? D(i) : p, g = s(), _ = (e) => {
		let t = h.includes(e), n;
		n = r ? t ? [] : [e] : t ? h.filter((t) => t !== e) : [...h, e].sort((e, t) => e - t), d || m(n), o?.(n);
	};
	return /* @__PURE__ */ t("div", {
		className: f("spui-accordion", c),
		style: l,
		children: e.map((e, r) => {
			let i = h.includes(r), a = `${g}-trigger-${r}`, o = `${g}-panel-${r}`;
			return /* @__PURE__ */ n("div", {
				className: f("spui-accordion__item", i && "is-open"),
				children: [/* @__PURE__ */ n("button", {
					id: a,
					type: "button",
					className: "spui-accordion__trigger",
					"aria-expanded": i,
					"aria-controls": o,
					onClick: () => _(r),
					children: [/* @__PURE__ */ t("span", { children: e.title }), /* @__PURE__ */ t(v, {
						name: "chevron-down",
						size: 20
					})]
				}), /* @__PURE__ */ t("div", {
					id: o,
					className: "spui-accordion__panel",
					role: "region",
					"aria-labelledby": a,
					children: /* @__PURE__ */ t("div", { children: /* @__PURE__ */ t("div", {
						className: "spui-accordion__content",
						children: e.content
					}) })
				})]
			}, `${r}-${e.title}`);
		})
	});
}
// src/components/SpModal.tsx
var k = "a[href], button:not([disabled]), input:not([disabled]):not([type=\"hidden\"]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex=\"-1\"])", A = "spui-modal-open", j = 0;
function M({ open: e, title: r, subtitle: i, size: a, onClose: c, footer: u, children: p, className: m, style: h, ariaLabel: g }) {
	let _ = s(), y = l(null), b = l(c);
	if (o(() => {
		b.current = c;
	}, [c]), o(() => {
		if (!e || typeof document > "u") return;
		let t = document.activeElement instanceof HTMLElement ? document.activeElement : null;
		j += 1, document.body.classList.add(A);
		let n = y.current;
		(n?.querySelector("[data-autofocus]") ?? n?.querySelector(".spui-modal__body input:not([disabled]):not([type=\"hidden\"]), .spui-modal__body select:not([disabled]), .spui-modal__body textarea:not([disabled])") ?? n?.querySelector(k) ?? n)?.focus({ preventScroll: !0 });
		let r = (e) => {
			if (e.key === "Escape") {
				e.stopPropagation(), b.current?.();
				return;
			}
			if (e.key !== "Tab") return;
			let t = y.current;
			if (!t) return;
			let n = Array.from(t.querySelectorAll(k));
			if (n.length === 0) {
				e.preventDefault(), t.focus();
				return;
			}
			let r = n[0], i = n[n.length - 1];
			if (!r || !i) return;
			let a = document.activeElement;
			e.shiftKey ? a !== r && t.contains(a) || (e.preventDefault(), i.focus()) : a !== i && t.contains(a) || (e.preventDefault(), r.focus());
		};
		return document.addEventListener("keydown", r), () => {
			document.removeEventListener("keydown", r), (j = Math.max(0, j - 1)) === 0 && document.body.classList.remove(A), t && document.contains(t) && t.focus({ preventScroll: !0 });
		};
	}, [e]), !e || typeof document > "u") return null;
	let x = a === void 0 ? h : {
		width: "100%",
		maxWidth: typeof a == "number" ? `${a}px` : a,
		...h
	}, S = () => b.current?.(), C = /* @__PURE__ */ n("div", {
		className: "spui-modal is-open",
		children: [/* @__PURE__ */ t("div", {
			className: "spui-modal__overlay",
			onClick: S
		}), /* @__PURE__ */ n("div", {
			ref: y,
			className: f("spui-modal__dialog", m),
			style: x,
			role: "dialog",
			"aria-modal": "true",
			"aria-labelledby": r ? _ : void 0,
			"aria-label": r ? void 0 : g ?? "Dialog",
			tabIndex: -1,
			children: [
				/* @__PURE__ */ n("div", {
					className: "spui-modal__header",
					children: [/* @__PURE__ */ n("div", { children: [r && /* @__PURE__ */ t("h2", {
						className: "spui-modal__title",
						id: _,
						children: r
					}), i && /* @__PURE__ */ t("div", {
						className: "spui-modal__subtitle",
						children: i
					})] }), /* @__PURE__ */ t("button", {
						type: "button",
						className: "spui-modal__close",
						"aria-label": "Close",
						onClick: S,
						children: /* @__PURE__ */ t(v, {
							name: "close",
							size: 22
						})
					})]
				}),
				/* @__PURE__ */ t("div", {
					className: "spui-modal__body",
					children: p
				}),
				u ? /* @__PURE__ */ t("div", {
					className: "spui-modal__footer",
					children: u
				}) : null
			]
		})]
	});
	return d(C, document.body);
}
// src/components/SpPagination.tsx
function N(e, t) {
	return t <= 0 ? [] : t <= 7 ? Array.from({ length: t }, (e, t) => t + 1) : e <= 4 ? [
		1,
		2,
		3,
		4,
		5,
		"ellipsis-end",
		t
	] : e >= t - 3 ? [
		1,
		"ellipsis-start",
		t - 4,
		t - 3,
		t - 2,
		t - 1,
		t
	] : [
		1,
		"ellipsis-start",
		e - 1,
		e,
		e + 1,
		"ellipsis-end",
		t
	];
}
function P({ page: e, pageCount: r, onChange: i, className: a, style: o, ariaLabel: s = "Pagination" }) {
	let c = Math.max(1, Math.floor(r)), l = p(Math.floor(e), 1, c), u = N(l, c), d = (e) => {
		let t = p(e, 1, c);
		t !== l && i?.(t);
	};
	return /* @__PURE__ */ n("nav", {
		className: f("spui-pagination", a),
		style: o,
		"aria-label": s,
		children: [
			/* @__PURE__ */ t("button", {
				type: "button",
				className: "spui-page-btn",
				"aria-label": "Previous page",
				disabled: l <= 1,
				onClick: () => d(l - 1),
				children: /* @__PURE__ */ t(v, {
					name: "chevron-left",
					size: 18
				})
			}),
			u.map((e, n) => typeof e == "number" ? /* @__PURE__ */ t("button", {
				type: "button",
				className: f("spui-page-btn", e === l && "is-active"),
				"aria-current": e === l ? "page" : void 0,
				"aria-label": `Page ${e}`,
				onClick: () => d(e),
				children: e
			}, e) : /* @__PURE__ */ t("span", {
				className: "spui-page-btn spui-page-btn--ellipsis",
				"aria-hidden": "true",
				children: "…"
			}, `${e}-${n}`)),
			/* @__PURE__ */ t("button", {
				type: "button",
				className: "spui-page-btn",
				"aria-label": "Next page",
				disabled: l >= c,
				onClick: () => d(l + 1),
				children: /* @__PURE__ */ t(v, {
					name: "chevron-right",
					size: 18
				})
			})
		]
	});
}
// src/components/SpRating.tsx
function F({ value: e, max: n = 5, readonly: r = !1, onChange: i, size: a = "md", className: o, style: s, ariaLabel: c }) {
	let l = Math.max(1, Math.floor(n)), d = p(e, 0, l), [m, h] = u(null), g = !r && m !== null ? m : d, _ = Math.floor(g + 1e-9), y = g % 1 >= .5, b = Array.from({ length: l }, (e, t) => t + 1);
	return /* @__PURE__ */ t("span", {
		className: f("spui-rating", a === "sm" && "spui-rating--sm", o),
		style: s,
		role: r ? "img" : "group",
		"aria-label": c ?? `${d} out of ${l} stars`,
		children: b.map((e) => {
			let n = e <= _, a = !n && y && e === _ + 1;
			return /* @__PURE__ */ t("button", {
				type: "button",
				className: f("spui-rating__star", n && "is-full", a && "is-half"),
				"aria-label": r ? void 0 : `${e} star${e === 1 ? "" : "s"}`,
				"aria-hidden": r || void 0,
				"aria-pressed": r ? void 0 : d === e,
				disabled: r,
				tabIndex: r ? -1 : 0,
				onClick: () => {
					r || i?.(e);
				},
				onMouseEnter: () => {
					r || h(e);
				},
				onMouseLeave: () => {
					r || h(null);
				},
				children: /* @__PURE__ */ t(v, {
					name: "star",
					size: 20
				})
			}, e);
		})
	});
}
// src/components/SpProgress.tsx
function I({ value: e, tone: n = "primary", size: r = "md", className: i, style: a, ariaLabel: o }) {
	let s = p(e, 0, 100);
	return /* @__PURE__ */ t("div", {
		className: f("spui-progress", n !== "primary" && `spui-progress--${n}`, r === "sm" && "spui-progress--sm", i),
		style: a,
		role: "progressbar",
		"aria-valuemin": 0,
		"aria-valuemax": 100,
		"aria-valuenow": Math.round(s),
		"aria-label": o ?? "Progress",
		children: /* @__PURE__ */ t("div", {
			className: "spui-progress__bar",
			style: { "--spui-value": `${s}%` }
		})
	});
}
// src/components/SpRing.tsx
function L({ value: e, size: n = 112, tone: r = "primary", label: i, className: a, style: o, ariaLabel: s }) {
	let c = p(e, 0, 100), l = i ?? `${Math.round(c)}%`;
	return /* @__PURE__ */ t("div", {
		className: f("spui-ring", r !== "primary" && `spui-ring--${r}`, a),
		style: {
			"--spui-ring-value": c,
			"--spui-ring-size": `${n}px`,
			...o
		},
		"data-spui-ring-label": l,
		role: "progressbar",
		"aria-valuemin": 0,
		"aria-valuemax": 100,
		"aria-valuenow": Math.round(c),
		"aria-label": s ?? `Progress ${l}`
	});
}
// src/components/SpBadge.tsx
function R({ tone: e = "primary", solid: n = !1, dot: r = !1, size: i = "sm", className: a, children: o, ...s }) {
	return /* @__PURE__ */ t("span", {
		...s,
		className: f("spui-badge", e !== "primary" && `spui-badge--${e}`, n && "spui-badge--solid", r && "spui-badge--dot", i === "md" && "spui-badge--md", a),
		children: o
	});
}
// src/components/SpTag.tsx
function z({ tone: e = "neutral", size: r = "md", closable: i = !1, onClose: a, closeLabel: o = "Remove", className: s, children: c, ...l }) {
	return /* @__PURE__ */ n("span", {
		...l,
		className: f("spui-tag", e !== "neutral" && `spui-tag--${e}`, r !== "md" && `spui-tag--${r}`, s),
		children: [c, i && /* @__PURE__ */ t("button", {
			type: "button",
			className: "spui-tag__close",
			"aria-label": o,
			onClick: a,
			children: /* @__PURE__ */ t(v, {
				name: "close",
				size: 12
			})
		})]
	});
}
// src/components/SpAvatar.tsx
function B({ name: e, tone: n = "blue", size: r = 48, icon: i, className: a, style: o, ...s }) {
	let [c, l] = m[n] ?? m.blue, u = {
		"--spui-avatar-size": `${r}px`,
		"--spui-avatar-bg": c,
		"--spui-avatar-fg": l,
		...o
	};
	return /* @__PURE__ */ t("span", {
		...s,
		className: f("spui-avatar", `spui-avatar--${r}`, `spui-avatar--${n}`, a),
		style: u,
		"aria-hidden": "true",
		children: i ? /* @__PURE__ */ t(v, {
			name: i,
			size: Math.round(r * .52)
		}) : h(e)
	});
}
// src/components/SpCard.tsx
function V({ title: e, subtitle: r, flat: i = !1, bordered: a = !1, borderedShadow: o = !1, pad: s = "md", header: c, className: l, children: u, ...d }) {
	let p = e != null || r != null || c != null;
	return /* @__PURE__ */ n("section", {
		...d,
		className: f("spui-card", i && "spui-card--flat", a && "spui-card--bordered", o && "spui-card--bordered-shadow", s === "sm" && "spui-card--pad-sm", s === "lg" && "spui-card--pad-lg", l),
		children: [p && /* @__PURE__ */ n("div", {
			className: "spui-card__header",
			children: [/* @__PURE__ */ n("div", { children: [e != null && /* @__PURE__ */ t("h2", {
				className: "spui-card__title",
				children: e
			}), r != null && /* @__PURE__ */ t("div", {
				className: "spui-card__subtitle",
				children: r
			})] }), c]
		}), u]
	});
}
// src/components/SpAlert.tsx
var H = {
	primary: "info",
	success: "check-circle",
	warning: "alert-triangle",
	danger: "alert-circle",
	neutral: "info"
};
function U({ tone: e = "primary", light: r = !1, dismissible: i = !1, onDismiss: a, closeLabel: o = "Dismiss", className: s, children: c, ...l }) {
	let [d, p] = u(!1);
	return d ? null : /* @__PURE__ */ n("div", {
		...l,
		role: "status",
		className: f("spui-alert", r && "spui-alert--light", `spui-alert--${e}`, s),
		children: [
			/* @__PURE__ */ t(v, {
				name: H[e],
				size: 20
			}),
			/* @__PURE__ */ t("span", {
				className: "spui-alert__text",
				children: c
			}),
			i && /* @__PURE__ */ t("button", {
				type: "button",
				className: "spui-alert__close",
				"aria-label": o,
				onClick: () => {
					p(!0), a?.();
				},
				children: /* @__PURE__ */ t(v, {
					name: "close",
					size: 18
				})
			})
		]
	});
}
// src/components/Toast.tsx
var W = 3200, G = 180, K = {
	success: "check-circle",
	warning: "alert-triangle",
	danger: "alert-circle",
	neutral: "info"
}, q = r(null);
function J({ children: e }) {
	let [r, a] = u([]), s = l(0), p = l(/* @__PURE__ */ new Map()), m = i((e, t) => {
		let n = p.current.get(e);
		if (!n) return;
		let r = n[t];
		r !== void 0 && (clearTimeout(r), n[t] = void 0);
	}, []), h = i((e) => {
		let t = p.current.get(e);
		t?.remove !== void 0 && clearTimeout(t.remove), t?.auto !== void 0 && clearTimeout(t.auto), p.current.delete(e), a((t) => t.filter((t) => t.id !== e));
	}, []), g = i((e) => {
		m(e, "auto"), a((t) => t.some((t) => t.id === e && !t.leaving) ? t.map((t) => t.id === e ? {
			...t,
			leaving: !0
		} : t) : t);
		let t = p.current.get(e);
		t ? (t.remove !== void 0 && clearTimeout(t.remove), t.remove = setTimeout(() => h(e), G)) : setTimeout(() => h(e), G);
	}, [m, h]), _ = i((e, t = {}) => {
		let n = ++s.current, r = t.type ?? "success", i = {
			id: n,
			message: e,
			type: r,
			icon: t.icon ?? K[r],
			leaving: !1
		};
		a((e) => [...e, i]);
		let o = {};
		p.current.set(n, o);
		let c = t.duration === void 0 ? W : t.duration;
		return c > 0 && (o.auto = setTimeout(() => g(n), c)), n;
	}, [g]);
	o(() => () => {
		p.current.forEach((e) => {
			e.auto !== void 0 && clearTimeout(e.auto), e.remove !== void 0 && clearTimeout(e.remove);
		}), p.current.clear();
	}, []);
	let y = c(() => ({
		toast: _,
		dismiss: g
	}), [_, g]), b = /* @__PURE__ */ t("div", {
		className: "spui-toast-stack",
		"aria-live": "polite",
		children: r.map((e) => /* @__PURE__ */ n("div", {
			className: f("spui-toast", "spui-toast--light", `spui-toast--${e.type}`, e.leaving && "is-leaving"),
			role: "status",
			children: [
				/* @__PURE__ */ t("span", {
					className: "spui-toast__icon",
					style: {
						display: "inline-flex",
						flex: "none"
					},
					children: /* @__PURE__ */ t(v, {
						name: e.icon,
						size: 20
					})
				}),
				/* @__PURE__ */ t("span", {
					className: "spui-toast__text",
					children: e.message
				}),
				/* @__PURE__ */ t("button", {
					type: "button",
					className: "spui-toast__close",
					"aria-label": "Dismiss",
					onClick: () => g(e.id),
					children: /* @__PURE__ */ t(v, {
						name: "close",
						size: 18
					})
				})
			]
		}, e.id))
	});
	return /* @__PURE__ */ n(q.Provider, {
		value: y,
		children: [e, typeof document < "u" ? d(b, document.body) : b]
	});
}
function Y() {
	let e = a(q);
	if (!e) throw Error("useToast must be used within a ToastProvider.");
	return e;
}
export { O as SpAccordion, U as SpAlert, B as SpAvatar, R as SpBadge, y as SpButton, V as SpCard, S as SpCheckbox, v as SpIcon, b as SpInput, M as SpModal, P as SpPagination, I as SpProgress, C as SpRadio, F as SpRating, L as SpRing, T as SpSegmented, x as SpSelect, w as SpSwitch, E as SpTabs, z as SpTag, J as ToastProvider, N as buildPaginationTokens, Y as useToast };
