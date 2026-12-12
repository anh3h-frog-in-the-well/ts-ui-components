"use client";
var __defProp = Object.defineProperty;
var __defProps = Object.defineProperties;
var __getOwnPropDescs = Object.getOwnPropertyDescriptors;
var __getOwnPropSymbols = Object.getOwnPropertySymbols;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __propIsEnum = Object.prototype.propertyIsEnumerable;
var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
var __spreadValues = (a, b) => {
  for (var prop in b || (b = {}))
    if (__hasOwnProp.call(b, prop))
      __defNormalProp(a, prop, b[prop]);
  if (__getOwnPropSymbols)
    for (var prop of __getOwnPropSymbols(b)) {
      if (__propIsEnum.call(b, prop))
        __defNormalProp(a, prop, b[prop]);
    }
  return a;
};
var __spreadProps = (a, b) => __defProps(a, __getOwnPropDescs(b));
var __objRest = (source, exclude) => {
  var target = {};
  for (var prop in source)
    if (__hasOwnProp.call(source, prop) && exclude.indexOf(prop) < 0)
      target[prop] = source[prop];
  if (source != null && __getOwnPropSymbols)
    for (var prop of __getOwnPropSymbols(source)) {
      if (exclude.indexOf(prop) < 0 && __propIsEnum.call(source, prop))
        target[prop] = source[prop];
    }
  return target;
};

// src/components/button.tsx
import { jsx } from "react/jsx-runtime";
var variants = {
  primary: "bg-slate-900 text-white hover:bg-slate-700 dark:bg-slate-100 dark:text-slate-950 dark:hover:bg-white",
  secondary: "bg-slate-100 text-slate-900 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-100 dark:hover:bg-slate-700",
  outline: "border border-slate-300 bg-white text-slate-900 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:bg-slate-800",
  ghost: "text-slate-900 hover:bg-slate-100 dark:text-slate-100 dark:hover:bg-slate-800",
  destructive: "bg-red-600 text-white hover:bg-red-700 dark:bg-red-700 dark:hover:bg-red-600"
};
var sizes = {
  sm: "h-8 px-3 text-xs",
  md: "h-10 px-4",
  lg: "h-11 px-6",
  icon: "h-10 w-10"
};
var baseStyles = "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-950 focus-visible:ring-offset-2 dark:focus-visible:ring-slate-100 dark:focus-visible:ring-offset-slate-950 disabled:pointer-events-none disabled:opacity-50";
function Button(_a) {
  var _b = _a, {
    className = "",
    children,
    ref,
    size = "md",
    type = "button",
    variant = "primary"
  } = _b, props = __objRest(_b, [
    "className",
    "children",
    "ref",
    "size",
    "type",
    "variant"
  ]);
  return /* @__PURE__ */ jsx(
    "button",
    __spreadProps(__spreadValues({
      ref,
      type,
      className: `${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`
    }, props), {
      children
    })
  );
}

// src/components/checkbox.tsx
import { jsx as jsx2 } from "react/jsx-runtime";
var baseStyles2 = "size-4 shrink-0 rounded border border-slate-300 accent-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-950 focus-visible:ring-offset-2 dark:focus-visible:ring-slate-100 dark:focus-visible:ring-offset-slate-950 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-600 dark:accent-slate-100";
function Checkbox(_a) {
  var _b = _a, { className = "", ref } = _b, props = __objRest(_b, ["className", "ref"]);
  return /* @__PURE__ */ jsx2(
    "input",
    __spreadValues({
      ref,
      type: "checkbox",
      className: `${baseStyles2} ${className}`
    }, props)
  );
}

