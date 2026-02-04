import { _decorator, Component, Node, UITransform, Vec3 } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('MoveImage')
export class MoveImage extends Component {

    @property(Node)
    movingNode: Node | null = null;

    speed: number = 200;
    isMoving: boolean = false;

    parentWidth: number = 0;
    nodeWidth: number = 0;

    start() {
        if (!this.movingNode) return;

        const parentTransform = this.movingNode.parent!.getComponent(UITransform);
        const nodeTransform = this.movingNode.getComponent(UITransform);

        this.parentWidth = parentTransform!.width;
        this.nodeWidth = nodeTransform!.width;
        console.log(parentTransform)
        console.log(nodeTransform);
        console.log(this.parentWidth);
        console.log(this.nodeWidth)
        
    }

    update(deltaTime: number) {
        if (!this.isMoving || !this.movingNode) return;

        let pos = this.movingNode.getPosition();
        console.log(pos)

        pos.x += this.speed * deltaTime;

        if (pos.x > this.parentWidth / 2 + this.nodeWidth / 2) {
            pos.x = -(this.parentWidth / 2 + this.nodeWidth / 2);
        }

        this.movingNode.setPosition(pos);
    }

   
    toggleMove() {
        this.isMoving = !this.isMoving;
    }
}
