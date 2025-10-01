import { Component, ElementRef, Input, ViewChild, input, effect, OnInit, AfterViewInit, EventEmitter } from '@angular/core';
import { Canvas, FabricImage, FabricText, Group, Point, Rect, Textbox } from 'fabric';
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
    
    imgs = new Map<string, FabricImage>();
    
    imgsPreloadDone = false;

    markersFormat = new Intl.NumberFormat(undefined, {minimumFractionDigits: 2});
        
	constructor(private log: NGXLogger
	) {
        this.fractalsSorted = new BinarySearchTree<FractalImage>((a, b) => a.min - b.min, { key: 'key' });
        effect(() => {
            this.log.trace(`[FractalComponent] signal markers updated`);
            if (this.imgsPreloadDone) {
                this.updateFractal(this.markers()!);
            }
        });
	}

    ngOnInit() {
        this.log.debug(`[FractalComponent] ngOnInit`);
        var imageURLs = new Map<string, string>();  
        imageURLs.set('ffred', "/ffred.jpg");
        imageURLs.set('ffblue', "/ffblue.jpg");
        this.startLoadingAllImages(imageURLs).then((imgs) => {
            imgs.forEach((pi, name) => {
                pi.then((i) => {
                    this.imgs.set(name, i); 
                    if (this.imgs.size == imageURLs.size) {
                        this.log.trace(`[FractalComponent] done pre-load images: ${this.imgs.size}`);
                        this.imgsPreloadDone = true;
                        const markers = this.markers();
                        if (markers != null) {
                            this.updateFractal(markers);
                        }
                    } 
                });
            });
        }, () => {
            this.log.error(`[FractalComponent] rejected pre-load images`);
        });
    }

	ngAfterViewInit() {
		this.log.debug(`[FractalComponent] ngAfterViewInit`)
		const width = (this.fractalCanvasContainer.nativeElement as HTMLDivElement).clientWidth;
		const height = (this.fractalCanvasContainer.nativeElement as HTMLDivElement).clientHeight;
		this.canvas = new Canvas(this.fractalCanvas.nativeElement, {
			width: width,
			height: height,
			backgroundColor: 'black',
			preserveObjectStacking: true,
			isDrawingMode: true,
		});
        this.sceneGroup = new Group();
        this.canvas.add(this.sceneGroup);
        this.panning = new CanvasPanning(this.canvas, this.mouseUpFired);
        this.zooming = new CanvasZooming(this.canvas, 0.05, 18);
	}

    updateFractal(markers: Marker[]) {
        this.log.debug(`[FractalComponent] updateFractal`)
        this.markersMap.clear();
        this.fractals.clear();
        markers.forEach((m) => {
            const key = `${m.fractal!.phase}-${m.fractal!.d0!.value!}`;
            const makersList = this.markersMap.has(key) ? this.markersMap.get(key) : new Array<Marker>();
            const image = new FractalImage(this.imgs, m.fractal!.phase!, key, m.fractal!.minValue!, m.fractal!.maxValue!);
            makersList?.push(m);
            this.markersMap.set(key, makersList!);
            this.fractals.set(key, image);
            this.fractalsSorted.insert(image);
        });
        this.insertFractions();
    }
    
    insertFractions() {
        let foffx = 0;
        let foffy = 0;
        this.fractalsSorted.traverseInOrder((cb) => {
            const fractal = cb.getValue();
            if (fractal.phase == 'threeHalf') {
                foffy = 150;
            } else {
                foffy = 100;
            }
            this.createFraction(fractal, foffx, foffy);
            foffx += 1500;
       }, () => { return false; });
    }
    
    async createFraction(fractal: FractalImage, offx: number, offy: number) {
        console.log(`[FractalComponent] fractalsSorted traverseInOrder fractal: ${fractal.key}`);
        const image = fractal.image;
        const group = new Group([], { left: 0, top: 0 });
        this.sceneGroup!.add(group);
        group.add(image!);
        group.setX(offx);
        group.setY(offy);
        const markersList = this.markersMap.get(fractal.key);
        markersList?.forEach((marker) => {
            const pos = fractal.getPosition(marker.position!);
            let x = pos;
            let y = 75;
            let mx = pos;
            let my = 50;
            if (fractal.phase == 'zero') {
                x = pos;
                y = -50;
                mx = pos;
                my = -25;
                this.insertValuesTextZero(group, `${this.markersFormat.format(marker.fractal?.minValue!)}`, 0, y - 25, offx, offy);
                this.insertValuesTextZero(group, `${this.markersFormat.format(marker.fractal?.maxValue!)}`, fractal.WIDTH, y - 25, offx, offy);
            } else {
                x = pos;
                y = 75;
                mx = pos;
                my = 50;
                this.insertValuesTextHalf(group, `${this.markersFormat.format(marker.fractal?.minValue!)}`, 0, y + 25, offx, offy);
                this.insertValuesTextHalf(group, `${this.markersFormat.format(marker.fractal?.maxValue!)}`, fractal.WIDTH, y + 25, offx, offy);
            }
            this.insertMarkerText(group, `${marker.name} ${marker.measureString}`, x, y, offx, offy);
            const m = new FractalMarker(fractal.phase);
            group.add(m.group);
            m.setPos(mx + offx, my + offy);
        });
        this.canvas!.renderAll();
    }
    
    async startLoadingAllImages(imageURLs: Map<string, string>) {
       let imgs = new Map<string, Promise<FabricImage>>();
       imageURLs.forEach((url, name) => {
            var img = FabricImage.fromURL(url);
            imgs.set(name, img);
       });
       await Promise.all(imgs);
       return imgs;
    }
    
    insertMarkerText(group: Group, text: string, x: number, y: number, offx: number, offy: number): Textbox {
        const box = new Textbox(text, { 
            left: 0, top: 0, width: 200, fontSize: 20, 
            backgroundColor: 'transparent', fill: 'white', textAlign: "center", 
            borderColor: 'white', hasBorders: true, fontWeight: 'bold',
            lockScalingX: true, lockScalingY: true, lockRotation: true, lockMovementX: true, lockMovementY: true});
        group.add(box);
        box.setX(x - box.width / 2 + offx);
        box.setY(y + offy);
        return box;
    }      

    insertValuesTextZero(group: Group, text: string, x: number, y: number, offx: number, offy: number): Textbox {
        const box = new Textbox(text, { 
            left: 0, top: 0, width: 200, fontSize: 20,
            backgroundColor: 'transparent', fill: 'hsl(0, 100%, 80%)', textAlign: "center", fontWeight: 'normal',
            lockScalingX: true, lockScalingY: true, lockRotation: true, lockMovementX: true, lockMovementY: true});
        group.add(box);
        box.setX(x - box.width / 2 + offx);
        box.setY(y + offy);
        return box;
    }      

    insertValuesTextHalf(group: Group, text: string, x: number, y: number, offx: number, offy: number): Textbox {
        const box = new Textbox(text, { 
            left: 0, top: 0, width: 200, fontSize: 20,
            backgroundColor: 'transparent', fill: 'hsl(210, 80%, 60%)', textAlign: "center", fontWeight: 'normal',
            lockScalingX: true, lockScalingY: true, lockRotation: true, lockMovementX: true, lockMovementY: true});
        group.add(box);
        box.setX(x - box.width / 2 + offx);
        box.setY(y + offy);
        return box;
    }      
}
