import { Pageable } from 'src/app/core/model/page/Pageable';

export class PrestamoSearchDto {
  gameId?: number;
  clientId?: number;
  date?: Date;
  pageable: Pageable;
}
