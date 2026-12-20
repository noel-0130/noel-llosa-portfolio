gusto ko manageable ang project yung html sa folder ./Noel_Llosa_Portfolio.html
apply Clean code at DRY

Tech stack
- React
- Vite
- TypeScript
- Tailwind CSS
- Motion


Replace all text-based technology badges in the Work
Experience and Personal Projects sections with logo-only
icons.

Design requirements:
- Use accurate SVG technology logos with original brand colors.
- Use consistent 44x44px icon containers.
- Maintain existing technology categories per employer.
- Apply subtle borders, rounded corners and soft shadows.
- Keep the layout responsive and visually balanced.

Interaction requirements:
- On hover or keyboard focus, display a floating popover.
- Show the technology name and clickable official website.
- Include an external-link icon.
- Open external links in a new tab securely.
- Apply subtle scale and fade animations within 150–200ms.
- Keep the popover visible while hovering over its link.
- Prevent popovers from overflowing the viewport.
- Support tap interactions on mobile devices.
- Close on Escape or outside click.
- Respect prefers-reduced-motion.

Architecture:
- Create a reusable TechLogo component.
- Maintain a centralized technology catalog containing
  names, SVG icons and official URLs.
- Store SVG assets locally.
- Preserve text-based skills in the printable resume.
- Never invent official URLs for unverified tools.
- Preserve the existing portfolio design and content.