// src/components/combobox.tsx
import {
  useCallback,
  useEffect,
  useId,
  useRef,
  useState
} from "react";
import { jsx as jsx3, jsxs } from "react/jsx-runtime";
var inputStyles = "h-10 w-full rounded-md border border-slate-300 bg-white px-3 py-2 pr-10 text-sm text-slate-950 shadow-sm transition-colors placeholder:text-slate-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-950 focus-visible:ring-offset-2 dark:focus-visible:ring-slate-100 dark:focus-visible:ring-offset-slate-950 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-50 dark:placeholder:text-slate-500";
var listboxStyles = "absolute left-0 top-full z-20 mt-1 max-h-60 w-full overflow-auto rounded-md border border-slate-200 bg-white p-1 shadow-lg dark:border-slate-700 dark:bg-slate-900";
function findEnabledIndex(options, startIndex, direction) {
  if (options.length === 0) return -1;
  const start = startIndex < 0 ? direction === 1 ? -1 : 0 : startIndex;
  for (let offset = 1; offset <= options.length; offset += 1) {
    const index = (start + direction * offset + options.length) % options.length;
    if (!options[index].disabled) return index;
  }
  return -1;
}
function Combobox(_a) {
  var _b = _a, {
    autoComplete,
    className = "",
    defaultValue,
    disabled = false,
    emptyMessage = "No options found.",
    form,
    id,
    hasMore = false,
    label,
    loading = false,
    loadingMessage = "Loading options...",
    multiple,
    name,
    onBlur,
    onClick,
    onFocus,
    onKeyDown,
    onLoadMore,
    onValueChange,
    options,
    placeholder = "Select an option...",
    ref,
    required = false,
    value
  } = _b, inputProps = __objRest(_b, [
    "autoComplete",
    "className",
    "defaultValue",
    "disabled",
    "emptyMessage",
    "form",
    "id",
    "hasMore",
    "label",
    "loading",
    "loadingMessage",
    "multiple",
    "name",
    "onBlur",
    "onClick",
    "onFocus",
    "onKeyDown",
    "onLoadMore",
    "onValueChange",
    "options",
    "placeholder",
    "ref",
    "required",
    "value"
  ]);
  var _a2, _b2;
  const generatedId = useId();
  const inputId = id != null ? id : `${generatedId}-input`;
  const listboxId = `${generatedId}-listbox`;
  const [uncontrolledValue, setUncontrolledValue] = useState(defaultValue);
  const [query, setQuery] = useState(null);
  const [isOpen, setIsOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);
  const loadMoreRequested = useRef(false);
  const inputElementRef = useRef(null);
  const selectedValue = value === void 0 ? uncontrolledValue : value;
  const selectedValues = typeof selectedValue === "string" ? selectedValue ? [selectedValue] : [] : selectedValue != null ? selectedValue : [];
  const selectedOption = options.find(
    (option) => option.value === selectedValues[0]
  );
  const selectedOptions = selectedValues.map((selected) => {
    var _a3, _b3;
    return {
      value: selected,
      label: (_b3 = (_a3 = options.find((option) => option.value === selected)) == null ? void 0 : _a3.label) != null ? _b3 : selected
    };
  });
  const filteredOptions = options.filter(
    (option) => option.label.toLowerCase().includes((query != null ? query : "").trim().toLowerCase())
  );
  const activeOption = activeIndex >= 0 ? filteredOptions[activeIndex] : void 0;
  const setInputRef = useCallback(
    (element) => {
      inputElementRef.current = element;
      if (typeof ref === "function") {
        ref(element);
      } else if (ref) {
        ref.current = element;
      }
    },
    [ref]
  );
  useEffect(() => {
    if (!loading) loadMoreRequested.current = false;
  }, [loading, options.length]);
  useEffect(() => {
    var _a3;
    (_a3 = inputElementRef.current) == null ? void 0 : _a3.setCustomValidity(
      required && selectedValues.length === 0 ? "Please select an option." : ""
    );
  }, [required, selectedValues.length]);
  function handleListScroll(event) {
    const element = event.currentTarget;
    if (!onLoadMore || !hasMore || loading || loadMoreRequested.current || element.scrollTop + element.clientHeight < element.scrollHeight - 24) {
      return;
    }
    loadMoreRequested.current = true;
    onLoadMore();
  }
  function getInitialActiveIndex(direction = 1) {
    const selectedIndex = filteredOptions.findIndex(
      (option) => selectedValues.includes(option.value) && !option.disabled
    );
    if (selectedIndex >= 0) return selectedIndex;
    return findEnabledIndex(filteredOptions, -1, direction);
  }
  function openOptions(direction = 1) {
    if (disabled) return;
    setIsOpen(true);
    setActiveIndex(getInitialActiveIndex(direction));
  }
  function selectOption(option) {
    if (option.disabled) return;
    if (multiple) {
      const nextValues = selectedValues.includes(option.value) ? selectedValues.filter((selected) => selected !== option.value) : [...selectedValues, option.value];
      if (value === void 0) setUncontrolledValue(nextValues);
      onValueChange == null ? void 0 : onValueChange(nextValues);
      setQuery("");
      setIsOpen(true);
      setActiveIndex(filteredOptions.findIndex((item) => item.value === option.value));
    } else {
      if (value === void 0) setUncontrolledValue(option.value);
      onValueChange == null ? void 0 : onValueChange(option.value);
      setQuery(null);
      setIsOpen(false);
      setActiveIndex(-1);
    }
  }
  function removeSelection(selected) {
    if (multiple) {
      const nextValues = selectedValues.filter((item) => item !== selected);
      if (value === void 0) setUncontrolledValue(nextValues);
      onValueChange == null ? void 0 : onValueChange(nextValues);
    } else {
      if (value === void 0) setUncontrolledValue("");
      onValueChange == null ? void 0 : onValueChange("");
    }
  }
  function handleKeyDown(event) {
    onKeyDown == null ? void 0 : onKeyDown(event);
    if (event.defaultPrevented) return;
    switch (event.key) {
      case "ArrowDown":
        event.preventDefault();
        if (!isOpen) {
          openOptions(1);
        } else {
          setActiveIndex(findEnabledIndex(filteredOptions, activeIndex, 1));
        }
        break;
      case "ArrowUp":
        event.preventDefault();
        if (!isOpen) {
          openOptions(-1);
        } else {
          setActiveIndex(findEnabledIndex(filteredOptions, activeIndex, -1));
        }
        break;
      case "Enter":
        if (isOpen) {
          event.preventDefault();
          if (activeOption) selectOption(activeOption);
        }
        break;
      case "Escape":
        if (isOpen) {
          event.preventDefault();
          setQuery(null);
          setIsOpen(false);
          setActiveIndex(-1);
        }
        break;
      case "Tab":
        setQuery(null);
        setIsOpen(false);
        setActiveIndex(-1);
        break;
    }
  }
  const inputValue = query != null ? query : multiple ? "" : (_a2 = selectedOption == null ? void 0 : selectedOption.label) != null ? _a2 : "";
  return /* @__PURE__ */ jsxs("div", { children: [
    label !== void 0 && label !== null && /* @__PURE__ */ jsx3(
      "label",
      {
        className: "mb-1.5 block text-sm font-medium text-slate-700 dark:text-slate-300",
        htmlFor: inputId,
        children: label
      }
    ),
    /* @__PURE__ */ jsxs("div", { className: "relative", children: [
      /* @__PURE__ */ jsx3(
        "input",
        __spreadProps(__spreadValues({}, inputProps), {
          ref: setInputRef,
          id: inputId,
          role: "combobox",
          "aria-autocomplete": "list",
          "aria-controls": listboxId,
          "aria-expanded": isOpen,
          "aria-haspopup": "listbox",
          "aria-required": required || void 0,
          "aria-activedescendant": isOpen && activeOption ? `${listboxId}-option-${activeIndex}` : void 0,
          autoComplete: autoComplete != null ? autoComplete : "off",
          className: `${inputStyles} ${className}`,
          disabled,
          form,
          placeholder,
          required: required && !multiple,
          value: inputValue,
          "data-form-name": name,
          "data-form-multiple": multiple ? "true" : void 0,
          onBlur: (event) => {
            onBlur == null ? void 0 : onBlur(event);
            setQuery(null);
            setIsOpen(false);
            setActiveIndex(-1);
          },
          onChange: (event) => {
            const nextQuery = event.currentTarget.value;
            const normalizedQuery = nextQuery.trim().toLowerCase();
            const firstMatch = options.findIndex(
              (option) => !option.disabled && option.label.toLowerCase().includes(normalizedQuery)
            );
            setQuery(nextQuery);
            setIsOpen(true);
            setActiveIndex(firstMatch);
          },
          onClick: (event) => {
            onClick == null ? void 0 : onClick(event);
            if (!event.defaultPrevented) openOptions();
          },
          onFocus,
          onKeyDown: handleKeyDown
        })
      ),
      /* @__PURE__ */ jsx3(
        "svg",
        {
          "aria-hidden": "true",
          className: "pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 text-slate-500 dark:text-slate-400",
          fill: "none",
          viewBox: "0 0 24 24",
          children: /* @__PURE__ */ jsx3(
            "path",
            {
              d: "m6 9 6 6 6-6",
              stroke: "currentColor",
              strokeLinecap: "round",
              strokeLinejoin: "round",
              strokeWidth: "1.75"
            }
          )
        }
      ),
      /* @__PURE__ */ jsxs(
        "div",
        {
          className: listboxStyles,
          hidden: !isOpen,
          onScroll: handleListScroll,
          children: [
            /* @__PURE__ */ jsx3(
              "div",
              {
                id: listboxId,
                role: "listbox",
                "aria-label": "Suggestions",
                "aria-busy": loading || void 0,
                "aria-multiselectable": multiple || void 0,
                children: filteredOptions.map((option, index) => /* @__PURE__ */ jsxs(
                  "div",
                  {
                    id: `${listboxId}-option-${index}`,
                    role: "option",
                    "aria-selected": selectedValues.includes(option.value),
                    "aria-disabled": option.disabled || void 0,
                    className: `flex cursor-pointer items-center justify-between gap-3 rounded px-3 py-2 text-sm ${option.disabled ? "cursor-not-allowed text-slate-400 dark:text-slate-500" : index === activeIndex ? "bg-slate-100 text-slate-950 dark:bg-slate-700 dark:text-slate-50" : "text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800"}`,
                    onMouseDown: (event) => event.preventDefault(),
                    onMouseEnter: () => {
                      if (!option.disabled) setActiveIndex(index);
                    },
                    onClick: () => selectOption(option),
                    children: [
                      /* @__PURE__ */ jsx3("span", { children: option.label }),
                      selectedValues.includes(option.value) && /* @__PURE__ */ jsx3(
                        "svg",
                        {
                          "aria-hidden": "true",
                          className: "size-4 shrink-0 text-slate-700 dark:text-slate-200",
                          fill: "none",
                          viewBox: "0 0 24 24",
                          children: /* @__PURE__ */ jsx3(
                            "path",
                            {
                              d: "m5 12 4 4L19 6",
                              stroke: "currentColor",
                              strokeLinecap: "round",
                              strokeLinejoin: "round",
                              strokeWidth: "2"
                            }
                          )
                        }
                      )
                    ]
                  },
                  option.value
                ))
              }
            ),
            filteredOptions.length === 0 && !loading && /* @__PURE__ */ jsx3("div", { className: "px-3 py-2 text-sm text-slate-500 dark:text-slate-400", role: "status", children: emptyMessage }),
            loading && /* @__PURE__ */ jsx3(
              "div",
              {
                className: "px-3 py-2 text-sm text-slate-500 dark:text-slate-400",
                role: "status",
                "aria-live": "polite",
                children: loadingMessage
              }
            )
          ]
        }
      )
    ] }),
    selectedOptions.length > 0 && /* @__PURE__ */ jsx3(
      "div",
      {
        className: "mt-2 flex flex-wrap gap-2",
        role: "group",
        "aria-label": "Selected values",
        children: selectedOptions.map((option) => /* @__PURE__ */ jsxs(
          "span",
          {
            className: "inline-flex items-center gap-1 rounded-full bg-slate-100 px-3 py-1 text-sm text-slate-700 dark:bg-slate-800 dark:text-slate-200",
            children: [
              option.label,
              /* @__PURE__ */ jsx3(
                "button",
                {
                  type: "button",
                  className: "ml-1 rounded-full px-1 text-slate-500 hover:bg-slate-200 hover:text-slate-950 dark:text-slate-400 dark:hover:bg-slate-700 dark:hover:text-slate-50",
                  "aria-label": `Remove ${option.label}`,
                  onClick: () => removeSelection(option.value),
                  children: /* @__PURE__ */ jsx3("span", { "aria-hidden": "true", children: "x" })
                }
              )
            ]
          },
          option.value
        ))
      }
    ),
    name && multiple ? selectedValues.map((selected) => /* @__PURE__ */ jsx3(
      "input",
      {
        type: "hidden",
        name,
        value: selected,
        form
      },
      selected
    )) : name && /* @__PURE__ */ jsx3(
      "input",
      {
        type: "hidden",
        name,
        value: (_b2 = selectedValues[0]) != null ? _b2 : "",
        form
      }
    )
  ] });
}

