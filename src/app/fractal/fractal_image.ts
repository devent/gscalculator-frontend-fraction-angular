import { FabricImage } from 'fabric';

/**
 * Loads the red or blue fractal image.
 */
export class FractalImage {

    public image: FabricImage;
    
    public readonly WIDTH = 2000;
    
    public readonly HEIGHT = 50;

    public readonly LEFT_GREEN = 500;

    public readonly RIGHT_GREEN = 1500;

	constructor(imgs: Map<string, FabricImage>, public phase: string, public key: string, public min: number, public max: number) {
        console.log(`[FractalImage] ${phase}`);
        switch (phase) {
            case 'zero':
                this.image = imgs.get('ffred')!.cloneAsImage({ left: 0, top: 0 });
            break;
            case 'threeHalf':
                this.image = imgs.get('ffblue')!.cloneAsImage({ left: 0, top: 0 });;
            break;
            default:
                this.image = imgs.get('ffred')!.cloneAsImage({ left: 0, top: 0 });;
        }
        this.image.set({ left: 0, top: 0, width: this.WIDTH, height: this.HEIGHT });
	}

    getPosition(relative: number): number {
        return relative * this.WIDTH;
    }        
}
