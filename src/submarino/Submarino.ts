import Coords from "../tablero/Coords";

export class Submarino {
  coords: Coords;

  constructor() {
    this.coords = {
      x: 0,
      y: 0
    };
  }

  public init(size: number): void {
    this.coords.x = Math.floor(Math.random() * size);
    this.coords.y = Math.floor(Math.random() * size);
  }
}
