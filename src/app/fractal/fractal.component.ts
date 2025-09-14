import { Component, ElementRef, Input, ViewChild, input, effect, OnInit, AfterViewInit, EventEmitter } from '@angular/core';
import { Canvas, FabricImage, FabricText, Group, Rect, Textbox } from 'fabric';
import { NGXLogger } from 'ngx-logger';
import { Marker } from '../model/marker.model';
import { BinarySearchTree } from 'datastructures-js';
import { Fractal } from '../model/fractal.model';
import { FractalImage } from './fractal_image';
import { CanvasPanning } from './canvas_panning';
import { CanvasZooming } from './canvas_zooming';
import { FractalMarker } from './fractal_marker';

@Component({
	standalone: true,
    selector: 'app-fractal',
    imports: [],
    template: `
	<div class="fractal-canvas-container" #fractalCanvasContainer>
	    <canvas #fractal_canvas id="fractal_canvas" width="1024" height="300"></canvas>
	</div>
	`,
    styleUrl: './fractal.component.css'
})
export class FractalComponent implements OnInit, AfterViewInit {

	canvas?: Canvas;

	@ViewChild('fractalCanvasContainer')
	fractalCanvasContainer!: ElementRef;

	@ViewChild('fractal_canvas')
	fractalCanvas!: ElementRef;
	
	markers = input<Marker[]>();
	
	markersMap = new Map<string, Marker[]>();
    
    fractals = new Map<string, FractalImage>();
    
    fractalsSorted: BinarySearchTree<FractalImage>;
    
    sceneGroup!: Group;
    
    panning!: CanvasPanning;
    
    zooming!: CanvasZooming;
    
    mouseUpFired = new EventEmitter();
    
	constructor(private log: NGXLogger
	) {
        this.fractalsSorted = new BinarySearchTree<FractalImage>((a, b) => a.min - b.min, { key: 'key' });
        effect(() => {
            this.markersMap.clear();
            this.fractals.clear();
            this.markers()?.forEach((m) => {
                const key = `${m.fractal!.phase}-${m.fractal!.d0!.value!}`;
                const makersList = this.markersMap.has(key) ? this.markersMap.get(key) : new Array<Marker>();
                const image = new FractalImage(m.fractal!.phase!, key, m.fractal!.minValue!, m.fractal!.maxValue!);
                makersList?.push(m);
                this.markersMap.set(key, makersList!);
                this.fractals.set(key, image);
                this.fractalsSorted.insert(image);
            });
            this.insertFractions();
        });
	}

    ngOnInit() {
        this.log.debug(`[FractalComponent] ngOnInit`);
    }

	ngAfterViewInit() {
		this.log.debug(`[FractalComponent] ngAfterViewInit`)
		const width = (this.fractalCanvasContainer.nativeElement as HTMLDivElement).clientWidth;
		const height = (this.fractalCanvasContainer.nativeElement as HTMLDivElement).clientHeight;
		this.canvas = new Canvas(this.fractalCanvas.nativeElement, {
			width: width,
			height: height,
			backgroundColor: 'black',
			selection: false,
			preserveObjectStacking: true,
			isDrawingMode: true,
		});
        this.sceneGroup = new Group();
        this.canvas.add(this.sceneGroup);
        this.panning = new CanvasPanning(this.canvas, this.mouseUpFired);
        this.zooming = new CanvasZooming(this.canvas, 0.05, 18);
	}

    insertFractions() {
        let first: FractalImage | undefined = undefined;
        this.fractalsSorted.traverseInOrder((cb) => {
            const fractal = cb.getValue();
            console.log(`[FractalComponent] fractalsSorted traverseInOrder fractal: ${JSON.stringify(fractal)}`);
            if (first == undefined) {
                first = fractal;
            }
            fractal.loadImage().then((image) => {
                console.log(`[FractalComponent] insertFractions fractal: ${JSON.stringify(fractal)} canvas: ${this.canvas} image: ${image}`);
                const group = new Group([], { left: 0, top: 0 });
                group.add(image!);
                if (first !== fractal) {
                    group.setRelativeX(1500);
                    group.setRelativeY(50);
                } else {
                    group.setRelativeX(0);
                    group.setRelativeY(0);
                }
                const markersList = this.markersMap.get(fractal.key);
                markersList?.forEach((marker) => {
                    const pos = fractal.getPosition(marker.position!);
                    let x = pos;
                    let y = 75;
                    if (fractal.phase == 'zero') {
                        x = pos;
                        y = -75;
                    }
                    const text = new Textbox(`${marker.name} ${marker.measureString}`, { left: 0, top: 0, width: 200, fontSize: 20, backgroundColor: "transparent", fill: "#ffffff", textAlign: "center"});
                    group.add(text);
                    text.setRelativeX(x - text.width / 2);
                    text.setRelativeY(y);
                    console.log(`[FractalComponent] insertFractions fractal: ${fractal.key} rel-x: ${text.getRelativeX()} x: ${text.getX()} marker: ${marker.name}`);
                    console.log(`[FractalComponent] insertFractions group x: ${group.getX()}`);
                    const m = new FractalMarker(fractal.phase);
                    group.add(m.group); 
                    m.setPos(pos);
                });
                this.sceneGroup!.add(group);
                this.canvas!.renderAll();
            });
        }, () => { return false; });
    }
}
