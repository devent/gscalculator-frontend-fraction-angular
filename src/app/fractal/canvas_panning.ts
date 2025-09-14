import { EventEmitter } from '@angular/core';
import { Canvas } from 'fabric';

/**
 * Adds panning to the canvas.
 */
export class CanvasPanning {

    private lastPosX = 0;
    
    private lastPosY = 0;
    
    private isDragging = false;
    
	constructor(private canvas: Canvas, private mouseUpFired: EventEmitter<any>) {
        this.setupPanning();
	}

    private setupPanning(): void {
        this.canvas.on('mouse:down', (opt) => {
            const evt = opt.e as MouseEvent;
            this.isDragging = true;
            this.lastPosX = evt.clientX;
            this.lastPosY = evt.clientY;
        });
        this.canvas.on('mouse:move', (opt) => {
            if (this.isDragging) {
                const e = opt.e as MouseEvent;
                const vpt = this.canvas!.viewportTransform!;
                vpt[4] += e.clientX - this.lastPosX;
                vpt[5] += e.clientY - this.lastPosY;
                this.canvas!.requestRenderAll();
                this.lastPosX = e.clientX;
                this.lastPosY = e.clientY;
            }
        });
        this.canvas.on('mouse:up', (e) => {
            this.mouseUpFired.emit(e);
            this.canvas!.setViewportTransform(this.canvas!.viewportTransform!);
            this.isDragging = false;
        });
    }    
}