// src/components/card.tsx
import { jsx as jsx4 } from "react/jsx-runtime";
function Card(_a) {
  var _b = _a, {
    className = ""
  } = _b, props = __objRest(_b, [
    "className"
  ]);
  return /* @__PURE__ */ jsx4(
    "div",
    __spreadValues({
      className: `rounded-xl border border-slate-200 bg-white text-slate-950 shadow-sm dark:border-slate-800 dark:bg-slate-900 dark:text-slate-50 ${className}`
    }, props)
  );
}
function CardHeader(_a) {
  var _b = _a, {
    className = ""
  } = _b, props = __objRest(_b, [
    "className"
  ]);
  return /* @__PURE__ */ jsx4("div", __spreadValues({ className: `flex flex-col gap-1.5 p-6 ${className}` }, props));
}
function CardTitle(_a) {
  var _b = _a, {
    className = ""
  } = _b, props = __objRest(_b, [
    "className"
  ]);
  return /* @__PURE__ */ jsx4(
    "h3",
    __spreadValues({
      className: `text-lg font-semibold leading-none tracking-tight ${className}`
    }, props)
  );
}
function CardDescription(_a) {
  var _b = _a, {
    className = ""
  } = _b, props = __objRest(_b, [
    "className"
  ]);
  return /* @__PURE__ */ jsx4("p", __spreadValues({ className: `text-sm text-slate-500 dark:text-slate-400 ${className}` }, props));
}
function CardContent(_a) {
  var _b = _a, {
    className = ""
  } = _b, props = __objRest(_b, [
    "className"
  ]);
  return /* @__PURE__ */ jsx4("div", __spreadValues({ className: `p-6 pt-0 ${className}` }, props));
}
function CardFooter(_a) {
  var _b = _a, {
    className = ""
  } = _b, props = __objRest(_b, [
    "className"
  ]);
  return /* @__PURE__ */ jsx4("div", __spreadValues({ className: `flex items-center p-6 pt-0 ${className}` }, props));
}

