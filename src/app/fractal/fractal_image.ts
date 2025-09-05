import { FabricImage } from 'fabric';

export class FractalImage {

    public imagePath: string;
    
	constructor(phase: string) {
        console.log(`[FractalImage] ${phase}`);
        switch (phase) {
            case "zero":
                this.imagePath = '/ffred.jpg';
            break;
            case "threeHalf":
                this.imagePath = '/ffblau.jpg';
            break;
            default:
                this.imagePath = '/ffred.jpg';
        }
	}

    async loadImage(): Promise<void | FabricImage> {
        const image = await FabricImage.fromURL(this.imagePath);
        image.set({ left: 0, top: 0, originX: 'left', originY: 'top' });
        console.log(`[FractalImage] FabricImage.fromURL ${image}`);
        return image;
    }
        
}
