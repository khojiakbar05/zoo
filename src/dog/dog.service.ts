import { Injectable } from '@nestjs/common';

@Injectable()
export class DogService {
  public getHello(): string {
    return 'WOW WOW';
  }
  public introduce(): string {
    return 'Hi my name is Recks';
  }

  public modifyDetail(): string {
    return 'Successfully Modified!';
  }
}
