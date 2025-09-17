import { FabricText, Group, Point } from 'fabric';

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
        this.group = new Group([text], { width: 50 });
	}

    setPos(x: number, y: number) {
        this.group.setX(x - 25);
        this.group.setY(y);
    }
}
