import { Game } from '../../game/model/game';
import { Cliente } from '../../client/model/client';

export class Prestamo {
  id: number;
  game: Game;
  client: Cliente;
  fechaprestamo: Date;
  fechadevolucion: Date;
}
