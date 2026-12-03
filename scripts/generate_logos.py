import os
import subprocess

def create_svg(filename, bracket1_color, bracket2_color, center_color, bold=False):
    """
    Generates a precision-engineered geometric vector logo.
    Grid: 1024 x 1024. Transparent background.
    Rotational symmetry: 180 degrees.
    """
    # Proportions
    # Outer box: 800 x 800 centered at (512, 512), range: [112, 912]
    # Stroke width W = 100 (or 116 for bold/favicon)
    w = 116 if bold else 100
    chamfer = 160 # 45-degree corner bevel
    
    # Coordinates
    min_x, max_x = 112, 912
    min_y, max_y = 112, 912
    
    # Outer cut gaps at top-right and bottom-left:
    # Bracket 1 ends at x = 744 on top, y = 744 on left
    # Bracket 2 ends at x = 280 on bottom, y = 280 on right
    # Gap width = 168px
    gap_x1 = 740
    gap_y1 = 740
    gap_x2 = 284
    gap_y2 = 284

    # Bracket 1: Upper-Left (Clockwise path)
    # Starts at top right (gap_x1, min_y) -> moves left along top -> bevels down-left -> moves down along left to (min_x, gap_y1)
    # Inner path returns back
    
    # Outer points Bracket 1:
    # P1: (gap_x1, min_y)
    # P2: (min_x + chamfer, min_y) = (272, 112)
    # P3: (min_x, min_y + chamfer) = (112, 272)
    # P4: (min_x, gap_y1) = (112, 740)
    # Inner terminal 1:
    # P5: (min_x + w, gap_y1 - 32)
    # Inner corner: (min_x + w, min_y + chamfer + w * 0.414) -> bevel to (min_x + chamfer + w * 0.414, min_y + w)
    
    # Let's use clean SVG polygon / path math with rounded corner fillets for high-end polish
    # Let's craft clean path with d="..."
    
    # Bracket 1 (Top-Left):
    # Outer contour:
    # M 740, 112
    # L 272, 112
    # L 112, 272
    # L 112, 740
    # Terminal at bottom-left: 45-deg or orthogonal cut:
    # L 212, 640 (if 45 deg) or L 212, 740
    # Let's make angled 45-degree aerodynamic terminals matching the chamfer angle!
    # L 212, 640
    # L 212, 313 (inner bevel point: (112 + 100, 272 + 41))
    # L 313, 212
    # L 640, 212
    # L 740, 112 (45-deg terminal closing back to start!)
    
    b1_inner_x = min_x + w
    b1_inner_y = min_y + w
    # 45-degree inner chamfer:
    # Outer chamfer is (272, 112) to (112, 272), line equation: x + y = 384
    # Inner chamfer line equation: x + y = 384 + w * sqrt(2) * sqrt(2) = 384 + 2*w = 384 + 200 = 584
    # Intersection with y = b1_inner_y (212): x = 584 - 212 = 372
    # Intersection with x = b1_inner_x (212): y = 584 - 212 = 372
    inner_chamfer_x = 384 + 2 * w - b1_inner_y
    inner_chamfer_y = 384 + 2 * w - b1_inner_x
    
    # Terminals with 45-degree precision:
    # Top-right terminal: starts at (gap_x1, min_y), cut angled at 45 deg to (gap_x1 - w, b1_inner_y)
    # Bottom-left terminal: starts at (min_x, gap_y1), cut angled at 45 deg to (b1_inner_x, gap_y1 - w)
    
    b1_path = f"""
    M {gap_x1},{min_y}
    L {min_x + chamfer},{min_y}
    L {min_x},{min_y + chamfer}
    L {min_x},{gap_y1}
    L {b1_inner_x},{gap_y1 - w}
    L {b1_inner_x},{inner_chamfer_y}
    L {inner_chamfer_x},{b1_inner_y}
    L {gap_x1 - w},{b1_inner_y}
    Z
    """.strip()
    
    # Bracket 2: Rotated 180 degrees around (512, 512):
    # (x', y') = (1024 - x, 1024 - y)
    # We can use an SVG transform: transform="rotate(180, 512, 512)"
    # That guarantees 100.00% absolute geometric symmetry!
    
    # Center "I" monogram:
    # Stately, balanced slab serif "I"
    # Total width of serifs = 260px (x from 382 to 642)
    # Serif thickness = 76px
    # Top serif: y from 268 to 344
    # Bottom serif: y from 680 to 756
    # Vertical column: x from 460 to 564 (width = 104px), y from 344 to 680
    
    serif_w = 270 if bold else 250
    serif_h = 82 if bold else 74
    stem_w = 120 if bold else 104
    
    serif_left = 512 - (serif_w // 2)
    serif_right = 512 + (serif_w // 2)
    stem_left = 512 - (stem_w // 2)
    stem_right = 512 + (stem_w // 2)
    
    top_serif_top = 270
    top_serif_bottom = top_serif_top + serif_h
    bot_serif_bottom = 1024 - top_serif_top
    bot_serif_top = bot_serif_bottom - serif_h
    
    i_path = f"""
    M {serif_left},{top_serif_top}
    L {serif_right},{top_serif_top}
    L {serif_right},{top_serif_bottom}
    L {stem_right},{top_serif_bottom}
    L {stem_right},{bot_serif_top}
    L {serif_right},{bot_serif_top}
    L {serif_right},{bot_serif_bottom}
    L {serif_left},{bot_serif_bottom}
    L {serif_left},{bot_serif_top}
    L {stem_left},{bot_serif_top}
    L {stem_left},{top_serif_bottom}
    L {serif_left},{top_serif_bottom}
    Z
    """.strip()
    
    svg_content = f"""<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1024 1024" width="1024" height="1024" fill="none">
  <!-- Refined IELTS ONE Brand Monogram -->
  <!-- Upper-Left Geometric Bracket -->
  <path d="{b1_path}" fill="{bracket1_color}" stroke-linejoin="round" />
  
  <!-- Lower-Right Geometric Bracket (180deg Rotational Symmetry) -->
  <path d="{b1_path}" fill="{bracket2_color}" transform="rotate(180, 512, 512)" stroke-linejoin="round" />
  
  <!-- Central Precision "I" Monogram -->
  <path d="{i_path}" fill="{center_color}" stroke-linejoin="round" />
</svg>"""
    
    with open(filename, 'w') as f:
        f.write(svg_content)
    print(f"Generated {filename}")

os.makedirs('public/brand', exist_ok=True)

# 1. Primary Refined Logo (Navy + Royal Blue + Royal Blue Center)
# On transparent background
create_svg('public/brand/logo-primary.svg', bracket1_color='#101C35', bracket2_color='#4169E1', center_color='#101C35')

# 2. White Version for Dark Backgrounds (Royal Blue + Cyan + Crisp White Center)
create_svg('public/brand/logo-white.svg', bracket1_color='#4169E1', bracket2_color='#39C6D8', center_color='#FFFFFF')

# 3. Pure Monochrome White Version for Dark Backgrounds
create_svg('public/brand/logo-monochrome-white.svg', bracket1_color='#FFFFFF', bracket2_color='#FFFFFF', center_color='#FFFFFF')

# 4. Navy Version for Light Backgrounds (Midnight Navy + Royal Blue + Midnight Navy Center)
create_svg('public/brand/logo-navy.svg', bracket1_color='#101C35', bracket2_color='#4169E1', center_color='#101C35')

# 5. Pure Monochrome Navy Version
create_svg('public/brand/logo-monochrome-navy.svg', bracket1_color='#101C35', bracket2_color='#101C35', center_color='#101C35')

# 6. Favicon Optimized Version (Slightly bolder for high visibility at 16-32px)
create_svg('public/brand/favicon.svg', bracket1_color='#4169E1', bracket2_color='#39C6D8', center_color='#FFFFFF', bold=True)

print("All SVGs created successfully.")
