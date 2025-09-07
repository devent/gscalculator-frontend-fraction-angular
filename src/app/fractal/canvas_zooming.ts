import { Canvas, Point } from 'fabric';

export class CanvasZooming {

	constructor(private canvas: Canvas, private min: number, private max: number) {
        this.setupZooming();
	}

    private setupZooming(): void {
        this.canvas.on('mouse:wheel', (opt) => {
            const delta = opt.e.deltaY;
            let zoom = this.canvas!.getZoom();
            zoom *= 0.999 ** delta;
    
            // Set the min and max zoom.
            if (zoom > this.max) zoom = this.max;
            if (zoom < this.min) zoom = this.min;
    
            this.canvas!.zoomToPoint(new Point(opt.e.offsetX, opt.e.offsetY), zoom);
            opt.e.preventDefault();
            opt.e.stopPropagation();
        });
    }    
}
