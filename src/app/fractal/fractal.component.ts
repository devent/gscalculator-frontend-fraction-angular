import { Component, ElementRef, Input, ViewChild, input, effect, OnInit, AfterViewInit, EventEmitter } from '@angular/core';
import { Canvas, FabricImage, Rect } from 'fabric';
import { NGXLogger } from 'ngx-logger';
import { Marker } from '../model/marker.model';
import { BinarySearchTree } from 'datastructures-js';
import { Fractal } from '../model/fractal.model';
import { FractalImage } from './fractal_image';
import { CanvasPanning } from './canvas_panning';
import { CanvasZooming } from './canvas_zooming';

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
	
	markersSorted: BinarySearchTree<Marker>;
    
    fractals = new Map<number, FractalImage>();
    
    panning!: CanvasPanning
    
    zooming!: CanvasZooming
    
    mouseUpFired = new EventEmitter();
    
	constructor(private log: NGXLogger
	) {
		this.markersSorted = new BinarySearchTree<Marker>((a, b) => (a.measure != null && a.measure.value != null && b.measure != null && b.measure.value) ? a.measure.value - b.measure.value : 0, { key: 'position' });
        effect(() => {
            console.log(`[FractalComponent] markers signal updated ${JSON.stringify(this.markers())} canvas ${this.canvas}`);
            this.markersSorted.clear();
            this.fractals.clear();
            this.markers()?.forEach((m) => {
                this.markersSorted.insert(m);
                if (m.fractal != null && m.fractal.d0 != null && m.fractal.d0.value != null) {
                    console.log(`[FractalComponent] set fractal ${m.fractal.d0.value} ${m.fractal}`);
                    this.fractals.set(m.fractal.d0.value, new FractalImage(m.fractal.phase!));
                }
            });
            console.log(`[FractalComponent] markersSorted ${JSON.stringify(this.markersSorted.root()?.getValue())}`);
            console.log(`[FractalComponent] fractals ${this.fractals.size}`);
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
		const rect = new Rect({x: 0, y: 0,  width: 100, height: 100, fill: 'green' });
		this.canvas.add(rect);
        this.panning = new CanvasPanning(this.canvas, this.mouseUpFired);
        this.zooming = new CanvasZooming(this.canvas, 0.05, 18);
	}

    insertFractions() {
        this.fractals.forEach((image, key) => {
            image.loadImage().then((image) => {
                console.log(`[FractalComponent] insertFractions ${image} ${key} canvas ${this.canvas} ${image}`);
                this.canvas!.add(image!);
            });
        });
    }
}
