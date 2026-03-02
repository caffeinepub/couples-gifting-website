# Specification

## Summary
**Goal:** Update product descriptions to be compelling and benefit-driven, add friendship/best-friend gifting messaging throughout the site, and add image slots to all product cards with real image support and a fallback placeholder.

**Planned changes:**
- Rewrite all backend seed data descriptions for Gift Combos, Bouquets, T-Shirts, Letters & Cards, and Name Plates to be emotionally resonant, specific, and written from the gifter's perspective
- Add an optional `imageUrl` field to the backend product schema
- Update hero section tagline/sub-tagline to explicitly include friends and best friends alongside couples
- Add friendship gifting messaging to at least one product section (e.g., Gift Combos) via a badge, tag, or introductory line
- Add a consistently sized image area to the top of every product card across all sections
- Render the product image if an image path exists, otherwise display a warm illustrated placeholder matching the site aesthetic

**User-visible outcome:** Shoppers see richer, more persuasive product descriptions, the site clearly communicates it's for friends and best friends too (not just couples), and all product cards display either real product images or a warm placeholder image.
