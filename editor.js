<!DOCTYPE html>
    <html lang="en">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Design Tool - HillSpring Crafts</title>
        
        <!-- External Libraries -->
        <script src="https://cdnjs.cloudflare.com/ajax/libs/fabric.js/5.3.0/fabric.min.js"></script>
        <!-- Bootstrap loaded inside a CSS layer so Squarespace's own (unlayered) styles always win -->
        <style>@import url("https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/css/bootstrap.min.css") layer(bootstrap);</style>
        <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">

        <!-- Google Fonts replacement for system fonts -->
        <link rel="preconnect" href="https://fonts.googleapis.com">
        <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
        <link href="https://fonts.googleapis.com/css2?family=Allura&family=Anton&family=Bebas+Neue&family=Cinzel&family=Cormorant+Garamond:wght@400;700&family=Courgette&family=EB+Garamond:wght@400;700&family=Euphoria+Script&family=Inconsolata:wght@400;700&family=Josefin+Sans:wght@400;700&family=Lora:wght@400;700&family=Marcellus&family=Niconne&family=Nunito:wght@400;700&family=Open+Sans:wght@400;700&family=Parisienne&family=Patrick+Hand&family=Poiret+One&family=Poppins&family=Prata&family=PT+Sans:wght@400;700&family=Roboto:wght@400;700;900&family=Sacramento&family=Satisfy&family=Varela+Round&family=Yellowtail&family=Yeseva+One&display=swap" rel="stylesheet">

        <style>
            /* Prevent Bootstrap from affecting Squarespace sections */
            body > *:not(#design-tool-wrapper) .container,
            body > *:not(#design-tool-wrapper) .container-fluid,
            body > *:not(#design-tool-wrapper) .row,
            body > section .container,
            body > section .container-fluid,
            body > div:not(#design-tool-wrapper) > .container,
            body > div:not(#design-tool-wrapper) > .container-fluid {
                max-width: none !important;
                width: 100% !important;
                padding-left: 0 !important;
                padding-right: 0 !important;
                margin-left: auto !important;
                margin-right: auto !important;
            }

            :root {
                --lunar-green: #344734;
                --light-bg: #f8f9fa;
                --border-color: #dee2e6;
            }

            /* Custom scrollbars for sidebars */
            #design-tool-wrapper .sidebar-left::-webkit-scrollbar,
            #design-tool-wrapper .sidebar-right::-webkit-scrollbar {
                width: 4px;
            }
            #design-tool-wrapper .sidebar-left::-webkit-scrollbar-track,
            #design-tool-wrapper .sidebar-right::-webkit-scrollbar-track {
                background: transparent;
            }
            #design-tool-wrapper .sidebar-left::-webkit-scrollbar-thumb,
            #design-tool-wrapper .sidebar-right::-webkit-scrollbar-thumb {
                background: rgba(255,255,255,0.25);
                border-radius: 2px;
            }
            #design-tool-wrapper .sidebar-left::-webkit-scrollbar-thumb:hover,
            #design-tool-wrapper .sidebar-right::-webkit-scrollbar-thumb:hover {
                background: rgba(255,255,255,0.45);
            }
            
            #design-tool-wrapper {
                font-family: 'Athelas', Georgia, serif;
                background-color: var(--lunar-green);
                color: white;
                padding: 0;
                min-height: 100vh;
                margin: 0;
                clear: both;
                overflow: visible;
            }

            #design-tool-wrapper h1, 
            #design-tool-wrapper h2,
            #design-tool-wrapper h3,
            #design-tool-wrapper h4,
            #design-tool-wrapper h5,
            #design-tool-wrapper h6 {
                font-family: 'IvyMode', 'Times New Roman', serif;
                color: #333;
            }
            
            #design-tool-wrapper .container-fluid {
                max-width: 1800px;
                padding: 20px;
            }
            
            #design-tool-wrapper .tool-panel {
                background: #dbdbdb;
                border-radius: 10px;
                padding: 20px;
                box-shadow: 0 4px 6px rgba(0,0,0,0.1);
                color: #333;
                margin-bottom: 20px;
            }
            
            #design-tool-wrapper .canvas-container-wrapper {
                background: #dbdbdb;
                border-radius: 10px;
                padding: 20px;
                box-shadow: 0 4px 6px rgba(0,0,0,0.1);
                display: flex;
                justify-content: center;
                align-items: center;
                overflow: auto;
                min-height: 600px;
            }
            
            #design-tool-wrapper .canvas-wrapper {
                position: relative;
                background: #f5f5f5;
                border: 2px solid #333;
            }
            
            #design-tool-wrapper #designCanvas {
                border: 1px solid #999;
                background: white;
            }
            
            #design-tool-wrapper .btn-tool {
                margin: 5px;
                min-width: 120px;
            }
            
            #design-tool-wrapper .btn:not(.btn-primary):not(.btn-success):not(.btn-danger):not(.btn-warning):not(.btn-secondary):not(.btn-info) {
                background: white;
            }
            
            #design-tool-wrapper .btn:not(.btn-primary):not(.btn-success):not(.btn-danger):not(.btn-warning):not(.btn-secondary):not(.btn-info):hover {
                background: #f0f0f0;
            }
            
            /* Override outline button hover text colors to be dark */
            #design-tool-wrapper .btn-outline-primary:hover,
            #design-tool-wrapper .btn-outline-success:hover,
            #design-tool-wrapper .btn-outline-info:hover,
            #design-tool-wrapper .btn-outline-warning:hover {
                color: #333 !important;
            }
            
            #design-tool-wrapper .control-group {
                margin-bottom: 4px;
                padding: 5px;
                background: white;
                border-radius: 8px;
            }
            
            #design-tool-wrapper .control-group label {
                font-weight: bold;
                display: block;
                margin-bottom: 5px;
                color: #333;
                font-size: 0.85em; /* one size for every control label (T1) */
            }
            
            #design-tool-wrapper .shape-btn, 
            #design-tool-wrapper .country-btn {
                width: 100%;
                margin-bottom: 8px;
            }
            
            #design-tool-wrapper .coin-buttons {
                display: flex;
                gap: 3px;
                margin-bottom: 8px;
                justify-content: space-between;
            }
            
            #design-tool-wrapper .coin-buttons .btn {
                width: 40px;
                height: 40px;
                padding: 0;
                font-size: 10px;
                border-radius: 50%;
                display: flex;
                align-items: center;
                justify-content: center;
                font-weight: bold;
                flex-shrink: 0;
            }
            
            #design-tool-wrapper .quote-form {
                background: white;
                border-radius: 10px;
                padding: 30px;
                box-shadow: 0 4px 6px rgba(0,0,0,0.1);
                color: #333;
                margin-top: 30px;
            }
            
            #design-tool-wrapper .property-panel {
                background: white;
                padding: 15px;
                border-radius: 8px;
                margin-top: 10px;
                color: #333;
            }

            /* ── Selected item panel ────────────────────────────────────────
               A Tools block that always holds every tool, then fixed value
               blocks (Size and position, Look, Text). Nothing is hidden: a
               tool or block that does not apply to the selection is greyed
               (is-off). See updateSelectionTools(). */
            #design-tool-wrapper .sel-chip {
                display: inline-block;
                vertical-align: middle;
                margin-left: 6px;
                padding: 4px 9px;
                border-radius: 999px;
                background: var(--lunar-green, #344734);
                color: #fff;
                font: 600 11px/1 system-ui, -apple-system, "Segoe UI", Roboto, sans-serif;
                letter-spacing: 0;
                text-transform: none;
                white-space: nowrap;
            }
            #design-tool-wrapper .prop-block { padding: 10px; }
            #design-tool-wrapper .prop-block .control-group { background: #f4f4f1; }
            #design-tool-wrapper .prop-block .block-body > :last-child { margin-bottom: 0; }
            #design-tool-wrapper .block-title {
                display: flex;
                justify-content: space-between;
                align-items: center;
                width: 100%;
                margin: 0 0 6px;
                padding: 0;
                border: 0;
                background: none;
                box-shadow: none;
                min-height: 0;
                color: #4b5a45;
                font: 700 11px/1.2 system-ui, -apple-system, "Segoe UI", Roboto, sans-serif;
                letter-spacing: 0.07em;
                text-transform: uppercase;
                text-align: left;
            }
            #design-tool-wrapper button.block-title { cursor: pointer; }
            #design-tool-wrapper .block-title i { font-size: 10px; transition: transform 0.15s; }
            #design-tool-wrapper .prop-block.is-folded .block-title,
            #design-tool-wrapper .prop-block.is-off .block-title { margin-bottom: 0; }
            #design-tool-wrapper .prop-block.is-folded .block-title i { transform: rotate(-90deg); }
            #design-tool-wrapper .prop-block.is-off .block-title { color: #a5a5a5; cursor: default; }
            #design-tool-wrapper .prop-block.is-off .block-title i { display: none; }
            #design-tool-wrapper .prop-block.is-folded .block-body,
            #design-tool-wrapper .prop-block.is-off .block-body { display: none; }

            /* As many tiles in a row as fit, at most --cols, none narrower than --tile.
               Wide rows keep the panel short: the sidebars have no scroll box, so the
               panel has to stay about as tall as the canvas. */
            #design-tool-wrapper .tool-grid {
                --cols: 5;
                --tile: 52px;
                display: grid;
                grid-template-columns: repeat(auto-fill, minmax(max(var(--tile), calc((100% - (var(--cols) - 1) * 5px) / var(--cols) - 1px)), 1fr));
                gap: 5px;
            }
            #design-tool-wrapper .tool-grid.cols-2 { --cols: 2; --tile: 46px; }
            #design-tool-wrapper .tool-grid.cols-3 { --cols: 3; --tile: 44px; }
            #design-tool-wrapper .tool-grid.cols-4 { --cols: 4; --tile: 46px; }
            /* Two tool groups side by side; the second drops below when the panel is narrow */
            #design-tool-wrapper .tool-pair { display: flex; flex-wrap: wrap; gap: 0 12px; }
            #design-tool-wrapper .tool-pair > div { flex: 2 1 97px; min-width: 0; }
            #design-tool-wrapper .tool-pair > div + div { flex: 4 1 199px; }
            #design-tool-wrapper .tool-pair.halves { gap: 5px; }
            #design-tool-wrapper .tool-pair.halves > div { flex: 1 1 142px; }
            #design-tool-wrapper .tool-tile {
                display: flex;
                flex-direction: column;
                align-items: center;
                justify-content: center;
                gap: 3px;
                width: 100%;
                min-width: 0;
                min-height: 0;
                margin: 0;
                padding: 4px 2px;
                border: 1px solid #6c757d;
                border-radius: 4px;
                background: #fff;
                box-shadow: none;
                color: #333;
                font-family: inherit;
                font-size: 11px;
                font-weight: normal;
                line-height: 1.15;
                letter-spacing: 0;
                text-transform: none;
                text-align: center;
                cursor: pointer;
            }
            #design-tool-wrapper .tool-tile i { font-size: 14px; line-height: 1; color: var(--lunar-green, #344734); }
            #design-tool-wrapper .tool-tile svg { display: block; color: var(--lunar-green, #344734); }
            #design-tool-wrapper .tool-tile.danger i { color: #c0392b; }
            #design-tool-wrapper .tool-tile:hover { background: #f0f0f0; }
            #design-tool-wrapper .tool-tile.is-on {
                background: var(--lunar-green, #344734);
                border-color: var(--lunar-green, #344734);
                color: #fff;
            }
            #design-tool-wrapper .tool-tile.is-on i { color: #fff; }
            #design-tool-wrapper .tool-tile.is-off,
            #design-tool-wrapper .tool-tile:disabled {
                opacity: 0.5;
                border-style: dashed;
                background: #fff;
                cursor: help;
            }
            #design-tool-wrapper .tool-sub { margin-top: 6px; border-top: 1px solid #e3e3e3; }
            #design-tool-wrapper .mini-title {
                margin: 5px 0 3px;
                color: #777;
                font: 600 10px/1.2 system-ui, -apple-system, "Segoe UI", Roboto, sans-serif;
                letter-spacing: 0.06em;
                text-transform: uppercase;
            }
            /* Tools title, then the hint (or the reason a greyed tool gave) on the same line */
            #design-tool-wrapper .tools-head { display: flex; flex-wrap: wrap; align-items: baseline; gap: 0 10px; margin-bottom: 6px; }
            #design-tool-wrapper .tools-head .block-title { width: auto; margin: 0; }
            #design-tool-wrapper .tools-hint { margin: 0; font-size: 12px; line-height: 1.3; color: #6c757d; }
            #design-tool-wrapper .tools-hint.is-reason { color: #8a4b00; font-weight: bold; }
            /* Fields side by side; a pair drops onto its own line when the panel is narrow */
            #design-tool-wrapper .field-row { display: flex; flex-wrap: wrap; gap: 4px 8px; }
            #design-tool-wrapper .field-row > div { flex: 1 1 80px; min-width: 0; }
            #design-tool-wrapper .field-row > .field-wide { flex: 2 1 150px; }
            #design-tool-wrapper .field-row > .field-pair { display: flex; gap: 8px; flex: 1 1 176px; }
            #design-tool-wrapper .field-pair > div { flex: 1 1 0; min-width: 0; }
            #design-tool-wrapper #textCaseGroup .btn { min-width: 0; padding-left: 2px !important; padding-right: 2px !important; white-space: nowrap; }
            
            #design-tool-wrapper input[type="number"],
            #design-tool-wrapper input[type="text"],
            #design-tool-wrapper input[type="email"],
            #design-tool-wrapper select {
                width: 100%;
                padding: 8px;
                border: 1px solid var(--border-color);
                border-radius: 4px;
                margin-top: 5px;
                color: #333;
            }
            
            #design-tool-wrapper .form-label {
                font-weight: bold;
                color: #333;
                font-size: 14px;
                margin-bottom: 5px;
                display: block;
            }
            
            #design-tool-wrapper .modal-body {
                color: #333;
            }
            
            #design-tool-wrapper .color-picker-group {
                display: flex;
                align-items: center;
                gap: 10px;
            }
            
            #design-tool-wrapper .color-picker-group input[type="color"] {
                width: 60px;
                height: 40px;
                border: none;
                cursor: pointer;
            }
            
            #design-tool-wrapper .header-title {
                text-align: center;
                padding: 8px 0;
                margin-top: 8rem;
                margin-bottom: 0;
            }
            
            /* Sticky 3-column layout: sidebars scroll with page, canvas stays fixed */
            #design-tool-wrapper .main-layout {
                display: flex;
                align-items: flex-start;
                gap: 20px;
                max-width: 1800px;
                margin: 0 auto;
                padding: 10px 20px;
            }

            #design-tool-wrapper .sidebar-left,
            #design-tool-wrapper .sidebar-right {
                flex: 0 0 25%;
                max-width: 25%;
                overflow-x: hidden;
            }

            #design-tool-wrapper .canvas-column {
                flex: 1;
                display: flex;
                flex-direction: column;
                position: sticky;
                top: 10px;
            }

            @media (max-width: 991.98px) {
                #design-tool-wrapper .main-layout {
                    flex-direction: column;
                    height: auto;
                    overflow: visible;
                }
                #design-tool-wrapper .sidebar-left,
                #design-tool-wrapper .sidebar-right {
                    flex: none;
                    max-width: 100%;
                    overflow-y: visible;
                }
            }

            /* Canvas toolbar */
            #design-tool-wrapper .canvas-toolbar {
                display: flex;
                align-items: center;
                gap: 4px;
                padding: 6px 10px;
                background: #dbdbdb;
                border-radius: 10px 10px 0 0;
                margin-bottom: 0;
                color: #333;
            }

            #design-tool-wrapper .canvas-toolbar .toolbar-separator {
                width: 1px;
                height: 24px;
                background: #aaa;
                margin: 0 6px;
            }

            #design-tool-wrapper .canvas-toolbar .btn {
                padding: 4px 8px;
                font-size: 14px;
                line-height: 1;
            }

            /* Settings dropdown inside toolbar */
            #design-tool-wrapper .settings-dropdown {
                position: relative;
                display: inline-block;
            }

            #design-tool-wrapper .settings-dropdown-content {
                display: none;
                position: absolute;
                right: 0;
                top: 100%;
                background: white;
                border: 1px solid #dee2e6;
                border-radius: 8px;
                padding: 15px;
                min-width: 250px;
                box-shadow: 0 4px 12px rgba(0,0,0,0.15);
                z-index: 1000;
                color: #333;
            }

            #design-tool-wrapper .settings-dropdown-content.show {
                display: block;
            }

            /* Segmented control for unit toggle */
            #design-tool-wrapper .segmented-control {
                display: inline-flex;
                border: 2px solid var(--lunar-green);
                border-radius: 6px;
                overflow: hidden;
                margin: 8px 0;
            }

            #design-tool-wrapper .segmented-control button {
                border: none;
                padding: 4px 16px;
                font-size: 12px;
                font-weight: bold;
                cursor: pointer;
                background: white;
                color: var(--lunar-green);
                transition: background 0.2s, color 0.2s;
            }

            #design-tool-wrapper .segmented-control button.active {
                background: var(--lunar-green);
                color: white;
            }

            #design-tool-wrapper .segmented-control button:not(.active):hover {
                background: #e9ecef;
            }

            /* Sticky footer for Request Quote */
            #design-tool-wrapper .sticky-footer {
                position: fixed;
                bottom: 0;
                left: 0;
                right: 0;
                background: var(--lunar-green);
                padding: 10px 20px;
                text-align: center;
                z-index: 1001;
                box-shadow: 0 -2px 8px rgba(0,0,0,0.2);
            }

            #design-tool-wrapper .sticky-footer .btn {
                font-size: 18px;
                padding: 10px 40px;
                font-weight: bold;
            }

            /* Canvas onboarding hint */
            #design-tool-wrapper .canvas-hint {
                position: absolute;
                top: 50%;
                left: 50%;
                transform: translate(-50%, -50%);
                color: #bbb;
                font-size: 16px;
                text-align: center;
                pointer-events: none;
                z-index: 1;
            }

            /* Coin-shaped buttons for 20p and 50p using actual SVG path geometry */
            #design-tool-wrapper .coin-buttons .coin-btn-wrap {
                display: inline-block;
                filter: url(#coin-outline);
            }
            #design-tool-wrapper .coin-buttons .btn.coin-20p,
            #design-tool-wrapper .coin-buttons .btn.coin-50p {
                border-radius: 0;
                width: 46px;
                height: 46px;
                border: none !important;
            }
            #design-tool-wrapper .coin-buttons .btn.coin-20p {
                clip-path: url(#clip20p);
            }
            #design-tool-wrapper .coin-buttons .btn.coin-50p {
                clip-path: url(#clip50p);
            }

            /* Larger coin buttons for legibility */
            #design-tool-wrapper .coin-buttons .btn {
                width: 46px;
                height: 46px;
                font-size: 11px;
            }

            /* Compact buttons in the country outlines section */
            #design-tool-wrapper .country-buttons .btn {
                padding-top: 2px;
                padding-bottom: 2px;
            }

            /* Shape row labels */
            #design-tool-wrapper .shape-row-label {
                font-size: 0.8em;
                font-weight: bold;
                color: #666;
                margin-bottom: 2px;
            }
        </style>

        <!-- opentype.js for text-to-path export -->
        <script src="https://cdn.jsdelivr.net/npm/opentype.js@1.3.4/dist/opentype.min.js"></script>
        <!-- d3-geo + topojson-client for runtime country contour generation -->
        <script src="https://cdn.jsdelivr.net/npm/d3-array@3.2.4/dist/d3-array.min.js"></script>
        <script src="https://cdn.jsdelivr.net/npm/d3-geo@3.1.1/dist/d3-geo.min.js"></script>
        <script src="https://cdn.jsdelivr.net/npm/topojson-client@3.1.0/dist/topojson-client.min.js"></script>
        <!-- topojson-server: finds the shared borders in the plain GeoJSON used for countries with regions -->
        <script src="https://cdn.jsdelivr.net/npm/topojson-server@3.0.1/dist/topojson-server.min.js"></script>
    </head>
    <body>
        <div id="design-tool-wrapper">
            <div class="header-title" style="padding: 8px 0; margin-bottom: 0;">
                <h1 style="font-size: 1.4em; margin: 0; color: white;">Design Your Custom Coin Holder</h1>
            </div>

            <div class="main-layout">
                <!-- Left Sidebar - Tools -->
                <div class="sidebar-left">
                    <div class="tool-panel">
                        <h3>Start with a Template</h3>
                        <div style="display: flex; gap: 8px; margin-bottom: 8px;">
                            <button class="btn btn-sm btn-outline-info" style="flex: 1;" onclick="addTemplate('germany-euro')">
                                <i class="fas fa-layer-group"></i> Rectangle Coin Display
                            </button>
                            <button class="btn btn-sm btn-outline-info" style="flex: 1;" onclick="addTemplate('uk-coins')">
                                <i class="fas fa-layer-group"></i> Circular Coin Display
                            </button>
                            <button class="btn btn-sm btn-outline-info" style="flex: 1;" onclick="addTemplate('memories')">
                                <i class="fas fa-layer-group"></i> Pressed Penny Collection
                            </button>
                        </div>

                        <h3 class="mt-4">Add Coins</h3>
                        <button class="btn btn-outline-warning shape-btn" onclick="addCurrency('euro')">
                            <i class="fas fa-coins"></i> Add All Euro Coins
                        </button>
                        <div class="coin-buttons">
                            <button class="btn btn-sm btn-outline-warning" onclick="addSingleCoin('0.01 €', 16.4)">0.01 €</button>
                            <button class="btn btn-sm btn-outline-warning" onclick="addSingleCoin('0.02 €', 18.9)">0.02 €</button>
                            <button class="btn btn-sm btn-outline-warning" onclick="addSingleCoin('0.05 €', 21.4)">0.05 €</button>
                            <button class="btn btn-sm btn-outline-warning" onclick="addSingleCoin('0.10 €', 19.9)">0.10 €</button>
                            <button class="btn btn-sm btn-outline-warning" onclick="addSingleCoin('0.20 €', 22.4)">0.20 €</button>
                            <button class="btn btn-sm btn-outline-warning" onclick="addSingleCoin('0.50 €', 24.4)">0.50 €</button>
                            <button class="btn btn-sm btn-outline-warning" onclick="addSingleCoin('1 €', 23.4)">1 €</button>
                            <button class="btn btn-sm btn-outline-warning" onclick="addSingleCoin('2 €', 25.75)">2 €</button>
                        </div>

                        <button class="btn btn-outline-warning shape-btn mt-3" onclick="addCurrency('dollar')">
                            <i class="fas fa-coins"></i> Add All US Dollar Coins
                        </button>
                        <div class="coin-buttons">
                            <button class="btn btn-sm btn-outline-warning" onclick="addSingleCoin('1 ¢', 19.25)">1 ¢</button>
                            <button class="btn btn-sm btn-outline-warning" onclick="addSingleCoin('5 ¢', 21.36)">5 ¢</button>
                            <button class="btn btn-sm btn-outline-warning" onclick="addSingleCoin('10 ¢', 18.06)">10 ¢</button>
                            <button class="btn btn-sm btn-outline-warning" onclick="addSingleCoin('25 ¢', 24.41)">25 ¢</button>
                            <button class="btn btn-sm btn-outline-warning" onclick="addSingleCoin('50 ¢', 30.76)">50 ¢</button>
                            <button class="btn btn-sm btn-outline-warning" onclick="addSingleCoin('$ 1', 26.65)">$ 1</button>
                        </div>

                        <button class="btn btn-outline-warning shape-btn mt-3" onclick="addCurrency('pound')">
                            <i class="fas fa-coins"></i> Add All UK Pound Coins
                        </button>
                        <svg style="position:absolute;width:0;height:0;overflow:hidden" aria-hidden="true">
                            <defs>
                                <clipPath id="clip20p" clipPathUnits="objectBoundingBox" transform="scale(0.047453,0.047610) translate(-0.17932,-0.31917)">
                                    <path d="M17.81 18.42 c0.01 -0.01 0.12 -0.08 0.12 -0.09 l0.05 -0.06 c0.03 -0.04 0.03 -0.04 0.07 -0.09 0.52 -0.64 2.00 -2.40 2.35 -3.15 0.19 -0.41 0.54 -1.12 0.67 -1.51 0.52 -1.58 -0.18 -5.09 -0.75 -6.58 -0.84 -2.25 -1.00 -2.48 -2.35 -3.71 -0.59 -0.42 -0.94 -0.66 -1.58 -1.01 l-2.31 -1.06 c-2.74 -1.06 -4.13 -1.17 -6.76 -0.03 -1.26 0.55 -2.16 1.07 -3.23 1.73 -2.32 1.44 -2.97 3.41 -3.77 6.60 -0.30 3.59 -0.33 4.76 2.11 7.74 1.45 1.77 2.90 3.66 5.24 3.93 2.44 0.29 2.83 0.20 5.00 0.07 1.84 -0.11 2.56 -0.22 3.84 -1.46 0.26 -0.25 0.46 -0.43 0.67 -0.65 0.24 -0.25 0.45 -0.42 0.63 -0.69"/>
                                </clipPath>
                                <clipPath id="clip50p" clipPathUnits="objectBoundingBox" transform="scale(0.037179,0.037190) translate(-0.26668,-0.27966)">
                                    <path d="M23.90 4.81 l-3.12 -1.89 c-1.27 -0.77 -5.67 -2.92 -7.31 -2.61 -3.35 0.63 -7.38 2.75 -10.11 4.93 -0.84 0.67 -1.10 2.56 -1.64 3.47 l-0.94 3.24 c-0.10 0.62 -0.20 1.13 -0.27 1.78 -0.32 2.98 -0.51 3.16 0.66 5.15 1.23 2.08 2.87 4.15 4.58 5.89 1.52 1.30 1.90 1.88 4.04 2.12 1.37 0.16 2.48 0.26 3.57 0.28 l0.85 0.00 c1.04 -0.02 2.12 -0.12 3.45 -0.33 1.91 -0.30 1.72 -0.24 2.92 -1.27 2.65 -2.27 4.05 -4.02 5.80 -6.98 1.13 -1.90 0.80 -2.35 0.48 -5.27 -0.38 -2.29 -1.31 -6.73 -2.96 -8.51 z"/>
                                </clipPath>
                                <filter id="coin-outline" x="-10%" y="-10%" width="120%" height="120%">
                                    <feMorphology in="SourceAlpha" operator="dilate" radius="1" result="expanded"/>
                                    <feFlood flood-color="#ffc107" flood-opacity="1" result="color"/>
                                    <feComposite in="color" in2="expanded" operator="in" result="border"/>
                                    <feMerge>
                                        <feMergeNode in="border"/>
                                        <feMergeNode in="SourceGraphic"/>
                                    </feMerge>
                                </filter>
                            </defs>
                        </svg>
                        <div class="coin-buttons">
                            <button class="btn btn-sm btn-outline-warning" onclick="addSingleCoin('1p', 20.47)">1p</button>
                            <button class="btn btn-sm btn-outline-warning" onclick="addSingleCoin('2p', 26.06)">2p</button>
                            <button class="btn btn-sm btn-outline-warning" onclick="addSingleCoin('5p', 18.15)">5p</button>
                            <button class="btn btn-sm btn-outline-warning" onclick="addSingleCoin('10p', 24.65)">10p</button>
                            <span class="coin-btn-wrap"><button class="btn btn-sm btn-outline-warning coin-20p" onclick="addSingleCoin('20p', 21.55)">20p</button></span>
                            <span class="coin-btn-wrap"><button class="btn btn-sm btn-outline-warning coin-50p" onclick="addSingleCoin('50p', 27.45)">50p</button></span>
                            <button class="btn btn-sm btn-outline-warning" onclick="addSingleCoin('1£', 23.18)">1£</button>
                            <button class="btn btn-sm btn-outline-warning" onclick="addSingleCoin('2£', 28.55)">2£</button>
                        </div>

                        <h3 class="mt-4">Add Country Outlines</h3>
                        <div class="country-buttons">
                        <div style="display: flex; gap: 8px; margin-bottom: 8px; align-items: center;">
                            <span style="flex: 1; font-size: 0.9em;">USA</span>
                            <button class="btn btn-sm btn-outline-success" style="flex: 1;" onclick="addCountry('usa')">
                                <i class="fas fa-map"></i> Solid
                            </button>
                            <button class="btn btn-sm btn-outline-success" style="flex: 1;" onclick="addCountryOutline('usa')">
                                <i class="far fa-map"></i> Outline
                            </button>
                        </div>
                        <div style="display: flex; gap: 8px; margin-bottom: 8px; align-items: center;">
                            <span style="flex: 1; font-size: 0.9em;">UK</span>
                            <button class="btn btn-sm btn-outline-success" style="flex: 1;" onclick="addCountry('uk')">
                                <i class="fas fa-map"></i> Solid
                            </button>
                            <button class="btn btn-sm btn-outline-success" style="flex: 1;" onclick="addCountryOutline('uk')">
                                <i class="far fa-map"></i> Outline
                            </button>
                        </div>
                        <div style="display: flex; gap: 8px; margin-bottom: 8px; align-items: center;">
                            <span style="flex: 1; font-size: 0.9em;">Australia</span>
                            <button class="btn btn-sm btn-outline-success" style="flex: 1;" onclick="addCountry('australia')">
                                <i class="fas fa-map"></i> Solid
                            </button>
                            <button class="btn btn-sm btn-outline-success" style="flex: 1;" onclick="addCountryOutline('australia')">
                                <i class="far fa-map"></i> Outline
                            </button>
                        </div>
                        <div style="display: flex; gap: 8px; margin-bottom: 8px; align-items: center;">
                            <span style="flex: 1; font-size: 0.9em;">Canada</span>
                            <button class="btn btn-sm btn-outline-success" style="flex: 1;" onclick="addCountry('canada')">
                                <i class="fas fa-map"></i> Solid
                            </button>
                            <button class="btn btn-sm btn-outline-success" style="flex: 1;" onclick="addCountryOutline('canada')">
                                <i class="far fa-map"></i> Outline
                            </button>
                        </div>
                        <div style="display: flex; gap: 8px; margin-bottom: 8px; align-items: center;">
                            <span style="flex: 1; font-size: 0.9em;">Germany</span>
                            <button class="btn btn-sm btn-outline-success" style="flex: 1;" onclick="addCountry('germany')">
                                <i class="fas fa-map"></i> Solid
                            </button>
                            <button class="btn btn-sm btn-outline-success" style="flex: 1;" onclick="addCountryOutline('germany')">
                                <i class="far fa-map"></i> Outline
                            </button>
                        </div>
                        <div style="display: flex; gap: 8px; margin-bottom: 8px; align-items: center;">
                            <span style="flex: 1; font-size: 0.9em;">Italy</span>
                            <button class="btn btn-sm btn-outline-success" style="flex: 1;" onclick="addCountry('italy')">
                                <i class="fas fa-map"></i> Solid
                            </button>
                            <button class="btn btn-sm btn-outline-success" style="flex: 1;" onclick="addCountryOutline('italy')">
                                <i class="far fa-map"></i> Outline
                            </button>
                        </div>
                        </div>
                        <div style="display: flex; gap: 8px; margin: 8px 0; align-items: center;">
                            <input id="countrySearchInput" list="countrySearchList" class="form-control form-control-sm" style="flex: 2;" placeholder="Search any country…" onfocus="populateCountrySearch()">
                            <datalist id="countrySearchList"></datalist>
                            <button class="btn btn-sm btn-outline-success" style="flex: 1;" onclick="addSearchedCountry(false)">
                                <i class="fas fa-map"></i> Solid
                            </button>
                            <button class="btn btn-sm btn-outline-success" style="flex: 1;" onclick="addSearchedCountry(true)">
                                <i class="far fa-map"></i> Outline
                            </button>
                        </div>

                        <h3 class="mt-4">Add Shapes</h3>
                        <div class="shape-row-label">Filled:</div>
                        <div style="display: flex; gap: 8px; margin-bottom: 8px;">
                            <button class="btn btn-sm btn-outline-primary" style="flex: 1;" onclick="addShape('rectangle')">
                                <i class="fas fa-square"></i> Rectangle
                            </button>
                            <button class="btn btn-sm btn-outline-primary" style="flex: 1;" onclick="addShape('circle')">
                                <i class="fas fa-circle"></i> Circle
                            </button>
                            <button class="btn btn-sm btn-outline-primary" style="flex: 1;" onclick="addShape('ellipse')">
                                <i class="fas fa-circle"></i> Ellipse
                            </button>
                        </div>
                        <div class="shape-row-label">Outline:</div>
                        <div style="display: flex; gap: 8px; margin-bottom: 8px;">
                            <button class="btn btn-sm btn-outline-primary" style="flex: 1;" onclick="addShape('rectangle-outline')">
                                <i class="far fa-square"></i> Rectangle
                            </button>
                            <button class="btn btn-sm btn-outline-primary" style="flex: 1;" onclick="addShape('circle-outline')">
                                <i class="far fa-circle"></i> Circle
                            </button>
                            <button class="btn btn-sm btn-outline-primary" style="flex: 1;" onclick="addShape('ellipse-outline')">
                                <i class="far fa-circle"></i> Ellipse
                            </button>
                        </div>

                        <h3 class="mt-4">Add Text & Images</h3>
                        <button class="btn btn-outline-info shape-btn" onclick="addText()">
                            <i class="fas fa-font"></i> Add Text
                        </button>
                        <button class="btn btn-outline-info shape-btn" onclick="document.getElementById('imageUpload').click()">
                            <i class="fas fa-image"></i> Add Image
                        </button>
                        <input type="file" id="imageUpload" accept="image/png,image/jpg,image/jpeg" style="display:none;">
                        <button class="btn btn-outline-info shape-btn" onclick="document.getElementById('fileImport').click()">
                            <i class="fas fa-file-import"></i> Import Design File
                        </button>
                        <input type="file" id="fileImport" accept=".svg" style="display:none;">
                    </div>
                </div>
                
                <!-- Center - Canvas -->
                <div class="canvas-column">
                    <!-- Canvas Toolbar -->
                    <div class="canvas-toolbar">
                        <button class="btn btn-sm btn-outline-secondary" onclick="undo()" id="undoBtn" title="Undo">
                            <i class="fas fa-undo"></i>
                        </button>
                        <button class="btn btn-sm btn-outline-secondary" onclick="redo()" id="redoBtn" title="Redo">
                            <i class="fas fa-redo"></i>
                        </button>
                        <div class="toolbar-separator"></div>
                        <button class="btn btn-sm btn-outline-secondary" onclick="zoomIn()" title="Zoom In">
                            <i class="fas fa-search-plus"></i>
                        </button>
                        <button class="btn btn-sm btn-outline-secondary" onclick="zoomOut()" title="Zoom Out">
                            <i class="fas fa-search-minus"></i>
                        </button>
                        <button class="btn btn-sm btn-outline-secondary" onclick="resetZoom()" title="Reset View">
                            <i class="fas fa-compress-arrows-alt"></i>
                        </button>
                        <div class="toolbar-separator"></div>
                        <div class="settings-dropdown">
                            <button class="btn btn-sm btn-outline-secondary" onclick="toggleSettingsDropdown()" title="Board Size Settings">
                                <i class="fas fa-cog"></i>
                            </button>
                            <div class="settings-dropdown-content" id="settingsDropdown">
                                <label class="form-label" style="font-weight: bold;">Board Size</label>
                                <select id="canvasSizeToolbar" class="form-select mb-2">
                                    <option value="a4">A4 (210 x 297 mm)</option>
                                    <option value="a3">A3 (297 x 420 mm)</option>
                                    <option value="a2">A2 (420 x 594 mm)</option>
                                    <option value="a1">A1 (594 x 841 mm)</option>
                                    <option value="custom" selected>Custom Size</option>
                                </select>
                                <div id="customSizeInputsToolbar" style="display:block; margin-top:8px;">
                                    <label class="form-label" style="color: #333; font-size: 12px;" id="customSizeLabelToolbar">Enter dimensions in mm:</label>
                                    <input type="number" id="customWidthToolbar" placeholder="Width (mm)" class="form-control mb-2" min="0.1" step="0.01" value="390">
                                    <input type="number" id="customHeightToolbar" placeholder="Height (mm)" class="form-control mb-2" min="0.1" step="0.01" value="300">
                                </div>
                                <label class="form-label" style="font-weight: bold; margin-top: 8px;">Units</label>
                                <div class="segmented-control">
                                    <button class="active" id="unitMMToolbar" onclick="setUnit('mm')">MM</button>
                                    <button id="unitInchToolbar" onclick="setUnit('inch')">INCH</button>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div class="canvas-container-wrapper" style="border-radius: 0 0 10px 10px;">
                        <div class="canvas-wrapper" id="canvasWrapper">
                            <canvas id="designCanvas"></canvas>
                            <div class="canvas-hint" id="canvasHint">
                                Choose a template to get started,<br>or add shapes from the left panel
                            </div>
                        </div>
                    </div>
                </div>
                
                <!-- Right Sidebar - Properties -->
                <div class="sidebar-right">
                    <div class="tool-panel">
                        <h3>Selected item <span class="sel-chip" id="selectionChip">nothing</span></h3>

                        <!-- Tools: every tool is always here, in the same place. One that does not
                             apply to the selection is greyed, never hidden (updateSelectionTools). -->
                        <div class="property-panel prop-block" id="toolsBlock">
                            <div class="tools-head">
                                <div class="block-title">Tools</div>
                                <p class="tools-hint" id="toolsHint">Click an item on the canvas to use the tools.</p>
                            </div>
                            <div class="tool-grid">
                                <button type="button" class="tool-tile is-off" data-tool="copy" aria-disabled="true" title="Click an item on the canvas first" onclick="selectionTool('copy')"><i class="fas fa-copy"></i><span>Copy</span></button>
                                <button type="button" class="tool-tile danger is-off" data-tool="delete" aria-disabled="true" title="Click an item on the canvas first" onclick="selectionTool('delete')"><i class="fas fa-trash"></i><span>Delete</span></button>
                                <button type="button" class="tool-tile is-off" data-tool="rotate" aria-disabled="true" title="Click an item on the canvas first" onclick="selectionTool('rotate')"><i class="fas fa-redo"></i><span>Turn 90°</span></button>
                                <button type="button" class="tool-tile is-off" data-tool="flipH" aria-disabled="true" title="Click an item on the canvas first" onclick="selectionTool('flipH')"><i class="fas fa-arrows-alt-h"></i><span>Flip H</span></button>
                                <button type="button" class="tool-tile is-off" data-tool="flipV" aria-disabled="true" title="Click an item on the canvas first" onclick="selectionTool('flipV')"><i class="fas fa-arrows-alt-v"></i><span>Flip V</span></button>
                                <button type="button" class="tool-tile is-off" data-tool="align" aria-disabled="true" title="Select two or more items to line them up" onclick="selectionTool('align')"><i class="fas fa-align-left"></i><span>Align</span></button>
                                <button type="button" class="tool-tile is-off" data-tool="group" aria-disabled="true" title="Select two or more items to group them" onclick="selectionTool('group')"><i class="fas fa-object-group"></i><span>Group</span></button>
                                <button type="button" class="tool-tile is-off" data-tool="ungroup" aria-disabled="true" title="Select a group to split it" onclick="selectionTool('ungroup')"><i class="fas fa-object-ungroup"></i><span>Ungroup</span></button>
                                <button type="button" class="tool-tile is-off" data-tool="crop" aria-disabled="true" title="Select an image to crop it" onclick="selectionTool('crop')"><i class="fas fa-crop-alt"></i><span>Crop</span></button>
                                <button type="button" class="tool-tile is-off" data-tool="uncrop" aria-disabled="true" title="Select a cropped image" onclick="selectionTool('uncrop')"><i class="fas fa-expand"></i><span>Reset crop</span></button>
                            </div>
                            <!-- Crop mode: shown while the crop frame is on the canvas -->
                            <div class="tool-sub" id="cropActiveRow" style="display:none;">
                                <div class="mini-title">Place the frame, then</div>
                                <div style="display: flex; gap: 5px;">
                                    <button type="button" class="btn btn-sm btn-success" style="flex: 1;" onclick="applyCrop()"><i class="fas fa-check"></i> Apply crop</button>
                                    <button type="button" class="btn btn-sm btn-outline-secondary" style="flex: 1;" onclick="cancelCrop()">Cancel</button>
                                </div>
                            </div>
                            <!-- Alignment: shown while two or more items are selected -->
                            <div class="tool-sub" id="alignSection" style="display:none;">
                                <div class="mini-title">Line up</div>
                                <div class="tool-pair halves">
                                    <div class="tool-grid cols-3">
                                        <button type="button" class="tool-tile" onclick="alignSelected('left')" title="Align left edges"><svg width="14" height="14" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><rect x="1" y="0.5" width="2" height="15"/><rect x="3" y="2.5" width="9" height="4"/><rect x="3" y="9.5" width="6" height="4"/></svg><span>Left</span></button>
                                        <button type="button" class="tool-tile" onclick="alignSelected('centerh')" title="Align horizontal centres"><svg width="14" height="14" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><rect x="7" y="0.5" width="2" height="15"/><rect x="3" y="2.5" width="10" height="4"/><rect x="5" y="9.5" width="6" height="4"/></svg><span>Centre</span></button>
                                        <button type="button" class="tool-tile" onclick="alignSelected('right')" title="Align right edges"><svg width="14" height="14" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><rect x="13" y="0.5" width="2" height="15"/><rect x="4" y="2.5" width="9" height="4"/><rect x="7" y="9.5" width="6" height="4"/></svg><span>Right</span></button>
                                    </div>
                                    <div class="tool-grid cols-3">
                                        <button type="button" class="tool-tile" onclick="alignSelected('top')" title="Align top edges"><svg width="14" height="14" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><rect x="0.5" y="1" width="15" height="2"/><rect x="2.5" y="3" width="4" height="9"/><rect x="9.5" y="3" width="4" height="6"/></svg><span>Top</span></button>
                                        <button type="button" class="tool-tile" onclick="alignSelected('middle')" title="Align vertical centres"><svg width="14" height="14" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><rect x="0.5" y="7" width="15" height="2"/><rect x="2.5" y="3" width="4" height="10"/><rect x="9.5" y="5" width="4" height="6"/></svg><span>Middle</span></button>
                                        <button type="button" class="tool-tile" onclick="alignSelected('bottom')" title="Align bottom edges"><svg width="14" height="14" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><rect x="0.5" y="13" width="15" height="2"/><rect x="2.5" y="4" width="4" height="9"/><rect x="9.5" y="7" width="4" height="6"/></svg><span>Bottom</span></button>
                                    </div>
                                </div>
                                <div class="tool-pair">
                                    <div>
                                        <div class="mini-title">Space out</div>
                                        <div class="tool-grid cols-2">
                                            <button type="button" class="tool-tile" id="distributeHBtn" onclick="distributeSelected('h')" title="Distribute horizontally — equal centre spacing between first and last"><svg width="14" height="14" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><rect x="1" y="0.5" width="2" height="15"/><rect x="13" y="0.5" width="2" height="15"/><rect x="6" y="3" width="4" height="10"/></svg><span>Across</span></button>
                                            <button type="button" class="tool-tile" id="distributeVBtn" onclick="distributeSelected('v')" title="Distribute vertically — equal centre spacing between first and last"><svg width="14" height="14" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><rect x="0.5" y="1" width="15" height="2"/><rect x="0.5" y="13" width="15" height="2"/><rect x="3" y="6" width="10" height="4"/></svg><span>Down</span></button>
                                        </div>
                                    </div>
                                    <div>
                                        <div class="mini-title">On a circle</div>
                                        <div class="tool-grid cols-4">
                                            <button type="button" class="tool-tile" onclick="alignToCircle()" title="Align to outer circle — snap each outer edge onto the common circle, keeping angles"><svg width="14" height="14" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><circle cx="8" cy="8" r="5.5" fill="none" stroke="currentColor" stroke-width="1.3"/><circle cx="8" cy="2.5" r="2"/><circle cx="12.8" cy="5.3" r="2"/><circle cx="12.8" cy="10.8" r="2"/></svg><span>Snap</span></button>
                                            <button type="button" class="tool-tile" onclick="distributeOnCircle()" title="Space evenly on outer circle — equal angles, outer edges on the circle"><svg width="14" height="14" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><circle cx="8" cy="8" r="5.5" fill="none" stroke="currentColor" stroke-width="1.3"/><circle cx="8" cy="2.5" r="2"/><circle cx="12.8" cy="10.8" r="2"/><circle cx="3.2" cy="10.8" r="2"/></svg><span>Angles</span></button>
                                            <button type="button" class="tool-tile" onclick="distributeOnCircleGaps()" title="Equal gaps on outer circle — even edge-to-edge spacing between slots of mixed sizes"><svg width="14" height="14" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><circle cx="8" cy="8" r="5.5" fill="none" stroke="currentColor" stroke-width="1.3"/><circle cx="8" cy="2.5" r="2.4"/><circle cx="12.9" cy="10.4" r="1.4"/><circle cx="3.1" cy="10.4" r="1.4"/></svg><span>Gaps</span></button>
                                            <button type="button" class="tool-tile" id="distributeArcBtn" onclick="distributeOnArc()" title="Distribute on arc — first and last slot stay put, the rest spaced with equal gaps between them on the circular path"><svg width="14" height="14" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><path d="M 3 12.5 A 5.5 5.5 0 1 1 13 12.5" fill="none" stroke="currentColor" stroke-width="1.3"/><circle cx="3" cy="12.5" r="2"/><circle cx="13" cy="12.5" r="2"/><circle cx="8" cy="2.5" r="1.5"/></svg><span>Arc</span></button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <!-- Values of the selected item, in fixed blocks -->
                        <div id="objectProperties">
                            <div class="property-panel prop-block is-off" data-block="size">
                                <button type="button" class="block-title" title="Click an item on the canvas first" onclick="toggleSelectionBlock(this)"><span>Size and position</span><i class="fas fa-chevron-down"></i></button>
                                <div class="block-body">
                                    <div class="control-group field-row">
                                        <div class="field-pair">
                                            <div>
                                                <label>X:</label>
                                                <input type="number" id="posX" step="0.1">
                                            </div>
                                            <div>
                                                <label>Y:</label>
                                                <input type="number" id="posY" step="0.1">
                                            </div>
                                        </div>
                                        <div class="field-pair">
                                            <div>
                                                <label>Width:</label>
                                                <input type="number" id="objWidth" step="0.1">
                                            </div>
                                            <div>
                                                <label>Height:</label>
                                                <input type="number" id="objHeight" step="0.1">
                                            </div>
                                        </div>
                                    </div>
                                    <div class="control-group" id="cornerRadiusRotationGroup" style="display: flex; gap: 8px;">
                                        <div style="flex: 1;" id="cornerRadiusGroup">
                                            <label style="white-space: nowrap;">Corner rounding:</label>
                                            <input type="number" id="cornerRadius" step="0.1" min="0">
                                        </div>
                                        <div style="flex: 1;">
                                            <label style="white-space: nowrap;">Rotation:</label>
                                            <input type="number" id="objRotation" step="1">
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div class="property-panel prop-block is-off" data-block="look">
                                <button type="button" class="block-title" title="Click an item on the canvas first" onclick="toggleSelectionBlock(this)"><span>Look</span><i class="fas fa-chevron-down"></i></button>
                                <div class="block-body">
                                    <div class="control-group" id="materialPresetGroup">
                                        <label>Material:</label>
                                        <select id="materialPreset" class="form-select">
                                            <option value="color">Plastic</option>
                                            <option value="birch">Birch Plywood</option>
                                            <option value="oak">Oak Wood</option>
                                            <option value="walnut">Walnut Wood</option>
                                        </select>
                                    </div>
                                    <div class="control-group" style="display: flex; gap: 8px; align-items: flex-start;">
                                        <div style="flex: 1;" id="fillColorGroup">
                                            <label>Colour:</label>
                                            <select id="fillColor" class="form-select" style="font-family: monospace;">
                                                <option value="#000000" style="background: #000000; color: white;">⬛ Black</option>
                                                <option value="#FFFFFF" style="background: #FFFFFF; color: black; border: 1px solid #ccc;">⬜ White</option>
                                                <option value="#F5F5DC" style="background: #F5F5DC; color: black;">🟨 Mat White</option>
                                                <option value="transparent" style="background: repeating-linear-gradient(45deg, #ccc, #ccc 5px, white 5px, white 10px);">⬜ No Fill</option>
                                                <option value="#FF0000" style="background: #FF0000; color: white;">🟥 Red</option>
                                                <option value="#FFFF00" style="background: #FFFF00; color: black;">🟨 Yellow</option>
                                                <option value="#0000FF" style="background: #0000FF; color: white;">🟦 Blue</option>
                                                <option value="#87CEEB" style="background: #87CEEB; color: black;">🟦 Light Blue</option>
                                                <option value="#00FF00" style="background: #00FF00; color: black;">🟩 Green</option>
                                            </select>
                                        </div>
                                        <div style="flex: 1;" id="strokeColorGroup">
                                            <label>Border:</label>
                                            <div class="color-picker-group">
                                                <input type="color" id="strokeColor">
                                                <input type="number" id="strokeWidth" min="0" max="20" step="0.1" placeholder="Width">
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div class="property-panel prop-block is-off" data-block="text">
                                <button type="button" class="block-title" title="Click an item on the canvas first" onclick="toggleSelectionBlock(this)"><span>Text</span><i class="fas fa-chevron-down"></i></button>
                                <div class="block-body">
                                    <div class="control-group" id="textPropsGroup" style="display:none;">
                                        <div class="field-row">
                                            <div class="field-wide">
                                                <label>Font:</label>
                                                <select id="fontFamily" class="form-select">
                                                    <optgroup label="Sans serif">
                                                        <option value="Roboto">Roboto</option>
                                                        <option value="Open Sans">Open Sans</option>
                                                        <option value="PT Sans">PT Sans</option>
                                                        <option value="Nunito">Nunito</option>
                                                        <option value="Varela Round">Varela Round</option>
                                                        <option value="Josefin Sans">Josefin Sans</option>
                                                        <option value="Poppins">Poppins</option>
                                                        <option value="Inconsolata">Inconsolata</option>
                                                    </optgroup>
                                                    <optgroup label="Serif">
                                                        <option value="Lora">Lora</option>
                                                        <option value="EB Garamond">EB Garamond</option>
                                                        <option value="Cormorant Garamond">Cormorant Garamond</option>
                                                        <option value="Marcellus">Marcellus</option>
                                                        <option value="Prata">Prata</option>
                                                        <option value="Cinzel">Cinzel</option>
                                                    </optgroup>
                                                    <optgroup label="Cursive and handwriting">
                                                        <option value="Allura">Allura</option>
                                                        <option value="Parisienne">Parisienne</option>
                                                        <option value="Euphoria Script">Euphoria Script</option>
                                                        <option value="Niconne">Niconne</option>
                                                        <option value="Sacramento">Sacramento</option>
                                                        <option value="Satisfy">Satisfy</option>
                                                        <option value="Courgette">Courgette</option>
                                                        <option value="Yellowtail">Yellowtail</option>
                                                        <option value="Patrick Hand">Patrick Hand</option>
                                                    </optgroup>
                                                    <optgroup label="Display">
                                                        <option value="Anton">Anton</option>
                                                        <option value="Bebas Neue">Bebas Neue</option>
                                                        <option value="Yeseva One">Yeseva One</option>
                                                        <option value="Poiret One">Poiret One</option>
                                                    </optgroup>
                                                </select>
                                            </div>
                                            <div>
                                                <label>Size:</label>
                                                <input type="number" id="fontSize" min="8" max="200">
                                            </div>
                                        </div>
                                        <label class="mt-2">Text:</label>
                                        <input type="text" id="textContent">
                                        <div class="field-row mt-2">
                                            <div class="field-wide">
                                                <label>Capitalisation:</label>
                                                <div id="textCaseGroup" style="display: flex; gap: 4px;">
                                                    <button type="button" class="btn btn-sm btn-outline-secondary" style="flex: 1;" data-case="none" onclick="setTextCase('none')" title="Exactly as typed">Aa</button>
                                                    <button type="button" class="btn btn-sm btn-outline-secondary" style="flex: 1;" data-case="lower" onclick="setTextCase('lower')" title="all lowercase">aa</button>
                                                    <button type="button" class="btn btn-sm btn-outline-secondary" style="flex: 1;" data-case="title" onclick="setTextCase('title')" title="Capitalise Each Word">Aa Aa</button>
                                                    <button type="button" class="btn btn-sm btn-outline-secondary" style="flex: 1;" data-case="upper" onclick="setTextCase('upper')" title="ALL CAPS">AA</button>
                                                </div>
                                            </div>
                                            <div class="field-wide">
                                                <label>Letter spacing:</label>
                                                <div style="display: flex; align-items: center; gap: 6px;">
                                                    <input type="range" id="letterSpacing" min="-100" max="800" step="10" value="0" style="flex: 1; padding: 0;">
                                                    <span id="letterSpacingVal" style="min-width: 2.6em; text-align: right; font-size: 0.85em;">0</span>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        
                        <h3 class="mt-4">Finish up</h3>
                        <button class="btn btn-success w-100 mb-2" id="downloadBtn">
                            <i class="fas fa-download"></i> Download as SVG
                        </button>
                        <button class="btn btn-info w-100 mb-2" onclick="downloadPreviewImage()" title="Save a 4:3 JPG snapshot of the design — the holder plus a 10 mm margin">
                            <i class="fas fa-image"></i> Download preview image
                        </button>
                        <button class="btn btn-warning w-100 mb-2" onclick="clearCanvas()">
                            <i class="fas fa-sync-alt"></i> Start Over
                        </button>
                    </div>
                </div>
            </div>

            <!-- Tips & Shortcuts -->
            <!-- 80px top padding clears the 60px sticky footer + breathing room -->
            <div style="max-width: 1800px; margin: 0 auto; padding: 80px 20px 20px;">
                <div class="tool-panel">
                    <h3>Tips & Shortcuts</h3>
                    <div style="display: flex; gap: 40px; flex-wrap: wrap;">
                        <div>
                            <h5 style="font-size: 0.95em;">How to use</h5>
                            <ol style="font-size: 0.85em; padding-left: 1.2em; margin: 0;">
                                <li>Choose a template or add shapes from the left panel</li>
                                <li>Click an object to select it — drag to move, use handles to resize or rotate</li>
                                <li>Adjust fill, stroke, and material in the right panel</li>
                                <li>The <strong>Tools</strong> block at the top of the right panel always holds Copy, Delete, Flip, Align, Group and Crop. A greyed tool tells you what to select first</li>
                                <li>Use <strong>Undo</strong> / <strong>Redo</strong> buttons (or keyboard shortcuts) to step through changes</li>
                                <li>Click <strong>Request a Quote</strong> when your design is ready</li>
                            </ol>
                        </div>
                        <div>
                            <h5 style="font-size: 0.95em;">Keyboard Shortcuts</h5>
                            <table style="font-size: 0.85em;">
                                <tr><td style="padding: 2px 12px 2px 0;"><kbd>Delete</kbd> or <kbd>Backspace</kbd></td><td>Remove selected objects</td></tr>
                                <tr><td style="padding: 2px 12px 2px 0;"><kbd>Ctrl + D</kbd></td><td>Duplicate selected objects</td></tr>
                                <tr><td style="padding: 2px 12px 2px 0;"><kbd>Arrow keys</kbd></td><td>Nudge selected objects by 0.1 mm</td></tr>
                                <tr><td style="padding: 2px 12px 2px 0;"><kbd>Ctrl + Arrow keys</kbd></td><td>Nudge selected objects by 0.5 mm</td></tr>
                                <tr><td style="padding: 2px 12px 2px 0;"><kbd>Ctrl + G</kbd></td><td>Group selected objects</td></tr>
                                <tr><td style="padding: 2px 12px 2px 0;"><kbd>Ctrl + Shift + G</kbd></td><td>Ungroup the selected group</td></tr>
                                <tr><td style="padding: 2px 12px 2px 0;"><kbd>C</kbd></td><td>Align horizontal centres (multiple objects selected)</td></tr>
                                <tr><td style="padding: 2px 12px 2px 0;"><kbd>E</kbd></td><td>Align vertical centres (multiple objects selected)</td></tr>
                                <tr><td style="padding: 2px 12px 2px 0;"><kbd>Ctrl + Z</kbd></td><td>Undo</td></tr>
                                <tr><td style="padding: 2px 12px 2px 0;"><kbd>Ctrl + Y</kbd></td><td>Redo</td></tr>
                            </table>

                            <h5 style="font-size: 0.95em; margin-top: 16px;">Mouse Controls</h5>
                            <table style="font-size: 0.85em;">
                                <tr><td style="padding: 2px 12px 2px 0;">Ctrl + Scroll wheel</td><td>Zoom in/out</td></tr>
                                <tr><td style="padding: 2px 12px 2px 0;">Alt/Ctrl + drag</td><td>Pan the canvas</td></tr>
                            </table>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Quote Form Modal -->
            <div class="modal fade" id="quoteModal" tabindex="-1">
                <div class="modal-dialog modal-lg">
                    <div class="modal-content">
                        <div class="modal-header" style="background: var(--lunar-green); color: white;">
                            <h5 class="modal-title">Request a Quote</h5>
                            <button type="button" class="btn-close btn-close-white" data-bs-dismiss="modal"></button>
                        </div>
                        <div class="modal-body">
                            <form id="quoteForm" method="POST" enctype="multipart/form-data">
                                <!-- Honeypot: invisible to people, bots tend to fill it; a non-empty value is dropped silently. -->
                                <input type="text" id="quoteHoney" name="_honey" tabindex="-1" autocomplete="off" aria-hidden="true" style="position:absolute; left:-10000px; width:1px; height:1px; opacity:0;">
                                <div class="mb-3">
                                    <label class="form-label">Design Name *</label>
                                    <input type="text" class="form-control" id="projectName" name="project_name" required placeholder="e.g. Anniversary coin holder">
                                </div>
                                <div class="mb-3">
                                    <label class="form-label">First Name *</label>
                                    <input type="text" class="form-control" id="firstName" name="first_name" required>
                                </div>
                                <div class="mb-3">
                                    <label class="form-label">Last Name *</label>
                                    <input type="text" class="form-control" id="lastName" name="last_name" required>
                                </div>
                                <div class="mb-3">
                                    <label class="form-label">Email *</label>
                                    <input type="email" class="form-control" id="userEmail" name="email" required>
                                </div>
                                <div class="mb-3">
                                    <label class="form-label">Preferred Material</label>
                                    <select class="form-select" id="preferredMaterial" name="preferred_material">
                                        <option value="">-- Select --</option>
                                        <option value="birch">Birch Plywood</option>
                                        <option value="oak">Oak Wood</option>
                                        <option value="walnut">Walnut Wood</option>
                                        <option value="acrylic">Acrylic / Plastic</option>
                                        <option value="other">Other</option>
                                        <option value="not-sure">Not Sure</option>
                                    </select>
                                </div>
                                <div class="mb-3">
                                    <label class="form-label">Anything else we should know?</label>
                                    <textarea class="form-control" id="userNotes" name="notes" rows="4" placeholder="e.g. Quantity needed, deadline, special requests..."></textarea>
                                </div>
                                <div class="mb-3">
                                    <label class="form-label">Upload your own design (optional)</label>
                                    <p class="text-muted small">Already have a design file? Upload it here (SVG format). Otherwise, your design from the canvas will be included automatically.</p>
                                    <input type="file" class="form-control" id="designFileInput" name="attachment" accept=".svg">
                                </div>
                                <div class="mb-3 p-3" style="background: #f0f8f0; border-radius: 8px;" id="designSummary">
                                    <p class="mb-1" style="font-weight: bold; font-size: 0.9em;"><i class="fas fa-check-circle" style="color: var(--lunar-green);"></i> Your design will be included automatically</p>
                                    <p class="mb-0 text-muted small" id="designSummaryDetails"></p>
                                </div>
                                <div id="formMessages"></div>
                                <div class="alert alert-info" id="infoMessage">
                                    <i class="fas fa-info-circle"></i> After submitting, you'll receive a confirmation and we'll get back to you within 24 hours.
                                </div>
                                <button type="submit" class="btn btn-primary w-100" id="submitBtn">
                                    <i class="fas fa-paper-plane"></i> Submit Quote Request
                                </button>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
            <!-- Sticky Footer: Request Quote -->
            <div class="sticky-footer">
                <button class="btn btn-light" id="quoteBtnFooter" onclick="showQuoteForm()">
                    <i class="fas fa-envelope"></i> Request Quote
                </button>
            </div>
        </div>

        <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/js/bootstrap.bundle.min.js"></script>
        <script>
            // Font binary URLs for opentype.js text-to-path conversion at export time.
            // Source: @fontsource packages on jsDelivr (WOFF format, natively supported by opentype.js).
            const FONT_URLS = {
                'Roboto':               'https://cdn.jsdelivr.net/npm/@fontsource/roboto@5.0.8/files/roboto-latin-400-normal.woff',
                'Lora':                 'https://cdn.jsdelivr.net/npm/@fontsource/lora@5.0.8/files/lora-latin-400-normal.woff',
                'Inconsolata':          'https://cdn.jsdelivr.net/npm/@fontsource/inconsolata@5.0.8/files/inconsolata-latin-400-normal.woff',
                'Open Sans':            'https://cdn.jsdelivr.net/npm/@fontsource/open-sans@5.0.12/files/open-sans-latin-400-normal.woff',
                'Nunito':               'https://cdn.jsdelivr.net/npm/@fontsource/nunito@5.0.8/files/nunito-latin-400-normal.woff',
                'Varela Round':         'https://cdn.jsdelivr.net/npm/@fontsource/varela-round@5.0.8/files/varela-round-latin-400-normal.woff',
                'Josefin Sans':         'https://cdn.jsdelivr.net/npm/@fontsource/josefin-sans@5.0.8/files/josefin-sans-latin-400-normal.woff',
                'Anton':                'https://cdn.jsdelivr.net/npm/@fontsource/anton@5.0.8/files/anton-latin-400-normal.woff',
                'Patrick Hand':         'https://cdn.jsdelivr.net/npm/@fontsource/patrick-hand@5.0.8/files/patrick-hand-latin-400-normal.woff',
                'EB Garamond':          'https://cdn.jsdelivr.net/npm/@fontsource/eb-garamond@5.0.8/files/eb-garamond-latin-400-normal.woff',
                'PT Sans':              'https://cdn.jsdelivr.net/npm/@fontsource/pt-sans@5.0.8/files/pt-sans-latin-400-normal.woff',
                'Cormorant Garamond':   'https://cdn.jsdelivr.net/npm/@fontsource/cormorant-garamond@5.0.8/files/cormorant-garamond-latin-400-normal.woff',
                // Added 2026-12-08. Each was checked to export the same letter
                // positions the canvas shows (see CLAUDE.md, "Adding a font").
                'Allura':               'https://cdn.jsdelivr.net/npm/@fontsource/allura@5.3.1/files/allura-latin-400-normal.woff',
                'Bebas Neue':           'https://cdn.jsdelivr.net/npm/@fontsource/bebas-neue@5.3.1/files/bebas-neue-latin-400-normal.woff',
                'Cinzel':               'https://cdn.jsdelivr.net/npm/@fontsource/cinzel@5.3.1/files/cinzel-latin-400-normal.woff',
                'Courgette':            'https://cdn.jsdelivr.net/npm/@fontsource/courgette@5.3.1/files/courgette-latin-400-normal.woff',
                'Euphoria Script':      'https://cdn.jsdelivr.net/npm/@fontsource/euphoria-script@5.3.1/files/euphoria-script-latin-400-normal.woff',
                'Marcellus':            'https://cdn.jsdelivr.net/npm/@fontsource/marcellus@5.3.1/files/marcellus-latin-400-normal.woff',
                'Niconne':              'https://cdn.jsdelivr.net/npm/@fontsource/niconne@5.3.1/files/niconne-latin-400-normal.woff',
                'Parisienne':           'https://cdn.jsdelivr.net/npm/@fontsource/parisienne@5.3.1/files/parisienne-latin-400-normal.woff',
                'Poiret One':           'https://cdn.jsdelivr.net/npm/@fontsource/poiret-one@5.3.1/files/poiret-one-latin-400-normal.woff',
                'Poppins':              'https://cdn.jsdelivr.net/npm/@fontsource/poppins@5.3.1/files/poppins-latin-400-normal.woff',
                'Prata':                'https://cdn.jsdelivr.net/npm/@fontsource/prata@5.3.1/files/prata-latin-400-normal.woff',
                'Sacramento':           'https://cdn.jsdelivr.net/npm/@fontsource/sacramento@5.3.1/files/sacramento-latin-400-normal.woff',
                'Satisfy':              'https://cdn.jsdelivr.net/npm/@fontsource/satisfy@5.3.1/files/satisfy-latin-400-normal.woff',
                'Yellowtail':           'https://cdn.jsdelivr.net/npm/@fontsource/yellowtail@5.3.1/files/yellowtail-latin-400-normal.woff',
                'Yeseva One':           'https://cdn.jsdelivr.net/npm/@fontsource/yeseva-one@5.3.1/files/yeseva-one-latin-400-normal.woff'
            };

            // Bold cuts for the families the tool draws in bold (coin labels and
            // template captions). Bold text in any other family exports with the
            // regular cut from FONT_URLS.
            const FONT_URLS_BOLD = {
                'Roboto':               'https://cdn.jsdelivr.net/npm/@fontsource/roboto@5.0.8/files/roboto-latin-700-normal.woff',
                'Josefin Sans':         'https://cdn.jsdelivr.net/npm/@fontsource/josefin-sans@5.0.8/files/josefin-sans-latin-700-normal.woff'
            };

            // Cache of loaded opentype.Font objects keyed by file URL — avoids re-fetching per export session
            const fontBinaryCache = {};

            // Fallback font key used when an unknown fontFamily is encountered
            const FONT_FALLBACK = 'Open Sans';

            // Global variables
            let canvas;
            let currentUnit = 'mm'; // 'mm' or 'inch'
            let mmToInch = 0.0393701;
            let canvasSizes = {
                a4: { width: 210, height: 297 },
                a3: { width: 297, height: 420 },
                a2: { width: 420, height: 594 },
                a1: { width: 594, height: 841 },
                custom: { width: 390, height: 300 }
            };
            let currentCanvasSize = 'custom';
            
            // History management
            let history = [];
            // Index of the CURRENT state in `history` (−1 = nothing saved yet;
            // saveState++ lands the first state at 0). Starting at 0 made the
            // pointer sit one past the end, so the first Undo press re-loaded
            // the state the canvas was already in — a visible no-op.
            let historyStep = -1;
            let isRedoing = false;
            let isUndoing = false;
            
            // Wood grain patterns (stored globally once created)
            let woodPatterns = {};
            
            // Function to create tileable wood grain patterns
            function createWoodPattern(type) {
                const patternCanvas = document.createElement('canvas');
                const size = 1024; // Very large size to minimize visible repetition
                patternCanvas.width = size;
                patternCanvas.height = size;
                const ctx = patternCanvas.getContext('2d');
                
                // Base colors for different wood types
                const woodColors = {
                    birch: { base: '#f5e6d3', grain: ['#e8d4bb', '#d4b896', '#c9a97a', '#e0cdb0'] },
                    oak: { base: '#c19a6b', grain: ['#b08554', '#9d7043', '#8b5a2b', '#a87d50'] },
                    walnut: { base: '#5c4033', grain: ['#4a332a', '#3d2b24', '#2f211b', '#523929'] }
                };
                
                const colors = woodColors[type];
                
                // Fill base color
                ctx.fillStyle = colors.base;
                ctx.fillRect(0, 0, size, size);
                
                // Seeded random for reproducibility
                let seed = type.charCodeAt(0) * 12345;
                function seededRandom() {
                    seed = (seed * 9301 + 49297) % 233280;
                    return seed / 233280;
                }
                
                // Create seamless Perlin-like noise texture
                ctx.globalAlpha = 0.06;
                for (let i = 0; i < size * 4; i++) {
                    const x = seededRandom() * size;
                    const y = seededRandom() * size;
                    const radius = seededRandom() * 2 + 0.5;
                    const grainColor = colors.grain[Math.floor(seededRandom() * colors.grain.length)];
                    ctx.fillStyle = grainColor;
                    ctx.beginPath();
                    ctx.arc(x, y, radius, 0, Math.PI * 2);
                    ctx.fill();
                }
                
                // Draw wood grain using random disconnected strokes - no periodic patterns
                ctx.lineCap = 'round';
                ctx.lineJoin = 'round';
                
                // Draw many short, slightly wavy grain segments randomly placed
                const grainSegments = 800; // Many small segments instead of continuous lines
                
                for (let i = 0; i < grainSegments; i++) {
                    const grainColor = colors.grain[Math.floor(seededRandom() * colors.grain.length)];
                    ctx.strokeStyle = grainColor;
                    ctx.lineWidth = seededRandom() * 1.5 + 0.5;
                    ctx.globalAlpha = 0.15 + seededRandom() * 0.15; // Varying opacity
                    
                    // Random starting position
                    const startX = seededRandom() * size;
                    const startY = seededRandom() * size;
                    
                    // Short segment length
                    const segmentLength = 40 + seededRandom() * 80;
                    
                    // Slight horizontal drift for wood grain effect
                    const driftAmount = (seededRandom() - 0.5) * 8;
                    
                    ctx.beginPath();
                    ctx.moveTo(startX, startY);
                    
                    // Draw a gently curving vertical segment
                    const steps = Math.floor(segmentLength / 8);
                    for (let step = 1; step <= steps; step++) {
                        const progress = step / steps;
                        const y = startY + segmentLength * progress;
                        
                        // Very gentle curve using smooth interpolation
                        const xOffset = driftAmount * Math.sin(progress * Math.PI);
                        const x = startX + xOffset;
                        
                        ctx.lineTo(x, y);
                    }
                    ctx.stroke();
                }
                
                // Add broader, more subtle background grain flows
                ctx.globalAlpha = 0.08;
                for (let i = 0; i < 200; i++) {
                    const grainColor = colors.grain[Math.floor(seededRandom() * colors.grain.length)];
                    ctx.strokeStyle = grainColor;
                    ctx.lineWidth = seededRandom() * 2.5 + 1;
                    
                    const startX = seededRandom() * size;
                    const startY = seededRandom() * size;
                    const length = 80 + seededRandom() * 120;
                    const drift = (seededRandom() - 0.5) * 15;
                    
                    ctx.beginPath();
                    ctx.moveTo(startX, startY);
                    
                    const steps = Math.floor(length / 12);
                    for (let step = 1; step <= steps; step++) {
                        const progress = step / steps;
                        const y = startY + length * progress;
                        const xOffset = drift * Math.sin(progress * Math.PI);
                        ctx.lineTo(startX + xOffset, y);
                    }
                    ctx.stroke();
                }
                
                // Add subtle organic blotches for variation (with edge wrapping)
                ctx.globalAlpha = 0.08;
                for (let i = 0; i < 12; i++) {
                    const centerX = seededRandom() * size;
                    const centerY = seededRandom() * size;
                    const radiusBase = seededRandom() * 35 + 25;
                    
                    // Draw main blotch
                    const gradient = ctx.createRadialGradient(centerX, centerY, 0, centerX, centerY, radiusBase);
                    const grainColor = colors.grain[Math.floor(seededRandom() * colors.grain.length)];
                    gradient.addColorStop(0, grainColor);
                    gradient.addColorStop(0.7, grainColor);
                    gradient.addColorStop(1, 'transparent');
                    ctx.fillStyle = gradient;
                    ctx.beginPath();
                    ctx.arc(centerX, centerY, radiusBase, 0, Math.PI * 2);
                    ctx.fill();
                    
                    // Wrap edges - if near border, draw mirrored copy on opposite side
                    if (centerX < radiusBase * 1.5) {
                        const gradient2 = ctx.createRadialGradient(centerX + size, centerY, 0, centerX + size, centerY, radiusBase);
                        gradient2.addColorStop(0, grainColor);
                        gradient2.addColorStop(0.7, grainColor);
                        gradient2.addColorStop(1, 'transparent');
                        ctx.fillStyle = gradient2;
                        ctx.beginPath();
                        ctx.arc(centerX + size, centerY, radiusBase, 0, Math.PI * 2);
                        ctx.fill();
                    }
                    if (centerX > size - radiusBase * 1.5) {
                        const gradient2 = ctx.createRadialGradient(centerX - size, centerY, 0, centerX - size, centerY, radiusBase);
                        gradient2.addColorStop(0, grainColor);
                        gradient2.addColorStop(0.7, grainColor);
                        gradient2.addColorStop(1, 'transparent');
                        ctx.fillStyle = gradient2;
                        ctx.beginPath();
                        ctx.arc(centerX - size, centerY, radiusBase, 0, Math.PI * 2);
                        ctx.fill();
                    }
                    if (centerY < radiusBase * 1.5) {
                        const gradient2 = ctx.createRadialGradient(centerX, centerY + size, 0, centerX, centerY + size, radiusBase);
                        gradient2.addColorStop(0, grainColor);
                        gradient2.addColorStop(0.7, grainColor);
                        gradient2.addColorStop(1, 'transparent');
                        ctx.fillStyle = gradient2;
                        ctx.beginPath();
                        ctx.arc(centerX, centerY + size, radiusBase, 0, Math.PI * 2);
                        ctx.fill();
                    }
                    if (centerY > size - radiusBase * 1.5) {
                        const gradient2 = ctx.createRadialGradient(centerX, centerY - size, 0, centerX, centerY - size, radiusBase);
                        gradient2.addColorStop(0, grainColor);
                        gradient2.addColorStop(0.7, grainColor);
                        gradient2.addColorStop(1, 'transparent');
                        ctx.fillStyle = gradient2;
                        ctx.beginPath();
                        ctx.arc(centerX, centerY - size, radiusBase, 0, Math.PI * 2);
                        ctx.fill();
                    }
                }
                
                // Add fine grain texture for detail - randomly distributed
                ctx.globalAlpha = 0.13;
                for (let i = 0; i < 70; i++) {
                    const grainColor = colors.grain[Math.floor(seededRandom() * colors.grain.length)];
                    ctx.strokeStyle = grainColor;
                    ctx.lineWidth = 0.4 + seededRandom() * 0.7;
                    
                    const startX = seededRandom() * size;
                    const startY = seededRandom() * size;
                    const length = 25 + seededRandom() * 45;
                    const angle = (seededRandom() * 0.25 - 0.125); // Nearly vertical with variation
                    const waviness = seededRandom() * 0.8;
                    
                    ctx.beginPath();
                    ctx.moveTo(startX, startY);
                    
                    // Draw wavy short lines
                    for (let j = 0; j <= length && startY + j < size; j += 2.5) {
                        const x = startX + Math.sin(angle) * j + Math.sin(j * 0.12) * waviness;
                        const y = startY + j;
                        
                        if (x > 0 && x < size) {
                            ctx.lineTo(x, y);
                        }
                    }
                    ctx.stroke();
                }
                
                // Add very subtle texture noise - fully random to avoid patterns
                ctx.globalAlpha = 0.06;
                for (let i = 0; i < size * 2.5; i++) {
                    const x = seededRandom() * size;
                    const y = seededRandom() * size;
                    const radius = seededRandom() * 1.8 + 0.4;
                    const grainColor = colors.grain[Math.floor(seededRandom() * colors.grain.length)];
                    ctx.fillStyle = grainColor;
                    ctx.beginPath();
                    ctx.arc(x, y, radius, 0, Math.PI * 2);
                    ctx.fill();
                }
                
                ctx.globalAlpha = 1.0;
                
                return patternCanvas;
            }
            
            // Cascade colour changes to objects spatially contained within the changed object.
            // Non-circle/non-ellipse contained objects change fill to match the material's logical colour:
            //   wood → brown #5c3316
            //   plastic (non-white) → white #ffffff (visible against dark backgrounds)
            //   white plastic → light grey #d3d3d3 (avoids invisible white-on-white)
            function cascadeColorToContained(changedObject, fillType, plasticColor) {
                const bounds = changedObject.getBoundingRect();

                canvas.getObjects().forEach(function(obj) {
                    if (obj === changedObject) return;
                    // Coins keep their fixed look — a white slot with a black value
                    // label — so never recolour a coin or its text via the board
                    // material cascade (covers round coins AND special path coins
                    // like the UK 20p/50p, plus their grouped labels).
                    if (obj.shapeType === 'currency') return;

                    // Check if this object's centre point is inside changedObject's bounding rect
                    const center = obj.getCenterPoint();
                    const inside = center.x >= bounds.left &&
                                   center.x <= bounds.left + bounds.width &&
                                   center.y >= bounds.top &&
                                   center.y <= bounds.top + bounds.height;
                    if (!inside) return;

                    // Determine the cascade colour
                    let cascadeColor;
                    if (fillType === 'birch' || fillType === 'oak' || fillType === 'walnut') {
                        cascadeColor = '#5c3316';
                    } else {
                        // plastic
                        const isWhite = plasticColor === '#ffffff' || plasticColor === '#FFFFFF';
                        cascadeColor = isWhite ? '#d3d3d3' : '#ffffff';
                    }

                    // Apply to this object if it is not a circle or ellipse
                    function applyIfNotCircleOrEllipse(o) {
                        const isCircle = o.shapeType === 'circle' || o.shapeType === 'ellipse' ||
                                         o.type === 'circle' || o.type === 'ellipse';
                        if (isCircle) return;
                        if (o.fill === 'transparent') {
                            // Decorative border outline (e.g. the offset inner rect):
                            // keep the fill transparent and only recolour the stroke,
                            // mirroring applyFill's grouped-outline handling so a
                            // standalone outline behaves like a grouped one.
                            o.set('stroke', fillType === 'color' ? '#ffffff' : '#5c3316');
                        } else {
                            o.set('fill', cascadeColor);
                        }
                    }

                    if (obj.type === 'group') {
                        // Also cascade into group members
                        obj.forEachObject(function(innerObj) {
                            applyIfNotCircleOrEllipse(innerObj);
                        });
                    } else {
                        applyIfNotCircleOrEllipse(obj);
                    }
                });

                canvas.requestRenderAll();
            }

            // Function to apply fill (color or wood pattern) to an object
            function applyFill(object, fillType) {
                // Determine text color based on material type
                const textColor = fillType === 'color' ? '#ffffff' : '#5c3316';
                
                // Handle groups (like coin groups)
                if (object.type === 'group') {
                    // Only update shapes within coin groups, NOT the text
                    object.forEachObject(function(innerObj) {
                        if (innerObj.type !== 'text' && innerObj.type !== 'i-text') {
                            if (innerObj.fill === 'transparent') {
                                // Decorative border ring — preserve transparent fill, update stroke only
                                innerObj.set('stroke', fillType === 'color' ? '#ffffff' : '#5c3316');
                            } else if (fillType === 'color') {
                                const fillColor = document.getElementById('fillColor').value;
                                innerObj.set('fill', fillColor);
                                innerObj.materialType = 'color';
                            } else {
                                if (!woodPatterns[fillType]) {
                                    const patternCanvas = createWoodPattern(fillType);
                                    woodPatterns[fillType] = new fabric.Pattern({
                                        source: patternCanvas,
                                        repeat: 'repeat'
                                    });
                                }
                                innerObj.set('fill', woodPatterns[fillType]);
                                innerObj.materialType = fillType;
                            }
                        }
                        // Don't modify text in groups (coins)
                    });
                    object.materialType = fillType;
                } else {
                    // Handle standalone shapes (rectangles, circles, etc.)
                    if (fillType === 'color') {
                        // Apply solid color
                        const fillColor = document.getElementById('fillColor').value;
                        object.set('fill', fillColor);
                        object.materialType = 'color';
                    } else {
                        // Apply wood pattern (birch, oak, or walnut)
                        if (!woodPatterns[fillType]) {
                            // Generate pattern if not already cached
                            const patternCanvas = createWoodPattern(fillType);
                            woodPatterns[fillType] = new fabric.Pattern({
                                source: patternCanvas,
                                repeat: 'repeat'
                            });
                        }
                        object.set('fill', woodPatterns[fillType]);
                        object.materialType = fillType;
                    }
                    
                    // Update standalone text inside this shape
                    if (object.type === 'rect' || object.type === 'circle' || object.type === 'ellipse' || object.type === 'path') {
                        const shapeBounds = object.getBoundingRect();
                        
                        canvas.getObjects().forEach(function(canvasObj) {
                            // Only update standalone text objects (not in groups)
                            if ((canvasObj.type === 'text' || canvasObj.type === 'i-text') && !canvasObj.group) {
                                const textBounds = canvasObj.getBoundingRect();
                                
                                // Check if text is inside the shape bounds
                                if (textBounds.left >= shapeBounds.left &&
                                    textBounds.top >= shapeBounds.top &&
                                    textBounds.left + textBounds.width <= shapeBounds.left + shapeBounds.width &&
                                    textBounds.top + textBounds.height <= shapeBounds.top + shapeBounds.height) {
                                    canvasObj.set('fill', textColor);
                                }
                            }
                        });
                    }
                }
                canvas.requestRenderAll();
            }
            
            // ── Country contours: generated at runtime from the world-atlas dataset ──
            // Replaces the old multi-megabyte inline `countryPaths` SVG data.
            // Path units are millimetres (the engine treats raw path units as mm).
            const WORLD_ATLAS_URL = 'https://cdn.jsdelivr.net/npm/world-atlas@2/countries-50m.json';
            // High-detail (1:10m, ~3.3 MB) edition of the same dataset — fetched only
            // when a small country needs it; 1:50m geometry is too coarse once a
            // Latvia-sized (or smaller) shape is blown up to the 120 mm fit box.
            const WORLD_ATLAS_URL_HI = 'https://cdn.jsdelivr.net/npm/world-atlas@2/countries-10m.json';
            // US state outlines (~112 KB, already 1:10m detail) from the same
            // TopoJSON family. States appear in search as "Texas (US state)" —
            // the suffix disambiguates the four state names that are also
            // countries (Georgia, Guam, Puerto Rico, American Samoa).
            const US_STATES_URL = 'https://cdn.jsdelivr.net/npm/us-atlas@3/states-10m.json';
            const HI_RES_MAX_DEG = 8; // bbox span (degrees) below which the 10m data is used
            const COUNTRY_FIT_MM = 120; // every generated shape fits a 120×120 mm box

            // Legacy key → dataset country name. mainlandOnly keeps only the largest
            // polygon: France bundles French Guiana into one feature, and the USA fit
            // box would otherwise shrink the contiguous states to fit Alaska/Hawaii.
            const COUNTRY_KEY_MAP = {
                usa:        { name: 'United States of America', mainlandOnly: true },
                uk:         { name: 'United Kingdom' },
                australia:  { name: 'Australia' },
                canada:     { name: 'Canada' },
                germany:    { name: 'Germany' },
                italy:      { name: 'Italy' },
                france:     { name: 'France', mainlandOnly: true },
                greece:     { name: 'Greece' },
                japan:      { name: 'Japan' },
                brazil:     { name: 'Brazil' },
                egypt:      { name: 'Egypt' },
                india:      { name: 'India' },
                southkorea: { name: 'South Korea' },
                morocco:    { name: 'Morocco' },
                tunisia:    { name: 'Tunisia' },
                mexico:     { name: 'Mexico' }
            };

            // Composite shapes merged from member countries. topojson.merge dissolves
            // shared borders so outline mode shows no internal boundaries. europe
            // excludes Russia and Turkey (a country polygon can't be clipped at the
            // Urals/Bosporus). `window` = [lonMin, latMin, lonMax, latMax]: merged
            // polygons whose centroid falls outside are dropped, which removes member
            // overseas territories (French Guiana, Svalbard, Azores, Canaries…) — and
            // conversely lets a member contribute ONLY its territories in the window
            // (France's Guiana/Caribbean islands in the Americas shapes).
            // `label` is the search-datalist entry; a composite label supersedes a
            // same-slug dataset country (ukraine below replaces dataset Ukraine).
            // Member strings are matched slug-insensitively against dataset names;
            // unresolved members produce a console.warn, not an error.
            const COMPOSITE_SHAPES = {
                // The world maps. `projection` marks a whole-world shape: it is drawn
                // with that flat world projection and is not turned towards its own
                // centre. `exclude` leaves countries out and `minKm2` drops every
                // piece smaller than that (islands): the full map has over 1300
                // separate outlines, most of them under 1 mm at 120 mm width, and
                // the main landmasses version has 51. Since 2026-12-17 the plain
                // 'World' is the map without Antarctica, as most world map products
                // show it; the old shape is 'World with Antarctica'. The versions
                // with country borders are in REGION_MAPS.
                world: { label: 'World', members: 'ALL', exclude: ['Antarctica'], window: null, projection: 'naturalEarth' },
                worldwithantarctica: { label: 'World with Antarctica', members: 'ALL', window: null, projection: 'naturalEarth' },
                worldmainlandmasses: { label: 'World, main landmasses', members: 'ALL', exclude: ['Antarctica'], minKm2: 20000, window: null, projection: 'naturalEarth' },
                worldmercator: { label: 'World (Mercator)', members: 'ALL', exclude: ['Antarctica'], window: null, projection: 'mercator' },
                worldmainlandmassesmercator: { label: 'World, main landmasses (Mercator)', members: 'ALL', exclude: ['Antarctica'], minKm2: 20000, window: null, projection: 'mercator' },
                // The dataset follows de-facto control and puts Crimea inside the
                // Russia feature. `memberWindows` pre-filters Russia's polygons at
                // topology level to just the Crimea one BEFORE merging (a wholesale
                // merge would dissolve the shared land border and fuse Ukraine into
                // Russia's mainland polygon); the merge then dissolves only the
                // Perekop border — Ukraine renders whole, Crimea attached.
                ukraine: {
                    label: 'Ukraine',
                    window: [21, 43, 41, 53.5],
                    members: ['Ukraine', 'Russia'],
                    memberWindows: { russia: [32, 44, 37, 46.5] }
                },
                southamerica: {
                    label: 'South America',
                    window: [-95, -60, -25, 15],
                    // France contributes French Guiana (mainland France's centroid
                    // is outside the window).
                    members: ['Argentina', 'Bolivia', 'Brazil', 'Chile', 'Colombia',
                        'Ecuador', 'Falkland Is.', 'Guyana', 'Paraguay', 'Peru',
                        'Suriname', 'Uruguay', 'Venezuela', 'France']
                },
                northamerica: {
                    label: 'North America',
                    window: [-179, 5, -12, 84],
                    // Continent sense: Central America + Caribbean + Greenland.
                    // France/Netherlands contribute only their Caribbean islands.
                    // Hawaii rides along inside the USA feature — accepted.
                    members: ['Canada', 'United States of America', 'Mexico', 'Greenland',
                        'Guatemala', 'Belize', 'Honduras', 'El Salvador', 'Nicaragua',
                        'Costa Rica', 'Panama', 'Cuba', 'Haiti', 'Dominican Rep.',
                        'Jamaica', 'Bahamas', 'Trinidad and Tobago', 'Puerto Rico',
                        'Bermuda', 'Antigua and Barb.', 'Barbados', 'Dominica', 'Grenada',
                        'Saint Lucia', 'St. Vin. and Gren.', 'St. Kitts and Nevis',
                        'Cayman Is.', 'Turks and Caicos Is.', 'Curaçao', 'Aruba',
                        'St-Martin', 'Sint Maarten', 'St. Pierre and Miquelon', 'Anguilla',
                        'Montserrat', 'British Virgin Is.', 'U.S. Virgin Is.',
                        'France', 'Netherlands']
                },
                americas: {
                    label: 'Americas',
                    window: [-179, -60, -12, 84],
                    members: ['Canada', 'United States of America', 'Mexico', 'Greenland',
                        'Guatemala', 'Belize', 'Honduras', 'El Salvador', 'Nicaragua',
                        'Costa Rica', 'Panama', 'Cuba', 'Haiti', 'Dominican Rep.',
                        'Jamaica', 'Bahamas', 'Trinidad and Tobago', 'Puerto Rico',
                        'Bermuda', 'Antigua and Barb.', 'Barbados', 'Dominica', 'Grenada',
                        'Saint Lucia', 'St. Vin. and Gren.', 'St. Kitts and Nevis',
                        'Cayman Is.', 'Turks and Caicos Is.', 'Curaçao', 'Aruba',
                        'St-Martin', 'Sint Maarten', 'St. Pierre and Miquelon', 'Anguilla',
                        'Montserrat', 'British Virgin Is.', 'U.S. Virgin Is.', 'Netherlands',
                        'Argentina', 'Bolivia', 'Brazil', 'Chile', 'Colombia', 'Ecuador',
                        'Falkland Is.', 'Guyana', 'Paraguay', 'Peru', 'Suriname',
                        'Uruguay', 'Venezuela', 'France']
                },
                europe: {
                    label: 'Europe',
                    window: [-25, 34, 45, 72],
                    members: ['Albania', 'Andorra', 'Austria', 'Belarus', 'Belgium',
                        'Bosnia and Herz.', 'Bulgaria', 'Croatia', 'Czechia', 'Denmark',
                        'Estonia', 'Finland', 'France', 'Germany', 'Greece', 'Hungary',
                        'Iceland', 'Ireland', 'Italy', 'Kosovo', 'Latvia', 'Liechtenstein',
                        'Lithuania', 'Luxembourg', 'Malta', 'Moldova', 'Monaco',
                        'Montenegro', 'Netherlands', 'Macedonia', 'Norway', 'Poland',
                        'Portugal', 'Romania', 'San Marino', 'Serbia', 'Slovakia',
                        'Slovenia', 'Spain', 'Sweden', 'Switzerland', 'Ukraine',
                        'United Kingdom', 'Vatican']
                },
                africa: {
                    label: 'Africa',
                    window: [-20, -36, 55, 38],
                    // Deliberately NOT members: Lesotho — topojson.merge would
                    // dissolve its border arcs into South Africa's and destroy the
                    // Lesotho hole in the filled shape (excluded ⇒ the hole renders);
                    // Mauritius & Seychelles — east of the lon window, would be
                    // silently centroid-filtered anyway.
                    members: ['Algeria', 'Angola', 'Benin', 'Botswana', 'Burkina Faso',
                        'Burundi', 'Cabo Verde', 'Cameroon', 'Central African Rep.',
                        'Chad', 'Comoros', 'Congo', 'Côte d\'Ivoire', 'Dem. Rep. Congo',
                        'Djibouti', 'Egypt', 'Eq. Guinea', 'Eritrea', 'eSwatini',
                        'Ethiopia', 'Gabon', 'Gambia', 'Ghana', 'Guinea', 'Guinea-Bissau',
                        'Kenya', 'Liberia', 'Libya', 'Madagascar', 'Malawi',
                        'Mali', 'Mauritania', 'Morocco', 'Mozambique',
                        'Namibia', 'Niger', 'Nigeria', 'Rwanda', 'São Tomé and Principe',
                        'Senegal', 'Sierra Leone', 'Somalia', 'Somaliland',
                        'South Africa', 'S. Sudan', 'Sudan', 'Tanzania', 'Togo', 'Tunisia',
                        'Uganda', 'W. Sahara', 'Zambia', 'Zimbabwe']
                }
            };

            // Lowercase, strip everything non-alphanumeric: 'South Korea' → 'southkorea'.
            // Both legacy keys and search-picked dataset names normalize to the same slug.
            function countrySlug(s) {
                return String(s).toLowerCase().replace(/[^a-z0-9]/g, '');
            }

            // Two promise caches: [0] = 1:50m default, [1] = 1:10m high-detail.
            const worldTopoPromises = [null, null];
            function loadWorldTopo(hiRes) {
                const slot = hiRes ? 1 : 0;
                if (!worldTopoPromises[slot]) {
                    worldTopoPromises[slot] = fetch(hiRes ? WORLD_ATLAS_URL_HI : WORLD_ATLAS_URL)
                        .then(r => {
                            if (!r.ok) throw new Error('world-atlas fetch failed: HTTP ' + r.status);
                            return r.json();
                        })
                        .catch(err => {
                            worldTopoPromises[slot] = null; // clear the cache so the next call retries
                            throw err;
                        });
                }
                return worldTopoPromises[slot];
            }

            let usStatesPromise = null;
            function loadUsStates() {
                if (!usStatesPromise) {
                    usStatesPromise = fetch(US_STATES_URL)
                        .then(r => {
                            if (!r.ok) throw new Error('us-atlas fetch failed: HTTP ' + r.status);
                            return r.json();
                        })
                        .catch(err => {
                            usStatesPromise = null; // clear the cache so the next call retries
                            throw err;
                        });
                }
                return usStatesPromise;
            }

            // Planar bbox area of a polygon's exterior ring — a robust proxy for
            // "largest polygon" that sidesteps spherical winding pitfalls.
            // Assumes no single ring crosses the ±180° antimeridian (true for the
            // pinned world-atlas dataset — a wrapped ring would inflate its bbox).
            function polygonBboxArea(polygonCoords) {
                const ring = polygonCoords[0];
                let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
                for (const [x, y] of ring) {
                    if (x < minX) minX = x; if (x > maxX) maxX = x;
                    if (y < minY) minY = y; if (y > maxY) maxY = y;
                }
                return (maxX - minX) * (maxY - minY);
            }

            function keepLargestPolygon(geometry) {
                if (geometry.type !== 'MultiPolygon') return geometry;
                let best = geometry.coordinates[0];
                for (const poly of geometry.coordinates) {
                    if (polygonBboxArea(poly) > polygonBboxArea(best)) best = poly;
                }
                return { type: 'Polygon', coordinates: best };
            }

            // Drops the pieces of a merged shape that are smaller than minKm2.
            // The area is measured on the globe, so the limit means the same
            // near the equator and near the poles.
            function dropSmallPolygons(geometry, minKm2) {
                if (geometry.type !== 'MultiPolygon') return geometry;
                const minSteradians = minKm2 / (6371 * 6371);
                return { type: 'MultiPolygon', coordinates: geometry.coordinates.filter(poly =>
                    d3.geoArea({ type: 'Polygon', coordinates: poly }) >= minSteradians) };
            }

            // The flat projections for whole-world shapes. Natural Earth is the
            // rounded map the tool always used; Mercator is the school-atlas
            // one, where Greenland and Russia grow large.
            function worldProjection(name) {
                return name === 'mercator' ? d3.geoMercator() : d3.geoNaturalEarth1();
            }

            // Note: keeps/drops WHOLE polygons by centroid (not area overlap) —
            // size composite windows accordingly.
            function filterByWindow(geometry, win) {
                if (!win || geometry.type !== 'MultiPolygon') return geometry;
                const [lonMin, latMin, lonMax, latMax] = win;
                const kept = geometry.coordinates.filter(poly => {
                    const [lon, lat] = d3.geoCentroid({ type: 'Polygon', coordinates: poly });
                    return lon >= lonMin && lon <= lonMax && lat >= latMin && lat <= latMax;
                });
                return { type: 'MultiPolygon', coordinates: kept };
            }

            // All dataset names, sorted — feeds the search datalists. Countries
            // use their plain names; composites contribute their labels (and
            // replace a same-slug dataset country — Ukraine resolves to the
            // Crimea-attached composite); US states carry a "(US state)" suffix.
            // A failed states fetch degrades to countries-only (warn, no error).
            async function getCountryNames() {
                const world = await loadWorldTopo();
                const compositeLabels = Object.keys(COMPOSITE_SHAPES)
                    .map(k => COMPOSITE_SHAPES[k].label || k);
                const names = topojson.feature(world, world.objects.countries).features
                    .map(f => f.properties.name)
                    .filter(n => !COMPOSITE_SHAPES[countrySlug(n)]);
                const states = await loadUsStates()
                    .then(us => topojson.feature(us, us.objects.states).features
                        .map(f => f.properties.name + ' (US state)'))
                    .catch(err => {
                        console.warn('US states dataset unavailable', err);
                        return [];
                    });
                // Countries that also come with their region borders (see COUNTRIES WITH REGIONS).
                const regionLabels = Object.keys(REGION_MAPS).map(k => REGION_MAPS[k].label);
                return compositeLabels.concat(names, states, regionLabels).sort((a, b) => a.localeCompare(b));
            }

            // key → SVG path string (or null for an unknown key). Accepts legacy
            // keys ('usa'), dataset names ('Portugal'), or slugs ('portugal').
            async function getCountryPathData(key) {
                const world = await loadWorldTopo();
                let feature, projection;
                const slugKey = countrySlug(key); // 'World' and 'world' both hit the composite
                const composite = COMPOSITE_SHAPES[slugKey];
                if (composite) {
                    let geoms = world.objects.countries.geometries;
                    if (composite.members !== 'ALL') {
                        const memberSet = new Set(composite.members.map(countrySlug));
                        geoms = geoms.filter(g => memberSet.has(countrySlug(g.properties.name)));
                        const foundSet = new Set(geoms.map(g => countrySlug(g.properties.name)));
                        const missing = composite.members.filter(m => !foundSet.has(countrySlug(m)));
                        if (missing.length) console.warn('Composite "' + key + '": unresolved members', missing);
                        // memberWindows: keep only a member's polygons whose centroid
                        // falls inside its window, filtered at TOPOLOGY level BEFORE the
                        // merge. Needed when a member shares a land border with the
                        // shape (ukraine + Russia's Crimea polygon): merging the whole
                        // member first would dissolve the shared border and fuse the
                        // shape into the member's mainland.
                        if (composite.memberWindows) {
                            geoms = geoms.map(g => {
                                const win = composite.memberWindows[countrySlug(g.properties.name)];
                                if (!win || g.type !== 'MultiPolygon') return g;
                                const arcsKept = g.arcs.filter(polyArcs => {
                                    const c = d3.geoCentroid(topojson.feature(world, { type: 'Polygon', arcs: polyArcs }));
                                    return c[0] >= win[0] && c[0] <= win[2] && c[1] >= win[1] && c[1] <= win[3];
                                });
                                return { type: 'MultiPolygon', arcs: arcsKept, properties: g.properties };
                            });
                        }
                    }
                    if (composite.exclude) {
                        const excluded = new Set(composite.exclude.map(countrySlug));
                        geoms = geoms.filter(g => !excluded.has(countrySlug(g.properties.name)));
                    }
                    let merged = topojson.merge(world, geoms);
                    merged = filterByWindow(merged, composite.window);
                    if (composite.minKm2) merged = dropSmallPolygons(merged, composite.minKm2);
                    feature = { type: 'Feature', properties: { name: key }, geometry: merged };
                    // An azimuthal projection centered on a whole-world feature is
                    // degenerate at the antipode — the world maps name a flat projection instead.
                    projection = composite.projection ? worldProjection(composite.projection) : d3.geoAzimuthalEqualArea();
                } else {
                    const entry = COUNTRY_KEY_MAP[key];
                    const wanted = countrySlug(entry ? entry.name : key);
                    feature = topojson.feature(world, world.objects.countries).features
                        .find(f => countrySlug(f.properties.name) === wanted);
                    let fromStates = false;
                    if (!feature) {
                        // US states: the datalist's "Texas (US state)" form slugs to
                        // 'texasusstate'; bare state names ('texas') work too, but
                        // countries win name collisions (Georgia, Guam, …) — the
                        // suffixed form is the way to reach those four states.
                        try {
                            const us = await loadUsStates();
                            feature = topojson.feature(us, us.objects.states).features
                                .find(f => {
                                    const s = countrySlug(f.properties.name);
                                    return wanted === s + 'usstate' || wanted === s;
                                });
                            if (feature) fromStates = true;
                        } catch (err) {
                            console.warn('US states dataset unavailable', err);
                        }
                    }
                    if (!feature) {
                        console.warn('Unknown country key: "' + key + '"');
                        return null;
                    }
                    // The USA is built from the US states file. The world dataset
                    // draws the legal border, which runs through the middle of
                    // the Great Lakes: the lake water came out as land and
                    // Michigan lost its shape. The states follow the shoreline.
                    // If the states file cannot be loaded the world outline stays.
                    if (wanted === 'unitedstatesofamerica') {
                        try {
                            const us = await loadUsStates();
                            feature = { type: 'Feature', properties: feature.properties,
                                        geometry: topojson.merge(us, usStateGeometries(us, false)) };
                            fromStates = true;
                        } catch (err) {
                            console.warn('US states dataset unavailable, using the world outline', err);
                        }
                    }
                    // Small countries look blocky when 1:50m geometry is blown up to
                    // the fit box — swap in the 1:10m feature for them. geoBounds
                    // handles antimeridian wrap (lon span may come back negative).
                    // States are already 1:10m — no upgrade needed (or possible).
                    const b = d3.geoBounds(feature);
                    const lonSpan = (b[1][0] - b[0][0] + 360) % 360;
                    const latSpan = b[1][1] - b[0][1];
                    if (!fromStates && Math.max(lonSpan, latSpan) < HI_RES_MAX_DEG) {
                        try {
                            const worldHi = await loadWorldTopo(true);
                            const hiFeature = topojson.feature(worldHi, worldHi.objects.countries).features
                                .find(f => countrySlug(f.properties.name) === wanted);
                            if (hiFeature) feature = hiFeature;
                        } catch (err) {
                            // 50m geometry is a usable fallback — don't fail the add.
                            console.warn('High-detail dataset unavailable, using 50m geometry', err);
                        }
                    }
                    if (entry && entry.mainlandOnly) {
                        feature = { type: 'Feature', properties: feature.properties,
                                    geometry: keepLargestPolygon(feature.geometry) };
                    }
                    projection = d3.geoAzimuthalEqualArea();
                }
                if (!(composite && composite.projection)) {
                    // Center the azimuthal projection on the feature BEFORE fitSize
                    // (fitSize only adjusts scale/translate, not rotation).
                    const c = d3.geoCentroid(feature);
                    projection.rotate([-c[0], -c[1]]);
                }
                projection.fitSize([COUNTRY_FIT_MM, COUNTRY_FIT_MM], feature);
                return d3.geoPath(projection).digits(2)(feature);
            }
            
            // ── COUNTRIES WITH REGIONS ───────────────────────────────────
            // A country drawn together with the borders of its states or
            // provinces. The search lists them as "USA with states",
            // "Canada with regions" and so on. The USA comes from the US
            // states file the tool already loads. The other eight come from
            // Natural Earth's 1:50m states and provinces (public domain), in
            // the edition that has the Great Lakes cut out; that is every
            // country the 1:50m file covers. It is plain GeoJSON, so
            // topojson-server first works out which border lies between which
            // two regions. That is what lets every border be drawn as ONE
            // line (two neighbours would otherwise each bring their own copy
            // and a laser would run it twice) and tells the outer outline
            // apart from the borders inside.
            // "World with countries" is made the same way from the world
            // dataset, which is a topology already.
            // On the canvas the map is a group of two paths: the outline
            // first, the border lines second. Ungroup to style them apart.
            // Keep this block identical in editor.js and builder.js.
            const NE_REGIONS_URL = 'https://cdn.jsdelivr.net/gh/nvkelso/natural-earth-vector@v5.1.2/geojson/ne_50m_admin_1_states_provinces_lakes.geojson';

            // Keyed by countrySlug(label), which is what a pick in the search gives.
            const REGION_MAPS = {};
            [
                { label: 'USA with states', source: 'us' },
                { label: 'USA with states (lower 48)', source: 'us', lower48: true },
                { label: 'World with countries', source: 'world', projection: 'naturalEarth' },
                { label: 'World with countries (Mercator)', source: 'world', projection: 'mercator' }
            ].concat(['Australia', 'Brazil', 'Canada', 'China', 'India', 'Indonesia', 'Russia', 'South Africa']
                .map(name => ({ label: name + ' with regions', source: 'ne', admin: name }))
            ).forEach(def => { REGION_MAPS[countrySlug(def.label)] = def; });

            function regionMapDef(key) {
                const slug = countrySlug(key);
                return Object.prototype.hasOwnProperty.call(REGION_MAPS, slug) ? REGION_MAPS[slug] : null;
            }

            // The US states file numbers its shapes: 01 to 56 are the 50 states
            // and DC, 02 is Alaska, 15 is Hawaii, anything higher is a territory.
            function usStateGeometries(us, lower48) {
                return us.objects.states.geometries.filter(g => {
                    const id = +g.id;
                    return id <= 56 && !(lower48 && (id === 2 || id === 15));
                });
            }

            let neRegionsPromise = null;
            function loadNeRegions() {
                if (!neRegionsPromise) {
                    neRegionsPromise = fetch(NE_REGIONS_URL)
                        .then(r => {
                            if (!r.ok) throw new Error('Natural Earth regions fetch failed: HTTP ' + r.status);
                            return r.json();
                        })
                        .catch(err => {
                            neRegionsPromise = null; // clear the cache so the next call retries
                            throw err;
                        });
                }
                return neRegionsPromise;
            }

            // One country's regions, as a copy that may be changed. A country
            // that crosses the 180° meridian (Russia) comes cut in two there,
            // and the two cut edges differ in the fifth decimal. Its western
            // half is moved past 180° and the points on the cut are put on the
            // same spot, so the topology joins the halves and no line is left.
            function neCountryFeatures(all, admin) {
                const features = JSON.parse(JSON.stringify(all.features.filter(f => f.properties.admin === admin)));
                const eachPoint = fn => features.forEach(f =>
                    (f.geometry.type === 'Polygon' ? [f.geometry.coordinates] : f.geometry.coordinates)
                        .forEach(polygon => polygon.forEach(ring => ring.forEach(fn))));
                let west = Infinity, east = -Infinity;
                eachPoint(p => { if (p[0] < west) west = p[0]; if (p[0] > east) east = p[0]; });
                if (east - west > 180) {
                    eachPoint(p => {
                        if (p[0] < 0) p[0] += 360;
                        if (Math.abs(p[0] - 180) < 0.001) { p[0] = 180; p[1] = Math.round(p[1] * 1000) / 1000; }
                    });
                }
                return features;
            }

            // A hole that another piece of the same country fills exactly is a
            // border, not a hole. Brazil's Federal District is one: Goiás is
            // drawn around it in a way the topology cannot match up. Such a
            // hole goes from the outline to the borders, with the piece in it.
            // A real hole (Lesotho in South Africa) has no piece and stays.
            function mendFilledHoles(outline, borders) {
                if (!outline.coordinates.some(polygon => polygon.length > 1)) return;
                const ringKey = ring => ring.slice(1).map(p => p[0] + ',' + p[1]).sort().join(' ');
                const pieces = new Map();
                outline.coordinates.forEach((polygon, i) => { if (polygon.length === 1) pieces.set(ringKey(polygon[0]), i); });
                const filled = new Set();
                outline.coordinates.forEach(polygon => {
                    for (let h = polygon.length - 1; h >= 1; h--) {
                        const piece = pieces.get(ringKey(polygon[h]));
                        if (piece === undefined) continue;
                        borders.coordinates.push(polygon[h]);
                        polygon.splice(h, 1);
                        filled.add(piece);
                    }
                });
                outline.coordinates = outline.coordinates.filter((polygon, i) => !filled.has(i));
            }

            // key → { outline, borders }: two SVG path strings in millimetres
            // that share one 120 × 120 mm box. null when the key is not one of
            // these maps.
            async function getRegionMapData(key) {
                const def = regionMapDef(key);
                if (!def) return null;
                let topo, geometries, projection;
                if (def.source === 'us') {
                    topo = await loadUsStates();
                    geometries = usStateGeometries(topo, def.lower48);
                    // The usual US map: Alaska, at about a third of its size,
                    // and Hawaii sit as insets under the south-west.
                    projection = d3.geoAlbersUsa();
                } else if (def.source === 'world') {
                    // The same world dataset as the plain 'World', without Antarctica.
                    topo = await loadWorldTopo();
                    geometries = topo.objects.countries.geometries.filter(g => g.properties.name !== 'Antarctica');
                    projection = worldProjection(def.projection);
                } else {
                    if (typeof topojson.topology !== 'function') throw new Error('topojson-server did not load');
                    const all = await loadNeRegions();
                    topo = topojson.topology({ regions: { type: 'FeatureCollection', features: neCountryFeatures(all, def.admin) } });
                    geometries = topo.objects.regions.geometries;
                    projection = d3.geoAzimuthalEqualArea();
                }
                const outline = topojson.merge(topo, geometries);
                const borders = topojson.mesh(topo, { type: 'GeometryCollection', geometries: geometries }, (a, b) => a !== b);
                mendFilledHoles(outline, borders);
                if (def.source === 'ne') {
                    const c = d3.geoCentroid(outline);
                    projection.rotate([-c[0], -c[1]]);
                }
                projection.fitSize([COUNTRY_FIT_MM, COUNTRY_FIT_MM], outline);
                const path = d3.geoPath(projection).digits(2);
                return { outline: path(outline), borders: path(borders) || '' };
            }

            // The border lines are open paths. A fill would close every one of
            // them into a blob, and several tools fill each shape of a group
            // (Fill colour, the materials, the Coach's engraved look), so this
            // path never takes a fill. The marker travels with every copy
            // (clone, save, undo), also where the property list leaves it out.
            (function() {
                const proto = fabric.Path.prototype;
                const set = proto._set, toObject = proto.toObject;
                proto._set = function(key, value) {
                    if (key === 'fill' && this.regionBorders) value = 'transparent';
                    return set.call(this, key, value);
                };
                proto.toObject = function() {
                    const object = toObject.apply(this, arguments);
                    if (this.regionBorders) object.regionBorders = true;
                    return object;
                };
            })();

            // Adds the map as one group. Solid: the outline is filled and the
            // borders are white lines on it. Outline: a blue outline with the
            // borders in the brown the tool uses for engraved decoration.
            function addRegionMap(country, outlineOnly) {
                return getRegionMapData(country).then(data => {
                    if (!data) return;
                    const scale = canvas.scale;
                    const svg = '<svg><path d="' + data.outline + '" />' +
                                (data.borders ? '<path d="' + data.borders + '" />' : '') + '</svg>';
                    fabric.loadSVGFromString(svg, function(objects) {
                        const outline = objects[0], borders = objects[1];
                        outline.set({
                            fill: outlineOnly ? 'transparent' : '#5c3316',
                            stroke: outlineOnly ? '#0000FF' : '#5c3316',
                            strokeWidth: outlineOnly ? 0.5 : 0.1,
                            strokeUniform: true
                        });
                        outline.shapeType = 'country';
                        outline.countryName = countrySlug(country);
                        outline.materialType = 'color';
                        if (borders) {
                            borders.set({
                                fill: 'transparent',
                                stroke: outlineOnly ? '#5c3316' : '#ffffff',
                                strokeWidth: 0.5,
                                strokeUniform: true
                            });
                            borders.regionBorders = true;
                            borders.shapeType = 'regionBorders';
                        }
                        const map = new fabric.Group(borders ? [outline, borders] : [outline], {
                            left: canvas.width / 2,
                            top: canvas.height / 2,
                            originX: 'center',
                            originY: 'center',
                            scaleX: scale,
                            scaleY: scale
                        });
                        map.shapeType = 'country';
                        map.countryName = countrySlug(country);
                        map.materialType = 'color';
                        map.realWidth = map.width;
                        map.realHeight = map.height;
                        map.setCoords();
                        canvas.add(map);
                        canvas.setActiveObject(map);
                        canvas.requestRenderAll();
                    });
                }).catch(err => {
                    console.error('addRegionMap failed', err);
                    alert('Could not load country shapes — please check your connection and try again.');
                });
            }

            // Rotation handle cursor: fabric's default is a bare crosshair,
            // which reads as "add". Replace it with a circular-arrow rotation
            // cursor (inline SVG, counter-clockwise arrow).
            (function setRotationCursor() {
                if (typeof fabric === 'undefined' || !fabric.Object ||
                    !fabric.Object.prototype.controls || !fabric.Object.prototype.controls.mtr) return;
                const svg = '<svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24">'
                    + '<path d="M12 4a8 8 0 1 0 7.7 5.9" fill="none" stroke="black" stroke-width="2" stroke-linecap="round"/>'
                    + '<path d="M12 0.5 17 4 12 7.5z" fill="black"/>'
                    + '</svg>';
                fabric.Object.prototype.controls.mtr.cursorStyle =
                    'url("data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg) + '") 11 11, crosshair';
            })();

            // ── Supersampled rendering ──────────────────────────────────
            // Some GPUs/drivers rasterise canvas shapes with coarse or no
            // anti-aliasing: text stays smooth but circle edges turn into
            // staircases. Rendering the canvas at up to 2× the device
            // resolution and letting the browser scale it down to its CSS
            // size averages every 2×2 block, which smooths those edges on
            // such machines and sharpens them everywhere else. Fabric treats
            // the ratio exactly like a HiDPI screen: pointer maths, object
            // caches, SVG export and the preview JPG are unaffected. Capped
            // so a huge canvas (A1) does not balloon the backing store.
            // Call before the canvas is created and before every resize.
            const SUPERSAMPLE = 2;
            const MAX_BACKING_PIXELS = 6 * 1024 * 1024;
            function applySupersampling(pixelWidth, pixelHeight) {
                const dpr = window.devicePixelRatio || 1;
                const byArea = Math.sqrt(MAX_BACKING_PIXELS / Math.max(1, pixelWidth * pixelHeight));
                fabric.devicePixelRatio = Math.max(dpr, Math.min(dpr * SUPERSAMPLE, 3, byArea));
            }
            // Object caches grow with the pixel ratio; lift Fabric's default
            // 2 MP cache cap so a zoomed-in holder still gets a sharp cache.
            fabric.perfLimitSizeTotal = 8 * 1024 * 1024;
            fabric.maxCacheSideLimit = 8192;

            // ── RECTANGLE CORNERS ────────────────────────────────────────
            // Fabric keeps a rectangle's corner radius (rx / ry) in the
            // rectangle's own unscaled coordinates, and resizing only changes
            // scaleX / scaleY, so the corners were stretched along with the
            // rectangle: a wider rectangle got wider, elliptical corners.
            // Here the radius is taken out of the scaling. For rectangles made
            // by the tool (and any rectangle whose Corner R was typed in) rx is
            // the radius as drawn, in canvas px, whatever the scale of the
            // rectangle or of a group / multi-selection around it. Other
            // rectangles (imported artwork) keep Fabric's rule that the radius
            // grows with the artwork, but both axes use the same radius, so
            // they are circular too. Stored rx / ry are never rewritten: the
            // correction is applied while drawing and while writing SVG, so
            // every way of resizing is covered without its own fix.
            // Keep this block identical in editor.js and builder.js.
            const FIXED_CORNER_SHAPES = { 'rectangle': true, 'rectangle-outline': true, 'holderOutline': true };

            function hasFixedCorner(rect) {
                return !!rect.fixedCorner || FIXED_CORNER_SHAPES[rect.shapeType] === true;
            }

            // Length of the rectangle's own x and y axis on the canvas.
            function rectAxisScale(rect) {
                const m = rect.calcTransformMatrix();
                return { x: Math.hypot(m[0], m[1]) || 1, y: Math.hypot(m[2], m[3]) || 1 };
            }

            // The radius that was asked for, in canvas px (what Corner R shows).
            function rectSetRadius(rect) {
                if (hasFixedCorner(rect)) return rect.rx || rect.ry || 0;
                return (rect.rx || 0) * rectAxisScale(rect).x;
            }

            // The radius the corners are drawn with: at most half the shorter side.
            function rectCornerRadius(rect) {
                const s = rectAxisScale(rect);
                return Math.max(0, Math.min(rectSetRadius(rect), rect.width * s.x / 2, rect.height * s.y / 2));
            }

            // Run draw() with rx / ry swapped for the pair that gives a circular
            // corner of that radius. A rectangle that was authored with two
            // different radii (imported artwork) is left exactly as it is.
            function withRoundCorners(rect, draw) {
                const rx = rect.rx, ry = rect.ry;
                if ((!rx && !ry) || (!hasFixedCorner(rect) && rx !== ry)) return draw();
                const s = rectAxisScale(rect), r = rectCornerRadius(rect);
                rect.rx = r / s.x;
                rect.ry = r / s.y;
                try { return draw(); } finally { rect.rx = rx; rect.ry = ry; }
            }

            (function() {
                const proto = fabric.Rect.prototype;
                const render = proto._render, toSVG = proto._toSVG, toObject = proto.toObject;
                proto._render = function(ctx) {
                    const self = this;
                    withRoundCorners(this, function() { render.call(self, ctx); });
                };
                proto._toSVG = function() {
                    const self = this, args = arguments;
                    return withRoundCorners(this, function() { return toSVG.apply(self, args); });
                };
                // The marker travels with every copy (clone, save, undo), also
                // where the caller's property list leaves shapeType out.
                proto.toObject = function() {
                    const object = toObject.apply(this, arguments);
                    if (hasFixedCorner(this)) object.fixedCorner = true;
                    return object;
                };
                // Redraw a rectangle while it is being resized. Fabric would
                // otherwise stretch its cached picture until the mouse is released.
                proto.noScaleCache = false;
            })();

            // The same while a group that holds a rounded rectangle is resized.
            function hasRoundedRect(o) {
                if (o.type === 'rect') return !!(o.rx || o.ry);
                return typeof o.getObjects === 'function' && o.getObjects().some(hasRoundedRect);
            }
            function refreshCornersWhileScaling(e) {
                const target = e && e.target;
                if (target && target.type === 'group' && hasRoundedRect(target)) target.dirty = true;
            }

            // ── WEB FONT LOADING ─────────────────────────────────────────
            // The Google Fonts stylesheet only declares the families; the
            // browser downloads a font file the first time something draws
            // with it. Fabric measures text immediately and caches character
            // widths per family, so text measured before its file arrives is
            // drawn in a fallback font and keeps a wrong bounding box for the
            // rest of the session. This block (1) asks for the right file
            // whenever Fabric measures a text object, (2) drops the stale
            // widths and re-measures every text object of a family when one
            // of its files lands, and (3) fetches the whole picker list in
            // the background so a font pick is normally instant.
            // Keep this block identical in editor.js and builder.js.
            const fontFacesHandled = (typeof WeakSet === 'function') ? new WeakSet() : null;
            let fontRequests = {};      // 'spec|characters' -> true once asked for
            let fontRequestCount = 0;

            // Clear Fabric's cached widths for these families and re-measure
            // every text object that uses one of them (also inside groups).
            function remeasureFontFamilies(families) {
                if (!families.length) return;
                const wanted = {};
                families.forEach(function(family) {
                    wanted[family.toLowerCase()] = true;
                    fabric.util.clearFabricFontCache(family);
                });
                if (!canvas) return;
                const active = canvas.getActiveObject();
                let touched = false, activeTouched = false;
                (function walk(objects, parents) {
                    objects.forEach(function(o) {
                        if (o.type === 'i-text' || o.type === 'text') {
                            if (!wanted[String(o.fontFamily || '').toLowerCase()]) return;
                            o.initDimensions();
                            o.dirty = true;
                            o.setCoords();
                            parents.forEach(function(p) { p.dirty = true; });
                            touched = true;
                            if (o === active) activeTouched = true;
                        } else if (typeof o.getObjects === 'function') {
                            walk(o.getObjects(), parents.concat([o]));
                        }
                    });
                })(canvas.getObjects(), []);
                if (!touched) return;
                canvas.requestRenderAll();
                // Size fields follow the new box, unless a value is being typed
                const focus = document.activeElement;
                const typing = focus && (focus.tagName === 'INPUT' || focus.tagName === 'TEXTAREA');
                if (activeTouched && !typing && typeof updatePropertiesPanel === 'function') updatePropertiesPanel();
            }

            // Font files that have just become available: re-measure once per file.
            function handleLoadedFontFaces(faces) {
                const families = [];
                Array.prototype.forEach.call(faces || [], function(face) {
                    if (!face || face.status !== 'loaded') return;
                    if (fontFacesHandled) {
                        if (fontFacesHandled.has(face)) return;
                        fontFacesHandled.add(face);
                    }
                    const family = String(face.family || '').replace(/["']/g, '').trim();
                    if (family && families.indexOf(family) === -1) families.push(family);
                });
                remeasureFontFamilies(families);
            }

            // Ask the browser for the file(s) of this family/weight/style that
            // cover `text` (Google Fonts splits a family into per-script files,
            // so accented or Cyrillic letters live in a different file).
            function ensureFontLoaded(family, weight, style, text) {
                if (!family || typeof document === 'undefined' || !document.fonts || !document.fonts.load) return;
                const spec = ((style === 'italic' || style === 'oblique') ? style + ' ' : '') +
                             (weight || 'normal') + ' 16px "' + String(family).replace(/["\\]/g, '') + '"';
                const seen = {};
                const chars = Array.from(String(text || 'Aa')).filter(function(ch) {
                    if (seen[ch] || !ch.trim()) return false;
                    seen[ch] = true;
                    return true;
                }).sort().join('') || 'Aa';
                const key = spec + '|' + chars;
                if (fontRequests[key]) return;
                if (++fontRequestCount > 500) { fontRequests = {}; fontRequestCount = 1; }
                fontRequests[key] = true;
                const retryLater = function() { delete fontRequests[key]; };
                try {
                    document.fonts.load(spec, chars).then(function(faces) {
                        handleLoadedFontFaces(faces);
                        if (Array.prototype.some.call(faces || [], function(f) { return f.status !== 'loaded'; })) retryLater();
                    }, retryLater);
                } catch (e) { retryLater(); }
            }

            // Every measurement of a text object (creation, font / text /
            // weight change, typing, project load, undo) also requests its font.
            (function() {
                const measure = fabric.Text.prototype.initDimensions;
                fabric.Text.prototype.initDimensions = function() {
                    const result = measure.apply(this, arguments);
                    if (!this.__skipDimension) ensureFontLoaded(this.fontFamily, this.fontWeight, this.fontStyle, this.text);
                    return result;
                };
            })();

            // Catches files the browser fetched on its own (first canvas draw).
            if (typeof document !== 'undefined' && document.fonts && document.fonts.addEventListener) {
                document.fonts.addEventListener('loadingdone', function(e) { handleLoadedFontFaces(e.fontfaces); });
            }

            // Background preload of the font picker list (regular cut) and the
            // bold cuts the tool itself draws with (coin labels, captions).
            function preloadCanvasFonts() {
                const picker = document.getElementById('fontFamily');
                Array.prototype.forEach.call(picker ? picker.options : [], function(option) {
                    ensureFontLoaded(option.value, 'normal');
                });
                Object.keys(FONT_URLS_BOLD).forEach(function(family) { ensureFontLoaded(family, 'bold'); });
            }
            if (typeof window.requestIdleCallback === 'function') window.requestIdleCallback(preloadCanvasFonts, { timeout: 2000 });
            else setTimeout(preloadCanvasFonts, 500);

            // Initialize canvas
            function initCanvas() {
                const size = canvasSizes[currentCanvasSize];
                
                // Calculate scale to maintain consistent visual size
                // Base on A3 height (420mm) at 840 pixels
                const targetPixelHeight = 840;
                const scale = targetPixelHeight / 420; // A3 height as reference
                
                // Calculate actual pixel dimensions for this canvas size
                const pixelWidth = size.width * scale;
                const pixelHeight = size.height * scale;
                
                applySupersampling(pixelWidth, pixelHeight);
                canvas = new fabric.Canvas('designCanvas', {
                    width: pixelWidth,
                    height: pixelHeight,
                    backgroundColor: '#ffffff'
                });
                
                // Store real dimensions
                canvas.realWidth = size.width;
                canvas.realHeight = size.height;
                canvas.scale = scale;
                
                // Enable object selection and manipulation
                canvas.selection = true;
                
                // Set centered rotation for multiple selections without changing origin
                canvas.on('selection:created', function(e) {
                    const activeObject = canvas.getActiveObject();
                    if (activeObject && activeObject.type === 'activeSelection') {
                        activeObject.centeredRotation = true;
                    }
                    updatePropertiesPanel();
                });
                canvas.on('selection:updated', function(e) {
                    const activeObject = canvas.getActiveObject();
                    if (activeObject && activeObject.type === 'activeSelection') {
                        activeObject.centeredRotation = true;
                    }
                    updatePropertiesPanel();
                });
                canvas.on('selection:cleared', clearPropertiesPanel);
                // Case-transformed text: re-apply after inline (double-click)
                // editing — whatever was left in the box becomes the new source
                // casing and is shown transformed again.
                canvas.on('text:editing:exited', function(e) {
                    const t = e.target;
                    const mode = t ? textCaseOf(t) : 'none';
                    if (mode !== 'none') {
                        t.capsSourceText = t.text;
                        t.set('text', applyTextCase(t.text, mode));
                        t.setCoords();
                        canvas.requestRenderAll();
                    }
                });
                // Tools block: which tools apply to the new selection.
                ['selection:created', 'selection:updated', 'selection:cleared'].forEach(function(ev) {
                    canvas.on(ev, updateSelectionTools);
                });
                // Leaving the crop frame (selecting something else, clicking
                // empty canvas, or deleting the frame) aborts crop mode.
                ['selection:updated', 'selection:cleared'].forEach(function(ev) {
                    canvas.on(ev, function() {
                        if (cropState && canvas.getActiveObject() !== cropState.rect) endCrop();
                    });
                });
                canvas.on('object:removed', function(e) {
                    if (cropState && e.target === cropState.rect) {
                        cropState = null;
                        updateSelectionTools();
                    }
                });
                canvas.on('object:scaling', refreshCornersWhileScaling);
                canvas.on('object:modified', function(e) {
                    updatePropertiesPanel();
                    saveState();
                });
                
                // Save state when objects are added or removed
                canvas.on('object:added', function(e) {
                    saveState();
                    updateCanvasHint();

                    // Auto-center viewport on newly added object
                    var obj = e.target;
                    if (obj) {
                        var objCenter = obj.getCenterPoint();
                        var zoom = canvas.getZoom();
                        var vpt = canvas.viewportTransform;
                        var margin = 50;
                        var visibleLeft = -vpt[4] / zoom + margin;
                        var visibleTop = -vpt[5] / zoom + margin;
                        var visibleRight = visibleLeft + (canvas.getWidth() / zoom) - 2 * margin;
                        var visibleBottom = visibleTop + (canvas.getHeight() / zoom) - 2 * margin;

                        if (objCenter.x < visibleLeft || objCenter.x > visibleRight ||
                            objCenter.y < visibleTop || objCenter.y > visibleBottom) {
                            canvas.viewportTransform[4] = -(objCenter.x * zoom - canvas.getWidth() / 2);
                            canvas.viewportTransform[5] = -(objCenter.y * zoom - canvas.getHeight() / 2);
                            canvas.requestRenderAll();
                        }
                    }
                });
                canvas.on('object:removed', function(e) {
                    saveState();
                    updateCanvasHint();
                });
                
                updateCanvasInfo();

                // Save initial empty state
                saveState();
                updateCanvasHint();
            }
            
            // Update canvas info badge
            function updateCanvasInfo() {
                const size = canvasSizes[currentCanvasSize];
                let width = size.width;
                let height = size.height;
                let unit = 'mm';
                
                if (currentUnit === 'inch') {
                    width = (width * mmToInch).toFixed(2);
                    height = (height * mmToInch).toFixed(2);
                    unit = 'inch';
                }
                
                const canvasInfoEl = document.getElementById('canvasInfo');
                if (canvasInfoEl) {
                    canvasInfoEl.textContent =
                        `${currentCanvasSize.toUpperCase()} - ${width} x ${height} ${unit}`;
                }
            }
            
            // Add basic shapes
            function addShape(type) {
                let shape;
                const scale = canvas.scale;
                const centerX = canvas.width / 2;
                const centerY = canvas.height / 2;

                if (!woodPatterns['birch']) {
                    const patternCanvas = createWoodPattern('birch');
                    woodPatterns['birch'] = new fabric.Pattern({
                        source: patternCanvas,
                        repeat: 'repeat'
                    });
                }

                switch(type) {
                    case 'rectangle':
                        shape = new fabric.Rect({
                            left: centerX,
                            top: centerY,
                            width: 100 * scale,
                            height: 60 * scale,
                            fill: woodPatterns['birch'],
                            stroke: '#5c3316',
                            strokeWidth: 0.1,
                            strokeUniform: true,
                            rx: 3 * scale,
                            ry: 3 * scale,
                            originX: 'center',
                            originY: 'center'
                        });
                        shape.realWidth = 100;
                        shape.realHeight = 60;
                        shape.realCornerRadius = 3;
                        shape.materialType = 'birch';
                        break;
                        
                    case 'circle':
                        shape = new fabric.Circle({
                            left: centerX,
                            top: centerY,
                            radius: 40 * scale,
                            fill: woodPatterns['birch'],
                            stroke: '#5c3316',
                            strokeWidth: 0.1,
                            strokeUniform: true,
                            originX: 'center',
                            originY: 'center'
                        });
                        shape.realRadius = 40;
                        shape.materialType = 'birch';
                        break;
                        
                    case 'ellipse':
                        shape = new fabric.Ellipse({
                            left: centerX,
                            top: centerY,
                            rx: 60 * scale,
                            ry: 40 * scale,
                            fill: woodPatterns['birch'],
                            stroke: '#5c3316',
                            strokeWidth: 0.1,
                            strokeUniform: true,
                            originX: 'center',
                            originY: 'center'
                        });
                        shape.realRx = 60;
                        shape.realRy = 40;
                        shape.materialType = 'birch';
                        break;
                        
                    case 'rectangle-outline':
                        shape = new fabric.Rect({
                            left: centerX,
                            top: centerY,
                            width: 100 * scale,
                            height: 60 * scale,
                            fill: 'transparent',
                            stroke: '#5c3316',
                            strokeWidth: 3,
                            strokeUniform: true,
                            rx: 3 * scale,
                            ry: 3 * scale,
                            originX: 'center',
                            originY: 'center'
                        });
                        shape.realWidth = 100;
                        shape.realHeight = 60;
                        shape.realCornerRadius = 3;
                        break;
                        
                    case 'circle-outline':
                        shape = new fabric.Circle({
                            left: centerX,
                            top: centerY,
                            radius: 40 * scale,
                            fill: 'transparent',
                            stroke: '#5c3316',
                            strokeWidth: 3,
                            strokeUniform: true,
                            originX: 'center',
                            originY: 'center'
                        });
                        shape.realRadius = 40;
                        break;
                        
                    case 'ellipse-outline':
                        shape = new fabric.Ellipse({
                            left: centerX,
                            top: centerY,
                            rx: 60 * scale,
                            ry: 40 * scale,
                            fill: 'transparent',
                            stroke: '#5c3316',
                            strokeWidth: 3,
                            strokeUniform: true,
                            originX: 'center',
                            originY: 'center'
                        });
                        shape.realRx = 60;
                        shape.realRy = 40;
                        break;
                }
                
                shape.shapeType = type;
                // Default: 'color'. Cases that set their own materialType (e.g. circle/ellipse → 'birch')
                // must do so before this line, since this guard does not overwrite existing values.
                if (!shape.materialType) {
                    shape.materialType = 'color';
                }
                shape.setCoords(); // Ensure coordinates are set
                canvas.add(shape);
                canvas.setActiveObject(shape);
                canvas.requestRenderAll();
            }
            
            // Country search: datalist is filled on first focus (triggers the
            // dataset fetch); a prefetch failure only warns — the alert path
            // belongs to actual add clicks.
            let countrySearchPopulated = false;
            function populateCountrySearch() {
                if (countrySearchPopulated) return;
                getCountryNames().then(names => {
                    const dl = document.getElementById('countrySearchList');
                    dl.innerHTML = '';
                    names.forEach(n => {
                        const o = document.createElement('option');
                        o.value = n;
                        dl.appendChild(o);
                    });
                    countrySearchPopulated = true;
                }).catch(err => console.warn('Country list prefetch failed', err));
            }
            function addSearchedCountry(outline) {
                const input = document.getElementById('countrySearchInput');
                const name = input.value.trim();
                if (!name) return;
                if (outline) { addCountryOutline(name); } else { addCountry(name); }
            }

            // Add country shape (solid brown fill)
            function addCountry(country) {
                if (regionMapDef(country)) return addRegionMap(country, false);
                return getCountryPathData(country).then(pathData => {
                    if (!pathData) return;
                    const scale = canvas.scale;
                    const centerX = canvas.width / 2;
                    const centerY = canvas.height / 2;
                    fabric.loadSVGFromString(`<svg><path d="${pathData}" /></svg>`, function(objects, options) {
                        const shape = fabric.util.groupSVGElements(objects, options);
                        shape.set({
                            left: centerX,
                            top: centerY,
                            fill: '#5c3316',
                            stroke: '#5c3316',
                            strokeWidth: 0.1,
                            scaleX: scale,
                            scaleY: scale,
                            strokeUniform: true,
                            originX: 'center',
                            originY: 'center'
                        });
                        shape.shapeType = 'country';
                        shape.countryName = countrySlug(country);
                        shape.materialType = 'color'; // Set default material type
                        shape.realWidth = shape.width;
                        shape.realHeight = shape.height;
                        shape.setCoords();
                        canvas.add(shape);
                        canvas.setActiveObject(shape);
                        canvas.requestRenderAll();
                    });
                }).catch(err => {
                    console.error('addCountry failed', err);
                    alert('Could not load country shapes — please check your connection and try again.');
                });
            }

            // Add country outline (transparent fill, blue stroke)
            function addCountryOutline(country) {
                if (regionMapDef(country)) return addRegionMap(country, true);
                return getCountryPathData(country).then(pathData => {
                    if (!pathData) return;
                    const scale = canvas.scale;
                    const centerX = canvas.width / 2;
                    const centerY = canvas.height / 2;
                    fabric.loadSVGFromString(`<svg><path d="${pathData}" /></svg>`, function(objects, options) {
                        const shape = fabric.util.groupSVGElements(objects, options);
                        shape.set({
                            left: centerX,
                            top: centerY,
                            fill: 'transparent',
                            stroke: '#0000FF',
                            strokeWidth: 0.5,
                            scaleX: scale,
                            scaleY: scale,
                            strokeUniform: true,
                            originX: 'center',
                            originY: 'center'
                        });
                        shape.shapeType = 'country';
                        shape.countryName = countrySlug(country);
                        shape.materialType = 'color';
                        shape.realWidth = shape.width;
                        shape.realHeight = shape.height;
                        shape.setCoords();
                        canvas.add(shape);
                        canvas.setActiveObject(shape);
                        canvas.requestRenderAll();
                    });
                }).catch(err => {
                    console.error('addCountryOutline failed', err);
                    alert('Could not load country shapes — please check your connection and try again.');
                });
            }

            // Add currency coins
            function addCurrency(currency) {
                const scale = canvas.scale;
                
                if (currency === 'euro') {
                    // Euro coin specifications: [value, diameter in mm]
                    const coins = [
                        { value: '0.01 €', diameter: 16.4 },
                        { value: '0.02 €', diameter: 18.9 },
                        { value: '0.05 €', diameter: 21.4 },
                        { value: '0.10 €', diameter: 19.9 },
                        { value: '0.20 €', diameter: 22.4 },
                        { value: '0.50 €', diameter: 24.4 },
                        { value: '1 €', diameter: 23.4 },
                        { value: '2 €', diameter: 25.75 }
                    ];
                    
                    // Starting position and spacing - center of canvas
                    let spacingX = 35; // mm between coin centers horizontally
                    let spacingY = 35; // mm between coin centers vertically
                    let coinsPerRow = 4;
                    // Calculate grid size: 4 coins = 3 gaps = 105mm width, 2 rows = 1 gap = 35mm height
                    let startX = canvas.width / 2 - (spacingX * (coinsPerRow - 1) / 2) * scale;
                    let startY = canvas.height / 2 - (spacingY * 0.5) * scale;
                    
                    coins.forEach((coin, index) => {
                        const row = Math.floor(index / coinsPerRow);
                        const col = index % coinsPerRow;
                        
                        // Calculate position (startX and startY are already in pixels)
                        const x = startX + col * spacingX * scale;
                        const y = startY + row * spacingY * scale;
                        const radius = (coin.diameter / 2) * scale;
                        
                        // Create circle
                        const circle = new fabric.Circle({
                            radius: radius,
                            fill: '#ffffff', // White canvas background color
                            stroke: '#5c3316',
                            strokeWidth: 0.1,
                            strokeUniform: true,
                            originX: 'center',
                            originY: 'center'
                        });
                        
                        // Create text label
                        const text = new fabric.Text(coin.value, {
                            fontSize: 5 * scale,
                            fill: '#000000',
                            fontFamily: 'Roboto',
                            fontWeight: 'bold',
                            originX: 'center',
                            originY: 'center'
                        });
                        
                        // Group circle and text together
                        const group = new fabric.Group([circle, text], {
                            left: x,
                            top: y,
                            originX: 'center',
                            originY: 'center'
                        });
                        
                        group.shapeType = 'currency';
                        group.currencyType = currency;
                        group.coinValue = coin.value;
                        group.realDiameter = coin.diameter;
                        group.setCoords();
                        
                        canvas.add(group);
                    });
                    
                    canvas.requestRenderAll();
                } else if (currency === 'dollar') {
                    // US Dollar coin specifications: [value, diameter in mm]
                    const coins = [
                        { value: '1 ¢', diameter: 19.25 },
                        { value: '5 ¢', diameter: 21.36 },
                        { value: '10 ¢', diameter: 18.06 },
                        { value: '25 ¢', diameter: 24.41 },
                        { value: '50 ¢', diameter: 30.76 },
                        { value: '$ 1', diameter: 26.65 }
                    ];
                    
                    // Starting position and spacing - center of canvas
                    let spacingX = 35; // mm between coin centers horizontally
                    let spacingY = 35; // mm between coin centers vertically
                    let coinsPerRow = 3;
                    // Calculate grid size: 3 coins = 2 gaps = 70mm width, 2 rows = 1 gap = 35mm height
                    let startX = canvas.width / 2 - (spacingX * (coinsPerRow - 1) / 2) * scale;
                    let startY = canvas.height / 2 - (spacingY * 0.5) * scale;
                    
                    coins.forEach((coin, index) => {
                        const row = Math.floor(index / coinsPerRow);
                        const col = index % coinsPerRow;
                        
                        // Calculate position (startX and startY are already in pixels)
                        const x = startX + col * spacingX * scale;
                        const y = startY + row * spacingY * scale;
                        const radius = (coin.diameter / 2) * scale;
                        
                        // Create circle
                        const circle = new fabric.Circle({
                            radius: radius,
                            fill: '#ffffff', // White canvas background color
                            stroke: '#5c3316',
                            strokeWidth: 0.1,
                            strokeUniform: true,
                            originX: 'center',
                            originY: 'center'
                        });
                        
                        // Create text label
                        const text = new fabric.Text(coin.value, {
                            fontSize: 5 * scale,
                            fill: '#000000',
                            fontFamily: 'Roboto',
                            fontWeight: 'bold',
                            originX: 'center',
                            originY: 'center'
                        });
                        
                        // Group circle and text together
                        const group = new fabric.Group([circle, text], {
                            left: x,
                            top: y,
                            originX: 'center',
                            originY: 'center'
                        });
                        
                        group.shapeType = 'currency';
                        group.currencyType = currency;
                        group.coinValue = coin.value;
                        group.realDiameter = coin.diameter;
                        group.setCoords();
                        
                        canvas.add(group);
                    });
                    
                    canvas.requestRenderAll();
                } else if (currency === 'pound') {
                    // UK Pound coin specifications: [value, diameter in mm, isCircular]
                    const coins = [
                        { value: '1p', diameter: 20.47, isCircular: true },
                        { value: '2p', diameter: 26.06, isCircular: true },
                        { value: '5p', diameter: 18.15, isCircular: true },
                        { value: '10p', diameter: 24.65, isCircular: true },
                        { value: '20p', diameter: 21.55, isCircular: false, svgPath: 'M17.81 18.42 c0.01 -0.01 0.12 -0.08 0.12 -0.09 l0.05 -0.06 c0.03 -0.04 0.03 -0.04 0.07 -0.09 0.52 -0.64 2.00 -2.40 2.35 -3.15 0.19 -0.41 0.54 -1.12 0.67 -1.51 0.52 -1.58 -0.18 -5.09 -0.75 -6.58 -0.84 -2.25 -1.00 -2.48 -2.35 -3.71 -0.59 -0.42 -0.94 -0.66 -1.58 -1.01 l-2.31 -1.06 c-2.74 -1.06 -4.13 -1.17 -6.76 -0.03 -1.26 0.55 -2.16 1.07 -3.23 1.73 -2.32 1.44 -2.97 3.41 -3.77 6.60 -0.30 3.59 -0.33 4.76 2.11 7.74 1.45 1.77 2.90 3.66 5.24 3.93 2.44 0.29 2.83 0.20 5.00 0.07 1.84 -0.11 2.56 -0.22 3.84 -1.46 0.26 -0.25 0.46 -0.43 0.67 -0.65 0.24 -0.25 0.45 -0.42 0.63 -0.69' }, // Placeholder heptagon
                        { value: '50p', diameter: 27.45, isCircular: false, svgPath: 'M23.90 4.81 l-3.12 -1.89 c-1.27 -0.77 -5.67 -2.92 -7.31 -2.61 -3.35 0.63 -7.38 2.75 -10.11 4.93 -0.84 0.67 -1.10 2.56 -1.64 3.47 l-0.94 3.24 c-0.10 0.62 -0.20 1.13 -0.27 1.78 -0.32 2.98 -0.51 3.16 0.66 5.15 1.23 2.08 2.87 4.15 4.58 5.89 1.52 1.30 1.90 1.88 4.04 2.12 1.37 0.16 2.48 0.26 3.57 0.28 l0.85 0.00 c1.04 -0.02 2.12 -0.12 3.45 -0.33 1.91 -0.30 1.72 -0.24 2.92 -1.27 2.65 -2.27 4.05 -4.02 5.80 -6.98 1.13 -1.90 0.80 -2.35 0.48 -5.27 -0.38 -2.29 -1.31 -6.73 -2.96 -8.51 z' }, // Placeholder heptagon
                        { value: '1£', diameter: 23.18, isCircular: true },
                        { value: '2£', diameter: 28.55, isCircular: true }
                    ];
                    
                    // Starting position and spacing - center of canvas
                    let spacingX = 35; // mm between coin centers horizontally
                    let spacingY = 35; // mm between coin centers vertically
                    let coinsPerRow = 4;
                    // Calculate grid size: 4 coins = 3 gaps = 105mm width, 2 rows = 1 gap = 35mm height
                    let startX = canvas.width / 2 - (spacingX * (coinsPerRow - 1) / 2) * scale;
                    let startY = canvas.height / 2 - (spacingY * 0.5) * scale;
                    
                    coins.forEach((coin, index) => {
                        const row = Math.floor(index / coinsPerRow);
                        const col = index % coinsPerRow;
                        
                        // Calculate position (startX and startY are already in pixels)
                        const x = startX + col * spacingX * scale;
                        const y = startY + row * spacingY * scale;
                        
                        let shape;
                        
                        if (coin.isCircular) {
                            const radius = (coin.diameter / 2) * scale;
                            // Create circle
                            shape = new fabric.Circle({
                                radius: radius,
                                fill: '#ffffff', // White canvas background color
                                stroke: '#5c3316',
                                strokeWidth: 0.1,
                                strokeUniform: true,
                                originX: 'center',
                                originY: 'center'
                            });
                        } else {
                            // Create shape from SVG path (for 20p and 50p)
                            const scaledPath = coin.svgPath.replace(/[-\d.]+/g, (match) => {
                                return parseFloat(match) * scale;
                            });
                            shape = new fabric.Path(scaledPath, {
                                fill: '#ffffff',
                                fillRule: 'nonzero',
                                stroke: '#5c3316',
                                strokeWidth: 0.1,
                                strokeUniform: true,
                                left: 0,
                                top: 0
                            });
                            
                            // Center the path at (0,0) for proper alignment with text
                            const pathBounds = shape.getBoundingRect();
                            shape.set({
                                left: -pathBounds.width / 2 - pathBounds.left,
                                top: -pathBounds.height / 2 - pathBounds.top
                            });
                        }
                        
                        // Create text label
                        const text = new fabric.Text(coin.value, {
                            fontSize: 5 * scale,
                            fill: '#000000',
                            fontFamily: 'Roboto',
                            fontWeight: 'bold',
                            originX: 'center',
                            originY: 'center'
                        });
                        
                        // Group shape and text together
                        const group = new fabric.Group([shape, text], {
                            left: x,
                            top: y,
                            originX: 'center',
                            originY: 'center'
                        });
                        
                        group.shapeType = 'currency';
                        group.currencyType = currency;
                        group.coinValue = coin.value;
                        group.realDiameter = coin.diameter;
                        group.setCoords();
                        
                        canvas.add(group);
                    });
                    
                    canvas.requestRenderAll();
                }
            }
            
            // Add single coin
        function addSingleCoin(value, diameter) {
            const scale = canvas.scale;
            
            // Default position - center of canvas
            const x = canvas.width / 2;
            const y = canvas.height / 2;
                const radius = (diameter / 2) * scale;
                
                // Determine currency type and color based on value
                const isDollar = value.includes('¢') || value.includes('$');
                const isPound = value.includes('p') || value.includes('£');
                const isEuro = value.includes('€');
                
                let coinColor, currencyType;
                if (isDollar) {
                    coinColor = '#ffffff'; // White canvas background color
                    currencyType = 'dollar';
                } else if (isPound) {
                    coinColor = '#ffffff'; // White canvas background color
                    currencyType = 'pound';
                } else {
                    coinColor = '#ffffff'; // White canvas background color
                    currencyType = 'euro';
                }
                
                // Check if this is a special non-circular coin (20p or 50p)
                const isSpecialCoin = value === '20p' || value === '50p';
                let shape;
                
                if (isSpecialCoin) {
                    // Create shape from SVG path (for 20p and 50p)
                    const svgPath = value === '20p' 
                        ? 'M17.81 18.42 c0.01 -0.01 0.12 -0.08 0.12 -0.09 l0.05 -0.06 c0.03 -0.04 0.03 -0.04 0.07 -0.09 0.52 -0.64 2.00 -2.40 2.35 -3.15 0.19 -0.41 0.54 -1.12 0.67 -1.51 0.52 -1.58 -0.18 -5.09 -0.75 -6.58 -0.84 -2.25 -1.00 -2.48 -2.35 -3.71 -0.59 -0.42 -0.94 -0.66 -1.58 -1.01 l-2.31 -1.06 c-2.74 -1.06 -4.13 -1.17 -6.76 -0.03 -1.26 0.55 -2.16 1.07 -3.23 1.73 -2.32 1.44 -2.97 3.41 -3.77 6.60 -0.30 3.59 -0.33 4.76 2.11 7.74 1.45 1.77 2.90 3.66 5.24 3.93 2.44 0.29 2.83 0.20 5.00 0.07 1.84 -0.11 2.56 -0.22 3.84 -1.46 0.26 -0.25 0.46 -0.43 0.67 -0.65 0.24 -0.25 0.45 -0.42 0.63 -0.69'  // Placeholder heptagon for 20p
                        : 'M23.90 4.81 l-3.12 -1.89 c-1.27 -0.77 -5.67 -2.92 -7.31 -2.61 -3.35 0.63 -7.38 2.75 -10.11 4.93 -0.84 0.67 -1.10 2.56 -1.64 3.47 l-0.94 3.24 c-0.10 0.62 -0.20 1.13 -0.27 1.78 -0.32 2.98 -0.51 3.16 0.66 5.15 1.23 2.08 2.87 4.15 4.58 5.89 1.52 1.30 1.90 1.88 4.04 2.12 1.37 0.16 2.48 0.26 3.57 0.28 l0.85 0.00 c1.04 -0.02 2.12 -0.12 3.45 -0.33 1.91 -0.30 1.72 -0.24 2.92 -1.27 2.65 -2.27 4.05 -4.02 5.80 -6.98 1.13 -1.90 0.80 -2.35 0.48 -5.27 -0.38 -2.29 -1.31 -6.73 -2.96 -8.51 z';        // 50p coin path
                    
                    const scaledPath = svgPath.replace(/[-\d.]+/g, (match) => {
                        return parseFloat(match) * scale;
                    });
                    
                    shape = new fabric.Path(scaledPath, {
                        fill: coinColor,
                        fillRule: 'nonzero',
                        stroke: '#5c3316',
                        strokeWidth: 0.1,
                        strokeUniform: true,
                        left: 0,
                        top: 0
                    });
                    
                    // Center the path at (0,0) for proper alignment with text
                    const pathBounds = shape.getBoundingRect();
                    shape.set({
                        left: -pathBounds.width / 2 - pathBounds.left,
                        top: -pathBounds.height / 2 - pathBounds.top
                    });
                } else {
                    // Create circle for regular coins
                    shape = new fabric.Circle({
                        radius: radius,
                        fill: coinColor,
                        stroke: '#5c3316',
                        strokeWidth: 0.1,
                        strokeUniform: true,
                        originX: 'center',
                        originY: 'center'
                    });
                }
                
                // Create text label
                const text = new fabric.Text(value, {
                    fontSize: 5 * scale,
                    fill: '#000000',
                    fontFamily: 'Roboto',
                    fontWeight: 'bold',
                    originX: 'center',
                    originY: 'center'
                });
                
                // Group shape and text together
                const group = new fabric.Group([shape, text], {
                    left: x,
                    top: y,
                    originX: 'center',
                    originY: 'center'
                });
                
                group.shapeType = 'currency';
                group.materialType = 'color'; // Set default material type
                group.currencyType = currencyType;
                group.coinValue = value;
                group.realDiameter = diameter;
                group.setCoords();
                
                canvas.add(group);
                canvas.setActiveObject(group);
                canvas.requestRenderAll();
            }
            
        // Add template
        function addTemplate(templateType) {
            const scale = canvas.scale;
            const elements = [];
            const baseX = canvas.width / 2; // Center position for template
            const baseY = canvas.height / 2;
                
            if (templateType === 'germany-euro') {
                // Template 1: Germany Euro Coins
                // 136x74mm rectangle with 5mm corners
                // Generate birch wood pattern if not cached
                if (!woodPatterns['birch']) {
                    const patternCanvas = createWoodPattern('birch');
                    woodPatterns['birch'] = new fabric.Pattern({
                        source: patternCanvas,
                        repeat: 'repeat'
                    });
                }
                
                const outerRect = new fabric.Rect({
                    left: baseX,
                    top: baseY,
                    width: 136 * scale,
                    height: 74 * scale,
                    fill: woodPatterns['birch'],
                    stroke: '#5c3316',
                    strokeWidth: 0.1,
                    strokeUniform: true,
                    rx: 5 * scale,
                    ry: 5 * scale,
                    originX: 'center',
                    originY: 'center'
                });
                outerRect.shapeType = 'rectangle';
                outerRect.materialType = 'birch'; // Set to birch plywood
                outerRect.realWidth = 136;
                outerRect.realHeight = 74;
                outerRect.realCornerRadius = 5;
                elements.push(outerRect);
                
                // Inner rectangle (2mm offset from all sides, 3mm line, no fill)
                // Centered at same point as outer rectangle, dimensions adjusted for 2mm gap
                const innerRect = new fabric.Rect({
                    left: baseX,
                    top: baseY,
                    width: 132 * scale,  // 136 - (2 * 2) = 132
                    height: 70 * scale,   // 74 - (2 * 2) = 70
                    fill: 'transparent',
                    stroke: '#5c3316',
                    strokeWidth: 2,
                    strokeUniform: true,
                    rx: 4 * scale,
                    ry: 4 * scale,
                    originX: 'center',
                    originY: 'center'
                });
                innerRect.shapeType = 'rectangle';
                innerRect.materialType = 'color'; // Set default material type
                innerRect.realWidth = 132;
                innerRect.realHeight = 70;
                innerRect.realCornerRadius = 4;
                elements.push(innerRect);
                    
                    // Euro coins (8 coins in 2 rows of 4)
                    const euroCoins = [
                        { value: '2.00 €', diameter: 25.75 },
                        { value: '1.00 €', diameter: 23.25 },
                        { value: '0.50 €', diameter: 24.25 },
                        { value: '0.20 €', diameter: 22.25 },
                        { value: '0.10 €', diameter: 19.75 },
                        { value: '0.05 €', diameter: 21.25 },
                        { value: '0.02 €', diameter: 18.75 },
                        { value: '0.01 €', diameter: 16.4 }
                    ];
                    
                const coinSpacingX = 30 * scale;
                const coinSpacingY = 27 * scale; // Increased spacing to move second row 5mm lower
                const startX = baseX - (coinSpacingX * 1.5); // Center 4 coins horizontally
                const startY = baseY - 17 * scale; // Position from top (37mm to center - 20mm from top = -17mm)
                    
                    euroCoins.forEach((coin, index) => {
                        const row = Math.floor(index / 4);
                        const col = index % 4;
                        const radius = (coin.diameter / 2) * scale;
                        
                        const coinCircle = new fabric.Circle({
                            radius: radius,
                            fill: '#ffffff',
                            stroke: '#5c3316',
                            strokeWidth: 0.1,
                            strokeUniform: true,
                            left: startX + (col * coinSpacingX),
                            top: startY + (row * coinSpacingY),
                            originX: 'center',
                            originY: 'center'
                        });
                        coinCircle.shapeType = 'circle';
                        coinCircle.materialType = 'color'; // Set default material type
                        coinCircle.realRadius = coin.diameter / 2;
                        
                        const coinText = new fabric.Text(coin.value, {
                            fontSize: 5 * scale,
                            fill: '#000000', // Black text for coins
                            fontFamily: 'Roboto',
                            fontWeight: 'bold',
                            left: startX + (col * coinSpacingX),
                            top: startY + (row * coinSpacingY),
                            originX: 'center',
                            originY: 'center'
                        });
                        coinText.shapeType = 'text';
                        coinText.materialType = 'color'; // Set default material type
                        coinText.realFontSize = 5;
                        
                        // Group each coin with its text
                        const coinGroup = new fabric.Group([coinCircle, coinText], {
                            left: startX + (col * coinSpacingX),
                            top: startY + (row * coinSpacingY),
                            originX: 'center',
                            originY: 'center'
                        });
                        coinGroup.shapeType = 'currency';
                        coinGroup.materialType = 'color'; // Set default material type
                        coinGroup.currencyType = 'euro';
                        coinGroup.coinValue = coin.value;
                        coinGroup.realDiameter = coin.diameter;
                        
                        elements.push(coinGroup);
                    });
                    
                // Text "Germany" at bottom center
                const countryText = new fabric.Text('Germany', {
                    fontSize: 5 * scale,
                    fill: '#5c3316',
                    fontFamily: 'Josefin Sans',
                    fontWeight: 'bold',
                    left: baseX,
                    top: baseY + 28 * scale, // Moved 2mm higher
                    originX: 'center',
                    originY: 'center'
                });
                countryText.shapeType = 'text';
                countryText.materialType = 'color'; // Set default material type
                countryText.realFontSize = 5;
                elements.push(countryText);
                    
                } else if (templateType === 'uk-coins') {
                    // Template 2: United Kingdom
                    // Outer circle (133mm diameter)
                    // Generate birch wood pattern if not cached
                    if (!woodPatterns['birch']) {
                        const patternCanvas = createWoodPattern('birch');
                        woodPatterns['birch'] = new fabric.Pattern({
                            source: patternCanvas,
                            repeat: 'repeat'
                        });
                    }
                    
                    const outerCircle = new fabric.Circle({
                        radius: (133 / 2) * scale,
                        fill: woodPatterns['birch'],
                        stroke: '#5c3316',
                        strokeWidth: 0.1,
                        strokeUniform: true,
                        left: baseX,
                        top: baseY,
                        originX: 'center',
                        originY: 'center'
                    });
                    // Inner circle outline (2mm offset, 2mm thickness, no fill)
                    const innerCircle = new fabric.Circle({
                        radius: ((133 / 2) - 2) * scale,
                        fill: 'transparent',
                        stroke: '#5c3316',
                        strokeWidth: 2,
                        strokeUniform: true,
                        left: baseX,
                        top: baseY,
                        originX: 'center',
                        originY: 'center'
                    });

                    // Set properties on individual circles before grouping
                    outerCircle.shapeType = 'circle';
                    outerCircle.materialType = 'birch';
                    innerCircle.shapeType = 'circle';
                    innerCircle.materialType = 'color';

                    // Both circles share the same centre (baseX, baseY) so Fabric computes child offsets as
                    // (0,0) relative to the group centre — visually correct. If either circle's position ever
                    // differs from baseX/baseY, the group layout will need to be revised.
                    const circleGroup = new fabric.Group([outerCircle, innerCircle], {
                        left: baseX,
                        top: baseY,
                        originX: 'center',
                        originY: 'center'
                    });
                    circleGroup.shapeType = 'circle';
                    circleGroup.materialType = 'birch';
                    circleGroup.realRadius = 133 / 2;
                    elements.push(circleGroup);
                    
                    // UK outline (scaled down) — generated at runtime; on fetch
                    // failure the template degrades to its coins-only branch.
                    getCountryPathData('uk').then(ukPathData => {
                        if (!ukPathData) { addUKCoinsToTemplate(); return; }
                        fabric.loadSVGFromString(`<svg><path d="${ukPathData}" /></svg>`, function(objects, options) {
                            const ukShape = fabric.util.groupSVGElements(objects, options);
                            ukShape.set({
                                fill: '#5c3316',
                                stroke: '#5c3316',
                                strokeWidth: 0.1,
                                scaleX: scale * 0.525, // 63mm target / 120-unit fit box
                                scaleY: scale * 0.525,
                                left: baseX - 3 * scale, // UK map centred at X ≈ 192 mm on the default canvas
                                top: baseY - 4,
                                originX: 'center',
                                originY: 'center'
                            });
                            ukShape.shapeType = 'country';
                            ukShape.materialType = 'color'; // Set default material type
                            ukShape.countryName = 'uk';
                            elements.push(ukShape);

                            // Add UK coins arranged in circular fashion
                            addUKCoinsToTemplate();
                        });
                    }).catch(err => {
                        console.warn('UK outline unavailable — template degrades to coins-only', err);
                        addUKCoinsToTemplate();
                    });
                    
                    function addUKCoinsToTemplate() {
                        const ukCoins = [
                            { value: '1p', diameter: 20.47 },
                            { value: '2p', diameter: 26.06 },
                            { value: '5p', diameter: 18.15 },
                            { value: '10p', diameter: 24.65 },
                            { value: '20p', diameter: 21.55 },
                            { value: '50p', diameter: 27.45 },
                            { value: '1£', diameter: 23.18 },
                            { value: '2£', diameter: 28.55 }
                        ];
                        
                        const coinRadius = 45 * scale; // Radius of coin circle placement
                        const angleStep = (2 * Math.PI) / ukCoins.length;
                        const rotationOffset = (20 * Math.PI) / 180; // 20 degrees in radians
                        
                        ukCoins.forEach((coin, index) => {
                            const angle = (index * angleStep) - (Math.PI / 2) + rotationOffset; // Start at top, rotated by 20 degrees
                            const x = baseX + Math.cos(angle) * coinRadius;
                            const y = baseY + Math.sin(angle) * coinRadius;
                            const radius = (coin.diameter / 2) * scale;
                            
                            // Check for special coins (20p, 50p)
                            const isSpecialCoin = coin.value === '20p' || coin.value === '50p';
                            let coinShape;
                            
                            if (isSpecialCoin) {
                                const svgPath = coin.value === '20p' 
                                    ? 'M17.81 18.42 c0.01 -0.01 0.12 -0.08 0.12 -0.09 l0.05 -0.06 c0.03 -0.04 0.03 -0.04 0.07 -0.09 0.52 -0.64 2.00 -2.40 2.35 -3.15 0.19 -0.41 0.54 -1.12 0.67 -1.51 0.52 -1.58 -0.18 -5.09 -0.75 -6.58 -0.84 -2.25 -1.00 -2.48 -2.35 -3.71 -0.59 -0.42 -0.94 -0.66 -1.58 -1.01 l-2.31 -1.06 c-2.74 -1.06 -4.13 -1.17 -6.76 -0.03 -1.26 0.55 -2.16 1.07 -3.23 1.73 -2.32 1.44 -2.97 3.41 -3.77 6.60 -0.30 3.59 -0.33 4.76 2.11 7.74 1.45 1.77 2.90 3.66 5.24 3.93 2.44 0.29 2.83 0.20 5.00 0.07 1.84 -0.11 2.56 -0.22 3.84 -1.46 0.26 -0.25 0.46 -0.43 0.67 -0.65 0.24 -0.25 0.45 -0.42 0.63 -0.69'
                                    : 'M23.90 4.81 l-3.12 -1.89 c-1.27 -0.77 -5.67 -2.92 -7.31 -2.61 -3.35 0.63 -7.38 2.75 -10.11 4.93 -0.84 0.67 -1.10 2.56 -1.64 3.47 l-0.94 3.24 c-0.10 0.62 -0.20 1.13 -0.27 1.78 -0.32 2.98 -0.51 3.16 0.66 5.15 1.23 2.08 2.87 4.15 4.58 5.89 1.52 1.30 1.90 1.88 4.04 2.12 1.37 0.16 2.48 0.26 3.57 0.28 l0.85 0.00 c1.04 -0.02 2.12 -0.12 3.45 -0.33 1.91 -0.30 1.72 -0.24 2.92 -1.27 2.65 -2.27 4.05 -4.02 5.80 -6.98 1.13 -1.90 0.80 -2.35 0.48 -5.27 -0.38 -2.29 -1.31 -6.73 -2.96 -8.51 z';
                                
                                const scaledPath = svgPath.replace(/[-\d.]+/g, (match) => {
                                    return parseFloat(match) * scale * 0.8;
                                });
                                
                                coinShape = new fabric.Path(scaledPath, {
                                    fill: '#ffffff',
                                    fillRule: 'nonzero',
                                    stroke: '#5c3316',
                                    strokeWidth: 0.1,
                                    strokeUniform: true,
                                    left: 0,
                                    top: 0,
                                    originX: 'center',
                                    originY: 'center'
                                });
                            } else {
                                coinShape = new fabric.Circle({
                                    radius: radius,
                                    fill: '#ffffff',
                                    stroke: '#5c3316',
                                    strokeWidth: 0.1,
                                    strokeUniform: true,
                                    left: 0,
                                    top: 0,
                                    originX: 'center',
                                    originY: 'center'
                                });
                                coinShape.shapeType = 'circle';
                                coinShape.materialType = 'color'; // Set default material type
                                coinShape.realRadius = coin.diameter / 2;
                            }
                            
                            const coinText = new fabric.Text(coin.value, {
                                fontSize: 5 * scale,
                                fill: '#000000', // Black text for coins
                                fontFamily: 'Roboto',
                                fontWeight: 'bold',
                                left: 0,
                                top: 0,
                                originX: 'center',
                                originY: 'center'
                            });
                            coinText.shapeType = 'text';
                            coinText.materialType = 'color'; // Set default material type
                            coinText.realFontSize = 5;
                            
                            // Group each coin with its text
                            const coinGroup = new fabric.Group([coinShape, coinText], {
                                left: x,
                                top: y,
                                originX: 'center',
                                originY: 'center'
                            });
                            coinGroup.shapeType = 'currency';
                            coinGroup.materialType = 'color'; // Set default material type
                            coinGroup.currencyType = 'pound';
                            coinGroup.coinValue = coin.value;
                            coinGroup.realDiameter = coin.diameter;
                            
                            elements.push(coinGroup);
                        });
                        
                        // Text "United Kingdom" at top center inside the circle
                        const countryText = new fabric.Text('United Kingdom', {
                            fontSize: 3.5 * scale,
                            fill: '#5c3316',
                            fontFamily: 'Josefin Sans',
                            fontWeight: 'bold',
                            left: baseX,
                            top: baseY - 58 * scale, // 8mm higher than before
                            originX: 'center',
                            originY: 'center'
                        });
                        countryText.shapeType = 'text';
                        countryText.materialType = 'color'; // Set default material type
                        countryText.realFontSize = 4;
                        elements.push(countryText);
                        
                        // Add all elements to canvas and select them
                        addElementsToCanvas();
                    }
                    
                    function addElementsToCanvas() {
                        // Add all elements to canvas
                        elements.forEach(element => {
                            element.setCoords();
                            canvas.add(element);
                        });
                        
                        // Create multi-selection with all added elements
                        const selection = new fabric.ActiveSelection(elements, {
                            canvas: canvas
                        });
                        canvas.setActiveObject(selection);
                        canvas.requestRenderAll();
                        saveState();
                    }
                    
                    return; // Exit early for UK template due to async loading
                } else if (templateType === 'memories') {
                // Template 3: Precious Memories
                // Rectangle 156x185mm (longer edge vertical, increased to fit 4 rows)
                const rectHeight = 180;
                // Generate birch wood pattern if not cached
                if (!woodPatterns['birch']) {
                    const patternCanvas = createWoodPattern('birch');
                    woodPatterns['birch'] = new fabric.Pattern({
                        source: patternCanvas,
                        repeat: 'repeat'
                    });
                }
                
                const outerRect = new fabric.Rect({
                    left: baseX,
                    top: baseY,
                    width: 156 * scale,
                    height: rectHeight * scale,
                    fill: woodPatterns['birch'],
                    stroke: '#5c3316',
                    strokeWidth: 0.1,
                    strokeUniform: true,
                    rx: 5 * scale,
                    ry: 5 * scale,
                    originX: 'center',
                    originY: 'center'
                });
                outerRect.shapeType = 'rectangle';
                outerRect.materialType = 'birch'; // Set to birch plywood
                outerRect.realWidth = 156;
                outerRect.realHeight = rectHeight;
                outerRect.realCornerRadius = 5;
                elements.push(outerRect);
                
                // Ellipses: 23x38mm (rx=11.5, ry=19)
                const ellipseWidth = 23;
                const ellipseHeight = 38;
                const margin = 5; // 5mm margin from edges
                const cols = 5; // Number of columns
                const rows = 4; // Number of rows (changed to 4)
                
                // Calculate equal spacing for horizontal distribution
                const availableWidth = 156 - (2 * margin); // 146mm
                const totalEllipseWidth = cols * ellipseWidth; // 115mm
                const totalGapSpace = availableWidth - totalEllipseWidth; // 31mm
                const spacingX = totalGapSpace / (cols - 1); // Equal spacing between ellipses
                
                // Calculate equal spacing for vertical distribution
                const textSpace = 15; // Space reserved for text at bottom
                const availableHeight = rectHeight - (2 * margin) - textSpace; // 155mm
                const totalEllipseHeight = rows * ellipseHeight; // 152mm
                const totalGapSpaceY = availableHeight - totalEllipseHeight; // 3mm
                const spacingY = totalGapSpaceY / (rows - 1) + 3; // Equal spacing between rows + 3mm extra
                
                // Starting position with 5mm margins
                const startX = baseX - (156 / 2) * scale + margin * scale + (ellipseWidth / 2) * scale;
                const startY = baseY - (rectHeight / 2) * scale + margin * scale + (ellipseHeight / 2) * scale;
                
                for (let row = 0; row < rows; row++) {
                    for (let col = 0; col < cols; col++) {
                        const ellipse = new fabric.Ellipse({
                            left: startX + col * (ellipseWidth + spacingX) * scale,
                            top: startY + row * (ellipseHeight + spacingY) * scale,
                            rx: (ellipseWidth / 2) * scale,
                            ry: (ellipseHeight / 2) * scale,
                            fill: '#ffffff',
                            stroke: '#5c3316',
                            strokeWidth: 0.1,
                            strokeUniform: true,
                            originX: 'center',
                            originY: 'center'
                        });
                        ellipse.shapeType = 'ellipse';
                        ellipse.materialType = 'color'; // Set default material type
                        ellipse.realRx = ellipseWidth / 2;
                        ellipse.realRy = ellipseHeight / 2;
                        // Part of the template, not a user addition — the step-8
                        // review counts these as penny slots, not generic shapes.
                        ellipse.isTemplateSlot = true;
                        elements.push(ellipse);
                    }
                }
                
                // Text "Precious memories" at bottom center (5mm height, close to bottom)
                const memoryText = new fabric.Text('Precious memories', {
                    fontSize: 5 * scale,
                    fill: '#5c3316',
                    fontFamily: 'Josefin Sans',
                    fontWeight: 'bold',
                    left: baseX,
                    top: baseY + (rectHeight / 2 - 6) * scale, // 6mm from bottom
                    originX: 'center',
                    originY: 'center'
                });
                memoryText.shapeType = 'text';
                memoryText.materialType = 'color'; // Set default material type
                memoryText.realFontSize = 5;
                elements.push(memoryText);
            }
                
                // Add all elements to canvas for Germany template
                elements.forEach(element => {
                    element.setCoords();
                    canvas.add(element);
                });
                
                // Create multi-selection with all added elements
                const selection = new fabric.ActiveSelection(elements, {
                    canvas: canvas
                });
                canvas.setActiveObject(selection);
                canvas.requestRenderAll();
                saveState();
            }
            
            // Add text
            function addText() {
                const scale = canvas.scale;
                const centerX = canvas.width / 2;
                const centerY = canvas.height / 2;
                const text = new fabric.IText('Double-click to edit', {
                    left: centerX,
                    top: centerY,
                    fontSize: 24 * scale,
                    fill: '#000000',
                    fontFamily: 'Roboto',
                    originX: 'center',
                    originY: 'center'
                });
                text.shapeType = 'text';
                text.materialType = 'color'; // Set default material type
                text.realFontSize = 24;
                text.setCoords();
                canvas.add(text);
                canvas.setActiveObject(text);
                canvas.requestRenderAll();
            }
            
            // Add image
            document.getElementById('imageUpload').addEventListener('change', function(e) {
                const file = e.target.files[0];
                if (file) {
                    const reader = new FileReader();
                    reader.onload = function(event) {
                        fabric.Image.fromURL(event.target.result, function(img) {
                            const scale = canvas.scale;
                            img.set({
                                left: 100,
                                top: 100,
                                scaleX: scale * 0.5,
                                scaleY: scale * 0.5
                            });
                            img.shapeType = 'image';
                            img.setCoords();
                            canvas.add(img);
                            canvas.setActiveObject(img);
                            canvas.requestRenderAll();
                        });
                    };
                    reader.readAsDataURL(file);
                }
                e.target.value = ''; // Reset input
            });
            
            // Import SVG file
            document.getElementById('fileImport').addEventListener('change', function(e) {
                const file = e.target.files[0];
                if (file) {
                    const fileName = file.name.toLowerCase();
                    const scale = canvas.scale;
                    
                    if (fileName.endsWith('.svg')) {
                        // Handle SVG import
                        const reader = new FileReader();
                        reader.onload = function(event) {
                            const svgString = event.target.result;
                            fabric.loadSVGFromString(svgString, function(objects, options) {
                                if (objects && objects.length > 0) {
                                    const importedObjects = [];
                                    
                                    // Add each object separately (not grouped), PRESERVING
                                    // the file's own layout. The old code dropped every
                                    // element at (100,100)+index·10, which scrambled any
                                    // multi-element file (CorelDRAW/Illustrator exports) —
                                    // only single-path SVGs survived. Instead: scale each
                                    // element's position AND size by the same factor about
                                    // the SVG origin (relative geometry intact), then shift
                                    // the whole batch so its joint bounding box lands
                                    // centred on the canvas.
                                    //
                                    // Real-world sizing: CorelDRAW & friends declare a
                                    // physical page (width="120mm"), which fabric bakes
                                    // into the parsed coordinates at 96 dpi. Recover the
                                    // document's true mm width and map it to canvas px so
                                    // the file arrives at its declared size; without
                                    // physical units, one SVG user unit stays = 1 mm.
                                    let unitScale = scale;
                                    const rootTag = (svgString.match(/<svg[^>]*>/i) || [''])[0];
                                    const wAttr = /\bwidth\s*=\s*["']\s*([\d.eE+-]+)\s*(mm|cm|in|pt|pc)\s*["']/i.exec(rootTag);
                                    if (wAttr && options && options.width > 0) {
                                        const UNIT_MM = { mm: 1, cm: 10, in: 25.4, pt: 25.4 / 72, pc: 25.4 / 6 };
                                        const docMm = parseFloat(wAttr[1]) * UNIT_MM[wAttr[2].toLowerCase()];
                                        if (docMm > 0) unitScale = (docMm * scale) / options.width;
                                    }
                                    objects.forEach((obj) => {
                                        obj.set({
                                            left: (obj.left || 0) * unitScale,
                                            top: (obj.top || 0) * unitScale,
                                            scaleX: (obj.scaleX || 1) * unitScale,
                                            scaleY: (obj.scaleY || 1) * unitScale
                                        });
                                        obj.setCoords();
                                    });
                                    let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
                                    objects.forEach((obj) => {
                                        const b = obj.getBoundingRect(true, true);
                                        minX = Math.min(minX, b.left); minY = Math.min(minY, b.top);
                                        maxX = Math.max(maxX, b.left + b.width); maxY = Math.max(maxY, b.top + b.height);
                                    });
                                    const shiftX = canvas.width / 2 - (minX + maxX) / 2;
                                    const shiftY = canvas.height / 2 - (minY + maxY) / 2;
                                    objects.forEach((obj) => {
                                        obj.set({ left: obj.left + shiftX, top: obj.top + shiftY });
                                        obj.shapeType = 'imported';
                                        obj.setCoords();
                                        canvas.add(obj);
                                        importedObjects.push(obj);
                                    });
                                    
                                    // Select all imported objects
                                    if (importedObjects.length === 1) {
                                        canvas.setActiveObject(importedObjects[0]);
                                    } else {
                                        const selection = new fabric.ActiveSelection(importedObjects, {
                                            canvas: canvas
                                        });
                                        canvas.setActiveObject(selection);
                                    }
                                    
                                    canvas.requestRenderAll();
                                    saveState();
                                } else {
                                    alert('Error: Could not load SVG file. The file may be empty or invalid.');
                                }
                            });
                        };
                        reader.readAsText(file);
                    } else {
                        alert('Unsupported file format. Please select an SVG file.');
                    }
                }
                e.target.value = ''; // Reset input
            });
            
            // Zoom functions
            /* Toolbar zoom anchors on the coin holder's centre, so zooming in
               dives into the design and zooming out backs away from it —
               setZoom alone anchors at the screen origin and walked the design
               off toward a corner. Holder = the Coach-tracked holder when
               available, else the largest non-coin/non-fixture/non-text object
               (template boards included); with no holder at all, the view
               centre. If the holder's centre is off-screen the zoom recentres
               it, so zooming always converges on the design. */
            function zoomAboutHolder(zoom) {
                let holder = (typeof Coach !== 'undefined' && Coach.state) ? Coach.state.holderObj : null;
                if (!holder || canvas.getObjects().indexOf(holder) === -1) {
                    let bestA = -1;
                    holder = null;
                    canvas.getObjects().forEach(function(o) {
                        if (o.shapeType === 'currency' || o.shapeType === 'fixture' ||
                            o.type === 'text' || o.type === 'i-text') return;
                        const a = o.getScaledWidth() * o.getScaledHeight();
                        if (a > bestA) { bestA = a; holder = o; }
                    });
                }
                const vw = canvas.getWidth(), vh = canvas.getHeight();
                if (!holder) {
                    canvas.zoomToPoint(new fabric.Point(vw / 2, vh / 2), zoom);
                    canvas.requestRenderAll();
                    return;
                }
                const hr = holder.getBoundingRect(false, true); // screen coords
                const hx = hr.left + hr.width / 2, hy = hr.top + hr.height / 2;
                if (hx >= 0 && hx <= vw && hy >= 0 && hy <= vh) {
                    // Holder centre visible: keep it pinned while zooming.
                    canvas.zoomToPoint(new fabric.Point(hx, hy), zoom);
                } else {
                    // Holder centre off-screen: zoom AND recentre on it.
                    const ar = holder.getBoundingRect(true, true); // scene coords
                    const cx = ar.left + ar.width / 2, cy = ar.top + ar.height / 2;
                    canvas.setViewportTransform([zoom, 0, 0, zoom, vw / 2 - cx * zoom, vh / 2 - cy * zoom]);
                }
                canvas.requestRenderAll();
            }

            function zoomIn() {
                let zoom = canvas.getZoom();
                zoom *= 1.2;
                if (zoom > 5) zoom = 5;
                zoomAboutHolder(zoom);
            }

            function zoomOut() {
                let zoom = canvas.getZoom();
                zoom /= 1.2;
                if (zoom < 0.2) zoom = 0.2;
                zoomAboutHolder(zoom);
            }
            
            function resetZoom() {
                canvas.setZoom(1);
                canvas.viewportTransform = [1, 0, 0, 1, 0, 0];
                canvas.requestRenderAll();
            }
            
            // Update properties panel
            function updatePropertiesPanel() {
                const obj = canvas.getActiveObject();
                if (!obj) return;
                
                updateSelectionTools();
                
                const scale = canvas.scale;
                let unit = currentUnit;
                let conversionFactor = currentUnit === 'inch' ? mmToInch : 1;
                
                // Position
                document.getElementById('posX').value = ((obj.left / scale) * conversionFactor).toFixed(2);
                document.getElementById('posY').value = ((obj.top / scale) * conversionFactor).toFixed(2);
                
                // Dimensions
                if (obj.type === 'circle') {
                    document.getElementById('objWidth').value = ((obj.radius * 2 * obj.scaleX / scale) * conversionFactor).toFixed(2);
                    document.getElementById('objHeight').value = ((obj.radius * 2 * obj.scaleY / scale) * conversionFactor).toFixed(2);
                } else if (obj.type === 'ellipse') {
                    document.getElementById('objWidth').value = ((obj.rx * 2 * obj.scaleX / scale) * conversionFactor).toFixed(2);
                    document.getElementById('objHeight').value = ((obj.ry * 2 * obj.scaleY / scale) * conversionFactor).toFixed(2);
                } else if (obj.type === 'i-text' || obj.type === 'text') {
                    document.getElementById('objWidth').value = ((obj.width * obj.scaleX / scale) * conversionFactor).toFixed(2);
                    document.getElementById('objHeight').value = ((obj.height * obj.scaleY / scale) * conversionFactor).toFixed(2);
                } else {
                    document.getElementById('objWidth').value = ((obj.width * obj.scaleX / scale) * conversionFactor).toFixed(2);
                    document.getElementById('objHeight').value = ((obj.height * obj.scaleY / scale) * conversionFactor).toFixed(2);
                }
                
                // Rotation
                document.getElementById('objRotation').value = Math.round(obj.angle);
                
                // Stroke color - for groups, get stroke from first non-text object
                let strokeColor = obj.stroke || '#000000';
                let strokeWidth = obj.strokeWidth || 0.5;
                
                if (obj.type === 'group') {
                    // Find the first non-text object in the group
                    let found = false;
                    obj.forEachObject(function(innerObj) {
                        if (!found && innerObj.type !== 'text' && innerObj.type !== 'i-text') {
                            strokeColor = innerObj.stroke || '#000000';
                            strokeWidth = innerObj.strokeWidth || 0.5;
                            found = true;
                        }
                    });
                }
                
                document.getElementById('strokeColor').value = strokeColor;
                document.getElementById('strokeWidth').value = strokeWidth;
                
                // Material preset - hide for multiple selections
                if (obj.type === 'activeSelection') {
                    document.getElementById('materialPresetGroup').style.display = 'none';
                    // Show fill color controls for multiple selections (always solid color)
                    document.getElementById('fillColorGroup').style.display = 'block';
                } else {
                    document.getElementById('materialPresetGroup').style.display = 'block';
                    const materialType = obj.materialType || 'color';
                    document.getElementById('materialPreset').value = materialType;
                    
                    // Show/hide fill color controls based on material type
                    if (materialType === 'color') {
                        document.getElementById('fillColorGroup').style.display = 'block';
                    } else {
                        document.getElementById('fillColorGroup').style.display = 'none';
                    }
                }
                
                // Fill color - only set if fillColorGroup is visible (not wood material)
                if (document.getElementById('fillColorGroup').style.display !== 'none') {
                    let fillValue = obj.fill || '#ffffff';
                    
                    // For groups, get fill from first non-text object
                    if (obj.type === 'group') {
                        let found = false;
                        obj.forEachObject(function(innerObj) {
                            if (!found && innerObj.type !== 'text' && innerObj.type !== 'i-text') {
                                fillValue = innerObj.fill || '#ffffff';
                                found = true;
                            }
                        });
                    }
                    
                    // Set dropdown to closest match or default to white
                    const fillColorDropdown = document.getElementById('fillColor');
                    let foundMatch = false;
                    // Only process if fill is a string (not a Pattern object)
                    if (typeof fillValue === 'string') {
                        for (let i = 0; i < fillColorDropdown.options.length; i++) {
                            if (fillColorDropdown.options[i].value.toLowerCase() === fillValue.toLowerCase()) {
                                fillColorDropdown.value = fillColorDropdown.options[i].value;
                                foundMatch = true;
                                break;
                            }
                        }
                    }
                    if (!foundMatch) {
                        // Default to white if color not in list
                        fillColorDropdown.value = '#FFFFFF';
                    }
                }
                
                // Corner radius for rectangles
                if (obj.type === 'rect') {
                    document.getElementById('cornerRadiusGroup').style.display = 'block';
                    const currentRadius = rectSetRadius(obj);
                    document.getElementById('cornerRadius').value = ((currentRadius / scale) * conversionFactor).toFixed(2);
                } else {
                    document.getElementById('cornerRadiusGroup').style.display = 'none';
                }
                
                // Text properties
                if (obj.type === 'i-text' || obj.type === 'text') {
                    document.getElementById('textPropsGroup').style.display = 'block';
                    document.getElementById('fontFamily').value = obj.fontFamily || 'Roboto';
                    document.getElementById('fontSize').value = Math.round(obj.fontSize / scale);
                    // While a case transform is on the field shows the original
                    // casing, so edits keep the typed capitalisation.
                    const caseMode = textCaseOf(obj);
                    document.getElementById('textContent').value =
                        (caseMode !== 'none' && obj.capsSourceText !== undefined) ? obj.capsSourceText : obj.text;
                    document.querySelectorAll('#textCaseGroup button').forEach(function(b) {
                        b.classList.toggle('active', b.dataset.case === caseMode);
                    });
                    const spacingNow = Math.round(obj.charSpacing || 0);
                    document.getElementById('letterSpacing').value = spacingNow;
                    document.getElementById('letterSpacingVal').textContent = String(spacingNow);
                } else {
                    document.getElementById('textPropsGroup').style.display = 'none';
                }
                
                // Add change listeners
                addPropertyListeners();
            }
            
            function clearPropertiesPanel() {
                updateSelectionTools();
            }
            
            // Add property change listeners
            function addPropertyListeners() {
                const obj = canvas.getActiveObject();
                if (!obj) return;
                
                const scale = canvas.scale;
                let conversionFactor = currentUnit === 'inch' ? (1 / mmToInch) : 1;
                
                document.getElementById('posX').onchange = function() {
                    obj.set('left', parseFloat(this.value) * scale * conversionFactor);
                    obj.setCoords();
                    canvas.requestRenderAll();
                };
                
                document.getElementById('posY').onchange = function() {
                    obj.set('top', parseFloat(this.value) * scale * conversionFactor);
                    obj.setCoords();
                    canvas.requestRenderAll();
                };
                
                document.getElementById('objWidth').onchange = function() {
                    const newWidth = parseFloat(this.value) * scale * conversionFactor;
                    const oldScaleX = obj.scaleX || 1;
                    let newScaleX;
                    if (obj.type === 'circle') {
                        newScaleX = newWidth / (obj.radius * 2);
                    } else if (obj.type === 'ellipse') {
                        newScaleX = newWidth / (obj.rx * 2);
                    } else {
                        newScaleX = newWidth / obj.width;
                    }
                    obj.set('scaleX', newScaleX);
                    // Keep proportions: a typed width change scales the height
                    // too (the lock already governed corner drags, but the
                    // inputs bypassed it).
                    if (typeof Coach !== 'undefined' && Coach._effectiveLock &&
                        Coach._effectiveLock(obj) && oldScaleX) {
                        obj.set('scaleY', (obj.scaleY || 1) * (newScaleX / oldScaleX));
                    }
                    obj.setCoords();
                    canvas.requestRenderAll();
                    updatePropertiesPanel(); // sync the other dimension field
                };
                
                document.getElementById('objHeight').onchange = function() {
                    const newHeight = parseFloat(this.value) * scale * conversionFactor;
                    const oldScaleY = obj.scaleY || 1;
                    let newScaleY;
                    if (obj.type === 'circle') {
                        newScaleY = newHeight / (obj.radius * 2);
                    } else if (obj.type === 'ellipse') {
                        newScaleY = newHeight / (obj.ry * 2);
                    } else {
                        newScaleY = newHeight / obj.height;
                    }
                    obj.set('scaleY', newScaleY);
                    // Keep proportions: a typed height change scales the width too.
                    if (typeof Coach !== 'undefined' && Coach._effectiveLock &&
                        Coach._effectiveLock(obj) && oldScaleY) {
                        obj.set('scaleX', (obj.scaleX || 1) * (newScaleY / oldScaleY));
                    }
                    obj.setCoords();
                    canvas.requestRenderAll();
                    updatePropertiesPanel(); // sync the other dimension field
                };
                
                document.getElementById('objRotation').onchange = function() {
                    // Rotate about the bounding-box centre. set('angle') alone
                    // spins around the transform origin — top-left for a
                    // multi-selection — which orbited the whole selection
                    // around its corner instead of turning in place.
                    const center = obj.getCenterPoint();
                    obj.set('angle', parseFloat(this.value));
                    obj.setPositionByOrigin(center, 'center', 'center');
                    obj.setCoords();
                    canvas.requestRenderAll();
                };
                
                document.getElementById('fillColor').onchange = function() {
                    const fillValue = this.value;
                    const textColor = '#ffffff'; // White for plastic colors
                    
                    // Handle multiple selections
                    if (obj.type === 'activeSelection') {
                        obj.forEachObject(function(o) {
                            if (o.type === 'group') {
                                // Apply to shapes within the group (don't change coin text)
                                o.forEachObject(function(innerObj) {
                                    if (innerObj.type !== 'text' && innerObj.type !== 'i-text') {
                                        innerObj.set('fill', fillValue);
                                        innerObj.materialType = 'color';
                                    }
                                });
                            } else {
                                o.set('fill', fillValue);
                                o.materialType = 'color';
                                
                                // Update standalone text inside this shape
                                if (o.type === 'rect' || o.type === 'circle' || o.type === 'ellipse' || o.type === 'path') {
                                    const shapeBounds = o.getBoundingRect();
                                    canvas.getObjects().forEach(function(canvasObj) {
                                        // Only update standalone text objects (not in groups)
                                        if ((canvasObj.type === 'text' || canvasObj.type === 'i-text') && !canvasObj.group) {
                                            const textBounds = canvasObj.getBoundingRect();
                                            // Check if text is inside the shape bounds
                                            if (textBounds.left >= shapeBounds.left &&
                                                textBounds.top >= shapeBounds.top &&
                                                textBounds.left + textBounds.width <= shapeBounds.left + shapeBounds.width &&
                                                textBounds.top + textBounds.height <= shapeBounds.top + shapeBounds.height) {
                                                canvasObj.set('fill', textColor);
                                            }
                                        }
                                    });
                                }
                            }
                        });
                    } else if (obj.type === 'group') {
                        // Apply to shapes within the group (don't change coin text)
                        obj.forEachObject(function(innerObj) {
                            if (innerObj.type !== 'text' && innerObj.type !== 'i-text') {
                                innerObj.set('fill', fillValue);
                                innerObj.materialType = 'color';
                            }
                        });
                        obj.materialType = 'color';
                        document.getElementById('materialPreset').value = 'color';
                    } else {
                        obj.set('fill', fillValue);
                        obj.materialType = 'color';
                        document.getElementById('materialPreset').value = 'color';
                        
                        // Update standalone text inside this shape
                        if (obj.type === 'rect' || obj.type === 'circle' || obj.type === 'ellipse' || obj.type === 'path') {
                            const shapeBounds = obj.getBoundingRect();
                            canvas.getObjects().forEach(function(canvasObj) {
                                // Only update standalone text objects (not in groups)
                                if ((canvasObj.type === 'text' || canvasObj.type === 'i-text') && !canvasObj.group) {
                                    const textBounds = canvasObj.getBoundingRect();
                                    // Check if text is inside the shape bounds
                                    if (textBounds.left >= shapeBounds.left &&
                                        textBounds.top >= shapeBounds.top &&
                                        textBounds.left + textBounds.width <= shapeBounds.left + shapeBounds.width &&
                                        textBounds.top + textBounds.height <= shapeBounds.top + shapeBounds.height) {
                                        canvasObj.set('fill', textColor);
                                    }
                                }
                            });
                        }
                    }
                    // Cascade colour to contained objects (per selected item for multi-select)
                    const currentPlasticColor = document.getElementById('fillColor').value;
                    if (obj.type === 'activeSelection') {
                        obj.forEachObject(function(selectedObj) {
                            cascadeColorToContained(selectedObj, 'color', currentPlasticColor);
                        });
                    } else {
                        cascadeColorToContained(obj, 'color', currentPlasticColor);
                    }
                    canvas.requestRenderAll();
                    saveState();
                };

                document.getElementById('materialPreset').onchange = function() {
                    const fillType = this.value;
                    applyFill(obj, fillType);
                    
                    // Update text color in groups based on material type
                    if (obj.type === 'group') {
                        const textColor = fillType === 'color' ? '#ffffff' : '#5c3316';
                        obj.forEachObject(function(innerObj) {
                            if (innerObj.type === 'text' || innerObj.type === 'i-text') {
                                innerObj.set('fill', textColor);
                            }
                        });
                    }
                    
                    // Show/hide fill color controls based on material type
                    if (fillType === 'color') {
                        document.getElementById('fillColorGroup').style.display = 'block';
                    } else {
                        document.getElementById('fillColorGroup').style.display = 'none';
                    }

                    // Cascade colour to contained objects (per selected item for multi-select)
                    const currentPlasticColor = document.getElementById('fillColor').value;
                    if (obj.type === 'activeSelection') {
                        obj.forEachObject(function(selectedObj) {
                            cascadeColorToContained(selectedObj, fillType, currentPlasticColor);
                        });
                    } else {
                        cascadeColorToContained(obj, fillType, currentPlasticColor);
                    }
                    canvas.requestRenderAll();
                    saveState();
                };

                document.getElementById('strokeColor').oninput = function() {
                    const strokeValue = this.value;
                    
                    // Handle multiple selections
                    if (obj.type === 'activeSelection') {
                        obj.forEachObject(function(o) {
                            if (o.type === 'group') {
                                // Apply to shapes within the group
                                o.forEachObject(function(innerObj) {
                                    if (innerObj.type !== 'text' && innerObj.type !== 'i-text') {
                                        innerObj.set('stroke', strokeValue);
                                    }
                                });
                            } else {
                                o.set('stroke', strokeValue);
                            }
                        });
                    } else if (obj.type === 'group') {
                        // Apply to shapes within the group, not text
                        obj.forEachObject(function(innerObj) {
                            if (innerObj.type !== 'text' && innerObj.type !== 'i-text') {
                                innerObj.set('stroke', strokeValue);
                            }
                        });
                    } else {
                        obj.set('stroke', strokeValue);
                    }
                    canvas.requestRenderAll();
                };
                
                // Save state when color picking is done
                document.getElementById('strokeColor').onchange = function() {
                    saveState();
                };
                
                document.getElementById('strokeWidth').onchange = function() {
                    const widthValue = parseFloat(this.value);
                    
                    // Handle multiple selections
                    if (obj.type === 'activeSelection') {
                        obj.forEachObject(function(o) {
                            if (o.type === 'group') {
                                // Apply to shapes within the group
                                o.forEachObject(function(innerObj) {
                                    if (innerObj.type !== 'text' && innerObj.type !== 'i-text') {
                                        innerObj.set({
                                            'strokeWidth': widthValue,
                                            'strokeUniform': true
                                        });
                                    }
                                });
                            } else {
                                o.set({
                                    'strokeWidth': widthValue,
                                    'strokeUniform': true
                                });
                            }
                        });
                    } else if (obj.type === 'group') {
                        // Apply to shapes within the group, not text
                        obj.forEachObject(function(innerObj) {
                            if (innerObj.type !== 'text' && innerObj.type !== 'i-text') {
                                innerObj.set({
                                    'strokeWidth': widthValue,
                                    'strokeUniform': true
                                });
                            }
                        });
                    } else {
                        obj.set({
                            'strokeWidth': widthValue,
                            'strokeUniform': true
                        });
                    }
                    canvas.requestRenderAll();
                    saveState();
                };
                
                // Corner radius for rectangles
                if (obj.type === 'rect') {
                    document.getElementById('cornerRadius').onchange = function() {
                        const newRadius = parseFloat(this.value) * scale * conversionFactor;
                        obj.fixedCorner = true; // a typed radius is an absolute size from here on
                        obj.set({
                            'rx': newRadius,
                            'ry': newRadius
                        });
                        obj.setCoords();
                        canvas.requestRenderAll();
                    };
                }
                
                if (obj.type === 'i-text' || obj.type === 'text') {
                    document.getElementById('fontFamily').onchange = function() {
                        if (obj.fontFamily === this.value) return;
                        obj.set('fontFamily', this.value);
                        obj.setCoords();
                        canvas.requestRenderAll();
                        saveState();
                    };
                    
                    document.getElementById('fontSize').onchange = function() {
                        obj.set('fontSize', parseFloat(this.value) * scale);
                        obj.realFontSize = parseFloat(this.value);
                        obj.setCoords();
                        canvas.requestRenderAll();
                        saveState();
                    };
                    
                    document.getElementById('textContent').onchange = function() {
                        const mode = textCaseOf(obj);
                        if (mode !== 'none') {
                            // A case transform is on: the field edits the original
                            // casing, the canvas shows it transformed.
                            obj.capsSourceText = this.value;
                            obj.set('text', applyTextCase(this.value, mode));
                        } else {
                            obj.set('text', this.value);
                        }
                        obj.setCoords();
                        canvas.requestRenderAll();
                    };

                    document.getElementById('letterSpacing').oninput = function() {
                        obj.set('charSpacing', parseInt(this.value, 10) || 0);
                        document.getElementById('letterSpacingVal').textContent = this.value;
                        obj.setCoords();
                        canvas.requestRenderAll();
                    };
                    // Save one undo step when the slider is released, not per tick.
                    document.getElementById('letterSpacing').onchange = function() {
                        saveState();
                    };
                }
            }

            // ── Text case transforms ─────────────────────────────────────
            // The original typed text lives in capsSourceText (serialised with
            // saves) so switching case is always lossless. textCase holds the
            // active transform ('lower' | 'title' | 'upper'; absent = as typed);
            // the legacy capsMode flag from earlier saves reads as 'upper'.
            function applyTextCase(str, mode) {
                str = str || '';
                if (mode === 'upper') return str.toUpperCase();
                if (mode === 'lower') return str.toLowerCase();
                if (mode === 'title') return str.replace(/\S+/g, function(w) {
                    return w.charAt(0).toUpperCase() + w.slice(1).toLowerCase();
                });
                return str;
            }

            function textCaseOf(obj) {
                return obj.textCase || (obj.capsMode ? 'upper' : 'none');
            }

            function setTextCase(mode) {
                const obj = canvas.getActiveObject();
                if (!obj || (obj.type !== 'i-text' && obj.type !== 'text')) return;
                if (obj.capsSourceText === undefined) obj.capsSourceText = obj.text;
                if (!mode || mode === 'none') {
                    obj.set('text', obj.capsSourceText);
                    delete obj.textCase;
                    delete obj.capsSourceText;
                } else {
                    obj.set('text', applyTextCase(obj.capsSourceText, mode));
                    obj.textCase = mode;
                }
                delete obj.capsMode; // legacy flag superseded by textCase
                obj.setCoords();
                canvas.requestRenderAll();
                updatePropertiesPanel();
                saveState();
            }
            
            /* ── Selected item panel: Tools block and value blocks ─────────
               Every tool is always on screen, in the same place. A tool that
               does not apply to the current selection is greyed, never
               hidden, and says what it needs: in its tooltip, and in the line
               under the tools when it is clicked. Greyed tools carry the
               is-off class instead of the disabled attribute so they still
               get the hover and the click. The value blocks below (Size and
               position, Look, Text) work the same way: greyed when they do
               not apply. This one function replaces the former show / hide
               helpers for the alignment, group and crop sections. */
            let alignOpen = true; // alignment buttons shown while 2+ items are selected

            const SELECTION_TOOL_TIPS = {
                copy:    'Make a copy of the selected item (Ctrl+D)',
                delete:  'Delete the selected item (Del)',
                rotate:  'Turn the selected item 90° clockwise',
                flipH:   'Flip left to right',
                flipV:   'Flip top to bottom',
                align:   'Show or hide the alignment buttons',
                group:   'Group the selected items so they move and scale as one (Ctrl+G)',
                ungroup: 'Split the selected group back into separate items (Ctrl+Shift+G)',
                crop:    'Crop the image: place the frame, then choose Apply crop',
                uncrop:  'Restore the full uncropped image'
            };

            function selectionLabel(obj) {
                if (!obj) return 'nothing';
                if (obj.type === 'activeSelection') return obj.getObjects().length + ' items';
                if (obj.shapeType === 'cropTool') return 'crop frame';
                if (obj.shapeType === 'currency') return 'coin slot';
                if (obj.type === 'image') return 'image';
                if (obj.type === 'i-text' || obj.type === 'text' || obj.bendSourceText) return 'text';
                if (obj.type === 'group') return 'group';
                return 'shape';
            }

            function isCroppedImage(obj) {
                if (!obj || obj.type !== 'image' || !obj._element) return false;
                const el = obj._element;
                return (obj.cropX || 0) !== 0 || (obj.cropY || 0) !== 0 ||
                       obj.width  !== (el.naturalWidth  || el.width) ||
                       obj.height !== (el.naturalHeight || el.height);
            }

            // Why each tool cannot be used right now ('' = ready to use).
            function selectionToolReasons() {
                const obj = canvas ? canvas.getActiveObject() : null;
                const n = (obj && obj.type === 'activeSelection') ? obj.getObjects().length : 0;
                const isImg = !!obj && obj.type === 'image';
                const pick = obj ? '' : 'Click an item on the canvas first';
                return {
                    copy: pick, delete: pick, rotate: pick, flipH: pick, flipV: pick,
                    align:   n >= 2 ? '' : 'Select two or more items to line them up',
                    group:   n >= 2 ? '' : 'Select two or more items to group them',
                    ungroup: canUngroup(obj) ? '' :
                             (obj && obj.shapeType === 'currency' ? 'A coin slot cannot be split' : 'Select a group to split it'),
                    crop:    (isImg || cropState) ? '' : 'Select an image to crop it',
                    uncrop:  isCroppedImage(obj) ? '' : (isImg ? 'This image is not cropped' : 'Select a cropped image')
                };
            }

            function updateSelectionTools() {
                const block = document.getElementById('toolsBlock');
                if (!block || !canvas) return;
                const obj = canvas.getActiveObject();
                const n = (obj && obj.type === 'activeSelection') ? obj.getObjects().length : 0;
                const cropping = !!cropState;
                const why = selectionToolReasons();

                block.querySelectorAll('.tool-tile[data-tool]').forEach(function(tile) {
                    const id = tile.dataset.tool;
                    const off = !!why[id];
                    tile.classList.toggle('is-off', off);
                    tile.setAttribute('aria-disabled', off ? 'true' : 'false');
                    tile.title = off ? why[id] : SELECTION_TOOL_TIPS[id];
                    if (id === 'align') tile.classList.toggle('is-on', n >= 2 && alignOpen);
                    if (id === 'crop')  tile.classList.toggle('is-on', cropping);
                });

                // Alignment buttons: inside the Tools block while 2+ items are selected
                document.getElementById('alignSection').style.display = (n >= 2 && alignOpen) ? 'block' : 'none';
                ['distributeHBtn', 'distributeVBtn', 'distributeArcBtn'].forEach(function(id) {
                    const b = document.getElementById(id);
                    if (b) b.disabled = n < 3; // nothing between first and last
                });
                // Crop mode: Apply / Cancel sit directly under the tools
                document.getElementById('cropActiveRow').style.display = cropping ? 'block' : 'none';

                const chip = document.getElementById('selectionChip');
                if (chip) chip.textContent = selectionLabel(obj);
                const isText = !!obj && (obj.type === 'i-text' || obj.type === 'text');
                document.querySelectorAll('#objectProperties .prop-block').forEach(function(b) {
                    const off = !obj || (b.dataset.block === 'text' && !isText);
                    b.classList.toggle('is-off', off);
                    const title = b.querySelector('.block-title');
                    if (title) title.title = !off ? 'Fold or unfold' :
                        (obj ? 'Select a text to change its font' : 'Click an item on the canvas first');
                });

                const hint = document.getElementById('toolsHint');
                if (hint) {
                    hint.classList.remove('is-reason');
                    hint.textContent = obj ? 'A greyed tool says what it needs when you click it.' :
                        'Click an item on the canvas to use the tools.';
                }
            }

            // Click on a tool in the Tools block.
            function selectionTool(id) {
                const why = selectionToolReasons()[id];
                if (why || (id === 'crop' && cropState)) {
                    const hint = document.getElementById('toolsHint');
                    if (hint) {
                        hint.classList.add('is-reason');
                        hint.textContent = (why || 'Place the frame, then choose Apply crop or Cancel') + '.';
                    }
                    return;
                }
                switch (id) {
                    case 'copy':    duplicateSelected(); break;
                    case 'delete':  deleteSelected(); break;
                    case 'rotate':  rotate90(); break;
                    case 'flipH':   mirrorHorizontal(); break;
                    case 'flipV':   mirrorVertical(); break;
                    case 'align':   alignOpen = !alignOpen; updateSelectionTools(); break;
                    case 'group':   groupSelected(); break;
                    case 'ungroup': ungroupSelected(); break;
                    case 'crop':    startCrop(); break;
                    case 'uncrop':  resetCrop(); break;
                }
            }

            // Fold or unfold a value block (Size and position, Look, Text).
            function toggleSelectionBlock(titleEl) {
                const b = titleEl.closest('.prop-block');
                if (b && !b.classList.contains('is-off')) b.classList.toggle('is-folded');
            }

            // ── Align & distribute (multi-selection only) ────────────────
            // Operates on the children of the active selection via absolute
            // bounding rects. Child left/top deltas equal canvas-space deltas
            // only while the selection frame is untransformed — true for a
            // fresh drag-selection, which is when these buttons are visible.
            // Rebuild the selection frame after programmatically moving its
            // children — fabric never recomputes activeSelection bounds, so the
            // old box would hang around the pre-alignment area.
            function refreshSelectionFrame() {
                const sel = canvas.getActiveObject();
                if (!sel || sel.type !== 'activeSelection') return;
                const objs = sel.getObjects();
                canvas.discardActiveObject();
                const ns = new fabric.ActiveSelection(objs, { canvas: canvas });
                canvas.setActiveObject(ns);
            }

            function alignSelected(mode) {
                const sel = canvas.getActiveObject();
                if (!sel || sel.type !== 'activeSelection') return;
                const items = sel.getObjects().map(o => ({ o, r: o.getBoundingRect(true, true) }));
                if (items.length < 2) return;
                const minL = Math.min(...items.map(i => i.r.left));
                const maxR = Math.max(...items.map(i => i.r.left + i.r.width));
                const minT = Math.min(...items.map(i => i.r.top));
                const maxB = Math.max(...items.map(i => i.r.top + i.r.height));
                items.forEach(({ o, r }) => {
                    let dx = 0, dy = 0;
                    if (mode === 'left')    dx = minL - r.left;
                    if (mode === 'centerh') dx = (minL + maxR) / 2 - (r.left + r.width / 2);
                    if (mode === 'right')   dx = maxR - (r.left + r.width);
                    if (mode === 'top')     dy = minT - r.top;
                    if (mode === 'middle')  dy = (minT + maxB) / 2 - (r.top + r.height / 2);
                    if (mode === 'bottom')  dy = maxB - (r.top + r.height);
                    if (dx || dy) {
                        o.set({ left: o.left + dx, top: o.top + dy });
                        o.setCoords();
                    }
                });
                refreshSelectionFrame();
                canvas.requestRenderAll();
                saveState();
            }

            function distributeSelected(axis) {
                const sel = canvas.getActiveObject();
                if (!sel || sel.type !== 'activeSelection') return;
                const items = sel.getObjects().map(o => ({ o, r: o.getBoundingRect(true, true) }));
                if (items.length < 3) return;
                const centre = axis === 'h'
                    ? (i) => i.r.left + i.r.width / 2
                    : (i) => i.r.top + i.r.height / 2;
                items.sort((a, b) => centre(a) - centre(b));
                // First and last stay put; the rest get equal centre spacing.
                const first = centre(items[0]);
                const stepGap = (centre(items[items.length - 1]) - first) / (items.length - 1);
                items.forEach((it, idx) => {
                    const d = first + stepGap * idx - centre(it);
                    if (!d) return;
                    if (axis === 'h') it.o.set('left', it.o.left + d);
                    else it.o.set('top', it.o.top + d);
                    it.o.setCoords();
                });
                refreshSelectionFrame();
                canvas.requestRenderAll();
                saveState();
            }

            /* ── Circle alignment ───────────────────────────────────────────
               Fit a ring to the selected objects: centre from a least-squares
               (Kåsa) circle fit through the object centres (centroid fallback
               when the fit is degenerate, e.g. collinear centres), radius set
               so the ring wraps the objects' OUTER edges — the mean of
               (centre distance + outer radius) over the selection. */
            function fitOuterRing(items) {
                const pts = items.map(i => ({ x: i.r.left + i.r.width / 2, y: i.r.top + i.r.height / 2 }));
                const n = pts.length;
                let cx = 0, cy = 0;
                pts.forEach(p => { cx += p.x / n; cy += p.y / n; });
                if (n >= 3) {
                    // Kåsa fit on centroid-shifted coords (numerically stable).
                    let Suu = 0, Svv = 0, Suv = 0, Suz = 0, Svz = 0;
                    pts.forEach(p => {
                        const u = p.x - cx, v = p.y - cy, z = u * u + v * v;
                        Suu += u * u; Svv += v * v; Suv += u * v;
                        Suz += u * z; Svz += v * z;
                    });
                    const det = Suu * Svv - Suv * Suv;
                    if (Math.abs(det) > 1e-6) {
                        cx += (Suz * Svv - Svz * Suv) / (2 * det);
                        cy += (Svz * Suu - Suz * Suv) / (2 * det);
                    }
                }
                let R = 0;
                items.forEach((it, k) => {
                    R += Math.hypot(pts[k].x - cx, pts[k].y - cy) + Math.max(it.r.width, it.r.height) / 2;
                });
                R /= n;
                // Refine with Gauss-Newton on the OUTER-EDGE residual
                // (‖p−c‖ + r − R): the centre fit above is biased when the coin
                // radii differ. Zero residual after an align also makes a repeat
                // click a true no-op instead of drifting a couple of px.
                const rad = items.map(it => Math.max(it.r.width, it.r.height) / 2);
                const det3 = m => m[0][0] * (m[1][1] * m[2][2] - m[1][2] * m[2][1])
                                - m[0][1] * (m[1][0] * m[2][2] - m[1][2] * m[2][0])
                                + m[0][2] * (m[1][0] * m[2][1] - m[1][1] * m[2][0]);
                for (let iter = 0; iter < 12; iter++) {
                    let Sxx = 0, Sxy = 0, Sx = 0, Syy = 0, Sy = 0, Sn = 0;
                    let Bx = 0, By = 0, Br = 0, maxE = 0;
                    for (let k = 0; k < n; k++) {
                        const ddx = pts[k].x - cx, ddy = pts[k].y - cy;
                        const d = Math.hypot(ddx, ddy);
                        if (d < 1e-6) continue;
                        const ux = ddx / d, uy = ddy / d;
                        const e = d + rad[k] - R;
                        maxE = Math.max(maxE, Math.abs(e));
                        Sxx += ux * ux; Sxy += ux * uy; Sx += ux;
                        Syy += uy * uy; Sy += uy; Sn += 1;
                        Bx += ux * e; By += uy * e; Br += e;
                    }
                    const M = [[Sxx, Sxy, Sx], [Sxy, Syy, Sy], [Sx, Sy, Sn]];
                    const D = det3(M);
                    if (maxE < 1e-3 || Math.abs(D) < 1e-9) break;
                    const b = [Bx, By, Br];
                    const solve = col => det3(M.map((row, i) => row.map((v, j) => j === col ? b[i] : v))) / D;
                    cx += solve(0); cy += solve(1); R += solve(2);
                }
                return { cx: cx, cy: cy, R: R, pts: pts };
            }

            // Snap each selected object radially so its OUTER edge sits on the
            // fitted ring; every object keeps its current angle from the centre.
            function alignToCircle() {
                const sel = canvas.getActiveObject();
                if (!sel || sel.type !== 'activeSelection') return;
                const items = sel.getObjects().map(o => ({ o, r: o.getBoundingRect(true, true) }));
                if (items.length < 2) return;
                const ring = fitOuterRing(items);
                items.forEach((it, k) => {
                    const p = ring.pts[k];
                    const ang = Math.atan2(p.y - ring.cy, p.x - ring.cx); // centre-coincident → pushed right
                    const d = Math.max(ring.R - Math.max(it.r.width, it.r.height) / 2, 0);
                    const dx = ring.cx + Math.cos(ang) * d - p.x;
                    const dy = ring.cy + Math.sin(ang) * d - p.y;
                    if (dx || dy) {
                        it.o.set({ left: it.o.left + dx, top: it.o.top + dy });
                        it.o.setCoords();
                    }
                });
                refreshSelectionFrame();
                canvas.requestRenderAll();
                saveState();
            }

            // Like alignToCircle, but the angles are redistributed into equal
            // steps around the ring. The current angular ORDER is kept and the
            // first object (smallest angle) anchors the pattern, so a second
            // click changes nothing.
            function distributeOnCircle() {
                const sel = canvas.getActiveObject();
                if (!sel || sel.type !== 'activeSelection') return;
                const items = sel.getObjects().map(o => ({ o, r: o.getBoundingRect(true, true) }));
                if (items.length < 2) return;
                const ring = fitOuterRing(items);
                const order = items.map((it, k) => ({
                    it: it,
                    p: ring.pts[k],
                    ang: Math.atan2(ring.pts[k].y - ring.cy, ring.pts[k].x - ring.cx)
                })).sort((a, b) => a.ang - b.ang);
                const step = 2 * Math.PI / order.length;
                order.forEach((w, idx) => {
                    const ang = order[0].ang + idx * step;
                    const d = Math.max(ring.R - Math.max(w.it.r.width, w.it.r.height) / 2, 0);
                    const dx = ring.cx + Math.cos(ang) * d - w.p.x;
                    const dy = ring.cy + Math.sin(ang) * d - w.p.y;
                    if (dx || dy) {
                        w.it.o.set({ left: w.it.o.left + dx, top: w.it.o.top + dy });
                        w.it.o.setCoords();
                    }
                });
                refreshSelectionFrame();
                canvas.requestRenderAll();
                saveState();
            }

            // Like distributeOnCircle, but instead of equal ANGLE steps the
            // slots get equal edge-to-edge GAPS along the ring — with mixed
            // diameters that is what reads as "evenly spaced" to the eye.
            // For a common gap g each adjacent pair's angle step follows from
            // the law of cosines (chord between centres = r_i + r_j + g); the
            // step sum is monotone in g, so bisect g until the steps close the
            // full 360°. Order and anchor rules match distributeOnCircle, so a
            // second click changes nothing.
            function distributeOnCircleGaps() {
                const sel = canvas.getActiveObject();
                if (!sel || sel.type !== 'activeSelection') return;
                const items = sel.getObjects().map(o => ({ o, r: o.getBoundingRect(true, true) }));
                if (items.length < 2) return;
                const ring = fitOuterRing(items);
                const order = items.map((it, k) => ({
                    it: it,
                    p: ring.pts[k],
                    rad: Math.max(it.r.width, it.r.height) / 2,
                    ang: Math.atan2(ring.pts[k].y - ring.cy, ring.pts[k].x - ring.cx)
                })).sort((a, b) => a.ang - b.ang);
                const n = order.length;
                const dist = order.map(w => Math.max(ring.R - w.rad, 1e-6)); // centre distances
                const stepsFor = (g) => {
                    const steps = [];
                    for (let k = 0; k < n; k++) {
                        const a = dist[k], b = dist[(k + 1) % n];
                        const chord = order[k].rad + order[(k + 1) % n].rad + g;
                        let c = (a * a + b * b - chord * chord) / (2 * a * b);
                        c = Math.max(-1, Math.min(1, c));
                        steps.push(Math.acos(c));
                    }
                    return steps;
                };
                const total = (g) => stepsFor(g).reduce((s, v) => s + v, 0);
                // Bisect the gap; negative = crowded ring, slots overlap as a best fit.
                let lo = -2 * Math.min.apply(null, order.map(w => w.rad));
                let hi = 4 * ring.R;
                for (let i = 0; i < 60; i++) {
                    const mid = (lo + hi) / 2;
                    if (total(mid) < 2 * Math.PI) lo = mid; else hi = mid;
                }
                const steps = stepsFor((lo + hi) / 2);
                let ang = order[0].ang; // first (smallest-angle) slot anchors the pattern
                order.forEach((w, idx) => {
                    if (idx > 0) ang += steps[idx - 1];
                    const d = Math.max(ring.R - w.rad, 0);
                    const dx = ring.cx + Math.cos(ang) * d - w.p.x;
                    const dy = ring.cy + Math.sin(ang) * d - w.p.y;
                    if (dx || dy) {
                        w.it.o.set({ left: w.it.o.left + dx, top: w.it.o.top + dy });
                        w.it.o.setCoords();
                    }
                });
                refreshSelectionFrame();
                canvas.requestRenderAll();
                saveState();
            }

            /* ── Group / Ungroup ──────────────────────────────────────────
               Coins (shapeType 'currency') are protected: they are groups
               internally (slot + value label) and must never be split. */
            function canUngroup(obj) {
                return !!obj && obj.type === 'group' && obj.shapeType !== 'currency';
            }

            function groupSelected() {
                const sel = canvas.getActiveObject();
                if (!sel || sel.type !== 'activeSelection') return;
                const group = sel.toGroup();
                if (!group.shapeType) group.shapeType = 'group';
                group.setCoords();
                // toGroup re-adds objects, which queues the off-view auto-fit —
                // a structural regroup must never move the view. Drop the queue
                // before the deferred check runs.
                if (canvas._autoFitQueue) canvas._autoFitQueue = [];
                canvas.requestRenderAll();
                updatePropertiesPanel();
                updateSelectionTools();
                saveState();
            }

            function ungroupSelected() {
                const obj = canvas.getActiveObject();
                if (!canUngroup(obj)) return;
                const sel = obj.toActiveSelection();
                if (sel) sel.setCoords();
                // toActiveSelection re-adds every member, which queues the
                // off-view auto-fit — ungrouping must never move the view.
                if (canvas._autoFitQueue) canvas._autoFitQueue = [];
                canvas.requestRenderAll();
                updatePropertiesPanel();
                updateSelectionTools();
                saveState();
            }

            // Circular analogue of the linear distribute: the FIRST and LAST
            // slot keep their angles (snapped radially onto the ring like the
            // other circle tools), and the slots between them are spaced with
            // EQUAL EDGE-TO-EDGE GAPS along the arc. On a closed circle
            // "first" and "last" are found from the largest angular gap
            // between adjacent slots — the selection occupies the arc that is
            // its complement.
            function distributeOnArc() {
                const sel = canvas.getActiveObject();
                if (!sel || sel.type !== 'activeSelection') return;
                const items = sel.getObjects().map(o => ({ o, r: o.getBoundingRect(true, true) }));
                if (items.length < 3) return; // nothing between first and last
                const ring = fitOuterRing(items);
                const order = items.map((it, k) => ({
                    it: it,
                    p: ring.pts[k],
                    rad: Math.max(it.r.width, it.r.height) / 2,
                    ang: Math.atan2(ring.pts[k].y - ring.cy, ring.pts[k].x - ring.cx)
                })).sort((a, b) => a.ang - b.ang);
                const n = order.length;
                // Largest gap between angular neighbours (incl. the wrap-around)
                let gapIdx = n - 1;
                let gapMax = order[0].ang + 2 * Math.PI - order[n - 1].ang;
                for (let i = 0; i < n - 1; i++) {
                    const g = order[i + 1].ang - order[i].ang;
                    if (g > gapMax) { gapMax = g; gapIdx = i; }
                }
                // The slot just AFTER the gap is "first"; walk the arc from there.
                const seq = order.slice(gapIdx + 1).concat(order.slice(0, gapIdx + 1));
                let span = seq[n - 1].ang - seq[0].ang;
                if (span <= 0) span += 2 * Math.PI; // arc crosses the ±180° seam
                // Equal edge-to-edge gaps: for a common gap g the angular step
                // between an adjacent pair follows from the law of cosines
                // (chord between centres = r_i + r_j + g) and the step sum is
                // monotone in g — bisect g until the n−1 steps fill the arc
                // span exactly, so the last slot lands back on its own angle.
                const dist = seq.map(w => Math.max(ring.R - w.rad, 1e-6));
                const stepsFor = (g) => {
                    const steps = [];
                    for (let i = 0; i < n - 1; i++) {
                        const a = dist[i], b = dist[i + 1];
                        const chord = seq[i].rad + seq[i + 1].rad + g;
                        let c = (a * a + b * b - chord * chord) / (2 * a * b);
                        c = Math.max(-1, Math.min(1, c));
                        steps.push(Math.acos(c));
                    }
                    return steps;
                };
                const total = (g) => stepsFor(g).reduce((s, v) => s + v, 0);
                let lo = -2 * Math.min.apply(null, seq.map(w => w.rad));
                let hi = 4 * ring.R;
                for (let i = 0; i < 60; i++) {
                    const mid = (lo + hi) / 2;
                    if (total(mid) < span) lo = mid; else hi = mid;
                }
                const steps = stepsFor((lo + hi) / 2);
                let ang = seq[0].ang;
                seq.forEach((w, idx) => {
                    if (idx > 0) ang += steps[idx - 1];
                    const d = Math.max(ring.R - w.rad, 0);
                    const dx = ring.cx + Math.cos(ang) * d - w.p.x;
                    const dy = ring.cy + Math.sin(ang) * d - w.p.y;
                    if (dx || dy) {
                        w.it.o.set({ left: w.it.o.left + dx, top: w.it.o.top + dy });
                        w.it.o.setCoords();
                    }
                });
                refreshSelectionFrame();
                canvas.requestRenderAll();
                saveState();
            }

            /* ── Image crop ───────────────────────────────────────────────
               Crop mode drops a dashed frame over the selected image; the
               user positions it with fabric's NORMAL selection handles (no
               custom drag machinery), then Apply computes the framed region
               in the image's own local space and applies it via fabric's
               native cropX/cropY. Fully non-destructive: no re-encoding, the
               engrave filters keep working, cropX/cropY serialize with
               project saves, and Reset restores the full bitmap any time. */
            let cropState = null; // { img, rect } while crop mode is active

            function startCrop() {
                const img = canvas.getActiveObject();
                if (!img || img.type !== 'image' || cropState) return;
                const br = img.getBoundingRect(true, true);
                const rect = new fabric.Rect({
                    left: br.left + br.width / 2,
                    top:  br.top + br.height / 2,
                    width: br.width, height: br.height,
                    originX: 'center', originY: 'center',
                    fill: 'rgba(52,71,52,0.15)',
                    stroke: '#344734', strokeWidth: 1,
                    strokeUniform: true, strokeDashArray: [6, 4],
                    lockRotation: true,
                    excludeFromExport: true // never serialized or exported
                });
                rect.shapeType = 'cropTool';
                rect.setControlsVisibility({ mtr: false }); // no rotate handle
                // The frame inherits the image's Keep-proportions state: locked →
                // proportional corner-only resize, unlocked → free resize with
                // side handles. Set BEFORE selecting so the builder's aspect
                // sync reads it; the right-panel toggle then works on the frame
                // itself mid-crop. (No-op in the plain editor — no Coach.)
                if (typeof Coach !== 'undefined' && Coach._effectiveLock) {
                    rect.coachAspectLocked = Coach._effectiveLock(img);
                }
                canvas.add(rect);
                // Structural helper object — must not trigger the off-view auto-fit
                if (canvas._autoFitQueue) canvas._autoFitQueue = [];
                canvas.setActiveObject(rect);
                if (typeof Coach !== 'undefined' && Coach.applyAspectToObject) {
                    Coach.applyAspectToObject(rect);
                    canvas.uniformScaling = Coach._effectiveLock(rect);
                }
                cropState = { img: img, rect: rect };
                canvas.requestRenderAll();
                updateSelectionTools();
            }

            // Remove the frame and leave crop mode. Keeps whatever the user
            // selected meanwhile (the selection-change guard calls this).
            function endCrop() {
                if (!cropState) return;
                const rect = cropState.rect;
                cropState = null;
                if (canvas.getActiveObject() === rect) canvas.discardActiveObject();
                canvas.remove(rect);
                canvas.requestRenderAll();
                updateSelectionTools();
            }

            function cancelCrop() {
                if (!cropState) return;
                const img = cropState.img;
                endCrop();
                canvas.setActiveObject(img);
                canvas.requestRenderAll();
            }

            function applyCrop() {
                if (!cropState) return;
                const img = cropState.img, rect = cropState.rect;
                // Frame corners → the image's LOCAL space (handles a rotated or
                // flipped image; the crop is the local bounding box of the frame,
                // clamped to the current visible extent).
                const inv = fabric.util.invertTransform(img.calcTransformMatrix());
                // Corners from the frame's geometry, NOT getCoords() — coords
                // include the 1px stroke padding, which inflated the crop by
                // half a pixel per side. Rotation is locked, so this is exact.
                const rc = rect.getCenterPoint();
                const hw = rect.width * rect.scaleX / 2, hh = rect.height * rect.scaleY / 2;
                const pts = [
                    new fabric.Point(rc.x - hw, rc.y - hh), new fabric.Point(rc.x + hw, rc.y - hh),
                    new fabric.Point(rc.x + hw, rc.y + hh), new fabric.Point(rc.x - hw, rc.y + hh)
                ].map(p => fabric.util.transformPoint(p, inv));
                const w = img.width, h = img.height;
                const lx0 = Math.max(-w / 2, Math.min(...pts.map(p => p.x)));
                const ly0 = Math.max(-h / 2, Math.min(...pts.map(p => p.y)));
                const lx1 = Math.min(w / 2, Math.max(...pts.map(p => p.x)));
                const ly1 = Math.min(h / 2, Math.max(...pts.map(p => p.y)));
                const m = img.calcTransformMatrix(); // BEFORE endCrop deselects
                endCrop();
                if (lx1 - lx0 < 2 || ly1 - ly0 < 2) { canvas.setActiveObject(img); return; }
                const centre = fabric.util.transformPoint(
                    new fabric.Point((lx0 + lx1) / 2, (ly0 + ly1) / 2), m);
                img.set({
                    cropX: (img.cropX || 0) + lx0 + w / 2,
                    cropY: (img.cropY || 0) + ly0 + h / 2,
                    width:  lx1 - lx0,
                    height: ly1 - ly0
                });
                img.setPositionByOrigin(centre, 'center', 'center');
                img.setCoords();
                canvas.setActiveObject(img);
                canvas.requestRenderAll();
                updatePropertiesPanel();
                updateSelectionTools();
                saveState();
            }

            function resetCrop() {
                const img = canvas.getActiveObject();
                if (!img || img.type !== 'image' || !img._element) return;
                const el = img._element;
                const natW = el.naturalWidth || el.width, natH = el.naturalHeight || el.height;
                if (!natW || !natH) return;
                const centre = img.getCenterPoint();
                img.set({ cropX: 0, cropY: 0, width: natW, height: natH });
                img.setPositionByOrigin(centre, 'center', 'center');
                img.setCoords();
                canvas.requestRenderAll();
                updatePropertiesPanel();
                updateSelectionTools();
                saveState();
            }

            function deleteSelected() {
                const activeObjects = canvas.getActiveObjects();
                if (activeObjects.length > 0) {
                    activeObjects.forEach(obj => {
                        canvas.remove(obj);
                    });
                    canvas.discardActiveObject();
                    canvas.requestRenderAll();
                    clearPropertiesPanel();
                    saveState(); // Save state after deletion
                }
            }

            // Mirror selected object(s) horizontally (true screen-space mirror
            // about the vertical axis through the object's centre). Negating
            // scaleX alone flips along the object's LOCAL axis — for a rotated
            // object the rotation must mirror too (θ → −θ), and the centre is
            // pinned so non-centre-origin objects (images) don't shift.
            function mirrorHorizontal() {
                const obj = canvas.getActiveObject();
                if (!obj) return;
                const center = obj.getCenterPoint();
                obj.set({
                    scaleX: obj.scaleX * -1,
                    angle: (360 - obj.angle) % 360
                });
                obj.setPositionByOrigin(center, 'center', 'center');
                obj.setCoords();
                canvas.requestRenderAll();
                saveState();
            }

            // Mirror selected object(s) vertically (true screen-space mirror
            // about the horizontal axis through the object's centre).
            function mirrorVertical() {
                const obj = canvas.getActiveObject();
                if (!obj) return;
                const center = obj.getCenterPoint();
                obj.set({
                    scaleY: obj.scaleY * -1,
                    angle: (360 - obj.angle) % 360
                });
                obj.setPositionByOrigin(center, 'center', 'center');
                obj.setCoords();
                canvas.requestRenderAll();
                saveState();
            }

            // Rotate selected object(s) 90 degrees clockwise
            function rotate90() {
                const obj = canvas.getActiveObject();
                if (!obj) return;
                obj.rotate((obj.angle + 90) % 360);
                obj.setCoords();
                canvas.requestRenderAll();
                document.getElementById('objRotation').value = Math.round(obj.angle);
                saveState();
            }

            // Duplicate selected object(s)
            function duplicateSelected() {
                const activeObject = canvas.getActiveObject();
                if (!activeObject) return;
                
                const scale = canvas.scale;
                const offsetX = 10 * scale; // Shift 10mm to the right
                const duplicates = [];
                
                // Check if it's a single object or multiple selection
                if (activeObject.type === 'activeSelection') {
                    // Multiple objects selected
                    const objects = activeObject.getObjects();
                    
                    objects.forEach(obj => {
                        // Get the absolute position of the object on canvas
                        const absLeft = obj.left + activeObject.left;
                        const absTop = obj.top + activeObject.top;
                        
                        // Clone the object
                        obj.clone(function(cloned) {
                            // Set absolute position plus offset
                            cloned.set({
                                left: absLeft + offsetX,
                                top: absTop
                            });
                            
                            // Preserve custom properties
                            if (obj.shapeType) cloned.shapeType = obj.shapeType;
                            if (obj.realWidth) cloned.realWidth = obj.realWidth;
                            if (obj.realHeight) cloned.realHeight = obj.realHeight;
                            if (obj.realRadius) cloned.realRadius = obj.realRadius;
                            if (obj.realRadiusX) cloned.realRadiusX = obj.realRadiusX;
                            if (obj.realRadiusY) cloned.realRadiusY = obj.realRadiusY;
                            if (obj.realFontSize) cloned.realFontSize = obj.realFontSize;
                            if (obj.countryName) cloned.countryName = obj.countryName;
                            if (obj.currencyType) cloned.currencyType = obj.currencyType;
                            if (obj.coinValue) cloned.coinValue = obj.coinValue;
                            if (obj.realDiameter) cloned.realDiameter = obj.realDiameter;
                            if (obj.bendSourceText) cloned.bendSourceText = obj.bendSourceText;
                            if (obj.bendAmount) cloned.bendAmount = obj.bendAmount;
                            if (obj.bendFontFamily) cloned.bendFontFamily = obj.bendFontFamily;
                            if (obj.textCase) cloned.textCase = obj.textCase;
                            if (obj.capsSourceText !== undefined) cloned.capsSourceText = obj.capsSourceText;
                            
                            cloned.setCoords();
                            canvas.add(cloned);
                            duplicates.push(cloned);
                            
                            // If all objects are cloned, select them
                            if (duplicates.length === objects.length) {
                                canvas.discardActiveObject();
                                const selection = new fabric.ActiveSelection(duplicates, {
                                    canvas: canvas
                                });
                                canvas.setActiveObject(selection);
                                canvas.requestRenderAll();
                                updatePropertiesPanel();
                                saveState(); // Save state after duplication
                            }
                        });
                    });
                } else {
                    // Single object selected
                    activeObject.clone(function(cloned) {
                        // Shift the cloned object to the right
                        cloned.set({
                            left: cloned.left + offsetX,
                            top: cloned.top
                        });
                        
                        // Preserve custom properties
                        if (activeObject.shapeType) cloned.shapeType = activeObject.shapeType;
                        if (activeObject.realWidth) cloned.realWidth = activeObject.realWidth;
                        if (activeObject.realHeight) cloned.realHeight = activeObject.realHeight;
                        if (activeObject.realRadius) cloned.realRadius = activeObject.realRadius;
                        if (activeObject.realRadiusX) cloned.realRadiusX = activeObject.realRadiusX;
                        if (activeObject.realRadiusY) cloned.realRadiusY = activeObject.realRadiusY;
                        if (activeObject.realFontSize) cloned.realFontSize = activeObject.realFontSize;
                        if (activeObject.countryName) cloned.countryName = activeObject.countryName;
                        if (activeObject.currencyType) cloned.currencyType = activeObject.currencyType;
                        if (activeObject.coinValue) cloned.coinValue = activeObject.coinValue;
                        if (activeObject.realDiameter) cloned.realDiameter = activeObject.realDiameter;
                        if (activeObject.bendSourceText) cloned.bendSourceText = activeObject.bendSourceText;
                        if (activeObject.bendAmount) cloned.bendAmount = activeObject.bendAmount;
                        if (activeObject.bendFontFamily) cloned.bendFontFamily = activeObject.bendFontFamily;
                        if (activeObject.textCase) cloned.textCase = activeObject.textCase;
                        if (activeObject.capsSourceText !== undefined) cloned.capsSourceText = activeObject.capsSourceText;
                        
                        cloned.setCoords();
                        canvas.add(cloned);
                        canvas.setActiveObject(cloned);
                        canvas.requestRenderAll();
                        updatePropertiesPanel();
                        saveState(); // Save state after duplication
                    });
                }
            }
            
            // Clear canvas
            function clearCanvas() {
                // Temporarily suppress auto-save during bulk removal
                isRedoing = true;
                canvas.clear();
                canvas.backgroundColor = '#ffffff';
                canvas.requestRenderAll();
                isRedoing = false;
                saveState();
                updateCanvasHint();
            }

            // Toggle settings dropdown
            function toggleSettingsDropdown() {
                const dropdown = document.getElementById('settingsDropdown');
                dropdown.classList.toggle('show');
            }

            // Show/hide canvas onboarding hint
            function updateCanvasHint() {
                const hint = document.getElementById('canvasHint');
                if (!hint) return;
                hint.style.display = canvas.getObjects().length === 0 ? 'block' : 'none';
            }

            // Set unit (mm or inch) - segmented control handler
            function setUnit(unit) {
                const customWidth = parseFloat(document.getElementById('customWidthToolbar').value);
                const customHeight = parseFloat(document.getElementById('customHeightToolbar').value);

                if (unit === 'mm' && currentUnit === 'inch' && customWidth && customHeight) {
                    document.getElementById('customWidthToolbar').value = (customWidth / mmToInch).toFixed(2);
                    document.getElementById('customHeightToolbar').value = (customHeight / mmToInch).toFixed(2);
                } else if (unit === 'inch' && currentUnit === 'mm' && customWidth && customHeight) {
                    document.getElementById('customWidthToolbar').value = (customWidth * mmToInch).toFixed(2);
                    document.getElementById('customHeightToolbar').value = (customHeight * mmToInch).toFixed(2);
                }

                currentUnit = unit;

                document.getElementById('unitMMToolbar').classList.toggle('active', unit === 'mm');
                document.getElementById('unitInchToolbar').classList.toggle('active', unit === 'inch');

                if (unit === 'inch') {
                    document.getElementById('customSizeLabelToolbar').textContent = 'Enter dimensions in inch:';
                    document.getElementById('customWidthToolbar').placeholder = 'Width (inch)';
                    document.getElementById('customHeightToolbar').placeholder = 'Height (inch)';
                } else {
                    document.getElementById('customSizeLabelToolbar').textContent = 'Enter dimensions in mm:';
                    document.getElementById('customWidthToolbar').placeholder = 'Width (mm)';
                    document.getElementById('customHeightToolbar').placeholder = 'Height (mm)';
                }

                updateCanvasInfo();
                updatePropertiesPanel();
            }
            
            // History functions
            function saveState() {
                if (isUndoing || isRedoing) return;
                
                const json = JSON.stringify(canvas.toJSON(['shapeType', 'countryName', 'realWidth', 'realHeight', 'realRadius', 'realRx', 'realRy', 'realFontSize', 'realCornerRadius', 'currencyType', 'coinValue', 'realDiameter', 'bendSourceText', 'bendAmount', 'bendFontFamily', 'isTemplateSlot', 'textCase', 'capsSourceText']));
                
                // Remove any states after current step (when user does new action after undo)
                history = history.slice(0, historyStep + 1);
                
                // Add new state
                history.push(json);
                historyStep++;
                
                // Limit history to 50 steps to prevent memory issues
                if (history.length > 50) {
                    history.shift();
                    historyStep--;
                }
                
                updateHistoryButtons();
            }
            
            function undo() {
                if (historyStep > 0) {
                    isUndoing = true;
                    historyStep--;
                    
                    const state = history[historyStep];
                    canvas.clear();
                    canvas.loadFromJSON(state, function() {
                        canvas.requestRenderAll();
                        isUndoing = false;
                        updateHistoryButtons();
                    });
                }
            }
            
            function redo() {
                if (historyStep < history.length - 1) {
                    isRedoing = true;
                    historyStep++;
                    
                    const state = history[historyStep];
                    canvas.clear();
                    canvas.loadFromJSON(state, function() {
                        canvas.requestRenderAll();
                        isRedoing = false;
                        updateHistoryButtons();
                    });
                }
            }
            
            function updateHistoryButtons() {
                const undoBtn = document.getElementById('undoBtn');
                const redoBtn = document.getElementById('redoBtn');
                
                if (undoBtn) {
                    undoBtn.disabled = historyStep <= 0;
                }
                if (redoBtn) {
                    redoBtn.disabled = historyStep >= history.length - 1;
                }
            }
            
            // Unit toggle and canvas size change are handled by toolbar controls
            // (setUnit() function and canvasSizeToolbar event listener)
            
            // Update custom size inputs to show current canvas dimensions
            function updateCustomSizeInputs() {
                const size = canvasSizes[currentCanvasSize];
                let width = size.width;
                let height = size.height;

                // Convert to current unit
                if (currentUnit === 'inch') {
                    width = (width * mmToInch).toFixed(2);
                    height = (height * mmToInch).toFixed(2);
                } else {
                    width = width.toFixed(2);
                    height = height.toFixed(2);
                }

                document.getElementById('customWidthToolbar').value = width;
                document.getElementById('customHeightToolbar').value = height;
            }
            
            // Apply custom canvas size
            function applyCustomSize() {
                let customWidth = parseFloat(document.getElementById('customWidthToolbar').value);
                let customHeight = parseFloat(document.getElementById('customHeightToolbar').value);
                
                if (!customWidth || !customHeight || customWidth <= 0 || customHeight <= 0) {
                    alert('Please enter valid width and height values');
                    return;
                }
                
                // Convert to mm if currently in inch mode
                if (currentUnit === 'inch') {
                    customWidth = customWidth / mmToInch;
                    customHeight = customHeight / mmToInch;
                }
                
                // Store custom size (always in mm internally)
                canvasSizes.custom = { width: customWidth, height: customHeight };
                
                // Get new canvas size
                const size = { width: customWidth, height: customHeight };
                const targetPixelHeight = 840;
                const newScale = targetPixelHeight / 420;
                const newPixelWidth = size.width * newScale;
                const newPixelHeight = size.height * newScale;
                
                // Store old scale and objects
                const oldScale = canvas.scale;
                const objects = canvas.getObjects().slice();
                
                // Calculate scale ratio
                const scaleRatio = newScale / oldScale;

                // Bulk rebuild, not user additions: suppress the per-object
                // saveState/auto-fit/capture handlers while re-adding (the
                // preset-size handler below does the same), then record ONE
                // undo state at the end.
                isRedoing = true;

                // Clear the canvas
                canvas.clear();
                
                // Resize the canvas
                applySupersampling(newPixelWidth, newPixelHeight);
                canvas.setWidth(newPixelWidth);
                canvas.setHeight(newPixelHeight);
                canvas.backgroundColor = '#ffffff';
                
                // Update stored dimensions
                canvas.realWidth = size.width;
                canvas.realHeight = size.height;
                canvas.scale = newScale;
                
                // Re-add objects with adjusted scale
                objects.forEach(obj => {
                    obj.set({
                        left: obj.left * scaleRatio,
                        top: obj.top * scaleRatio,
                        scaleX: obj.scaleX * scaleRatio,
                        scaleY: obj.scaleY * scaleRatio
                    });
                    
                    if (obj.type === 'circle') {
                        obj.radius = obj.radius * scaleRatio;
                    } else if (obj.type === 'ellipse') {
                        obj.rx = obj.rx * scaleRatio;
                        obj.ry = obj.ry * scaleRatio;
                    } else if (obj.type === 'rect') {
                        obj.width = obj.width * scaleRatio;
                        obj.height = obj.height * scaleRatio;
                        if (obj.rx) obj.rx = obj.rx * scaleRatio;
                        if (obj.ry) obj.ry = obj.ry * scaleRatio;
                    } else if (obj.type === 'i-text' || obj.type === 'text') {
                        obj.fontSize = obj.fontSize * scaleRatio;
                    } else if (obj.type === 'group') {
                        obj.getObjects().forEach(child => {
                            if (child.type === 'circle') {
                                child.radius = child.radius * scaleRatio;
                            } else if (child.type === 'text') {
                                child.fontSize = child.fontSize * scaleRatio;
                            }
                        });
                    }
                    
                    obj.setCoords();
                    canvas.add(obj);
                });

                isRedoing = false;
                canvas.requestRenderAll();
                updateCanvasInfo();
                saveState();
            }
            
            // Custom size input listeners are on toolbar elements (customWidthToolbar, customHeightToolbar)
            
            // Load an opentype.Font object, using cache to avoid repeat fetches.
            // fontWeight is optional: 'bold' (or a numeric weight of 600+) picks
            // the bold cut when FONT_URLS_BOLD lists one, else the regular cut.
            async function loadFont(fontFamily, fontWeight) {
                const key = FONT_URLS[fontFamily] ? fontFamily : FONT_FALLBACK;
                if (!FONT_URLS[key]) {
                    throw new Error('Font not found and fallback missing: ' + key);
                }
                const isBold = fontWeight === 'bold' || fontWeight === 'bolder' || parseInt(fontWeight, 10) >= 600;
                const url = (isBold && FONT_URLS_BOLD[key]) || FONT_URLS[key];
                if (fontBinaryCache[url]) return fontBinaryCache[url];
                if (key !== fontFamily) {
                    console.warn('No font URL for "' + fontFamily + '" - using fallback "' + key + '"');
                }
                const font = await opentype.load(url);
                fontBinaryCache[url] = font;
                return font;
            }

            function isTextObject(obj) {
                return !!obj && (obj.type === 'i-text' || obj.type === 'text');
            }

            // True when a group holds a text object at any depth (coin labels,
            // user-grouped captions, ...).
            function groupContainsText(group) {
                return group.getObjects().some(function(o) {
                    return isTextObject(o) || (o.type === 'group' && groupContainsText(o));
                });
            }

            // Build the vector stand-in for one text object: a single fabric.Path
            // holding the outlines of every line, laid out exactly where Fabric
            // paints the text on the canvas. Fabric's text box does not use font
            // metrics at all: each line box is fontSize × lineHeight × 1.13 and
            // the baseline sits 22.2% up from the bottom of the (lineHeight-free)
            // line box, so the same formulas put the opentype outlines on the
            // canvas baselines. The path carries the text's angle, scale, flips and
            // opacity and is placed so that its local origin coincides with the
            // text's centre, so it drops into the exact place the text occupied —
            // on the canvas, or inside a group (whose children are positioned
            // relative to the group centre). Returns null when the text has no
            // outlines (empty / whitespace only).
            async function textToPathObject(obj) {
                const font = await loadFont(obj.fontFamily || 'Roboto', obj.fontWeight);
                const scale = canvas.scale;
                const sizePx = (obj.realFontSize || (obj.fontSize / scale)) * scale;
                const lines = (obj.text || '').split('\n');
                // opentype's 'tracking' is in 1/1000 em — the unit of Fabric's charSpacing
                const renderOpts = { kerning: true, tracking: obj.charSpacing || 0 };

                // Horizontal layout (Fabric's rules with opentype's measurements):
                // the block is as wide as its widest line and every line is aligned
                // inside it; x = 0 is the text centre. Fabric's measureLine() does
                // not count the spacing after the last character; opentype's
                // advance does, so take it off again.
                const spacingPx = sizePx * (obj.charSpacing || 0) / 1000;
                const lineWidths = lines.map(function(line) {
                    return line ? font.getAdvanceWidth(line, sizePx, renderOpts) - spacingPx : 0;
                });
                const blockWidth = Math.max.apply(null, lineWidths);
                const align = obj.textAlign || 'left';

                // Vertical layout (Fabric's rules); y = 0 is the text centre.
                const lineHeightMult = obj.lineHeight || 1.16;
                const lineBox = sizePx * lineHeightMult * (obj._fontSizeMult || 1.13);      // getHeightOfLine()
                const blockHeight = lineBox * (lines.length - 1) + lineBox / lineHeightMult; // calcTextHeight()
                const baselineInBox = (lineBox / lineHeightMult) * (1 - (obj._fontSizeFraction || 0.222));

                let pathData = '';
                lines.forEach(function(line, i) {
                    if (!line) return;
                    let penX = -blockWidth / 2;
                    if (align === 'center' || align === 'justify-center') {
                        penX += (blockWidth - lineWidths[i]) / 2;
                    } else if (align === 'right' || align === 'justify-right') {
                        penX += blockWidth - lineWidths[i];
                    }
                    const baselineY = -blockHeight / 2 + i * lineBox + baselineInBox;
                    const d = font.getPath(line, penX, baselineY, sizePx, renderOpts).toPathData(2);
                    if (d) pathData += (pathData ? ' ' : '') + d;
                });
                if (!pathData) return null;

                const path = new fabric.Path(pathData, {
                    fill: obj.fill || '#000000',
                    stroke: obj.stroke || null,
                    strokeWidth: obj.strokeWidth || 0,
                    opacity: obj.opacity,
                    angle: obj.angle || 0,
                    scaleX: obj.scaleX,
                    scaleY: obj.scaleY,
                    flipX: !!obj.flipX,
                    flipY: !!obj.flipY,
                    originX: 'center',
                    originY: 'center'
                });
                // Fabric positions a Path by the centre of its outline bounding box
                // (pathOffset, in path coordinates), not by the path origin. Map that
                // centre through the text's scale/flip/rotation and offset it from
                // the text's centre, so path (0,0) lands exactly on the text centre.
                const po = path.pathOffset;
                const off = fabric.util.rotateVector(
                    { x: po.x * obj.scaleX * (obj.flipX ? -1 : 1), y: po.y * obj.scaleY * (obj.flipY ? -1 : 1) },
                    fabric.util.degreesToRadians(obj.angle || 0));
                const centre = obj.getCenterPoint();
                path.setPositionByOrigin(new fabric.Point(centre.x + off.x, centre.y + off.y), 'center', 'center');
                path.setCoords();
                return path;
            }

            // Swap every text inside a group (at any depth) for its vector
            // stand-in. Children are replaced in place rather than via
            // remove()/add() — add() would append (changing the z-order) and
            // addWithUpdate() would recompute the group bounds and shift it.
            async function replaceTextInGroup(group) {
                const children = group.getObjects();
                for (let i = 0; i < children.length; i++) {
                    const child = children[i];
                    if (isTextObject(child)) {
                        const converted = await textToPathObject(child);
                        if (!converted) continue;
                        converted.group = group;
                        delete child.group;
                        group._objects[i] = converted;
                    } else if (child.type === 'group') {
                        await replaceTextInGroup(child);
                    }
                }
                group.dirty = true;
            }

            // Convert all text objects on the canvas to fabric.Path vector objects,
            // including text nested inside groups (coin labels, grouped captions).
            // Returns array of { original, converted } - converted is null for objects
            // without any text, which the caller clones as they are. Text with no
            // outlines (empty) is left out of the result and so of the export.
            async function convertTextToPathObjects() {
                const objects = canvas.getObjects();
                const result = [];

                for (let i = 0; i < objects.length; i++) {
                    const obj = objects[i];

                    if (isTextObject(obj)) {
                        const converted = await textToPathObject(obj);
                        if (converted) result.push({ original: obj, converted: converted });
                    } else if (obj.type === 'group' && groupContainsText(obj)) {
                        // Work on a clone so the live canvas keeps its editable text.
                        // realFontSize / materialType are custom props; carry them over so
                        // nested text converts like top-level text and pattern fills get
                        // the right flat export colour.
                        const clone = await new Promise(function(resolve) {
                            obj.clone(resolve, ['realFontSize', 'materialType']);
                        });
                        await replaceTextInGroup(clone);
                        result.push({ original: obj, converted: clone });
                    } else {
                        result.push({ original: obj, converted: null });
                    }
                }

                return result;
            }

            // ── CorelDRAW-safe images and fills ──────────────────────────
            // Checked in CorelDRAW on 2026-11-12: Fabric's default image markup
            // (<g transform="matrix(…)"><image x="-w/2" y="-h/2" …>) imports as a
            // dot in the wrong place, and SVG <pattern> fills import as white.
            // A plain <image x y width height> with no transform, or an <image>
            // carrying its own transform attribute, imports correctly, and PNG
            // transparency is honoured. So for export every image is baked into
            // an axis-aligned bitmap and written in one of those two forms, and
            // every pattern fill becomes a flat colour. The live canvas is never
            // touched — this all runs on the clones that go to the export canvas.

            // Flat export colour per material: the base colours of createWoodPattern()
            const EXPORT_MATERIAL_COLORS = { birch: '#f5e6d3', oak: '#c19a6b', walnut: '#5c4033' };

            // Mean colour of a pattern's source bitmap — fallback for a pattern
            // whose object carries no known materialType.
            function averagePatternColor(pattern) {
                try {
                    const src = pattern.source;
                    if (!src || !(src.width || src.naturalWidth)) return null;
                    const c = document.createElement('canvas');
                    c.width = c.height = 8;
                    const ctx = c.getContext('2d');
                    ctx.drawImage(src, 0, 0, 8, 8);
                    const px = ctx.getImageData(0, 0, 8, 8).data;
                    let r = 0, g = 0, b = 0, n = 0;
                    for (let i = 0; i < px.length; i += 4) {
                        if (px[i + 3] < 128) continue;
                        r += px[i]; g += px[i + 1]; b += px[i + 2]; n++;
                    }
                    if (!n) return null;
                    const hex = function(v) { return ('0' + Math.round(v / n).toString(16)).slice(-2); };
                    return '#' + hex(r) + hex(g) + hex(b);
                } catch (e) {
                    return null;
                }
            }

            // Replace a pattern fill / stroke on one object with a flat colour.
            function flattenPatternFills(obj) {
                ['fill', 'stroke'].forEach(function(prop) {
                    const v = obj[prop];
                    if (!v || typeof v !== 'object' || v.type !== 'pattern') return;
                    obj.set(prop, EXPORT_MATERIAL_COLORS[obj.materialType] || averagePatternColor(v) || EXPORT_MATERIAL_COLORS.birch);
                });
            }

            // toSVG for a baked image. Top level: plain x/y/width/height, no
            // transform. Inside a group: the transform sits on the <image> itself
            // (the group's own <g transform> still wraps it), never on a wrapper <g>.
            function bakedImageToSVG(reviver) {
                const f = function(n) { return fabric.util.toFixed(n, fabric.Object.NUM_FRACTION_DIGITS); };
                const href = this.getSvgSrc(true);
                let markup;
                if (this.group) {
                    const m = this.calcOwnMatrix();
                    markup = '<image transform="matrix(' + m.map(f).join(' ') + ')" x="' + f(-this.width / 2) +
                        '" y="' + f(-this.height / 2) + '" width="' + f(this.width) + '" height="' + f(this.height) +
                        '" xlink:href="' + href + '"/>\n';
                } else {
                    const r = this.getBoundingRect(true, true);
                    markup = '<image x="' + f(r.left) + '" y="' + f(r.top) + '" width="' + f(r.width) +
                        '" height="' + f(r.height) + '" xlink:href="' + href + '"/>\n';
                }
                return reviver ? reviver(markup) : markup;
            }

            // Bake one image (a clone, top level or inside a group) into an
            // axis-aligned bitmap with its filters, crop, clip path, rotation,
            // flips, scale and opacity applied, at the source's own resolution
            // (longest side capped at 4096 px), and return the replacement object.
            function bakeImageForExport(img) {
                if (img.visible === false) return img;
                const box = img.getBoundingRect(true, true); // own-space box, parent coordinates
                const w = Math.ceil(box.width), h = Math.ceil(box.height); // toCanvasElement's element size
                if (!w || !h) return img;
                const native = 1 / Math.max(1e-6, Math.min(Math.abs(img.scaleX || 1), Math.abs(img.scaleY || 1)));
                const mult = Math.max(1, Math.min(native, 4096 / Math.max(w, h)));
                const el = img.toCanvasElement({ multiplier: mult, enableRetinaScaling: false });
                if (!el || !el.width || !el.height) return img;
                // toCanvasElement centres the object in the element, so the bitmap
                // centre is the object's centre (= the centre of its bounding box).
                const baked = new fabric.Image(el, {
                    left: box.left + box.width / 2,
                    top: box.top + box.height / 2,
                    originX: 'center',
                    originY: 'center',
                    scaleX: w / el.width,
                    scaleY: h / el.height
                });
                baked.toSVG = bakedImageToSVG;
                baked.setCoords();
                return baked;
            }

            // A resized rectangle carries its size in scaleX / scaleY. Write it
            // as a plain <rect> with its real width and height and one corner
            // radius, so neither a stretched matrix nor an rx different from ry
            // reaches CorelDRAW. Left alone when the scale cannot simply be
            // folded in (gradient paint, clip path, skew, a stroke that scales);
            // the corners are then still written correctly by Rect's _toSVG.
            function bakeRectScaleForExport(rect) {
                if (rect.type !== 'rect' || (!rect.rx && !rect.ry)) return;
                const sx = Math.abs(rect.scaleX || 1), sy = Math.abs(rect.scaleY || 1);
                if (sx === 1 && sy === 1) return;
                const flat = function(paint) { return !paint || typeof paint === 'string'; };
                if (rect.skewX || rect.skewY || rect.clipPath || !flat(rect.fill) || !flat(rect.stroke)) return;
                if (rect.stroke && rect.strokeWidth > 0 && !rect.strokeUniform) return;
                const centre = rect.getCenterPoint();
                let rx = rect.rx, ry = rect.ry;
                if (!hasFixedCorner(rect)) {
                    if (rx === ry) { rx = ry = rx * sx; } else { rx = rx * sx; ry = ry * sy; }
                }
                rect.set({
                    width: rect.width * sx,
                    height: rect.height * sy,
                    scaleX: rect.scaleX < 0 ? -1 : 1,
                    scaleY: rect.scaleY < 0 ? -1 : 1,
                    rx: rx,
                    ry: ry
                });
                rect.setPositionByOrigin(centre, 'center', 'center');
                rect.setCoords();
            }

            // Make one export-canvas object (already a clone) CorelDRAW-safe:
            // images baked, pattern fills flattened, groups walked recursively
            // with children replaced in place (z-order and bounds untouched).
            function prepareObjectForExport(obj) {
                if (obj.type === 'image') return bakeImageForExport(obj);
                if (obj.type === 'group') {
                    const children = obj.getObjects();
                    for (let i = 0; i < children.length; i++) {
                        const replaced = prepareObjectForExport(children[i]);
                        if (replaced !== children[i]) {
                            replaced.group = obj;
                            delete children[i].group;
                            obj._objects[i] = replaced;
                        }
                    }
                    obj.dirty = true;
                }
                flattenPatternFills(obj);
                bakeRectScaleForExport(obj);
                return obj;
            }

            // Assemble the throw-away canvas the SVG is generated from: text as
            // vector paths, images as baked bitmaps, pattern fills as flat colours.
            // Both the download and the quote attachment go through here.
            async function buildExportCanvas() {
                const tempCanvas = new fabric.StaticCanvas(null, {
                    width: canvas.width,
                    height: canvas.height
                });
                const convertedObjects = await convertTextToPathObjects();
                for (let item of convertedObjects) {
                    let obj = item.converted;
                    if (!obj) {
                        // Clone non-text objects; materialType picks the flat export colour
                        obj = await new Promise(function(resolve) {
                            item.original.clone(resolve, ['materialType']);
                        });
                    }
                    tempCanvas.add(prepareObjectForExport(obj));
                }
                return tempCanvas;
            }
            
            // ── Preview image (JPG) ─────────────────────────────────────
            // Snapshot of the design as shown in the designer, cropped to the
            // coin holder's bounding box plus a 10 mm margin on every side —
            // not the whole sheet. Composited onto white so the JPG has no
            // black bars where the margin runs past the canvas edge.
            // The same picture is saved by the "Download preview image" button and
            // attached to every quote request (buildPreviewFile).
            //
            // drawPreviewCanvas(done) calls done() once with the finished <canvas>, or
            // with null when there is nothing to draw.
            function drawPreviewCanvas(done) {
                if (!canvas || !canvas.getObjects().length) return done(null);
                const scale = canvas.scale || 1;

                // The holder: the Coach-tracked one when available, else the
                // largest non-coin/non-fixture/non-text object; with none, the
                // whole design's bounding box (same rule as zoomAboutHolder).
                let holder = (typeof Coach !== 'undefined' && Coach.state) ? Coach.state.holderObj : null;
                if (!holder || canvas.getObjects().indexOf(holder) === -1) {
                    let bestA = -1;
                    holder = null;
                    canvas.getObjects().forEach(function(o) {
                        if (o.shapeType === 'currency' || o.shapeType === 'fixture' ||
                            o.type === 'text' || o.type === 'i-text') return;
                        const a = o.getScaledWidth() * o.getScaledHeight();
                        if (a > bestA) { bestA = a; holder = o; }
                    });
                }
                let r;
                if (holder) {
                    r = holder.getBoundingRect(true, true); // scene coords
                } else {
                    let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
                    canvas.getObjects().forEach(function(o) {
                        const b = o.getBoundingRect(true, true);
                        minX = Math.min(minX, b.left); minY = Math.min(minY, b.top);
                        maxX = Math.max(maxX, b.left + b.width); maxY = Math.max(maxY, b.top + b.height);
                    });
                    r = { left: minX, top: minY, width: maxX - minX, height: maxY - minY };
                }

                const marginPx = 10 * scale;
                let left = r.left - marginPx, top = r.top - marginPx;
                let w = r.width + 2 * marginPx, h = r.height + 2 * marginPx;
                if (!(w > 0) || !(h > 0)) return done(null);

                // Fixed 4:3 frame: grow the short side (never crop) so the
                // holder + margin always fits, kept centred in the frame.
                if (w / h > 4 / 3) {
                    const nh = w * 3 / 4;
                    top -= (nh - h) / 2;
                    h = nh;
                } else {
                    const nw = h * 4 / 3;
                    left -= (nw - w) / 2;
                    w = nw;
                }

                // Render at identity viewport (current zoom/pan must not affect
                // the shot) with no selection handles baked in; ~1600 px long side.
                const active = canvas.getActiveObject();
                canvas.discardActiveObject();
                const vpt = canvas.viewportTransform.slice();
                canvas.setViewportTransform([1, 0, 0, 1, 0, 0]);
                let png;
                try {
                    png = canvas.toDataURL({
                        format: 'png',
                        left: left, top: top, width: w, height: h,
                        multiplier: Math.min(4, Math.max(1, 1600 / Math.max(w, h))),
                        enableRetinaScaling: false
                    });
                } finally {
                    canvas.setViewportTransform(vpt);
                    if (active && active.type !== 'activeSelection') canvas.setActiveObject(active);
                    canvas.requestRenderAll();
                }
                if (!png) return done(null);

                // PNG → white-backed JPG (margin areas past the sheet edge are
                // transparent in the PNG and would turn black in a direct JPG).
                const img = new Image();
                img.onload = function() {
                    const out = document.createElement('canvas');
                    out.width = img.width;
                    out.height = img.height;
                    const ctx = out.getContext('2d');
                    ctx.fillStyle = '#ffffff';
                    ctx.fillRect(0, 0, out.width, out.height);
                    ctx.drawImage(img, 0, 0);
                    done(out);
                };
                img.onerror = function() { done(null); };
                img.src = png;
            }

            function previewFileName() {
                const base = (typeof Coach !== 'undefined' && Coach.persist && Coach.persist._fileBase)
                    ? Coach.persist._fileBase() : 'design';
                return base + '-preview.jpg';
            }

            function downloadPreviewImage() {
                drawPreviewCanvas(function(out) {
                    if (!out) return;
                    const a = document.createElement('a');
                    a.href = out.toDataURL('image/jpeg', 0.92);
                    a.download = previewFileName();
                    document.body.appendChild(a);
                    a.click();
                    a.remove();
                });
            }

            // The preview picture as a File, for the quote request. Resolves with null
            // when there is nothing to draw, when drawing fails or when it takes longer
            // than 5 s. It never rejects: a missing picture must not hold a quote back.
            function buildPreviewFile() {
                return new Promise(function(resolve) {
                    let settled = false;
                    const finish = function(file) {
                        if (settled) return;
                        settled = true;
                        resolve(file);
                    };
                    setTimeout(function() { finish(null); }, 5000);
                    try {
                        drawPreviewCanvas(function(out) {
                            if (!out) return finish(null);
                            try {
                                out.toBlob(function(blob) {
                                    finish(blob ? new File([blob], previewFileName(), { type: 'image/jpeg' }) : null);
                                }, 'image/jpeg', 0.92);
                            } catch (blobError) {
                                console.warn('Could not encode the preview picture:', blobError);
                                finish(null);
                            }
                        });
                    } catch (drawError) {
                        console.warn('Could not draw the preview picture:', drawError);
                        finish(null);
                    }
                });
            }

            // Export SVG with text converted to paths
            async function exportSVG() {
                // One export at a time. Preparing the file can take a moment (fonts,
                // images), and a second click would save the design twice.
                if (exportSVG.busy) return;
                exportSVG.busy = true;
                const exportBtn = document.getElementById('downloadBtn');
                const exportBtnLabel = exportBtn ? exportBtn.innerHTML : '';
                if (exportBtn) exportBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Preparing your design...';
                try {
                    // Check if canvas exists
                    if (!canvas) {
                        alert('Canvas not ready. Please wait a moment and try again.');
                        return;
                    }
                    
                    // Throw-away canvas with text as paths, images as baked bitmaps
                    // and pattern fills as flat colours (see buildExportCanvas)
                    const tempCanvas = await buildExportCanvas();

                    const svgData = tempCanvas.toSVG({
                        width: canvas.realWidth + 'mm',
                        height: canvas.realHeight + 'mm',
                        viewBox: {
                            x: 0,
                            y: 0,
                            width: canvas.width,
                            height: canvas.height
                        }
                    });

                    const fileName = 'design_' + Date.now() + '.svg';
                    
                    // Save the file straight from this page, the same way Save project
                    // and Download preview image do. Until 2026-12-14 this opened a new
                    // tab that showed the design with a second download button, a
                    // workaround older than this repository. It cost an extra click and
                    // was blocked by popup blockers, because the tab opened only after
                    // the file had been prepared.
                    const blob = new Blob([svgData], { type: 'image/svg+xml;charset=utf-8' });
                    const url = URL.createObjectURL(blob);
                    const link = document.createElement('a');
                    link.href = url;
                    link.download = fileName;
                    document.body.appendChild(link);
                    link.click();
                    link.remove();
                    // Not at once: some browsers read the file only after the click returns.
                    setTimeout(function() { URL.revokeObjectURL(url); }, 30000);

                } catch (error) {
                    console.error('Error generating SVG:', error);
                    alert('Error: ' + error.message);
                } finally {
                    exportSVG.busy = false;
                    if (exportBtn) exportBtn.innerHTML = exportBtnLabel;
                }
            }
            
            // Show quote form
            async function showQuoteForm() {
                // First generate and prepare SVG file with text converted
                try {
                    // Throw-away canvas with text as paths, images as baked bitmaps
                    // and pattern fills as flat colours (see buildExportCanvas)
                    const tempCanvas = await buildExportCanvas();

                    const svgData = tempCanvas.toSVG({
                        width: canvas.realWidth + 'mm',
                        height: canvas.realHeight + 'mm',
                        viewBox: {
                            x: 0,
                            y: 0,
                            width: canvas.width,
                            height: canvas.height
                        }
                    });

                    const blob = new Blob([svgData], { type: 'image/svg+xml' });
                    const file = new File([blob], 'design_' + Date.now() + '.svg', { type: 'image/svg+xml' });

                    // Create a DataTransfer to set the file input
                    const dataTransfer = new DataTransfer();
                    dataTransfer.items.add(file);
                    const designFileInputEl = document.getElementById('designFileInput');
                    if (designFileInputEl) {
                        designFileInputEl.files = dataTransfer.files;
                    }
                    
                } catch (error) {
                    console.error('Error preparing design file:', error);
                }
                
                // Update design summary
                var summaryDetails = document.getElementById('designSummaryDetails');
                if (summaryDetails) {
                    var objCount = canvas.getObjects().length;
                    var sizeText = canvas.realWidth + ' x ' + canvas.realHeight + ' mm';
                    summaryDetails.textContent = 'Canvas: ' + sizeText + ' | Objects: ' + objCount;
                }

                // Show modal
                const quoteModalEl = document.getElementById('quoteModal');
                if (quoteModalEl) {
                    const modal = new bootstrap.Modal(quoteModalEl);
                    modal.show();
                }
            }
            
            // ===== QUOTE DELIVERY (FormSubmit primary, Google Apps Script backup) =====
            // Quote requests go to FormSubmit first. If that call fails for any reason
            // (network error, CORS block, HTTP error, timeout) the same request is
            // resent to a Google Apps Script web app that e-mails it from the shop's
            // Gmail account. Setup guide: docs/quote-backup-setup.md
            // This block is identical in editor.js and builder.js. Keep it that way.
            const QUOTE_DELIVERY = {
                primaryUrl: 'https://formsubmit.co/hillspringcrafts@gmail.com',
                // Paste the Apps Script web-app URL here (it ends in /exec). Until the
                // value starts with https://script.google.com/ the backup is skipped and
                // a FormSubmit failure is reported to the customer as before.
                backupUrl: 'https://script.google.com/macros/s/AKfycbx29sTxORfuVQkryqCuohXugx4pSE8F-Px56Bb8rKLp5JIHHmxHlScugmwhnqPrVXY/exec',
                // Time limits. A limit covers the upload too, so each one grows with the
                // attachments: the base value plus PerMb for every MB, up to Max. Measured
                // 2026-12-08 on a 1.8 Mbit/s uplink: the backup needs about 2 s plus 5 s per
                // MB, and a design with a 7.5 MB project file missed the old fixed limits
                // of 15 s and 30 s on both channels, so the request was lost.
                primaryTimeoutMs: 15000,
                primaryTimeoutPerMbMs: 6000,
                primaryTimeoutMaxMs: 60000,
                backupTimeoutMs: 30000,
                backupTimeoutPerMbMs: 12000,
                backupTimeoutMaxMs: 180000,
                // FormSubmit takes about 10 MB of files in one request. A larger design
                // skips it and goes straight to the backup (when one is configured),
                // which accepts 17 MB (MAX_TOTAL_BYTES in Code.gs).
                primaryMaxBytes: 10 * 1024 * 1024,
                // From this size on the form tells the customer that sending takes a while.
                slowNoticeBytes: 2 * 1024 * 1024,
                subject: 'New Design Quote Request - HillSpring Crafts'
            };

            function quoteBackupConfigured() {
                return typeof QUOTE_DELIVERY.backupUrl === 'string' &&
                       QUOTE_DELIVERY.backupUrl.indexOf('https://script.google.com/') === 0;
            }

            // Total size of the attachments, in bytes.
            function quoteFilesBytes(files) {
                return files.reduce(function(sum, entry) {
                    return sum + (entry && entry.file && entry.file.size ? entry.file.size : 0);
                }, 0);
            }

            // Time limit for one channel ('primary' or 'backup') and these attachments.
            function quoteTimeoutMs(channel, files) {
                const megabytes = quoteFilesBytes(files) / 1048576;
                return Math.min(QUOTE_DELIVERY[channel + 'TimeoutMaxMs'],
                                QUOTE_DELIVERY[channel + 'TimeoutMs'] +
                                Math.ceil(megabytes * QUOTE_DELIVERY[channel + 'TimeoutPerMbMs']));
            }

            // fetch() that gives up after `ms` milliseconds (rejects with an AbortError).
            async function fetchWithTimeout(url, options, ms) {
                const controller = new AbortController();
                const timer = setTimeout(function() { controller.abort(); }, ms);
                try {
                    return await fetch(url, Object.assign({}, options, { signal: controller.signal }));
                } finally {
                    clearTimeout(timer);
                }
            }

            // Primary channel: FormSubmit takes a multipart form post.
            async function sendQuoteViaFormSubmit(fields, files) {
                const formData = new FormData();
                formData.append('_subject', QUOTE_DELIVERY.subject);
                formData.append('_captcha', 'false');
                formData.append('_template', 'table');
                Object.keys(fields).forEach(function(key) { formData.append(key, fields[key]); });
                files.forEach(function(entry) { formData.append(entry.field, entry.file, entry.file.name); });
                const response = await fetchWithTimeout(QUOTE_DELIVERY.primaryUrl, {
                    method: 'POST',
                    body: formData,
                    headers: { 'Accept': 'application/json' }
                }, quoteTimeoutMs('primary', files));
                if (!response.ok) throw new Error('FormSubmit responded with HTTP ' + response.status);
            }

            // Backup channel: the Apps Script web app takes a JSON body sent as text/plain.
            // That keeps it a "simple" request with no CORS preflight, which is what lets
            // the browser follow the redirect Google answers with. Files travel inside
            // the JSON as base64. The script always answers HTTP 200, so success is
            // judged from the JSON body ({ ok: true }).
            async function sendQuoteViaAppsScript(fields, files) {
                const encoded = [];
                for (const entry of files) {
                    encoded.push({
                        field: entry.field,
                        name: entry.file.name,
                        type: entry.file.type || 'application/octet-stream',
                        content: await fileToBase64(entry.file)
                    });
                }
                const payload = Object.assign({}, fields, { subject: QUOTE_DELIVERY.subject, files: encoded });
                const response = await fetchWithTimeout(QUOTE_DELIVERY.backupUrl, {
                    method: 'POST',
                    body: JSON.stringify(payload),
                    headers: { 'Content-Type': 'text/plain;charset=utf-8' },
                    redirect: 'follow'
                }, quoteTimeoutMs('backup', files));
                if (!response.ok) throw new Error('Backup responded with HTTP ' + response.status);
                let result = null;
                try {
                    result = await response.json();
                } catch (parseError) {
                    throw new Error('Backup returned a non-JSON response (is the deployment set to "Anyone"?)');
                }
                if (!result || result.ok !== true) {
                    throw new Error('Backup rejected the request: ' + (result && result.error ? result.error : 'unknown error'));
                }
            }

            async function fileToBase64(file) {
                const bytes = new Uint8Array(await file.arrayBuffer());
                let binary = '';
                const chunk = 0x8000;
                for (let i = 0; i < bytes.length; i += chunk) {
                    binary += String.fromCharCode.apply(null, bytes.subarray(i, i + chunk));
                }
                return btoa(binary);
            }

            // Try FormSubmit; on any failure resend the same request to the backup.
            // `onFallback` (optional) is called once when the backup is about to be used.
            // Resolves with the channel that delivered: 'formsubmit' or 'backup'.
            async function sendQuoteRequest(fields, files, onFallback) {
                try {
                    if (quoteBackupConfigured() && quoteFilesBytes(files) > QUOTE_DELIVERY.primaryMaxBytes) {
                        throw new Error('Skipped: the attachments are larger than FormSubmit takes');
                    }
                    await sendQuoteViaFormSubmit(fields, files);
                    return 'formsubmit';
                } catch (primaryError) {
                    console.warn('FormSubmit delivery failed:', primaryError);
                    if (!quoteBackupConfigured()) throw primaryError;
                    if (typeof onFallback === 'function') onFallback(primaryError);
                    await sendQuoteViaAppsScript(fields, files);
                    return 'backup';
                }
            }
            // ===== END QUOTE DELIVERY =====

            // Handle quote form submission
            function setupQuoteFormHandler() {
                const form = document.getElementById('quoteForm');
                if (form) {
                    form.addEventListener('submit', async function(e) {
                        e.preventDefault();

                        const submitBtn = document.getElementById('submitBtn');
                        const formMessages = document.getElementById('formMessages');
                        const infoMessage = document.getElementById('infoMessage');

                        // Guard against missing elements
                        if (!submitBtn || !formMessages) {
                            console.error('Required form elements not found');
                            return;
                        }

                        // Disable submit button
                        submitBtn.disabled = true;
                        submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';

                        // Hide info message
                        if (infoMessage) infoMessage.style.display = 'none';

                        try {
                            // Collect the fields once; sendQuoteRequest() packages them for
                            // whichever channel ends up delivering (see QUOTE DELIVERY above).
                            const honeyInput = document.getElementById('quoteHoney');
                            const fields = {
                                project_name: document.getElementById('projectName').value,
                                first_name: document.getElementById('firstName').value,
                                last_name: document.getElementById('lastName').value,
                                email: document.getElementById('userEmail').value,
                                notes: document.getElementById('userNotes').value,
                                preferred_material: document.getElementById('preferredMaterial').value,
                                _honey: honeyInput ? honeyInput.value : ''
                            };

                            const files = [];

                            // The preview picture goes first. Gmail shows a JPG attachment as a
                            // thumbnail under the message, so the shop sees the design without
                            // opening a file; and the backup script drops files from the end of
                            // the list when a request is over its size limit.
                            const previewFile = await buildPreviewFile();
                            if (previewFile) files.push({ field: 'preview', file: previewFile });

                            // Add file if present
                            const fileInput = document.getElementById('designFileInput');
                            if (fileInput && fileInput.files.length > 0) {
                                files.push({ field: 'attachment', file: fileInput.files[0] });
                            }

                            // A large design takes a while to upload. Say so, or the spinner
                            // looks stuck and the page gets closed before the request is out.
                            if (quoteFilesBytes(files) > QUOTE_DELIVERY.slowNoticeBytes) {
                                formMessages.innerHTML = '<div class="alert alert-info"><i class="fas fa-hourglass-half"></i> Your design is large, so sending can take a few minutes. Please keep this page open.</div>';
                            }

                            // FormSubmit first; the Google Apps Script backup if that fails.
                            const channel = await sendQuoteRequest(fields, files, function() {
                                submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Still sending...';
                            });
                            console.info('Quote request delivered via ' + channel);

                            // Success
                            formMessages.innerHTML = '<div class="alert alert-success"><i class="fas fa-check-circle"></i> Quote request sent successfully! We\'ll get back to you within 24 hours.</div>';
                            form.reset();

                            // Close modal after 3 seconds
                            setTimeout(function() {
                                const modal = bootstrap.Modal.getInstance(document.getElementById('quoteModal'));
                                if (modal) modal.hide();
                                formMessages.innerHTML = '';
                                if (infoMessage) infoMessage.style.display = 'block';
                            }, 3000);

                        } catch (error) {
                            console.error('Form submission error:', error);
                            formMessages.innerHTML = '<div class="alert alert-danger"><i class="fas fa-exclamation-circle"></i> There was an error sending your request. Please try again or email us directly at hillspringcrafts@gmail.com</div>';
                        } finally {
                            // Re-enable submit button
                            submitBtn.disabled = false;
                            submitBtn.innerHTML = '<i class="fas fa-paper-plane"></i> Submit Quote Request';
                        }
                    });
                }
            }
            
            // Initialize on page load
            // Close settings dropdown when clicking outside
            document.addEventListener('click', function(e) {
                var dropdown = document.getElementById('settingsDropdown');
                var settingsBtn = e.target.closest('.settings-dropdown');
                if (!settingsBtn && dropdown) {
                    dropdown.classList.remove('show');
                }
            });

            // Wire up toolbar canvas size controls
            document.getElementById('canvasSizeToolbar').addEventListener('change', function() {
                var val = this.value;
                currentCanvasSize = val;
                if (val === 'custom') {
                    document.getElementById('customSizeInputsToolbar').style.display = 'block';
                } else {
                    document.getElementById('customSizeInputsToolbar').style.display = 'none';
                    // Trigger the canvas resize
                    var size = canvasSizes[val];
                    var targetPixelHeight = 840;
                    var newScale = targetPixelHeight / 420;
                    var newPixelWidth = size.width * newScale;
                    var newPixelHeight = size.height * newScale;
                    var oldScale = canvas.scale;
                    var objects = canvas.getObjects().slice();
                    var scaleRatio = newScale / oldScale;
                    isRedoing = true;
                    canvas.clear();
                    applySupersampling(newPixelWidth, newPixelHeight);
                    canvas.setWidth(newPixelWidth);
                    canvas.setHeight(newPixelHeight);
                    canvas.backgroundColor = '#ffffff';
                    canvas.realWidth = size.width;
                    canvas.realHeight = size.height;
                    canvas.scale = newScale;
                    objects.forEach(function(obj) {
                        obj.set({ left: obj.left * scaleRatio, top: obj.top * scaleRatio, scaleX: obj.scaleX * scaleRatio, scaleY: obj.scaleY * scaleRatio });
                        obj.setCoords();
                        canvas.add(obj);
                    });
                    isRedoing = false;
                    canvas.requestRenderAll();
                    updateCanvasInfo();
                    saveState();
                }
            });

            document.getElementById('customWidthToolbar').addEventListener('change', function() {
                currentCanvasSize = 'custom';
                document.getElementById('canvasSizeToolbar').value = 'custom';
                applyCustomSize();
            });
            document.getElementById('customHeightToolbar').addEventListener('change', function() {
                currentCanvasSize = 'custom';
                document.getElementById('canvasSizeToolbar').value = 'custom';
                applyCustomSize();
            });

            window.addEventListener('load', function() {
                initCanvas();
                
                // Setup mouse wheel zoom functionality
                canvas.on('mouse:wheel', function(opt) {
                    if (!opt.e.ctrlKey) return;
                    const delta = opt.e.deltaY;
                    let zoom = canvas.getZoom();
                    zoom *= 0.999 ** delta;
                    if (zoom > 20) zoom = 20;
                    if (zoom < 0.1) zoom = 0.1;

                    // Zoom to mouse position
                    canvas.zoomToPoint({ x: opt.e.offsetX, y: opt.e.offsetY }, zoom);
                    opt.e.preventDefault();
                    opt.e.stopPropagation();
                });
                
                // Setup pan functionality (drag canvas with right click or Alt/Ctrl+drag)
                canvas.on('mouse:down', function(opt) {
                    const evt = opt.e;
                    // Check if right-clicking (button === 2) or Alt/Ctrl key with any button
                    if (evt.button === 2 || evt.altKey === true || evt.ctrlKey === true) {
                        this.isDragging = true;
                        this.selection = false;
                        this.lastPosX = evt.clientX;
                        this.lastPosY = evt.clientY;
                        this.defaultCursor = 'grab';
                        this.hoverCursor = 'grab';
                        evt.preventDefault();
                        evt.stopPropagation();
                    }
                });
                
                // Prevent context menu on right-click
                canvas.wrapperEl.addEventListener('contextmenu', function(e) {
                    e.preventDefault();
                    return false;
                });
                
                canvas.on('mouse:move', function(opt) {
                    if (this.isDragging) {
                        const e = opt.e;
                        const vpt = this.viewportTransform;
                        vpt[4] += e.clientX - this.lastPosX;
                        vpt[5] += e.clientY - this.lastPosY;
                        this.requestRenderAll();
                        this.lastPosX = e.clientX;
                        this.lastPosY = e.clientY;
                        this.defaultCursor = 'grabbing';
                        this.hoverCursor = 'grabbing';
                        e.preventDefault();
                        e.stopPropagation();
                    }
                });
                
                canvas.on('mouse:up', function(opt) {
                    if (this.isDragging) {
                        this.setViewportTransform(this.viewportTransform);
                        this.isDragging = false;
                        this.selection = true;
                        this.defaultCursor = 'default';
                        this.hoverCursor = 'move';
                    }
                });
                
                // Setup download button
                const downloadBtn = document.getElementById('downloadBtn');
                if (downloadBtn) {
                    downloadBtn.addEventListener('click', function(e) {
                        e.preventDefault();
                        exportSVG().catch(function(err) { console.error('Unhandled exportSVG error:', err); });
                    });
                }

                // Setup quote button
                const quoteBtnEl = document.getElementById('quoteBtn');
                if (quoteBtnEl) {
                    quoteBtnEl.addEventListener('click', function() {
                        showQuoteForm().catch(function(err) { console.error('showQuoteForm error:', err); });
                    });
                }

                // Setup keyboard shortcuts
                let nudgeTimer = null; // debounce: one undo state per arrow-key burst
                document.addEventListener('keydown', function(e) {
                    // Prevent actions if user is typing in an input field
                    const activeElement = document.activeElement;
                    const isTyping = activeElement && (activeElement.tagName === 'INPUT' || activeElement.tagName === 'TEXTAREA');
                    
                    // Delete: Delete or Backspace key
                    if (e.key === 'Delete' || e.key === 'Backspace') {
                        if (isTyping) return; // Allow normal backspace/delete behavior in input fields
                        e.preventDefault();
                        deleteSelected();
                    }
                    
                    // Duplicate: Ctrl+D
                    if (e.ctrlKey && e.key === 'd') {
                        if (isTyping) return; // Allow normal behavior in input fields
                        e.preventDefault();
                        duplicateSelected();
                    }

                    // Nudge: arrow keys move the selection by 0.1 mm,
                    // Ctrl + arrow by 0.5 mm.
                    if (e.key === 'ArrowLeft' || e.key === 'ArrowRight' ||
                        e.key === 'ArrowUp' || e.key === 'ArrowDown') {
                        if (isTyping) return; // arrows keep their caret role in inputs
                        const nudgeObj = canvas.getActiveObject();
                        if (nudgeObj) {
                            e.preventDefault(); // don't scroll the page while nudging
                            const stepPx = (e.ctrlKey || e.metaKey ? 0.5 : 0.1) * (canvas.scale || 1);
                            nudgeObj.set({
                                left: nudgeObj.left + (e.key === 'ArrowLeft' ? -stepPx : e.key === 'ArrowRight' ? stepPx : 0),
                                top:  nudgeObj.top  + (e.key === 'ArrowUp'   ? -stepPx : e.key === 'ArrowDown'  ? stepPx : 0)
                            });
                            nudgeObj.setCoords();
                            canvas.requestRenderAll();
                            // Held/repeated presses coalesce into ONE undo state
                            // (and one autosave/panel refresh) at the end of the
                            // burst — the modified event drives all three.
                            if (nudgeTimer) clearTimeout(nudgeTimer);
                            nudgeTimer = setTimeout(function() {
                                nudgeTimer = null;
                                canvas.fire('object:modified', { target: nudgeObj });
                            }, 400);
                        }
                    }

                    // Group / Ungroup: Ctrl+G / Ctrl+Shift+G
                    if ((e.ctrlKey || e.metaKey) && (e.key === 'g' || e.key === 'G')) {
                        if (isTyping) return;
                        e.preventDefault();
                        if (e.shiftKey) ungroupSelected();
                        else groupSelected();
                    }

                    // Align shortcuts, multi-selection only (plain keys, so the
                    // isTyping guard matters — fabric text editing uses a hidden
                    // textarea, which the guard already covers):
                    // C = align horizontal centres, E = align vertical centres.
                    if (!e.ctrlKey && !e.metaKey && !e.altKey && (e.key === 'e' || e.key === 'E' || e.key === 'c' || e.key === 'C')) {
                        if (isTyping) return;
                        const active = canvas.getActiveObject();
                        if (active && active.type === 'activeSelection') {
                            e.preventDefault();
                            alignSelected((e.key === 'c' || e.key === 'C') ? 'centerh' : 'middle');
                        }
                    }
                });
                
                // Setup quote form handler
                setupQuoteFormHandler();
            });
        </script>
    </body>
    </html>