// src/components/form.tsx
import {
  useState as useState2
} from "react";
import { jsx as jsx5, jsxs as jsxs2 } from "react/jsx-runtime";
function getFormValues(form) {
  var _a, _b;
  const formData = new FormData(form);
  const fieldNames = /* @__PURE__ */ new Set();
  const multiSelectNames = /* @__PURE__ */ new Set();
  const checkboxGroups = /* @__PURE__ */ new Map();
  for (const element of Array.from(form.elements)) {
    if (element instanceof HTMLInputElement) {
      const name = element.dataset.formName || element.name;
      if (name) fieldNames.add(name);
      if (element.dataset.formMultiple === "true" && name) {
        multiSelectNames.add(name);
      }
      if (element.type === "checkbox" && element.name) {
        const group = (_a = checkboxGroups.get(element.name)) != null ? _a : [];
        group.push(element);
        checkboxGroups.set(element.name, group);
      }
    } else if ((element instanceof HTMLSelectElement || element instanceof HTMLTextAreaElement) && element.name) {
      fieldNames.add(element.name);
    }
  }
  const values = {};
  for (const name of fieldNames) {
    const entries = formData.getAll(name);
    if (multiSelectNames.has(name)) {
      values[name] = entries;
      continue;
    }
    const checkboxes = (_b = checkboxGroups.get(name)) != null ? _b : [];
    if (checkboxes.length === 1) {
      values[name] = checkboxes[0].checked;
    } else if (checkboxes.length > 1) {
      values[name] = checkboxes.filter((checkbox) => checkbox.checked).map((checkbox) => checkbox.value);
    } else if (entries.length === 0) {
      values[name] = "";
    } else if (entries.length === 1) {
      values[name] = entries[0];
    } else {
      values[name] = entries;
    }
  }
  return values;
}
function Form(_a) {
  var _b = _a, {
    ref,
    children,
    className = "",
    onChange,
    onReset,
    onSubmit,
    validate
  } = _b, formProps = __objRest(_b, [
    "ref",
    "children",
    "className",
    "onChange",
    "onReset",
    "onSubmit",
    "validate"
  ]);
  const [errors, setErrors] = useState2({});
  const visibleErrors = Object.entries(errors).filter(([, message]) => message);
  function handleSubmit(event) {
    var _a2;
    const values = getFormValues(event.currentTarget);
    const validationErrors = (_a2 = validate == null ? void 0 : validate(values)) != null ? _a2 : {};
    const nextErrors = Object.fromEntries(
      Object.entries(validationErrors).filter(([, message]) => message)
    );
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      event.preventDefault();
      return;
    }
    if (onSubmit || validate) event.preventDefault();
    onSubmit == null ? void 0 : onSubmit(values, event);
  }
  return /* @__PURE__ */ jsxs2(
    "form",
    __spreadProps(__spreadValues({}, formProps), {
      ref,
      className: `space-y-4 ${className}`,
      onChange: (event) => {
        onChange == null ? void 0 : onChange(event);
        if (!event.defaultPrevented) setErrors({});
      },
      onReset: (event) => {
        onReset == null ? void 0 : onReset(event);
        if (!event.defaultPrevented) setErrors({});
      },
      onSubmit: handleSubmit,
      children: [
        children,
        visibleErrors.length > 0 && /* @__PURE__ */ jsx5(
          "div",
          {
            className: "rounded-md border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700 dark:border-red-900 dark:bg-red-950 dark:text-red-200",
            role: "alert",
            "aria-live": "assertive",
            children: /* @__PURE__ */ jsx5("ul", { className: "list-inside list-disc space-y-1", children: visibleErrors.map(([name, message]) => /* @__PURE__ */ jsxs2("li", { children: [
              /* @__PURE__ */ jsxs2("span", { className: "font-medium", children: [
                name,
                ":"
              ] }),
              " ",
              message
            ] }, name)) })
          }
        )
      ]
    })
  );
}

