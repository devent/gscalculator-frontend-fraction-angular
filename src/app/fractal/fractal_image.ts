import { FabricImage } from 'fabric';

/**
 * Loads the red or blue fractal image.
 */
export class FractalImage {

    public imagePath: string;
    
    public readonly WIDTH = 2000;
    
    public readonly HEIGHT = 50;

    public readonly LEFT_GREEN = 500;

    public readonly RIGHT_GREEN = 1500;

	constructor(public phase: string, public key: string, public min: number, public max: number) {
        console.log(`[FractalImage] ${phase}`);
        switch (phase) {
            case 'zero':
                this.imagePath = '/ffred-test.jpg';
            break;
            case 'threeHalf':
                this.imagePath = '/ffblue-test.jpg';
            break;
            default:
                this.imagePath = '/ffred-test.jpg';
        }
	}

    async loadImage(): Promise<void | FabricImage> {
        const image = await FabricImage.fromURL(this.imagePath);
        image.set({ left: 0, top: 0, width: this.WIDTH, height: this.HEIGHT });
        console.log(`[FractalImage] FabricImage.fromURL ${image}`);
        return image;
    }

    getPosition(relative: number): number {
        return relative * this.WIDTH;
    }        
}
