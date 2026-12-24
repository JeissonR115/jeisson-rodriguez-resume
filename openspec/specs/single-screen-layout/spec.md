# Single Screen Layout Specification

## Purpose

Define cómo los elementos de las páginas principales responden al espacio disponible, reduciendo decoración y espacios innecesarios sin bloquear el desplazamiento natural ni recortar contenido esencial.

## Requirements

### Requirement: Primary page elements adapt to available space
Inicio, Sobre mí, Proyectos y Habilidades SHALL adaptar distribución, dimensiones y espaciado de sus elementos al viewport para evitar desbordes cuando sea posible, sin fijar la página a una altura de viewport.

#### Scenario: View primary content at a representative tablet size
- **WHEN** a visitor views one of the four pages at 768 × 640 px
- **THEN** its layout uses the available area efficiently and shows its essential content and controls without clipping

#### Scenario: View primary content on a larger desktop
- **WHEN** a visitor views one of the four pages on a larger desktop viewport
- **THEN** its layout remains readable, balanced, and free of horizontal overflow

### Requirement: Decorative elements yield space on small screens
At narrow viewports, decorative figures and illustrations SHALL be reduced or hidden before essential page text, links, skills, or actions are removed.

#### Scenario: View About on a mobile viewport
- **WHEN** the About page is displayed on a narrow mobile screen
- **THEN** the cube illustration may be reduced or hidden while role, availability, summary, and section links remain available

#### Scenario: View Home on a mobile viewport
- **WHEN** the Home page is displayed on a narrow mobile screen
- **THEN** the code-terminal illustration and decorative ornaments may be simplified or hidden while identity, role, summary, and primary actions remain available

#### Scenario: Other page decorations compete for space
- **WHEN** decoration on Projects or Skills competes with readable content or controls
- **THEN** the decoration is reduced or hidden before project details, skill names, evidence, or actions are removed

### Requirement: Page content remains reachable through natural scrolling
The site SHALL preserve normal browser scrolling whenever page content exceeds the available viewport and SHALL NOT lock document scrolling or clip essential content to simulate a one-screen page.

#### Scenario: Content exceeds a short viewport
- **WHEN** essential page content is taller than the visible area
- **THEN** the visitor can scroll normally to reach the remaining content

#### Scenario: Viewport becomes shorter or narrower
- **WHEN** a visitor resizes the browser or changes zoom
- **THEN** the layout reflows or compacts while ordinary page scrolling remains available as needed

### Requirement: Responsive content keeps controls accessible
Compact page layouts SHALL keep their essential links and controls keyboard reachable, visibly focused, and free of horizontal clipping.

#### Scenario: Navigate a compact page with a keyboard
- **WHEN** a visitor navigates Home, About, Projects, or Skills using a keyboard
- **THEN** links, project actions, skill controls, and disclosures remain reachable with visible focus indicators

#### Scenario: Open a detail panel or gallery
- **WHEN** a visitor opens a skill detail panel, document preview, or project gallery
- **THEN** its contents and close controls remain reachable; the dialog may scroll internally when needed
