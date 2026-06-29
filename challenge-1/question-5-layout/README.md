# Question 5: Three-Box Horizontal Layout

## Requirements

1. Three boxes inside a container, laid out horizontally.
2. Left box: fixed 100px width, left-aligned.
3. Right box: fixed 100px width, right-aligned.
4. Middle box: fills remaining width when container resizes.
5. Contents must not overlap.

## Approaches

| File | Technique | How it works |
|------|-----------|--------------|
| `approach-1-flexbox.html` | Flexbox | `display: flex` on container; fixed sides use `flex: 0 0 100px`; middle uses `flex: 1`; `min-width: 0` prevents overflow. |
| `approach-2-grid.html` | CSS Grid | `grid-template-columns: 100px 1fr 100px` defines fixed sides and flexible center. |
| `approach-3-float.html` | Float + margins | Left/right floated at 100px; middle gets `margin-left` and `margin-right` of 100px. |

Open any HTML file in a browser and resize the window to verify the middle box expands/contracts.
