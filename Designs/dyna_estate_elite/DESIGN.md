# Design System Specification: The Architectural Perspective

## 1. Overview & Creative North Star
**Creative North Star: "The Digital Concierge"**

This design system transcends the transactional nature of real estate to create an atmosphere of "Quiet Authority." Moving away from the cluttered, grid-heavy "listing site" aesthetic, this system adopts an editorial layout inspired by high-end architectural journals. 

The experience is defined by **intentional asymmetry**, where whitespace is treated as a premium material rather than empty space. We break the "template" look by layering elements—letting high-resolution property imagery bleed behind translucent navigation bars and allowing typographic headlines to overlap subtle tonal containers. The goal is to make the user feel they are being guided through an exclusive portfolio, not searching a database.

---

## 2. Colors & Surface Philosophy

### The Palette
We utilize a core of `primary` (#00081e) to establish a bedrock of trust, accented by the "Luxe Secondary" (`secondary`: #3f6653) and "Refined Gold" (`tertiary_fixed_dim`: #e9c176) to highlight success and premium opportunities.

### The "No-Line" Rule
**Borders are prohibited for structural sectioning.** To achieve a high-end feel, boundaries must be defined exclusively through:
*   **Tonal Shifts:** Transitioning from `surface` (#f8f9fa) to `surface-container-low` (#f3f4f5).
*   **Negative Space:** Using generous padding (32px, 48px, or 64px) to let content breathe.
*   **Depth Stacking:** Placing a `surface-container-lowest` (#ffffff) card against a `surface-container` (#edeeef) background.

### Surface Hierarchy & Nesting
Treat the UI as a physical environment. Use the following tiers to define importance:
1.  **Base:** `surface` (#f8f9fa) for the main canvas.
2.  **Sections:** `surface-container-low` for large, secondary content areas.
3.  **Interactive Elements:** `surface-container-lowest` (#ffffff) for cards and inputs to make them "pop" forward.

### The "Glass & Gradient" Rule
To add "soul" to the digital interface, use **Signature Textures**:
*   **The Hero Gradient:** A subtle radial gradient from `primary` (#00081e) to `primary_container` (#0a1f44) for main dashboards and headers.
*   **Glassmorphism:** For floating navigation or quick-action overlays, use `on_surface` at 5% opacity with a `backdrop-filter: blur(12px)`.

---

## 3. Typography: The Editorial Voice

We pair the geometric authority of **Manrope** for displays with the Swiss-inspired clarity of **Inter** for utility.

*   **Display (Manrope):** Used for property names and major headers. The wide apertures and modern proportions signal sophistication.
*   **Body & Labels (Inter):** Used for data, descriptions, and functional UI. Inter’s high x-height ensures readability even at the smallest `label-sm` (0.6875rem) sizes.

**Typographic Intent:**
Use `display-lg` (3.5rem) with tight letter-spacing (-0.02em) for hero headlines to create a "magazine cover" effect. Contrast this with `label-md` in all-caps with increased letter-spacing (+0.05em) for category tags (e.g., "JUST LISTED").

---

## 4. Elevation & Depth

### The Layering Principle
Forget traditional drop shadows for every element. Depth is achieved through **Tonal Layering**. 
*   *Example:* An "Active Property Card" should not have a heavy shadow; instead, move it from `surface-container` to `surface-container-lowest` and apply a 2px "Ghost Border."

### Ambient Shadows
Where floating elements (like Modals or Floating Action Buttons) are required, use **Ambient Shadows**:
*   **Color:** Use a tinted version of the surface: `rgba(0, 8, 30, 0.06)`.
*   **Spec:** `0px 20px 40px`. This mimics natural light, preventing the "dirty" look of grey shadows.

### The "Ghost Border" Fallback
If contrast is needed for accessibility (e.g., in high-glare environments), use a "Ghost Border": `outline_variant` (#c5c6cf) at **15% opacity**. It should be felt, not seen.

---

## 5. Components

### Buttons
*   **Primary:** `primary` (#00081e) background with `on_primary` text. Apply a subtle 4px corner radius (`sm`) for a sharp, architectural look.
*   **Secondary:** `secondary_container` (#beead1) with `on_secondary_container` (#436b58) text. Use for "Soft Actions" like "Save Search."
*   **Tertiary:** No background; use `on_surface` text with a gold (`tertiary_fixed_dim`) underline on hover.

### Cards (Property & Insight Cards)
*   **Styling:** No borders. Use `surface-container-lowest` background. 
*   **Imagery:** Use a fixed aspect ratio (3:2). Images should have an inner `inset 0 0 40px rgba(0,0,0,0.1)` shadow to give depth to the property photography.
*   **Spacing:** Content within cards must use at least 24px of internal padding.

### Input Fields
*   **Surface:** Use `surface_container_high` (#e7e8e9) with no border.
*   **Focus State:** Transition background to `surface-container-lowest` (#ffffff) and add a 1px "Ghost Border" of `primary`.

### Specialized Real Estate Components
*   **The "Investment Gauge":** A custom progress ring using `secondary` (#3f6653) to indicate property ROI or market health.
*   **The "Amenities Chip":** Use `surface_variant` (#e1e3e4) with `label-sm` typography for a clean, non-intrusive metadata display.

---

## 6. Do’s and Don’ts

### Do
*   **Do** use asymmetrical layouts. Place a large headline on the left and a small sub-copy on the far right to create a "luxury" sense of space.
*   **Do** use high-quality photography as a UI element. Let the architecture of the properties drive the composition.
*   **Do** use the `tertiary` (#0f0800) and `gold` accents sparingly—like jewelry on an outfit.

### Don’t
*   **Don’t** use 1px solid black or dark grey borders. This immediately breaks the premium feel.
*   **Don’t** crowd the screen. If you feel you need a divider line, try adding 24px of whitespace instead.
*   **Don’t** use standard "Blue" for links. Use the `primary` navy for authority or `secondary` emerald for "action/success" states.