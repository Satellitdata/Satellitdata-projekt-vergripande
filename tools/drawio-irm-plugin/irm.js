/**
 * IRM Notation Plugin
 * Adds custom markers for Information Relationship Modeling (IRM).
 */
Draw.loadPlugin(function(ui) {
    try {
        // --- 1. Marker Definitions ---

        // Define SVG images for the markers (for use in Format panel dropdowns)
        if (!Format.irmRequiredMarkerImage) {
            // Single vertical bar with horizontal base line
            var svg = '<svg width="32" height="20" xmlns="http://www.w3.org/2000/svg"><g><line stroke="black" x1="1.28149" y1="9.69605" x2="30.74375" y2="9.69605" stroke-width="2.5"/><line stroke="black" x1="9.76036" y1="2.10927" x2="9.76036" y2="17.5948" stroke-width="2.5"/></g></svg>';
            Format.irmRequiredMarkerImage = Graph.createSvgImage(20, 22, svg, 32, 20);
        }
        if (!Format.irmManyMarkerImage) {
            // Crow's foot (many) with horizontal connectors
            var svg = '<svg width="32" height="20" xmlns="http://www.w3.org/2000/svg"><g><line stroke="black" x1="1.28149" y1="9.69605" x2="30.74375" y2="9.69605" stroke-width="2.5"/><line stroke="black" x1="9.76036" y1="2.10927" x2="9.76036" y2="17.5948" stroke-width="2.5"/><line transform="rotate(90 5.50426 3.36458)" stroke="black" x1="5.50426" y1="-0.86587" x2="5.50426" y2="7.59503" stroke-width="2.5"/><line transform="rotate(90 5.42162 16.3395)" stroke="black" x1="5.42161" y1="12.10905" x2="5.42161" y2="20.56994" stroke-width="2.5"/></g></svg>';
            Format.irmManyMarkerImage = Graph.createSvgImage(20, 22, svg, 32, 20);
        }
        if (!Format.irmManyRequiredMarkerImage) {
            // Crow's foot + additional vertical bar
            var svg = '<svg width="32" height="20" xmlns="http://www.w3.org/2000/svg"><g><line stroke="black" x1="1.28149" y1="9.69605" x2="30.74375" y2="9.69605" stroke-width="2.5"/><line stroke="black" x1="9.76036" y1="2.10927" x2="9.76036" y2="17.5948" stroke-width="2.5"/><line transform="rotate(90 5.50426 3.36458)" stroke="black" x1="5.50426" y1="-0.86587" x2="5.50426" y2="7.59503" stroke-width="2.5"/><line transform="rotate(90 5.42162 16.3395)" stroke="black" x1="5.42161" y1="12.10905" x2="5.42161" y2="20.56994" stroke-width="2.5"/><line stroke="black" x1="15.29742" y1="2.19192" x2="15.29742" y2="17.67745" stroke-width="2.5"/></g></svg>';
            Format.irmManyRequiredMarkerImage = Graph.createSvgImage(20, 22, svg, 32, 20);
        }
        
        // Create flipped versions for end arrows (pre-flipped in SVG)
        if (!Format.irmRequiredMarkerImageFlipped) {
            var svg = '<svg width="32" height="20" xmlns="http://www.w3.org/2000/svg"><g transform="scale(-1,1) translate(-32,0)"><line stroke="black" x1="1.28149" y1="9.69605" x2="30.74375" y2="9.69605" stroke-width="2.5"/><line stroke="black" x1="9.76036" y1="2.10927" x2="9.76036" y2="17.5948" stroke-width="2.5"/></g></svg>';
            Format.irmRequiredMarkerImageFlipped = Graph.createSvgImage(20, 22, svg, 32, 20);
        }
        if (!Format.irmManyMarkerImageFlipped) {
            var svg = '<svg width="32" height="20" xmlns="http://www.w3.org/2000/svg"><g transform="scale(-1,1) translate(-32,0)"><line stroke="black" x1="1.28149" y1="9.69605" x2="30.74375" y2="9.69605" stroke-width="2.5"/><line stroke="black" x1="9.76036" y1="2.10927" x2="9.76036" y2="17.5948" stroke-width="2.5"/><line transform="rotate(90 5.50426 3.36458)" stroke="black" x1="5.50426" y1="-0.86587" x2="5.50426" y2="7.59503" stroke-width="2.5"/><line transform="rotate(90 5.42162 16.3395)" stroke="black" x1="5.42161" y1="12.10905" x2="5.42161" y2="20.56994" stroke-width="2.5"/></g></svg>';
            Format.irmManyMarkerImageFlipped = Graph.createSvgImage(20, 22, svg, 32, 20);
        }
        if (!Format.irmManyRequiredMarkerImageFlipped) {
            var svg = '<svg width="32" height="20" xmlns="http://www.w3.org/2000/svg"><g transform="scale(-1,1) translate(-32,0)"><line stroke="black" x1="1.28149" y1="9.69605" x2="30.74375" y2="9.69605" stroke-width="2.5"/><line stroke="black" x1="9.76036" y1="2.10927" x2="9.76036" y2="17.5948" stroke-width="2.5"/><line transform="rotate(90 5.50426 3.36458)" stroke="black" x1="5.50426" y1="-0.86587" x2="5.50426" y2="7.59503" stroke-width="2.5"/><line transform="rotate(90 5.42162 16.3395)" stroke="black" x1="5.42161" y1="12.10905" x2="5.42161" y2="20.56994" stroke-width="2.5"/><line stroke="black" x1="15.29742" y1="2.19192" x2="15.29742" y2="17.67745" stroke-width="2.5"/></g></svg>';
            Format.irmManyRequiredMarkerImageFlipped = Graph.createSvgImage(20, 22, svg, 32, 20);
        }

        // 1. Required (Single Bar)
        mxMarker.addMarker('irmRequired', function(canvas, shape, type, pe, unitX, unitY, size, source, sw, filled) {
            var nx = unitX; var ny = unitY;
            var width = size * 1.0; var dist = size * 1.0;
            var cx = pe.x - nx * dist; var cy = pe.y - ny * dist;
            var ox = -ny; var oy = nx;
            var offX = ox * width / 2; var offY = oy * width / 2;
            return function() {
                canvas.begin();
                canvas.moveTo(cx + offX, cy + offY);
                canvas.lineTo(cx - offX, cy - offY);
                canvas.stroke();
            };
        });

        // 2. Many (Square/Rake) - Updated to fix corner gaps
        mxMarker.addMarker('irmMany', function(canvas, shape, type, pe, unitX, unitY, size, source, sw, filled) {
            var nx = unitX; var ny = unitY;
            var length = size * 1.0; var width = size * 1.0;
            var tipX = pe.x; var tipY = pe.y;
            var baseX = pe.x - nx * length; var baseY = pe.y - ny * length;
            var ox = -ny; var oy = nx;
            var offX = ox * width / 2; var offY = oy * width / 2;
            pe.x = baseX; pe.y = baseY;
            return function() {
                canvas.begin();
                // Draw "C" shape: Top Tip -> Top Base -> Bottom Base -> Bottom Tip
                canvas.moveTo(tipX + offX, tipY + offY);
                canvas.lineTo(baseX + offX, baseY + offY);
                canvas.lineTo(baseX - offX, baseY - offY);
                canvas.lineTo(tipX - offX, tipY - offY);
                // Middle Tine
                canvas.moveTo(baseX, baseY);
                canvas.lineTo(tipX, tipY);
                canvas.stroke();
            };
        });

        // 3. Many Required (Square/Rake + Bar) - Updated to fix corner gaps
        mxMarker.addMarker('irmManyRequired', function(canvas, shape, type, pe, unitX, unitY, size, source, sw, filled) {
            var nx = unitX; var ny = unitY;
            var length = size * 1.0; var width = size * 1.0;
            var tipX = pe.x; var tipY = pe.y;
            var baseX = pe.x - nx * length; var baseY = pe.y - ny * length;
            var ox = -ny; var oy = nx;
            var offX = ox * width / 2; var offY = oy * width / 2;
            pe.x = baseX; pe.y = baseY;
            var barDist = size * 0.5;
            var barX = baseX - nx * barDist; var barY = baseY - ny * barDist;
            return function() {
                canvas.begin();
                // Draw "C" shape: Top Tip -> Top Base -> Bottom Base -> Bottom Tip
                canvas.moveTo(tipX + offX, tipY + offY);
                canvas.lineTo(baseX + offX, baseY + offY);
                canvas.lineTo(baseX - offX, baseY - offY);
                canvas.lineTo(tipX - offX, tipY - offY);
                // Middle Tine
                canvas.moveTo(baseX, baseY);
                canvas.lineTo(tipX, tipY);
                // Required Bar
                canvas.moveTo(barX + offX, barY + offY);
                canvas.lineTo(barX - offX, barY - offY);
                canvas.stroke();
            };
        });

        // --- 2. Sidebar Palette ---

        if (ui.sidebar != null) {
            var createCellsFromXml = function(xml) {
                try {
                    var doc = mxUtils.parseXml(xml);
                    var codec = new mxCodec(doc);
                    var model = new mxGraphModel();
                    codec.decode(doc.documentElement, model);
                    var parent = model.getCell('1');
                    if (!parent && model.root && model.root.children) {
                        parent = model.root.children[0];
                    }
                    if (parent && parent.children) {
                        return ui.editor.graph.cloneCells(parent.children);
                    }
                } catch (e) {
                    console.error('IRM: Error parsing XML', e);
                }
                return [];
            };

            var createItem = function(xml, width, height, title, isEdge) {
                try {
                    var cells = createCellsFromXml(xml);
                    if (cells && cells.length > 0) {
                        var template = isEdge 
                            ? ui.sidebar.createEdgeTemplateFromCells(cells, width, height, title, true, true, true)
                            : ui.sidebar.createVertexTemplateFromCells(cells, width, height, title, true, true, true);
                        
                        if (template && template.nodeType) {
                            return template;
                        }
                    }
                } catch (e) {
                    console.error('IRM: Error creating item ' + title, e);
                }
                var errorDiv = document.createElement('div');
                errorDiv.style.display = 'none';
                return errorDiv;
            };

            var fns = [
                // --- Standard Objects ---
                function(content) {
                    // Object Small
                    var xml = '<mxGraphModel><root><mxCell id="0"/><mxCell id="1" parent="0"/><object label="OBJECT" OBJECT_ID="xx" OBJECT_NAME="OBJECT NAME" placeholders="1" placeholder="OBJECT_NAME" tooltip="ID: %OBJECT_ID%&#10;NAME: %OBJECT_NAME%" id="2"><mxCell style="shape=rect;html=1;whiteSpace=wrap;align=center;verticalAlign=middle;fontStyle=0;strokeWidth=3;fontSize=16;fontFamily=Helvetica;container=1;collapsible=0;recursiveResize=0;snapToPoint=0;portConstraint=none;resizable=1;" vertex="1" parent="1"><mxGeometry y="2.2737367544323206e-13" width="78.74" height="59.055" as="geometry"/></mxCell></object><object label="%OBJECT_ID%" placeholders="1" placeholder="OBJECT_ID" id="3"><mxCell style="rounded=0;html=1;whiteSpace=wrap;recursiveResize=0;movable=1;fixedWidth=1;resizable=0;cloneable=0;deletable=0;rotatable=0;part=1;allowArrows=0;connectable=0;fillColor=none;bottom=0;right=0;pointerEvents=0;position=relative;snapToPoint=1;" vertex="1" parent="2"><mxGeometry x="1" y="1" width="29" height="19" relative="1" as="geometry"><mxPoint x="-29" y="-19" as="offset"/></mxGeometry></mxCell></object></root></mxGraphModel>';
                    return createItem(xml, 78.74, 59.055, 'Object Small', false);
                },
                function(content) {
                    // Object Normal
                    var xml = '<mxGraphModel><root><mxCell id="0"/><mxCell id="1" parent="0"/><object label="OBJECT" OBJECT_ID="xx" OBJECT_NAME="OBJECT NAME" placeholders="1" placeholder="OBJECT_NAME" tooltip="ID: %OBJECT_ID%&#10;NAME: %OBJECT_NAME%" id="2"><mxCell style="shape=rect;html=1;whiteSpace=wrap;align=center;verticalAlign=middle;fontStyle=0;strokeWidth=3;fontSize=16;fontFamily=Helvetica;container=1;collapsible=0;recursiveResize=0;snapToPoint=0;portConstraint=none;resizable=1;" vertex="1" parent="1"><mxGeometry y="2.2737367544323206e-13" width="118.11" height="78.74" as="geometry"/></mxCell></object><object label="%OBJECT_ID%" placeholders="1" placeholder="OBJECT_ID" id="3"><mxCell style="rounded=0;html=1;whiteSpace=wrap;recursiveResize=0;movable=1;fixedWidth=1;resizable=0;cloneable=0;deletable=0;rotatable=0;part=1;allowArrows=0;connectable=0;fillColor=none;bottom=0;right=0;pointerEvents=0;position=relative;snapToPoint=1;" vertex="1" parent="2"><mxGeometry x="1" y="1" width="29" height="19" relative="1" as="geometry"><mxPoint x="-29" y="-19" as="offset"/></mxGeometry></mxCell></object></root></mxGraphModel>';
                    return createItem(xml, 118.11, 78.74, 'Object Normal', false);
                },
                function(content) {
                    // Object Large
                    var xml = '<mxGraphModel><root><mxCell id="0"/><mxCell id="1" parent="0"/><object label="OBJECT" OBJECT_ID="xx" OBJECT_NAME="OBJECT NAME" placeholders="1" placeholder="OBJECT_NAME" tooltip="ID: %OBJECT_ID%&#10;NAME: %OBJECT_NAME%" id="2"><mxCell style="shape=rect;html=1;whiteSpace=wrap;align=center;verticalAlign=middle;fontStyle=0;strokeWidth=3;fontSize=16;fontFamily=Helvetica;container=1;collapsible=0;recursiveResize=0;snapToPoint=0;portConstraint=none;resizable=1;" vertex="1" parent="1"><mxGeometry y="2.2737367544323206e-13" width="177.165" height="118.11" as="geometry"/></mxCell></object><object label="%OBJECT_ID%" placeholders="1" placeholder="OBJECT_ID" id="3"><mxCell style="rounded=0;html=1;whiteSpace=wrap;recursiveResize=0;movable=1;fixedWidth=1;resizable=0;cloneable=0;deletable=0;rotatable=0;part=1;allowArrows=0;connectable=0;fillColor=none;bottom=0;right=0;pointerEvents=0;position=relative;snapToPoint=1;" vertex="1" parent="2"><mxGeometry x="1" y="1" width="29" height="19" relative="1" as="geometry"><mxPoint x="-29" y="-19" as="offset"/></mxGeometry></mxCell></object></root></mxGraphModel>';
                    return createItem(xml, 177.165, 118.11, 'Object Large', false);
                },
                function(content) {
                    // Object Largest
                    var xml = '<mxGraphModel><root><mxCell id="0"/><mxCell id="1" parent="0"/><object label="OBJECT" OBJECT_ID="xx" OBJECT_NAME="OBJECT NAME" placeholders="1" placeholder="OBJECT_NAME" tooltip="ID: %OBJECT_ID%&#10;NAME: %OBJECT_NAME%" id="2"><mxCell style="shape=rect;html=1;whiteSpace=wrap;align=center;verticalAlign=middle;fontStyle=0;strokeWidth=3;fontSize=16;fontFamily=Helvetica;container=1;collapsible=0;recursiveResize=0;snapToPoint=0;portConstraint=none;resizable=1;" vertex="1" parent="1"><mxGeometry y="2.2737367544323206e-13" width="236.22" height="157.48" as="geometry"/></mxCell></object><object label="%OBJECT_ID%" placeholders="1" placeholder="OBJECT_ID" id="3"><mxCell style="rounded=0;html=1;whiteSpace=wrap;recursiveResize=0;movable=1;fixedWidth=1;resizable=0;cloneable=0;deletable=0;rotatable=0;part=1;allowArrows=0;connectable=0;fillColor=none;bottom=0;right=0;pointerEvents=0;position=relative;snapToPoint=1;" vertex="1" parent="2"><mxGeometry x="1" y="1" width="29" height="19" relative="1" as="geometry"><mxPoint x="-29" y="-19" as="offset"/></mxGeometry></mxCell></object></root></mxGraphModel>';
                    return createItem(xml, 236.22, 157.48, 'Object Largest', false);
                },

                // --- Frame Objects ---
                function(content) {
                    // Object Group
                    var xml = '<mxGraphModel><root><mxCell id="0"/><mxCell id="1" parent="0"/><object OBJECT_ID="123" OBJECT_NAME="OBJECT GROUP" placeholders="1" placeholder="OBJECT_NAME" tooltip="ID: %OBJECT_ID%&#10;NAME: %OBJECT_NAME%" label="" id="2"><mxCell style="shape=rect;align=center;verticalAlign=top;strokeWitdth=3;strokeColor=#999999;fontStyle=0;fontSize=14;fontFamily=Arial;container=1;collapsible=0;spacingLeft=40;whiteSpace=wrap;strokeWidth=2;recursiveResize=0;rotatable=0;resizeWidth=1;resizeHeight=1;" vertex="1" parent="1"><mxGeometry width="290" height="170" as="geometry"/></mxCell></object><object placeholders="1" placeholder="OBJECT_ID" label="123" id="3"><mxCell style="text;html=1;align=center;verticalAlign=middle;rounded=0;fontStyle=0;fontSize=16;fontFamily=Helvetica;container=1;collapsible=0;horizontal=1;movable=0;deletable=0;whiteSpace=wrap;" vertex="1" parent="2"><mxGeometry x="2" y="4" width="50" height="20" as="geometry"/></mxCell></object><object placeholders="1" placeholder="OBJECT_NAME" label="OBJECT GROUP" id="4"><mxCell style="text;html=1;align=left;verticalAlign=middle;whiteSpace=wrap;rounded=0;fontStyle=0;fontSize=16;fontFamily=Helvetica;container=1;collapsible=0;horizontal=1;movable=1;deletable=0;position=relative;" vertex="1" parent="2"><mxGeometry x="50" y="4" width="240" height="20" as="geometry"/></mxCell></object></root></mxGraphModel>';
                    return createItem(xml, 290, 170, 'Object Group', false);
                },
                function(content) {
                    // Frame Object
                    var xml = '<mxGraphModel><root><mxCell id="0"/><mxCell id="1" parent="0"/><object OBJECT_ID="xx" OBJECT_NAME="FRAME OBJECT" placeholders="1" placeholder="OBJECT_NAME" tooltip="ID: %OBJECT_ID%&#10;NAME: %OBJECT_NAME%" id="2"><mxCell style="shape=rect;html=1;whiteSpace=wrap;align=center;verticalAlign=top;fontStyle=0;strokeWidth=3;fontSize=16;fontFamily=Helvetica;container=1;collapsible=0;recursiveResize=0;snapToPoint=0;portConstraint=none;resizable=1;" vertex="1" parent="1"><mxGeometry width="159" height="90" as="geometry"/></mxCell></object><object placeholders="1" placeholder="OBJECT_ID" label="1000" id="3"><mxCell style="rounded=0;html=1;whiteSpace=wrap;recursiveResize=0;movable=1;fixedWidth=1;resizable=0;cloneable=0;deletable=0;rotatable=0;part=1;allowArrows=0;connectable=0;fillColor=none;bottom=0;right=0;pointerEvents=0;position=relative;snapToPoint=1;strokeWidth=0.3;strokeColor=#000000;" vertex="1" parent="2"><mxGeometry x="130.5" y="70" width="29" height="19" as="geometry"/></mxCell></object></root></mxGraphModel>';
                    return createItem(xml, 159, 90, 'Frame Object', false);
                },
                function(content) {
                    // Object Frame W/ Number
                    var xml = '<mxGraphModel><root><mxCell id="0"/><mxCell id="1" parent="0"/><object label="%OBJECT_NAME%" OBJECT_ID="xx" OBJECT_NAME="OBJECT FRAME" placeholders="1" placeholder="OBJECT_NAME" tooltip="ID: %OBJECT_ID%&#10;NAME: %OBJECT_NAME%" id="2"><mxCell style="shape=rect;html=1;whiteSpace=wrap;align=center;verticalAlign=top;fontStyle=0;strokeWidth=2;fontSize=16;fontFamily=Helvetica;container=1;collapsible=0;recursiveResize=0;snapToPoint=0;portConstraint=none;resizable=1;dashed=1;dashPattern=8 8;" vertex="1" parent="1"><mxGeometry width="160" height="90" as="geometry"/></mxCell></object><object label="%OBJECT_ID%" placeholders="1" placeholder="OBJECT_ID" id="3"><mxCell style="rounded=0;html=1;whiteSpace=wrap;recursiveResize=0;movable=1;fixedWidth=1;resizable=0;cloneable=0;deletable=0;rotatable=0;part=1;allowArrows=0;connectable=0;fillColor=none;bottom=0;right=0;pointerEvents=0;position=relative;snapToPoint=1;strokeWidth=0.3;shadow=0;" vertex="1" parent="2"><mxGeometry x="1" y="1" width="29" height="19" relative="1" as="geometry"><mxPoint x="-29" y="-19" as="offset"/></mxGeometry></mxCell></object></root></mxGraphModel>';
                    return createItem(xml, 160, 90, 'Object Frame (Num)', false);
                },
                function(content) {
                    // Object Frame W/O Number
                    var xml = '<mxGraphModel><root><mxCell id="0"/><mxCell id="1" parent="0"/><object label="%OBJECT_NAME%" OBJECT_ID="xx" OBJECT_NAME="OBJECT FRAME" placeholders="1" placeholder="OBJECT_NAME" tooltip="ID: %OBJECT_ID%&#10;NAME: %OBJECT_NAME%" id="2"><mxCell style="shape=rect;html=1;whiteSpace=wrap;align=center;verticalAlign=top;fontStyle=0;strokeWidth=2;fontSize=16;fontFamily=Helvetica;container=1;collapsible=0;recursiveResize=0;snapToPoint=0;portConstraint=none;resizable=1;dashed=1;dashPattern=8 8;" vertex="1" parent="1"><mxGeometry width="160" height="90" as="geometry"/></mxCell></object></root></mxGraphModel>';
                    return createItem(xml, 160, 90, 'Object Frame', false);
                },

                // --- Connectors (Rounded) ---
                function(content) {
                    var xml = '<mxGraphModel><root><mxCell id="0"/><mxCell id="1" parent="0"/><mxCell id="2" value="" style="endArrow=irmRequired;html=1;rounded=1;edgeStyle=elbowEdgeStyle;elbow=vertical;endSize=12;startSize=12;" edge="1" parent="1"><mxGeometry width="100" height="100" relative="1" as="geometry"><mxPoint x="5.684341886080802e-14" y="70" as="sourcePoint"/><mxPoint x="5.684341886080802e-14" as="targetPoint"/></mxGeometry></mxCell></root></mxGraphModel>';
                    return createItem(xml, 100, 100, 'Vertical 1:0', true);
                },
                function(content) {
                    var xml = '<mxGraphModel><root><mxCell id="0"/><mxCell id="1" parent="0"/><mxCell id="2" value="" style="endArrow=irmMany;html=1;rounded=1;endSize=12;startSize=12;edgeStyle=elbowEdgeStyle;elbow=vertical;" edge="1" parent="1"><mxGeometry width="100" height="100" relative="1" as="geometry"><mxPoint y="70" as="sourcePoint"/><mxPoint as="targetPoint"/></mxGeometry></mxCell></root></mxGraphModel>';
                    return createItem(xml, 100, 100, 'Vertical M:0', true);
                },
                function(content) {
                    var xml = '<mxGraphModel><root><mxCell id="0"/><mxCell id="1" parent="0"/><mxCell id="2" value="" style="endArrow=irmManyRequired;html=1;rounded=1;endSize=12;startSize=12;edgeStyle=elbowEdgeStyle;elbow=vertical;" edge="1" parent="1"><mxGeometry width="100" height="100" relative="1" as="geometry"><mxPoint y="70" as="sourcePoint"/><mxPoint as="targetPoint"/></mxGeometry></mxCell></root></mxGraphModel>';
                    return createItem(xml, 100, 100, 'Vertical M(req):0', true);
                },
                function(content) {
                    var xml = '<mxGraphModel><root><mxCell id="0"/><mxCell id="1" parent="0"/><mxCell id="2" value="" style="startArrow=irmRequired;endArrow=irmManyRequired;html=1;rounded=1;endSize=12;startSize=12;edgeStyle=elbowEdgeStyle;" edge="1" parent="1"><mxGeometry width="100" height="100" relative="1" as="geometry"><mxPoint x="60" as="sourcePoint"/><mxPoint as="targetPoint"/></mxGeometry></mxCell></root></mxGraphModel>';
                    return createItem(xml, 100, 100, 'Horizontal M:1', true);
                },
                function(content) {
                    var xml = '<mxGraphModel><root><mxCell id="0"/><mxCell id="1" parent="0"/><mxCell id="2" value="" style="startArrow=irmRequired;endArrow=irmMany;html=1;rounded=1;endSize=12;startSize=12;edgeStyle=elbowEdgeStyle;" edge="1" parent="1"><mxGeometry width="100" height="100" relative="1" as="geometry"><mxPoint x="60" as="sourcePoint"/><mxPoint as="targetPoint"/></mxGeometry></mxCell></root></mxGraphModel>';
                    return createItem(xml, 100, 100, 'Horizontal M:1 (Opt)', true);
                },
                function(content) {
                    var xml = '<mxGraphModel><root><mxCell id="0"/><mxCell id="1" parent="0"/><mxCell id="2" value="" style="endArrow=irmRequired;html=1;rounded=1;edgeStyle=elbowEdgeStyle;endSize=12;startSize=12;" edge="1" parent="1"><mxGeometry width="100" height="100" relative="1" as="geometry"><mxPoint x="60" as="sourcePoint"/><mxPoint as="targetPoint"/></mxGeometry></mxCell></root></mxGraphModel>';
                    return createItem(xml, 100, 100, 'Horizontal 1:0', true);
                },

                // --- Self Relations ---
                function(content) {
                    // Self 1
                    var xml = '<mxGraphModel><root><mxCell id="0"/><mxCell id="1" parent="0"/><mxCell id="2" value="" style="startArrow=irmRequired;endArrow=irmMany;html=1;rounded=1;endSize=12;startSize=12;exitX=0.25;exitY=0;exitDx=0;exitDy=0;elbow=vertical;entryX=-0.002;entryY=0.245;entryDx=0;entryDy=0;entryPerimeter=0;curved=0;jumpStyle=none;strokeWidth=1.1811;" edge="1" parent="1"><mxGeometry width="100" height="100" relative="1" as="geometry"><mxPoint x="80" y="31" as="sourcePoint"/><mxPoint x="35" y="60" as="targetPoint"/><Array as="points"><mxPoint x="80"/><mxPoint/><mxPoint y="60"/></Array></mxGeometry></mxCell></root></mxGraphModel>';
                    return createItem(xml, 80, 60, 'Self 1', true);
                },
                function(content) {
                    // Self 2
                    var xml = '<mxGraphModel><root><mxCell id="0"/><mxCell id="1" parent="0"/><mxCell id="2" value="" style="endArrow=irmRequired;startArrow=irmMany;html=1;rounded=1;endSize=12;startSize=12;exitX=0.999;exitY=0.331;exitDx=0;exitDy=0;elbow=vertical;curved=0;jumpStyle=none;strokeWidth=1.1811;exitPerimeter=0;entryX=0.758;entryY=0.001;entryDx=0;entryDy=0;entryPerimeter=0;" edge="1" parent="1"><mxGeometry width="100" height="100" relative="1" as="geometry"><mxPoint x="42.28892999999994" y="80" as="sourcePoint"/><mxPoint x="0.2889299999999366" y="41" as="targetPoint"/><Array as="points"><mxPoint x="50.28893000000005" y="80"/><mxPoint x="90.28892999999994" y="80"/><mxPoint x="90.28892999999994"/><mxPoint x="0.2889299999999366"/></Array></mxGeometry></mxCell></root></mxGraphModel>';
                    return createItem(xml, 90, 80, 'Self 2', true);
                }
            ];

            ui.sidebar.addPaletteFunctions('irm', 'IRM Notation', true, fns);
        }

        // --- 3. Extend EditorUi.getImageForMarker to support IRM markers ---
        if (ui.getImageForMarker) {
            var origGetImageForMarker = ui.getImageForMarker;
            ui.getImageForMarker = function(marker) {
                if (marker === 'irmRequired') {
                    return Format.irmRequiredMarkerImage.src;
                } else if (marker === 'irmMany') {
                    return Format.irmManyMarkerImage.src;
                } else if (marker === 'irmManyRequired') {
                    return Format.irmManyRequiredMarkerImage.src;
                }
                return origGetImageForMarker.apply(this, arguments);
            };
        }

        // --- 4. Hook into menus.edgeStyleChange to add IRM markers to arrow dropdowns ---
        if (ui.menus && ui.menus.edgeStyleChange) {
            var origEdgeStyleChange = ui.menus.edgeStyleChange;
            
            ui.menus.edgeStyleChange = function(menu, label, keys, values, sprite, parent, reset, imageSrc) {
                
                // Call original to add the item
                var result = origEdgeStyleChange.apply(this, arguments);
                
                // Check if this is the last item in an arrow menu by checking the parent menu items
                // We'll add our markers after the standard ones
                if (keys && keys.length > 0 && 
                    (keys[0] === mxConstants.STYLE_STARTARROW || keys[0] === mxConstants.STYLE_ENDARROW)) {
                    
                    // Mark that we've seen an arrow menu item
                    if (!menu._irmMarkerCount) {
                        menu._irmMarkerCount = 0;
                    }
                    menu._irmMarkerCount++;
                    
                    // Add our IRM markers right after the main filled arrows (after 'diamondThin' filled)
                    // This puts them near the top for quick access
                    if (values && values[0] === 'diamondThin' && values[1] === 1 && !menu._irmMarkersAdded) {
                        menu._irmMarkersAdded = true;
                        
                        // Detect if this is an end arrow menu to use flipped images
                        var isEndArrow = (keys[0] === mxConstants.STYLE_ENDARROW);
                        
                        // Add our three IRM markers with labels, using flipped versions for end arrows
                        origEdgeStyleChange.call(this, menu, 'IRM Required', keys, ['irmRequired', 0], null, parent, reset, 
                            isEndArrow ? Format.irmRequiredMarkerImageFlipped.src : Format.irmRequiredMarkerImage.src);
                        origEdgeStyleChange.call(this, menu, 'IRM Many', keys, ['irmMany', 0], null, parent, reset, 
                            isEndArrow ? Format.irmManyMarkerImageFlipped.src : Format.irmManyMarkerImage.src);
                        origEdgeStyleChange.call(this, menu, 'IRM Many Required', keys, ['irmManyRequired', 0], null, parent, reset, 
                            isEndArrow ? Format.irmManyRequiredMarkerImageFlipped.src : Format.irmManyRequiredMarkerImage.src);
                    }
                }
                
                return result;
            };
        }

        // --- 5. Uppercase Label Hook ---
        // Forces uppercase display for IRM objects with placeholders="1"
        var graph = ui.editor.graph;
        var defaultGetLabel = graph.getLabel;
        graph.getLabel = function(cell) {
            var label = defaultGetLabel.apply(this, arguments);
            if (label && graph.isHtmlLabel(cell)) {
                // Ensure the cell actually supports HTML rendering to avoid escaping issues
                var style = graph.getCellStyle(cell);
                if (style && style['html'] == 1) {
                    var val = graph.getModel().getValue(cell);
                    if (val && typeof val === 'object' && val.getAttribute && val.getAttribute('placeholders') === '1') {
                         return '<span style="text-transform:uppercase">' + label + '</span>';
                    }
                }
            }
            return label;
        };

    } catch (e) {
        console.error('IRM Plugin: Fatal Error', e);
        if (typeof alert !== 'undefined') alert('IRM Plugin Error: ' + e.message);
    }
});
