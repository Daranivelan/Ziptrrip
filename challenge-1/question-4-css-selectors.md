# Question 4: CSS Selector Analysis

## HTML Reference

```html
01 <div id="container">
02   <div class="box"></div>
03
04   <div class="box2"></div>
05   <div>
06     <div class="box"></div>
07   </div>
08 </div>
09
10 <div class="box"></div>
```

---

## `.box`

**Selected lines:** 2, 6, 10

**Why these are selected:**
- Line 2: `<div class="box">` has the class `box`.
- Line 6: nested `<div class="box">` also has the class `box`.
- Line 10: standalone `<div class="box">` outside the container still matches.

**Why others are not selected:**
- Line 1: `#container` has an `id`, not class `box`.
- Line 4: uses class `box2`, not `box`.
- Line 5: wrapper `<div>` has no class attribute.
- Lines 3, 7, 8, 9: whitespace or closing tags, not elements.

---

## `div .box`

**Selected lines:** 2, 6, 10

**Why these are selected:**
- The space means “any `.box` descendant of a `div`.”
- All three `.box` elements (lines 2, 6, 10) are inside a `div` (directly or nested).

**Why others are not selected:**
- Same as above: only elements with class `box` match; `box2` and unclassed divs do not.

**Note:** For this markup, `div .box` and `.box` select the same elements because every `.box` is a `div`.

---

## `div.box`

**Selected lines:** 2, 6, 10

**Why these are selected:**
- No space between `div` and `.box` means the element must be **both** a `div` **and** have class `box`.
- All three matching elements are `<div class="box">`.

**Why others are not selected:**
- Line 4: `<div class="box2">` is a `div` but does not have class `box`.
- Line 5: a `div` without class `box`.
- Line 1: a `div` with `id="container"` but no `box` class.

---

## `[class]`

**Selected lines:** 2, 4, 6, 10

**Why these are selected:**
- `[class]` matches any element that has a `class` attribute, regardless of value.
- Lines 2, 4, 6, and 10 all define a `class` attribute.

**Why others are not selected:**
- Line 1: has `id="container"` but no `class` attribute.
- Line 5: plain `<div>` with no `class` attribute.

---

## `#container .box`

**Selected lines:** 2, 6

**Why these are selected:**
- Matches `.box` elements that are **descendants** (any depth) of `#container`.
- Line 2: direct child `.box` inside `#container`.
- Line 6: nested `.box` inside the inner div (line 5), still a descendant of `#container`.

**Why others are not selected:**
- Line 10: `.box` is **outside** `#container` (container closes on line 8).
- Line 4: `box2` is not `box`.

---

## `#container > .box`

**Selected lines:** 2

**Why this is selected:**
- `>` is the **direct child** combinator.
- Only the `.box` on line 2 is a **direct** child of `#container`.

**Why others are not selected:**
- Line 6: `.box` is a child of the div on line 5, which is a child of `#container` — so it is a **grandchild**, not a direct child.
- Line 10: outside `#container` entirely.
