import { FabricText, Group } from 'fabric';

/**
 * Creates a marker.
 */
export class FractalMarker {

    group: Group;
    
	constructor(public phase: string) {
        let angle = 270;
        switch (phase) {
            case 'zero':
                angle = 270;
            break;
            case 'threeHalf':
                angle = 90;
            break;
            default:
                angle = 270;
        }
        const text = new FabricText('<', { left: 0, top: 50, width: 50, fontSize: 40, angle: angle, backgroundColor: "transparent", fill: "#ffffff", textAlign: "center"});
        this.group = new Group([text], { width: 50, backgroundColor: 'rgba(0, 0, 0, 0)' });
        this.group.on('mousedown', (e) => { 
            console.log(`group ${e.target}`);
        });
        text.on('mousedown', (e) => { 
            console.log(`text ${e.target}`);
        });
	}

    setPos(x: number, y: number) {
        this.group.setX(x - 25);
        this.group.setY(y);
    }
}
