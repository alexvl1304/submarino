import { ConfigTablero } from "../config/config";
import { Submarino } from "../submarino/Submarino";
import Coords from "./Coords";

export class Tablero {
  private submarino: Submarino;
  private rastro: Coords[];
  private disparos: Coords[];
  private totalDisparos: number;
  private config: ConfigTablero;
  private finalizado: boolean;

  constructor() {
    this.submarino = new Submarino();
    this.rastro = [];
    this.disparos = [];
    this.finalizado = false;
    this.totalDisparos = 0;
    this.config = {
      size: 5,
      trail: 5,
      revealedShots: 5
    }
  }

  get tableroFinalizado() {
    return this.finalizado;
  }

  get totalDeDisparos() {
    return this.totalDisparos;
  }

  get size() {
    return this.config.size;
  }

  get trail() {
    return this.config.trail;
  }

  get revealedShots() {
    return this.config.revealedShots;
  }


  get coordsDisparos() {
    return [...this.disparos];
  }

  get coordsRastro() {
    return [...this.rastro];
  }

  public coordsDeSubamrino(coords: Coords): boolean {
    return this.submarino.coords.x === coords.x && this.submarino.coords.y === coords.y;
  }

  public coordsEnDisparos(coords: Coords): boolean {
    return this.disparos.some(c => c.x == coords.x && c.y == coords.y);
  }

  public coordsEnRastro(coords: Coords): boolean {
    return this.rastro.some(c => c.x == coords.x && c.y == coords.y);
  }

  public init(propiedades: ConfigTablero) {
    this.config = propiedades;
    this.submarino.init(propiedades.size);
    this.rastro.splice(0, this.rastro.length);
    this.disparos.splice(0, this.disparos.length);
    this.finalizado = false;
    this.totalDisparos = 0;
    //console.log("init");
  }

  public disparar(coordsIntroducidas: String) {
    if (this.finalizado) return;
    this.totalDisparos++;

    const cordsArray = coordsIntroducidas.split(",");
    const coords: Coords = {
      x: Number.parseInt(cordsArray[0] as string),
      y: Number.parseInt(cordsArray[1] as string)
    }

    this.disparos.unshift(coords);

    while (this.disparos.length > this.config.revealedShots) {
      this.disparos.pop();
    }

    this.finalizado = (this.submarino.coords.x == coords.x && this.submarino.coords.y == coords.y);

    if (!this.finalizado) this.mover();
  }

  private mover() {
    const direcciones = [
      { x: 0, y: 1 },
      { x: 0, y: -1 },
      { x: 1, y: 0 },
      { x: -1, y: 0 }
    ]

    const direccionesInvalidas = [];

    direcciones.forEach((coords) => {
      if (!this.posicionValida(coords)) {
        direccionesInvalidas.push(coords)
      }
    })

    direccionesInvalidas.forEach((coords) => {
      direcciones.splice(direcciones.indexOf(coords), 1);
    })

    if (direcciones.length == 0) return;

    this.dejarRastro();

    const direccionElegida = direcciones[Math.floor(Math.random() * direcciones.length)]!;

    this.submarino.coords.x += direccionElegida.x;
    this.submarino.coords.y += direccionElegida.y;

    //console.log(this.submarino.coords);
  }

  private dejarRastro() {
    this.rastro.unshift({ x: this.submarino.coords.x, y: this.submarino.coords.y });

    while (this.rastro.length > this.config.trail) {
      this.rastro.pop();
    }
  }

  private posicionValida(coords: Coords): boolean {
    let valida = true;
    const finalCoords = { x: coords.x + this.submarino.coords.x, y: coords.y + this.submarino.coords.y };

    valida &&= finalCoords.x < this.config.size;
    valida &&= finalCoords.x >= 0;
    valida &&= finalCoords.y < this.config.size;
    valida &&= finalCoords.y >= 0;
    valida &&= !this.disparos.some(c => c.x == finalCoords.x && c.y == finalCoords.y);

    return valida;
  }
}