// src/components/input.tsx
import { jsx as jsx6 } from "react/jsx-runtime";
var baseStyles3 = "h-10 w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm text-slate-950 shadow-sm transition-colors placeholder:text-slate-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-950 focus-visible:ring-offset-2 dark:focus-visible:ring-slate-100 dark:focus-visible:ring-offset-slate-950 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-50 dark:placeholder:text-slate-500";
function Input(_a) {
  var _b = _a, { className = "", ref } = _b, props = __objRest(_b, ["className", "ref"]);
  return /* @__PURE__ */ jsx6(
    "input",
    __spreadValues({
      ref,
      className: `${baseStyles3} ${className}`
    }, props)
  );
}

// src/components/icon.tsx
import { jsx as jsx7 } from "react/jsx-runtime";
function Icon(_a) {
  var _b = _a, { alt = "", ref } = _b, props = __objRest(_b, ["alt", "ref"]);
  return /* @__PURE__ */ jsx7("img", __spreadValues({ ref, alt }, props));
}

// src/components/left-navigation.tsx
import { useEffect as useEffect2, useState as useState3 } from "react";
import { jsx as jsx8 } from "react/jsx-runtime";
function LeftNavigation({
  sections
}) {
  var _a, _b;
  const [activeSection, setActiveSection] = useState3(
    (_b = (_a = sections[0]) == null ? void 0 : _a.id) != null ? _b : null
  );
  useEffect2(() => {
    const sectionElements = sections.map(({ id }) => document.getElementById(id)).filter((section) => section !== null);
    let observer = null;
    function observeSections() {
      observer == null ? void 0 : observer.disconnect();
      const viewportHeight = Math.max(window.innerHeight, 1);
      const activationPoint = Math.min(
        Math.round(viewportHeight / 3),
        viewportHeight - 1
      );
      const bottomMargin = viewportHeight - activationPoint - 1;
      observer = new IntersectionObserver(
        (entries) => {
          const intersectingSection = entries.find(
            (entry) => entry.isIntersecting
          );
          if (intersectingSection) {
            setActiveSection(intersectingSection.target.id);
          }
        },
        {
          rootMargin: `-${activationPoint}px 0px -${bottomMargin}px 0px`,
          threshold: 0
        }
      );
      sectionElements.forEach((section) => observer == null ? void 0 : observer.observe(section));
    }
    observeSections();
    window.addEventListener("resize", observeSections);
    return () => {
      window.removeEventListener("resize", observeSections);
      observer == null ? void 0 : observer.disconnect();
    };
  }, [sections]);
  return /* @__PURE__ */ jsx8("aside", { className: "md:sticky md:top-8 md:self-start", children: /* @__PURE__ */ jsx8(
    "nav",
    {
      "aria-label": "Showcase sections",
      className: "rounded-xl border border-slate-200 bg-white p-3 dark:border-slate-800 dark:bg-slate-900",
      children: /* @__PURE__ */ jsx8("ul", { className: "flex gap-1 overflow-x-auto pb-1 md:flex-col md:overflow-visible md:pb-0", children: sections.map(({ id, label }) => {
        const isActive = activeSection === id;
        return /* @__PURE__ */ jsx8("li", { children: /* @__PURE__ */ jsx8(
          "a",
          {
            "aria-current": isActive ? "location" : void 0,
            className: `block whitespace-nowrap rounded-md px-3 py-2 text-sm font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-950 dark:focus-visible:ring-slate-100 ${isActive ? "bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-950" : "text-slate-700 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"}`,
            href: `#${id}`,
            children: label
          }
        ) }, id);
      }) })
    }
  ) });
}
export {
  Button,
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
  Checkbox,
  Combobox,
  Form,
  Icon,
  Input,
  LeftNavigation
};
